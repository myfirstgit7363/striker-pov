(()=>{var id=0,jc=1,nd=2;var Kr=1,ka=2,nr=3,ns=0,je=1,Ae=2,Es=0,sr=1,pi=2,Qc=3,th=4,sd=5;var ws=100,rd=101,od=102,ad=103,ld=104,cd=200,hd=201,ud=202,dd=203,eh=204,ih=205,fd=206,pd=207,md=208,gd=209,xd=210,_d=211,yd=212,vd=213,Md=214,la=0,ca=1,ha=2,Xs=3,ua=4,da=5,fa=6,pa=7,nh=0,Sd=1,bd=2,ln=0,sh=1,rh=2,oh=3,Jr=4,ah=5,lh=6,ch=7;var hh=300,Ts=301,rr=302,Ha=303,Ga=304,sn=1e3,Fi=1001,ma=1002,qe=1003,Ed=1004;var jr=1005;var di=1006,Va=1007;var Ln=1008;var xi=1009,uh=1010,dh=1011,or=1012,Wa=1013,Yi=1014,Zi=1015,$i=1016,qa=1017,Xa=1018,As=1020,fh=35902,ph=35899,mh=1021,gh=1022,Ki=1023,Rn=1026,Nn=1027,xh=1028,Ya=1029,ss=1030,Za=1031;var $a=1033,Qr=33776,to=33777,eo=33778,io=33779,Ka=35840,Ja=35841,ja=35842,Qa=35843,tl=36196,el=37492,il=37496,nl=37488,sl=37489,no=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,yl=37821,vl=36492,Ml=36494,Sl=36495,bl=36283,El=36284,so=36285,wl=36286;var Cr=2300,ga=2301,oa=2302,Wc=2303,qc=2400,Xc=2401,Yc=2402;var wd=3200;var Tl=0,Td=1,Bn="",Ie="srgb",Pr="srgb-linear",Ir="linear",ue="srgb";var aa=7680;var Ad=519,Rd=512,Cd=513,Pd=514,_h=515,Id=516,Ld=517,yh=518,vh=519,Nd=35044;var Mh="300 es",Oi=2e3,Ys=2001;function Op(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Up(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=Lr("canvas");return s.style.display="block",s}var Cu={},Zs=null;function Sh(...s){let t="THREE."+s.shift();Zs?Zs("log",t,...s):console.log(t,...s)}function Dd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Dd(s);let t="THREE."+s.shift();if(Zs)Zs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=Dd(s);let t="THREE."+s.shift();if(Zs)Zs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Tr(...s){let t=s.join(" ");t in Cu||(Cu[t]=!0,zt(...s))}function Fd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Od={[la]:la,[ha]:fa,[ua]:ua,[Xs]:da,[ca]:ca,[fa]:ha,[pa]:pa,[da]:Xs},rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Ar=Math.PI/180,$s=180/Math.PI;function ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function bh(s,t){return(s%t+t)%t}function zp(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function kp(s,t,e){return s!==t?(e-s)/(t-s):0}function Rr(s,t,e){return(1-e)*s+e*t}function Hp(s,t,e,i){return Rr(s,t,1-Math.exp(-e*i))}function Gp(s,t=1){return t-Math.abs(bh(s,t*2)-t)}function Vp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Wp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Xp(s,t){return s+Math.random()*(t-s)}function Yp(s){return s*(.5-Math.random())}function Zp(s){s!==void 0&&(Pu=s);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(s){return s*Ar}function Kp(s){return s*$s}function Jp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function jp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Eh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qp(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function wh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(s,t){if(t.constructor===Float32Array)return s;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zd(s,t){if(t.constructor===Float32Array)return s;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var se={DEG2RAD:Ar,RAD2DEG:$s,generateUUID:ar,clamp:ee,euclideanModulo:bh,mapLinear:zp,inverseLerp:kp,lerp:Rr,damp:Hp,pingpong:Gp,smoothstep:Vp,smootherstep:Wp,randInt:qp,randFloat:Xp,randFloatSpread:Yp,seededRandom:Zp,degToRad:$p,radToDeg:Kp,isPowerOfTwo:Jp,ceilPowerOfTwo:jp,floorPowerOfTwo:Eh,setQuaternionFromProperEuler:Qp,normalize:zd,denormalize:Ud},Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(r/2),u=l(i/2),f=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=n+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new H,Iu=new gi,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],_=n[1],M=n[4],v=n[7],b=n[2],E=n[5],y=n[8];return r[0]=o*x+a*_+l*b,r[3]=o*p+a*M+l*E,r[6]=o*g+a*v+l*y,r[1]=c*x+h*_+d*b,r[4]=c*p+h*M+d*E,r[7]=c*g+h*v+d*y,r[2]=u*x+f*_+m*b,r[5]=u*p+f*M+m*E,r[8]=u*g+f*v+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new Gt,Lu=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let s={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bn?Ir:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Pr]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),s}var te=tm();function An(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ls,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=Lr("canvas")),Ls.width=t.width,Ls.height=t.height;let n=Ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=An(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(An(e[i]/255)*255):e[i]=An(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ec(n[o].image)):r.push(Ec(n[o]))}else r=Ec(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var im=0,wc=new H,fi=class s extends rn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Fi,n=Fi,r=di,o=Ln,a=Ki,l=xi,c=s.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=ar(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=hh;fi.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,b=(g+1)/2,E=(h+u)/4,y=(d+x)/4,S=(m+p)/4;return M>v&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=E/i,r=y/i):v>b?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=E/n,r=S/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=y/r,n=S/r),this.set(i,n,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends _a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,d,u,f,m,x,p)}set(t,e,i,n,r,o,a,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,sm)}lookAt(t,e,i){let n=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Xn.crossVectors(i,bi),Xn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Xn.crossVectors(i,bi)),Xn.normalize(),Oo.crossVectors(bi,Xn),n[0]=Xn.x,n[4]=Oo.x,n[8]=bi.x,n[1]=Xn.y,n[5]=Oo.y,n[9]=bi.y,n[2]=Xn.z,n[6]=Oo.z,n[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],M=i[7],v=i[11],b=i[15],E=n[0],y=n[4],S=n[8],P=n[12],C=n[1],L=n[5],B=n[9],N=n[13],R=n[2],D=n[6],F=n[10],k=n[14],Y=n[3],V=n[7],K=n[11],j=n[15];return r[0]=o*E+a*C+l*R+c*Y,r[4]=o*y+a*L+l*D+c*V,r[8]=o*S+a*B+l*F+c*K,r[12]=o*P+a*N+l*k+c*j,r[1]=h*E+d*C+u*R+f*Y,r[5]=h*y+d*L+u*D+f*V,r[9]=h*S+d*B+u*F+f*K,r[13]=h*P+d*N+u*k+f*j,r[2]=m*E+x*C+p*R+g*Y,r[6]=m*y+x*L+p*D+g*V,r[10]=m*S+x*B+p*F+g*K,r[14]=m*P+x*N+p*k+g*j,r[3]=_*E+M*C+v*R+b*Y,r[7]=_*y+M*L+v*D+b*V,r[11]=_*S+M*B+v*F+b*K,r[15]=_*P+M*N+v*k+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*f-c*u,M=a*f-c*d,v=a*u-l*d,b=o*f-c*h,E=o*u-l*h,y=o*d-a*h;return e*(x*_-p*M+g*v)-i*(m*_-p*b+g*E)+n*(m*M-x*b+g*y)-r*(m*v-x*E+p*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*a-i*o,M=e*l-n*o,v=e*c-r*o,b=i*l-n*a,E=i*c-r*a,y=n*c-r*l,S=h*x-d*m,P=h*p-u*m,C=h*g-f*m,L=d*p-u*x,B=d*g-f*x,N=u*g-f*p,R=_*N-M*B+v*L+b*C-E*P+y*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return t[0]=(a*N-l*B+c*L)*D,t[1]=(n*B-i*N-r*L)*D,t[2]=(x*y-p*E+g*b)*D,t[3]=(u*E-d*y-f*b)*D,t[4]=(l*C-o*N-c*P)*D,t[5]=(e*N-n*C+r*P)*D,t[6]=(p*v-m*y-g*M)*D,t[7]=(h*y-u*v+f*M)*D,t[8]=(o*B-a*C+c*S)*D,t[9]=(i*C-e*B-r*S)*D,t[10]=(m*E-x*v+g*_)*D,t[11]=(d*v-h*E-f*_)*D,t[12]=(a*P-o*L-l*S)*D,t[13]=(e*L-i*P+n*S)*D,t[14]=(x*M-m*b-p*_)*D,t[15]=(h*b-d*M+u*_)*D,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,p=o*d,g=a*d,_=l*c,M=l*h,v=l*d,b=i.x,E=i.y,y=i.z;return n[0]=(1-(x+g))*b,n[1]=(f+v)*b,n[2]=(m-M)*b,n[3]=0,n[4]=(f-v)*E,n[5]=(1-(u+g))*E,n[6]=(p+_)*E,n[7]=0,n[8]=(m+M)*y,n[9]=(p-_)*y,n[10]=(1-(u+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ns.set(n[0],n[1],n[2]).length(),a=Ns.set(n[4],n[5],n[6]).length(),l=Ns.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Gi.copy(this);let c=1/o,h=1/a,d=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,e.setFromRotationMatrix(Gi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Oi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Oi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ys)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Oi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ys)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new H,Gi=new ye,nm=new H(0,0,0),sm=new H(1,1,1),Xn=new H,Oo=new H,bi=new H,Bu=new ye,Du=new gi,Xi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,Fu=new H,Bs=new gi,Sn=new ye,Uo=new H,Mr=new H,om=new H,am=new gi,Ou=new H(1,0,0),Uu=new H(0,1,0),zu=new H(0,0,1),ku={type:"added"},lm={type:"removed"},Ds={type:"childadded",child:null},Tc={type:"childremoved",child:null},Xe=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Xi,i=new gi,n=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ye},normalMatrix:{value:new Gt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uo.copy(t):Uo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Mr,Uo,this.up):Sn.lookAt(Uo,Mr,this.up),this.quaternion.setFromRotationMatrix(Sn),n&&(Sn.extractRotation(n.matrixWorld),Bs.setFromRotationMatrix(Sn),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new H(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ge=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Ac(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=bh(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ac(o,r,t+1/3),this.g=Ac(o,r,t),this.b=Ac(o,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let i=kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return te.workingToColorSpace(ri.copy(this),t),Math.round(ee(ri.r*255,0,255))*65536+Math.round(ee(ri.g*255,0,255))*256+Math.round(ee(ri.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,r=ri.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Ie){te.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(zo);let i=Rr(Yn.h,zo.h,e),n=Rr(Yn.s,zo.s,e),r=Rr(Yn.l,zo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Bt;Bt.NAMES=kd;var Dr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new H,bn=new H,Rc=new H,En=new H,Fs=new H,Os=new H,Hu=new H,Cc=new H,Pc=new H,Ic=new H,Lc=new Te,Nc=new Te,Bc=new Te,Jn=class s{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Vi.subVectors(t,e),n.cross(Vi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Vi.subVectors(n,e),bn.subVectors(i,e),Rc.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(bn),l=Vi.dot(Rc),c=bn.dot(bn),h=bn.dot(Rc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Lc.setScalar(0),Nc.setScalar(0),Bc.setScalar(0),Lc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,i),Bc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Lc,r.x),o.addScaledVector(Nc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(t,e,i,n){return Vi.subVectors(i,e),bn.subVectors(t,e),Vi.cross(bn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),Vi.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Fs.subVectors(n,i),Os.subVectors(r,i),Cc.subVectors(t,i);let l=Fs.dot(Cc),c=Os.dot(Cc);if(l<=0&&c<=0)return e.copy(i);Pc.subVectors(t,n);let h=Fs.dot(Pc),d=Os.dot(Pc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Fs,o);Ic.subVectors(t,r);let f=Fs.dot(Ic),m=Os.dot(Ic);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Os,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Hu.subVectors(r,n),a=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(Hu,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Ho.subVectors(this.max,Sr),Us.subVectors(t.a,Sr),zs.subVectors(t.b,Sr),ks.subVectors(t.c,Sr),Zn.subVectors(zs,Us),$n.subVectors(ks,zs),xs.subVectors(Us,ks);let e=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-xs.z,xs.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,xs.z,0,-xs.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-xs.y,xs.x,0];return!Dc(e,Us,zs,ks,Ho)||(e=[1,0,0,0,1,0,0,0,1],!Dc(e,Us,zs,ks,Ho))?!1:(Go.crossVectors(Zn,$n),e=[Go.x,Go.y,Go.z],Dc(e,Us,zs,ks,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wn=[new H,new H,new H,new H,new H,new H,new H,new H],Wi=new H,ko=new jn,Us=new H,zs=new H,ks=new H,Zn=new H,$n=new H,xs=new H,Sr=new H,Ho=new H,Go=new H,_s=new H;function Dc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){_s.fromArray(s,r);let a=n.x*Math.abs(_s.x)+n.y*Math.abs(_s.y)+n.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Be=new H,Vo=new Zt,hm=0,nn=class extends rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=t!==void 0?wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zd(t,this.array)}};var Or=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ur=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ae=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=new jn,br=new H,Fc=new H,Ms=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):um.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(br,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(Fc)),this.expandByPoint(br.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,Di=new ye,Oc=new Xe,Hs=new H,Ei=new jn,Er=new jn,We=new H,ai=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?Ur:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(Ei.min,Er.min),Ei.expandByPoint(We),We.addVectors(Ei.max,Er.max),Ei.expandByPoint(We)):(Ei.expandByPoint(Er.min),Ei.expandByPoint(Er.max))}Ei.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(t,c),We.add(Hs)),n=Math.max(n,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new H,l[P]=new H;let h=new H,d=new H,u=new H,f=new Zt,m=new Zt,x=new Zt,p=new H,g=new H;function _(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(B),a[P].add(p),a[C].add(p),a[L].add(p),l[P].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,C=M.length;P<C;++P){let L=M[P],B=L.start,N=L.count;for(let R=B,D=B+N;R<D;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new H,b=new H,E=new H,y=new H;function S(P){E.fromBufferAttribute(n,P),y.copy(E);let C=a[P];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),b.crossVectors(y,C);let B=b.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,B)}for(let P=0,C=i.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new nn(u,h,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new H,fm=new H,pm=new Gt,qi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Uc.subVectors(i,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Uc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),n=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,Cn=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=sr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=ih,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tn=new H,zc=new H,Wo=new H,qo=new H,zr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zc.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wo),a=qo.dot(this.direction),l=-qo.dot(Wo),c=qo.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(zc).addScaledVector(Wo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let i=Tn.dot(this.direction),n=Tn.dot(Tn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=i.x-o.x,_=i.y-o.y,M=i.z-o.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),y,S,P,C,L,B,N,R,D,F,k,Y;if(v>=b&&v>=E?(P=l,B=d,D=m,Y=g,l>=0?(y=c,S=h,C=u,L=f,N=x,R=p,F=_,k=M):(y=h,S=c,C=f,L=u,N=p,R=x,F=M,k=_)):b>=E?(P=c,B=u,D=x,Y=_,c>=0?(y=h,S=l,C=f,L=d,N=p,R=m,F=M,k=g):(y=l,S=h,C=d,L=f,N=m,R=p,F=g,k=M)):(P=h,B=f,D=p,Y=M,h>=0?(y=l,S=c,C=d,L=u,N=m,R=x,F=g,k=_):(y=c,S=l,C=u,L=d,N=x,R=m,F=_,k=g)),P===0)return null;let V=y/P,K=S/P,j=1/P,it=C-V*B,bt=L-K*B,$=N-V*D,rt=R-K*D,yt=F-V*Y,Ct=k-K*Y,pt=yt*rt-Ct*$,kt=it*Ct-bt*yt,fe=$*bt-rt*it;if(n){if(pt<0||kt<0||fe<0)return null}else if((pt<0||kt<0||fe<0)&&(pt>0||kt>0||fe>0))return null;let It=pt+kt+fe;if(It===0)return null;let re=j*(pt*B+kt*D+fe*Y);return(It>0?re<0:re>0)?null:this.at(re/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new ye,ys=new zr,Xo=new Ms,Vu=new H,Yo=new H,Zo=new H,$o=new H,kc=new H,Ko=new H,Wu=new H,Jo=new H,ct=class extends Xe{constructor(t=new ai,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(kc.fromBufferAttribute(d,t),o?Ko.addScaledVector(kc,h):Ko.addScaledVector(kc.sub(e),h))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Xo.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Xo,Vu)===null||ys.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Gu),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=_,b=M;v<b;v+=3){let E=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);n=jo(this,g,t,i,c,h,d,E,y,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);n=jo(this,o,t,i,c,h,d,_,M,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=_,b=M;v<b;v+=3){let E=v,y=v+1,S=v+2;n=jo(this,g,t,i,c,h,d,E,y,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,M=p+1,v=p+2;n=jo(this,o,t,i,c,h,d,_,M,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function gm(s,t,e,i,n,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ns,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:s}}function jo(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Yo),s.getVertexPosition(l,Zo),s.getVertexPosition(c,$o);let h=gm(s,t,e,i,Yo,Zo,$o,Wu);if(h){let d=new H;Jn.getBarycoord(Wu,Yo,Zo,$o,d),n&&(h.uv=Jn.getInterpolatedAttribute(n,a,l,c,d,new Zt)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,d,new Zt)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Jn.getNormal(Yo,Zo,$o,u.normal),h.face=u,h.barycoord=d}return h}var va=class extends fi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=qe,h=qe,d,u){super(null,o,a,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=new Ms,xm=new Zt(.5,.5),Qo=new H,Qn=class{constructor(t=new qi,e=new qi,i=new qi,n=new qi,r=new qi,o=new qi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],M=r[13],v=r[14],b=r[15];if(n[0].setComponents(c-o,f-h,g-m,b-_).normalize(),n[1].setComponents(c+o,f+h,g+m,b+_).normalize(),n[2].setComponents(c+a,f+d,g+x,b+M).normalize(),n[3].setComponents(c-a,f-d,g-x,b-M).normalize(),i)n[4].setComponents(l,u,p,v).normalize(),n[5].setComponents(c-l,f-u,g-p,b-v).normalize();else if(n[4].setComponents(c-l,f-u,g-p,b-v).normalize(),e===Oi)n[5].setComponents(c+l,f+u,g+p,b+v).normalize();else if(e===Ys)n[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=xm.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Qo.x=n.normal.x>0?t.max.x:t.min.x,Qo.y=n.normal.y>0?t.max.y:t.min.y,Qo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new ye,Ma=class s{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Qn),i[n].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Qn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var kr=class extends Cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sa=new H,ba=new H,Xu=new ye,wr=new zr,ta=new Ms,Hc=new H,Yu=new H,Ea=class extends Xe{constructor(t=new ai,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Sa.fromBufferAttribute(e,n-1),ba.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Sa.distanceTo(ba);t.setAttribute("lineDistance",new ae(i,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(n),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Xu.copy(n).invert(),wr.copy(t.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),_=h.getX(x+1),M=ea(this,t,wr,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=ea(this,t,wr,l,x,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){let g=ea(this,t,wr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ea(this,t,wr,l,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ea(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Sa.fromBufferAttribute(a,n),ba.fromBufferAttribute(a,r),e.distanceSqToSegment(Sa,ba,Hc,Yu)>i)return;Hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Hc);if(!(c<t.near||c>t.far))return{distance:c,point:Yu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Hr=class extends fi{constructor(t=[],e=Ts,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends fi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends fi{constructor(t,e,i=Yi,n,r,o,a=qe,l=qe,c,h=Rn,d=1){if(h!==Rn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Pn{constructor(t,e=Yi,i=Ts,n,r,o=qe,a=qe,l,c=Rn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ie=class s extends ai{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function m(x,p,g,_,M,v,b,E,y,S,P){let C=v/y,L=b/S,B=v/2,N=b/2,R=E/2,D=y+1,F=S+1,k=0,Y=0,V=new H;for(let K=0;K<F;K++){let j=K*L-N;for(let it=0;it<D;it++){let bt=it*C-B;V[x]=bt*_,V[p]=j*M,V[g]=R,c.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[g]=E>0?1:-1,h.push(V.x,V.y,V.z),d.push(it/y),d.push(1-K/S),k+=1}}for(let K=0;K<S;K++)for(let j=0;j<y;j++){let it=u+j+D*K,bt=u+j+D*(K+1),$=u+(j+1)+D*(K+1),rt=u+(j+1)+D*K;l.push(it,bt,rt),l.push(bt,$,rt),Y+=6}a.addGroup(f,Y,P),f+=Y,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var In=class s extends ai{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class s extends ai{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],p=i/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function _(){let v=new H,b=new H,E=0,y=(e-t)/i;for(let S=0;S<=r;S++){let P=[],C=S/r,L=C*(e-t)+t;for(let B=0;B<=n;B++){let N=B/n,R=N*l+a,D=Math.sin(R),F=Math.cos(R);b.x=L*D,b.y=-C*i+p,b.z=L*F,d.push(b.x,b.y,b.z),v.set(D,y,F).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-C),P.push(m++)}x.push(P)}for(let S=0;S<n;S++)for(let P=0;P<r;P++){let C=x[P][S],L=x[P+1][S],B=x[P+1][S+1],N=x[P][S+1];(t>0||P!==0)&&(h.push(C,L,N),E+=3),(e>0||P!==r-1)&&(h.push(L,B,N),E+=3)}c.addGroup(g,E,0),g+=E}function M(v){let b=m,E=new Zt,y=new H,S=0,P=v===!0?t:e,C=v===!0?1:-1;for(let B=1;B<=n;B++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let B=0;B<=n;B++){let R=B/n*l+a,D=Math.cos(R),F=Math.sin(R);y.x=P*F,y.y=p*C,y.z=P*D,d.push(y.x,y.y,y.z),u.push(0,C,0),E.x=D*.5+.5,E.y=F*.5*C+.5,f.push(E.x,E.y),m++}for(let B=0;B<n;B++){let N=b+B,R=L+B;v===!0?h.push(R,R+1,N):h.push(R+1,R,N),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},js=class s extends De{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wa=class s extends ai{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new H,v=new H,b=new H;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],v),f(e[E+2],b),l(M,v,b,_)}function l(_,M,v,b){let E=b+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let P=_.clone().lerp(v,S/E),C=M.clone().lerp(v,S/E),L=E-S;for(let B=0;B<=L;B++)B===0&&S===E?y[S][B]=P:y[S][B]=P.clone().lerp(C,B/L)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){let C=Math.floor(P/2);P%2===0?(u(y[S][C+1]),u(y[S+1][C]),u(y[S][C])):(u(y[S][C+1]),u(y[S+1][C+1]),u(y[S+1][C]))}}function c(_){let M=new H;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new H;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=p(_)/2/Math.PI+.5,b=g(_)/Math.PI+.5;o.push(v,1-b)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],b=o[_+4],E=Math.max(M,v,b),y=Math.min(M,v,b);E>.9&&y<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let _=new H,M=new H,v=new H,b=new H,E=new Zt,y=new Zt,S=new Zt;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),E.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),b.copy(_).add(M).add(v).divideScalar(3);let L=p(b);x(E,C+0,_,L),x(y,C+2,M,L),x(S,C+4,v,L)}}function x(_,M,v,b){b<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Wr=class s extends wa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Je=class s extends ai{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*u-o;for(let M=0;M<c;M++){let v=M*d-r;m.push(v,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,v=_+c*(g+1),b=_+1+c*(g+1),E=_+1+c*g;f.push(M,v,E),f.push(v,b,E)}this.setIndex(f),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},on=class s extends ai{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new H,m=new Zt;for(let x=0;x<=n;x++){for(let p=0;p<=i;p++){let g=r+p/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<n;x++){let p=x*(i+1);for(let g=0;g<i;g++){let _=g+p,M=_,v=_+i+1,b=_+i+2,E=_+1;a.push(M,v,E),a.push(v,b,E)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var li=class s extends ai{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new H,u=new H,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let _=[],M=g/i,v=o+M*a,b=t*Math.cos(v),E=Math.sqrt(t*t-b*b),y=0;g===0&&o===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let P=S/e,C=n+P*r;d.x=-E*Math.cos(C),d.y=b,d.z=E*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(P+y,1-M),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let M=h[g][_+1],v=h[g][_],b=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&f.push(M,v,E),(g!==i-1||l<Math.PI)&&f.push(v,b,E)}this.setIndex(f),this.setAttribute("position",new ae(m,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ss=class s extends ai{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new H,f=new H,m=new H;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let g=0;g<=n;g++){let _=g/n*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){let g=(n+1)*x+p-1,_=(n+1)*(x-1)+p-1,M=(n+1)*(x-1)+p,v=(n+1)*x+p;l.push(g,_,v),l.push(_,M,v)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Rs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Zu(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Zu(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=Rs(s[e]);for(let n in i)t[n]=i[n]}return t}function Zu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _m(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Th(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Hd={clone:Rs,merge:ci},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new H().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ta=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Aa=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ts=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends ts{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-i;break;case Yc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,l=2*i-e;break;case Yc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,M=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+_*o[c+b]+M*o[l+b]+v*o[d+b];return r}},Pa=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ia=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},La=class extends ts{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(n-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*u+m*2,_=d[g],M=d[g+1],v=t*u+m*2,b=h[v],E=h[v+1],y=Sm(i,e,_,b,n);r[m]=Gd(y,x,M,E,p)}return r}};function Gd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Mm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Sm(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Gd(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Mm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ia(t.settings)&&(i.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new La(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ia(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ia(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Up(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ia(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $u(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Ku(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=ga;var es=class extends Ai{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Cr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Na.prototype.ValueTypeName="color";var Ba=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Ba.prototype.ValueTypeName="number";var Da=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ai{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Cr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Ai{constructor(t,e,i,n){super(t,e,i,n)}};Fa.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new Oa,Ua=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends Qs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new ye,Ju=new H,ju=new H,Yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new H,sa=new gi,en=new H,Zr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,sa,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,en.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(na,sa,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,en.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Kn=new H,Qu=new Zt,td=new Zt,oi=class extends Zr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,td),e.subVectors(td,Qu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zc=class extends Yr{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}},bs=class extends Qs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$r=class extends Zr{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$c=class extends Yr{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new $c}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Ws=1,er=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new oi(Vs,Ws,t,e);n.layers=this.layers,this.add(n);let r=new oi(Vs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new oi(Vs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new oi(Vs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new oi(Vs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new oi(Vs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},za=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",bm=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Em="[^"+Ah.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Tm=/(WCOD+)?/.source.replace("WCOD",Em),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Cm=new RegExp("^"+wm+Tm+Am+Rm+"$"),Pm=["material","materials","bones","map"],Kc=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(t){let e=Cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Pm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Kc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VS=new Float32Array(1);var Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var ed=new H,ra,Vc,ir=class extends Xe{constructor(t=new H(0,0,1),e=new H(0,0,0),i=1,n=16776960,r=i*.2,o=r*.2){super(),this.type="ArrowHelper",ra===void 0&&(ra=new ai,ra.setAttribute("position",new ae([0,0,0,0,1,0],3)),Vc=new js(.5,1,5,1),Vc.translate(0,-.5,0)),this.position.copy(e),this.line=new Ea(ra,new kr({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ct(Vc,new ce({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{ed.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(ed,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function Ch(s,t,e,i){let n=Im(i);switch(e){case mh:return s*t;case xh:return s*t/n.components*n.byteLength;case Ya:return s*t/n.components*n.byteLength;case ss:return s*t*2/n.components*n.byteLength;case Za:return s*t*2/n.components*n.byteLength;case gh:return s*t*3/n.components*n.byteLength;case Ki:return s*t*4/n.components*n.byteLength;case $a:return s*t*4/n.components*n.byteLength;case Qr:case to:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case eo:case io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:case Qa:return Math.max(s,16)*Math.max(t,8)/4;case Ka:case ja:return Math.max(s,8)*Math.max(t,8)/2;case tl:case el:case nl:case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case il:case no:case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case vl:case Ml:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bl:case El:return Math.ceil(s/4)*Math.ceil(t/4)*8;case so:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(s){switch(s){case xi:case uh:return{byteLength:1,components:1};case or:case dh:case $i:return{byteLength:2,components:1};case qa:case Xa:return{byteLength:2,components:4};case Yi:case Wa:case Zi:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function df(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nm(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,L0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ox=`#define TOON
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
}`,ax=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Bm,alphahash_pars_fragment:Dm,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Um,alphatest_pars_fragment:zm,aomap_fragment:km,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:i0,common:n0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:f0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:w0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:x0,fog_fragment:_0,fog_pars_fragment:y0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:E0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:N0,lights_fragment_end:B0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:z0,map_fragment:k0,map_pars_fragment:H0,map_particle_fragment:G0,map_particle_pars_fragment:V0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:q0,morphinstance_vertex:X0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:J0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:vg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:Eg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Ng,background_frag:Bg,backgroundCube_vert:Dg,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Ug,depth_vert:zg,depth_frag:kg,distance_vert:Hg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:qg,linedashed_frag:Xg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:$g,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:ix,meshphysical_vert:nx,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:ax,points_frag:lx,shadow_vert:cx,shadow_frag:hx,sprite_vert:ux,sprite_frag:dx},Mt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},hn={basic:{uniforms:ci([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ci([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ci([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ci([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ci([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ci([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ci([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ci([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ci([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ci([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ci([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:ci([Mt.common,Mt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:ci([Mt.lights,Mt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};hn.physical={uniforms:ci([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Al={r:0,b:0,g:0},fx=new ye,ff=new Gt;ff.set(-1,0,0,0,1,0,0,0,1);function px(s,t,e,i,n,r){let o=new Bt(0),a=n===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(_){let M=!1,v=f(_);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new ct(new ie(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Rs(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=te.getTransfer(v.colorSpace)!==ue,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ct(new Je(2,2),new an({name:"BackgroundMaterial",uniforms:Rs(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,M){_.getRGB(Al,Th(s)),e.buffers.color.setClear(Al.r,Al.g,Al.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:x,dispose:g}}function mx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(L,B,N,R,D){let F=!1,k=d(L,R,N,B);r!==k&&(r=k,c(r.object)),F=f(L,R,N,D),F&&m(L,R,N,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(L,B,N,R),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,B,N,R){let D=R.wireframe===!0,F=i[B.id];F===void 0&&(F={},i[B.id]=F);let k=L.isInstancedMesh===!0?L.id:0,Y=F[k];Y===void 0&&(Y={},F[k]=Y);let V=Y[N.id];V===void 0&&(V={},Y[N.id]=V);let K=V[D];return K===void 0&&(K=u(l()),V[D]=K),K}function u(L){let B=[],N=[],R=[];for(let D=0;D<e;D++)B[D]=0,N[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,B,N,R){let D=r.attributes,F=B.attributes,k=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let j=D[V],it=F[V];if(it===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),j===void 0||j.attribute!==it||it&&j.data!==it.data)return!0;k++}return r.attributesNum!==k||r.index!==R}function m(L,B,N,R){let D={},F=B.attributes,k=0,Y=N.getAttributes();for(let V in Y)if(Y[V].location>=0){let j=F[V];j===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let it={};it.attribute=j,j&&j.data&&(it.data=j.data),D[V]=it,k++}r.attributes=D,r.attributesNum=k,r.index=R}function x(){let L=r.newAttributes;for(let B=0,N=L.length;B<N;B++)L[B]=0}function p(L){g(L,0)}function g(L,B){let N=r.newAttributes,R=r.enabledAttributes,D=r.attributeDivisors;N[L]=1,R[L]===0&&(s.enableVertexAttribArray(L),R[L]=1),D[L]!==B&&(s.vertexAttribDivisor(L,B),D[L]=B)}function _(){let L=r.newAttributes,B=r.enabledAttributes;for(let N=0,R=B.length;N<R;N++)B[N]!==L[N]&&(s.disableVertexAttribArray(N),B[N]=0)}function M(L,B,N,R,D,F,k){k===!0?s.vertexAttribIPointer(L,B,N,D,F):s.vertexAttribPointer(L,B,N,R,D,F)}function v(L,B,N,R){x();let D=R.attributes,F=N.getAttributes(),k=B.defaultAttributeValues;for(let Y in F){let V=F[Y];if(V.location>=0){let K=D[Y];if(K===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let j=K.normalized,it=K.itemSize,bt=t.get(K);if(bt===void 0)continue;let $=bt.buffer,rt=bt.type,yt=bt.bytesPerElement,Ct=rt===s.INT||rt===s.UNSIGNED_INT||K.gpuType===Wa;if(K.isInterleavedBufferAttribute){let pt=K.data,kt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,fe=K.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let It=0;It<V.locationSize;It++)g(V.location+It,pt.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let It=0;It<V.locationSize;It++)p(V.location+It);s.bindBuffer(s.ARRAY_BUFFER,$);for(let It=0;It<V.locationSize;It++)M(V.location+It,it/V.locationSize,rt,j,kt*yt,(fe+it/V.locationSize*It)*yt,Ct)}else{if(K.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)g(V.location+pt,K.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pt=0;pt<V.locationSize;pt++)p(V.location+pt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let pt=0;pt<V.locationSize;pt++)M(V.location+pt,it/V.locationSize,rt,j,it*yt,it/V.locationSize*pt*yt,Ct)}}else if(k!==void 0){let j=k[Y];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(V.location,j);break;case 3:s.vertexAttrib3fv(V.location,j);break;case 4:s.vertexAttrib4fv(V.location,j);break;default:s.vertexAttrib1fv(V.location,j)}}}}_()}function b(){P();for(let L in i){let B=i[L];for(let N in B){let R=B[N];for(let D in R){let F=R[D];for(let k in F)h(F[k].object),delete F[k];delete R[D]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let N in B){let R=B[N];for(let D in R){let F=R[D];for(let k in F)h(F[k].object),delete F[k];delete R[D]}}delete i[L.id]}function y(L){for(let B in i){let N=i[B];for(let R in N){let D=N[R];if(D[L.id]===void 0)continue;let F=D[L.id];for(let k in F)h(F[k].object),delete F[k];delete D[L.id]}}}function S(L){for(let B in i){let N=i[B],R=L.isInstancedMesh===!0?L.id:0,D=N[R];if(D!==void 0){for(let F in D){let k=D[F];for(let Y in k)h(k[Y].object),delete k[Y];delete D[F]}delete N[R],Object.keys(N).length===0&&delete i[B]}}}function P(){C(),o=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function gx(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(y){return!(y!==Ki&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==xi&&y!==Zi&&!S&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:E}}function _x(s){let t=this,e=null,i=0,n=!1,r=!1,o=new qi,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,M=_*4,v=g.clippingState||null;l.value=v,v=h(m,u,M,f);for(let b=0;b!==M;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(d[M]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ao=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Hr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ie(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Es});r.uniforms.tEquirect.value=e;let o=new ct(n,r),a=e.minFilter;return e.minFilter===Ln&&(e.minFilter=di),new er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Wd=256,yx=3,vx=20,pf=256,mf=16,Mx=3,Sx=new H,bx=new Bt,Cl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new ct(new ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Sx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(bx));let p=new er(i,n,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wd,Eh(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===rr?this._setSize(t.image.length===0?Wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qd(t,!1,!1),i=Math.log2(t)-yx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ex(),this._integrationMaterial=wx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mf);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Mx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(pf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function qd(s,t,e){return new ao(s,{minFilter:Ln,generateMipmaps:t,type:$i,colorSpace:Pr,depthBuffer:e})}function lo(s,t,e){return new an({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:je,blending:Es,depthTest:!1,depthWrite:!1})}function Ex(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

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
	`)}function wx(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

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
	`)}function Tx(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vx}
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
	`)}function Xd(){return lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ax(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ha||f===Ga)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new ao(m.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ha||f===Ga,x=f===Ts||f===rr;if(m||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Cl(s)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Cl(s)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Ha?u.mapping=Ts:f===Ga&&(u.mapping=rr),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Rx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Tr("WebGLRenderer: "+i+" extension not supported."),n}}}function Cx(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?Ur:Or,v=new M(Math.ceil(_/3)*6,1),b=v.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,P=0;S<_;S+=3){let C=y[S+0],L=y[S+1],B=y[S+2];b[P++]=C,b[P++]=L,b[P++]=L,b[P++]=B,b[P++]=B,b[P++]=C}}else{g=p.version;for(let y=0,S=0;y<_;y+=3){let P=y+0,C=y+1,L=y+2;b[S++]=P,b[S++]=C,b[S++]=C,b[S++]=L,b[S++]=L,b[S++]=P}}v.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,v)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in n){let x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Px(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ix(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Lx(s,t,e){let i=new WeakMap,n=new Te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*d),y=new Nr(E,v,b,d);y.type=Zi,y.needsUpdate=!0;let S=M*4;for(let C=0;C<d;C++){let L=p[C],B=g[C],N=_[C],R=v*b*4*C;for(let D=0;D<L.count;D++){let F=D*S;f===!0&&(n.fromBufferAttribute(L,D),E[R+F+0]=n.x,E[R+F+1]=n.y,E[R+F+2]=n.z,E[R+F+3]=0),m===!0&&(n.fromBufferAttribute(B,D),E[R+F+4]=n.x,E[R+F+5]=n.y,E[R+F+6]=n.z,E[R+F+7]=0),x===!0&&(n.fromBufferAttribute(N,D),E[R+F+8]=n.x,E[R+F+9]=n.y,E[R+F+10]=n.z,E[R+F+11]=N.itemSize===4?n.w:1)}}u={count:d,texture:y,size:new Zt(v,b)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Nx(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Bx={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[Jr]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[ah]:"CUSTOM_TONE_MAPPING"};function Dx(s,t,e,i,n,r){let o=new wi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ai;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let d=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,d),f=new $r(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,M=[],v=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let y=0;y<M.length;y++){let S=M[y];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let E=o.width,y=o.height;M.length>0&&a===null&&(a=new wi(E,y,{type:$i,depthBuffer:!1,stencilBuffer:!1}),l=new wi(E,y,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Pn(E,y),r===!0&&(c.format=Nn,c.type=As)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){let C=M[P];C.setSize&&C.setSize(E,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===ln&&M.length===0)return!1;if(_=E,E!==null){let y=E.width,S=E.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ln,!0},this.hasRenderPass=function(){return v},this.end=function(b,E){b.toneMapping=g,p=!0;let y=o,S=a;for(let P=0;P<M.length;P++){let C=M[P];C.enabled!==!1&&(C.render(b,S,y,E),C.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},te.getTransfer(m)===ue&&(d.defines.SRGB_TRANSFER="");let P=Bx[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(_),b.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var gf=new fi,xf=new Pn(1,1),_f=new Gr(1),yf=new Nr,vf=new ya,Mf=new Hr,Zd=[],$d=[],Kd=new Float32Array(16),Jd=new Float32Array(9),jd=new Float32Array(4);function cr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Zd[n];if(r===void 0&&(r=new Float32Array(n),Zd[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Il(s,t){let e=$d[t];e===void 0&&(e=new Int32Array(t),$d[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function kx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;jd.set(i),s.uniformMatrix2fv(this.addr,!1,jd),ke(e,i)}}function Hx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Jd.set(i),s.uniformMatrix3fv(this.addr,!1,Jd),ke(e,i)}}function Gx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Kd.set(i),s.uniformMatrix4fv(this.addr,!1,Kd),ke(e,i)}}function Vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function Yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function Ll(s){return s.version===0&&(s.compareFunction=vh,s.needsUpdate=!0),s}function Jx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ll(xf):r=gf,e.setTexture2D(t||r,n)}function jx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||vf,n)}function Qx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ll(_f):r=Mf,e.setTextureCube(t||r,n)}function t_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||yf,n)}function e_(s){switch(s){case 5126:return Fx;case 35664:return Ox;case 35665:return Ux;case 35666:return zx;case 35674:return kx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return Yx;case 36294:return Zx;case 36295:return $x;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(s,t){s.uniform1fv(this.addr,t)}function n_(s,t){let e=cr(t,this.size,2);s.uniform2fv(this.addr,e)}function s_(s,t){let e=cr(t,this.size,3);s.uniform3fv(this.addr,e)}function r_(s,t){let e=cr(t,this.size,4);s.uniform4fv(this.addr,e)}function o_(s,t){let e=cr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function a_(s,t){let e=cr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function l_(s,t){let e=cr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function c_(s,t){s.uniform1iv(this.addr,t)}function h_(s,t){s.uniform2iv(this.addr,t)}function u_(s,t){s.uniform3iv(this.addr,t)}function d_(s,t){s.uniform4iv(this.addr,t)}function f_(s,t){s.uniform1uiv(this.addr,t)}function p_(s,t){s.uniform2uiv(this.addr,t)}function m_(s,t){s.uniform3uiv(this.addr,t)}function g_(s,t){s.uniform4uiv(this.addr,t)}function x_(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ll(xf):o=gf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function __(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||vf,r[o])}function y_(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ll(_f):o=Mf;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function v_(s,t,e){let i=this.cache,n=t.length,r=Il(e,n);ze(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||yf,r[o])}function M_(s){switch(s){case 5126:return i_;case 35664:return n_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}var Lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},Nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M_(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Qd(s,t){s.seq.push(t),s.map[t.id]=t}function S_(s,t,e){let i=s.name,n=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Qd(e,c===void 0?new Lh(a,s,t):new Nh(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Bh(a),Qd(e,d)),e=d}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);S_(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function tf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var b_=37297,E_=0;function w_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ef=new Gt;function T_(s){te._getMatrix(ef,te.workingColorSpace,s);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Ir:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w_(s.getShaderSource(t),a)}else return r}function A_(s,t){let e=T_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R_={[sh]:"Linear",[rh]:"Reinhard",[oh]:"Cineon",[Jr]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[ah]:"Custom"};function C_(s,t){let e=R_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new H;function P_(){te.getLuminanceCoefficients(Rl);let s=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function L_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function oo(s){return s!==""}function sf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace(B_,D_)}function D_(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(s){return s.replace(F_,O_)}function O_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function af(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var U_={[Kr]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function z_(s){return U_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k_={[rr]:"ENVMAP_MODE_REFRACTION"};function H_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G_={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function V_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":G_[s.combine]||"ENVMAP_BLENDING_NONE"}function W_(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),d=V_(e),u=I_(e),f=L_(r),m=n.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(x=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ln?"#define TONE_MAPPING":"",e.toneMapping!==ln?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ln?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,A_("linearToOutputTexel",e.outputColorSpace),P_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=Dh(o),o=sf(o,e),o=rf(o,e),a=Dh(a),a=sf(a,e),a=rf(a,e),o=of(o),a=of(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+o,M=g+p+a,v=tf(n,n.VERTEX_SHADER,_),b=tf(n,n.FRAGMENT_SHADER,M);n.attachShader(m,v),n.attachShader(m,b),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function E(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",B=n.getShaderInfoLog(v)||"",N=n.getShaderInfoLog(b)||"",R=L.trim(),D=B.trim(),F=N.trim(),k=!0,Y=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,v,b);else{let V=nf(n,v,"vertex"),K=nf(n,b,"fragment");Ht("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+V+`
`+K)}else R!==""?zt("WebGLProgram: Program Info Log:",R):(D===""||F==="")&&(Y=!1);Y&&(C.diagnostics={runnable:k,programLog:R,vertexShader:{log:D,prefix:x},fragmentShader:{log:F,prefix:p}})}n.deleteShader(v),n.deleteShader(b),y=new lr(n,m),S=N_(n,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(m,b_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var q_=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oh(t),e.set(t,i)),i}},Oh=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function X_(s){return s===ss||s===no||s===so}function Y_(s,t,e,i,n,r){let o=new Br,a=new Fh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,P,C,L,B){let N=C.fog,R=L.geometry,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||D,F),Y=u[y.type],V=i.precision;y.precision!==null&&(V=i.getMaxPrecision(y.precision),V!==y.precision&&zt("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=K!==void 0?K.length:0,it=0;R.morphAttributes.position!==void 0&&(it=1),R.morphAttributes.normal!==void 0&&(it=2),R.morphAttributes.color!==void 0&&(it=3);let bt,$,rt,yt;if(Y){let vt=hn[Y];bt=vt.vertexShader,$=vt.fragmentShader}else{bt=y.vertexShader,$=y.fragmentShader;let vt=a.getVertexShaderStage(y),me=a.getFragmentShaderStage(y);a.update(y,vt,me),rt=vt.id,yt=me.id}let Ct=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),kt=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,It=!!y.map,re=!!y.matcap,Ot=!!k,Ft=Ot&&k.isPMREMTexture===!0,pe=!!y.aoMap,ve=!!y.lightMap,Oe=!!y.bumpMap&&y.wireframe===!1,Lt=!!y.normalMap,$e=!!y.displacementMap,Le=!!y.emissiveMap,Si=!!y.metalnessMap,Li=!!y.roughnessMap,Ni=y.anisotropy>0,G=y.clearcoat>0,Bi=y.diffuseRoughness>0,Ee=y.dispersion>0,we=y.retroreflectivity>0,_t=y.iridescence>0,Ue=y.sheen>0,Ut=y.transmission>0,Wt=Ni&&!!y.anisotropyMap,I=G&&!!y.clearcoatMap,w=G&&!!y.clearcoatNormalMap,q=G&&!!y.clearcoatRoughnessMap,st=Bi&&!!y.diffuseRoughnessMap,nt=_t&&!!y.iridescenceMap,ht=_t&&!!y.iridescenceThicknessMap,gt=Ue&&!!y.sheenColorMap,Q=Ue&&!!y.sheenRoughnessMap,tt=!!y.specularMap,dt=!!y.specularColorMap,O=!!y.specularIntensityMap,et=Ut&&!!y.transmissionMap,J=Ut&&!!y.thicknessMap,ft=!!y.gradientMap,lt=!!y.alphaMap,ut=y.alphaTest>0,Pt=!!y.alphaHash,Kt=!!y.extensions,ot=ln;y.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ot=s.toneMapping);let Nt=Ft?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Yt={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:bt,fragmentShader:$,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:kt,instancingColor:kt&&L.instanceColor!==null,instancingMorph:kt&&L.morphTexture!==null,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:re,envMap:Ot,envMapMode:Ot&&k.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Nt.length-1:null,envMapSize:Ft?Nt[0].width:null,aoMap:pe,lightMap:ve,bumpMap:Oe,normalMap:Lt,displacementMap:$e,emissiveMap:Le,normalMapObjectSpace:Lt&&y.normalMapType===Td,normalMapTangentSpace:Lt&&y.normalMapType===Tl,packedNormalMap:Lt&&y.normalMapType===Tl&&X_(y.normalMap.format),metalnessMap:Si,roughnessMap:Li,anisotropy:Ni,anisotropyMap:Wt,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Bi,diffuseRoughnessMap:st,dispersion:Ee,retroreflection:we,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:ht,sheen:Ue,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:dt,specularIntensityMap:O,transmission:Ut,transmissionMap:et,thicknessMap:J,gradientMap:ft,opaque:y.transparent===!1&&y.blending===sr&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:Pt,combine:y.combine,mapUv:It&&f(y.map.channel),aoMapUv:pe&&f(y.aoMap.channel),lightMapUv:ve&&f(y.lightMap.channel),bumpMapUv:Oe&&f(y.bumpMap.channel),normalMapUv:Lt&&f(y.normalMap.channel),displacementMapUv:$e&&f(y.displacementMap.channel),emissiveMapUv:Le&&f(y.emissiveMap.channel),metalnessMapUv:Si&&f(y.metalnessMap.channel),roughnessMapUv:Li&&f(y.roughnessMap.channel),anisotropyMapUv:Wt&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:tt&&f(y.specularMap.channel),specularColorMapUv:dt&&f(y.specularColorMap.channel),specularIntensityMapUv:O&&f(y.specularIntensityMap.channel),transmissionMapUv:et&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:lt&&f(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Lt||Ni),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(It||lt),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&Lt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:it,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:Le&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ae,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(p(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=u[y.type],P;if(S){let C=hn[S];P=Hd.clone(C.uniforms)}else P=y.uniforms;return P}function M(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new W_(s,S,y,n),c.push(P),h.set(S,P)),P}function v(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function Z_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function $_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function lf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,p,g){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function l(u,f,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let M=a(u,f,m,x,p,g);m.transmission>0?i.push(M):m.transparent===!0?n.push(M):e.push(M)}function c(u,f,m,x,p,g){let _=a(u,f,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||$_),i.length>1&&i.sort(f||lf),n.length>1&&n.sort(f||lf)}function d(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function K_(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new cf,s.set(i,[o])):n>=r.length?(o=new cf,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function J_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Bt};break;case"SpotLight":e={position:new H,direction:new H,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function j_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Q_=0;function ty(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ey(s){let t=new J_,e=j_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let n=new H,r=new ye,o=new ye;function a(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,_=0,M=0,v=0,b=0,E=0,y=0,S=0,P=0,C=0;c.sort(ty);for(let B=0,N=c.length;B<N;B++){let R=c[B],D=R.color,F=R.intensity,k=R.distance,Y=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ss?Y=R.shadow.map.texture:Y=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*F,d+=D.g*F,u+=D.b*F;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],F);C++}else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,j=e.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=Y;let it=K.getViewportCount();for(let bt=0;bt<it;bt++)i.sunShadowMatrix[x+bt]=K.getMatrix(bt),i.sunShadowCascade[x+bt]=K._cascadeData[bt];x+=it,m++}i.sun[f]=V,f++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,j=e.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=R.shadow.matrix,b++}i.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(D).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[_]=V;let K=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,K.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[_]=K.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=Y,y++}_++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(D).multiplyScalar(F),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=V,M++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let K=R.shadow,j=e.get(R);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(F),V.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[v]=V,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==M||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==E||L.numSpotShadows!==y||L.numSpotMaps!==S||L.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=M,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=E,L.numSpotShadows=y,L.numSpotMaps=S,L.numLightProbes=C,i.version=Q_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),u++}else if(v.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function hf(s){let t=new ey(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function iy(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new hf(s),t.set(n,[a])):r>=o.length?(a=new hf(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`,ry=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],oy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],uf=new ye,ro=new H,Ih=new H;function ay(s,t,e){let i=new Qn,n=new Zt,r=new Zt,o=new Te,a=new Aa,l=new Ra,c={},h=e.maxTextureSize,d={[ns]:je,[je]:ns,[Ae]:Ae},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:ny,fragmentShader:sy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ai;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(E,y,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===ka&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Es),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(D=>D.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,D=E.length;R<D;R++){let F=E[R],k=F.shadow;if(k===void 0){zt("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let Y=k.getFrameExtents();n.multiply(Y),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Y.x),n.x=r.x*Y.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Y.y),n.y=r.y*Y.y,k.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===nr){if(F.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new wi(n.x,n.y,{format:ss,type:$i,minFilter:di,magFilter:di,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new Pn(n.x,n.y,Zi),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=Rn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=qe,k.map.depthTexture.magFilter=qe}else F.isPointLight?(k.map=new ao(n.x),k.map.depthTexture=new Gr(n.x,Yi)):(k.map=new wi(n.x,n.y),k.map.depthTexture=new Pn(n.x,n.y,Yi)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=Rn,this.type===Kr?(k.map.depthTexture.compareFunction=V?yh:_h,k.map.depthTexture.minFilter=di,k.map.depthTexture.magFilter=di):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=qe,k.map.depthTexture.magFilter=qe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,S);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let it=0;it<K;it++){let bt=k.getCamera(it);if(F.isPointLight){let $=k.camera,rt=k.matrix,yt=F.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),ro.setFromMatrixPosition(F.matrixWorld),$.position.copy(ro),Ih.copy($.position),Ih.add(ry[it]),$.up.copy(oy[it]),$.lookAt(Ih),$.updateMatrixWorld(),rt.makeTranslation(-ro.x,-ro.y,-ro.z),uf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(uf,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,it),s.clear();else{it===0&&(s.setRenderTarget(k.map),s.clear());let $=k.getViewport(it);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(o)}i=k.getFrustum(it),v(y,S,bt,F,j,this.type)}k.isPointLightShadow!==!0&&this.type===nr&&_(k,S),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(P,C,L)};function _(E,y){let S=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new wi(n.x,n.y,{format:ss,type:$i}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(y,null,S,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(y,null,S,f,x,null)}function M(E,y,S,P){let C=null,L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=C.uuid,N=y.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let D=R[N];D===void 0&&(D=C.clone(),R[N]=D,y.addEventListener("dispose",b)),C=D}if(C.visible=y.visible,C.wireframe=y.wireframe,P===nr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=s.properties.get(C);B.light=S}return C}function v(E,y,S,P,C,L){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===nr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let R=t.update(E),D=E.material;if(Array.isArray(D)){let F=R.groups;for(let k=0,Y=F.length;k<Y;k++){let V=F[k],K=D[V.materialIndex];if(K&&K.visible){let j=M(E,K,P,L);E.onBeforeShadow(s,E,y,S,R,j,V),s.renderBufferDirect(S,null,R,j,E,V),E.onAfterShadow(s,E,y,S,R,j,V)}}}else if(D.visible){let F=M(E,D,P,L);E.onBeforeShadow(s,E,y,S,R,F,null),s.renderBufferDirect(S,null,R,F,E,null),E.onAfterShadow(s,E,y,S,R,F,null)}}let N=E.children;for(let R=0,D=N.length;R<D;R++)v(N[R],y,S,P,C,L)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function ly(s,t){function e(){let O=!1,et=new Te,J=null,ft=new Te(0,0,0,0);return{setMask:function(lt){J!==lt&&!O&&(s.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){O=lt},setClear:function(lt,ut,Pt,Kt,ot){ot===!0&&(lt*=Kt,ut*=Kt,Pt*=Kt),et.set(lt,ut,Pt,Kt),ft.equals(et)===!1&&(s.clearColor(lt,ut,Pt,Kt),ft.copy(et))},reset:function(){O=!1,J=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,et=!1,J=null,ft=null,lt=null;return{setReversed:function(ut){if(et!==ut){let Pt=t.get("EXT_clip_control");ut?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let Kt=lt;lt=null,this.setClear(Kt)}},getReversed:function(){return et},setTest:function(ut){ut?pt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(ut){J!==ut&&!O&&(s.depthMask(ut),J=ut)},setFunc:function(ut){if(et&&(ut=Od[ut]),ft!==ut){switch(ut){case la:s.depthFunc(s.NEVER);break;case ca:s.depthFunc(s.ALWAYS);break;case ha:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case ua:s.depthFunc(s.EQUAL);break;case da:s.depthFunc(s.GEQUAL);break;case fa:s.depthFunc(s.GREATER);break;case pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ut}},setLocked:function(ut){O=ut},setClear:function(ut){lt!==ut&&(lt=ut,et&&(ut=1-ut),s.clearDepth(ut))},reset:function(){O=!1,J=null,ft=null,lt=null,et=!1}}}function n(){let O=!1,et=null,J=null,ft=null,lt=null,ut=null,Pt=null,Kt=null,ot=null;return{setTest:function(Nt){O||(Nt?pt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Nt){et!==Nt&&!O&&(s.stencilMask(Nt),et=Nt)},setFunc:function(Nt,Yt,vt){(J!==Nt||ft!==Yt||lt!==vt)&&(s.stencilFunc(Nt,Yt,vt),J=Nt,ft=Yt,lt=vt)},setOp:function(Nt,Yt,vt){(ut!==Nt||Pt!==Yt||Kt!==vt)&&(s.stencilOp(Nt,Yt,vt),ut=Nt,Pt=Yt,Kt=vt)},setLocked:function(Nt){O=Nt},setClear:function(Nt){ot!==Nt&&(s.clearStencil(Nt),ot=Nt)},reset:function(){O=!1,et=null,J=null,ft=null,lt=null,ut=null,Pt=null,Kt=null,ot=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,v=null,b=null,E=null,y=null,S=new Bt(0,0,0),P=0,C=!1,L=null,B=null,N=null,R=null,D=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Y>=2);let K=null,j={},it=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),$=new Te().fromArray(it),rt=new Te().fromArray(bt);function yt(O,et,J,ft){let lt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(O,ut),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<J;Pt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(et+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ut}let Ct={};Ct[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(s.DEPTH_TEST),o.setFunc(Xs),Oe(!1),Lt(jc),pt(s.CULL_FACE),pe(Es);function pt(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function kt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function fe(O,et){return u[O]!==et?(s.bindFramebuffer(O,et),u[O]=et,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=et),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=et),!0):!1}function It(O,et){let J=m,ft=!1;if(O){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let lt=O.textures;if(J.length!==lt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Pt=lt.length;ut<Pt;ut++)J[ut]=s.COLOR_ATTACHMENT0+ut;J.length=lt.length,ft=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ft=!0);ft&&s.drawBuffers(J)}function re(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let Ot={[ws]:s.FUNC_ADD,[rd]:s.FUNC_SUBTRACT,[od]:s.FUNC_REVERSE_SUBTRACT};Ot[ad]=s.MIN,Ot[ld]=s.MAX;let Ft={[cd]:s.ZERO,[hd]:s.ONE,[ud]:s.SRC_COLOR,[eh]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[md]:s.DST_COLOR,[fd]:s.DST_ALPHA,[dd]:s.ONE_MINUS_SRC_COLOR,[ih]:s.ONE_MINUS_SRC_ALPHA,[gd]:s.ONE_MINUS_DST_COLOR,[pd]:s.ONE_MINUS_DST_ALPHA,[_d]:s.CONSTANT_COLOR,[yd]:s.ONE_MINUS_CONSTANT_COLOR,[vd]:s.CONSTANT_ALPHA,[Md]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(O,et,J,ft,lt,ut,Pt,Kt,ot,Nt){if(O===Es){p===!0&&(kt(s.BLEND),p=!1);return}if(p===!1&&(pt(s.BLEND),p=!0),O!==sd){if(O!==g||Nt!==C){if((_!==ws||b!==ws)&&(s.blendEquation(s.FUNC_ADD),_=ws,b=ws),Nt)switch(O){case sr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pi:s.blendFunc(s.ONE,s.ONE);break;case Qc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",O);break}else switch(O){case sr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",O);break}M=null,v=null,E=null,y=null,S.set(0,0,0),P=0,g=O,C=Nt}return}lt=lt||et,ut=ut||J,Pt=Pt||ft,(et!==_||lt!==b)&&(s.blendEquationSeparate(Ot[et],Ot[lt]),_=et,b=lt),(J!==M||ft!==v||ut!==E||Pt!==y)&&(s.blendFuncSeparate(Ft[J],Ft[ft],Ft[ut],Ft[Pt]),M=J,v=ft,E=ut,y=Pt),(Kt.equals(S)===!1||ot!==P)&&(s.blendColor(Kt.r,Kt.g,Kt.b,ot),S.copy(Kt),P=ot),g=O,C=!1}function ve(O,et){O.side===Ae?kt(s.CULL_FACE):pt(s.CULL_FACE);let J=O.side===je;et&&(J=!J),Oe(J),O.blending===sr&&O.transparent===!1?pe(Es):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ft=O.stencilWrite;a.setTest(ft),ft&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(O){L!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),L=O)}function Lt(O){O!==id?(pt(s.CULL_FACE),O!==B&&(O===jc?s.cullFace(s.BACK):O===nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),B=O}function $e(O){O!==N&&(k&&s.lineWidth(O),N=O)}function Le(O,et,J){O?(pt(s.POLYGON_OFFSET_FILL),(R!==et||D!==J)&&(R=et,D=J,o.getReversed()&&(et=-et,J=-J),s.polygonOffset(et,J))):kt(s.POLYGON_OFFSET_FILL)}function Si(O){O?pt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function Li(O){O===void 0&&(O=s.TEXTURE0+F-1),K!==O&&(s.activeTexture(O),K=O)}function Ni(O,et,J){J===void 0&&(K===null?J=s.TEXTURE0+F-1:J=K);let ft=j[J];ft===void 0&&(ft={type:void 0,texture:void 0},j[J]=ft),(ft.type!==O||ft.texture!==et)&&(K!==J&&(s.activeTexture(J),K=J),s.bindTexture(O,et||Ct[O]),ft.type=O,ft.texture=et)}function G(){let O=j[K];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Bi(){try{s.compressedTexImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function we(){try{s.texSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function _t(){try{s.texSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function Wt(){try{s.texStorage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function I(){try{s.texStorage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function w(){try{s.texImage2D(...arguments)}catch(O){Ht("WebGLState:",O)}}function q(){try{s.texImage3D(...arguments)}catch(O){Ht("WebGLState:",O)}}function st(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function nt(O,et){d[O]!==et&&(s.pixelStorei(O,et),d[O]=et)}function ht(O){$.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function gt(O){rt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function Q(O,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let ft=J.get(O);ft===void 0&&(ft=s.getUniformBlockIndex(et,O.name),s.uniformBlockBinding(et,ft,ft),J.set(O,ft))}function tt(O,et,J){let lt=c.get(et).get(O);l[lt]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,lt,J),l[lt]=J)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,j={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,v=null,b=null,E=null,y=null,S=new Bt(0,0,0),P=0,C=!1,L=null,B=null,N=null,R=null,D=null,$.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:kt,bindFramebuffer:fe,drawBuffers:It,useProgram:re,setBlending:pe,setMaterial:ve,setFlipSided:Oe,setCullFace:Lt,setLineWidth:$e,setPolygonOffset:Le,setScissorTest:Si,activeTexture:Li,bindTexture:Ni,unbindTexture:G,compressedTexImage2D:Bi,compressedTexImage3D:Ee,texImage2D:w,texImage3D:q,pixelStorei:nt,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Wt,texStorage3D:I,texSubImage2D:we,texSubImage3D:_t,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ut,scissor:ht,viewport:gt,reset:dt}}function cy(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):Lr("canvas")}function _(I,w,q){let st=1,nt=Wt(I);if((nt.width>q||nt.height>q)&&(st=q/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ht=Math.floor(st*nt.width),gt=Math.floor(st*nt.height);u===void 0&&(u=g(ht,gt));let Q=w?g(ht,gt):u;return Q.width=ht,Q.height=gt,Q.getContext("2d").drawImage(I,0,0,ht,gt),zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ht+"x"+gt+")."),Q}else return"data"in I&&zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(I,w,q,st,nt,ht=!1){if(I!==null){if(s[I]!==void 0)return s[I];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===s.RED&&(q===s.FLOAT&&(Q=s.R32F),q===s.HALF_FLOAT&&(Q=s.R16F),q===s.UNSIGNED_BYTE&&(Q=s.R8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),q===s.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.R8UI),q===s.UNSIGNED_SHORT&&(Q=s.R16UI),q===s.UNSIGNED_INT&&(Q=s.R32UI),q===s.BYTE&&(Q=s.R8I),q===s.SHORT&&(Q=s.R16I),q===s.INT&&(Q=s.R32I)),w===s.RG&&(q===s.FLOAT&&(Q=s.RG32F),q===s.HALF_FLOAT&&(Q=s.RG16F),q===s.UNSIGNED_BYTE&&(Q=s.RG8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),q===s.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RG8UI),q===s.UNSIGNED_SHORT&&(Q=s.RG16UI),q===s.UNSIGNED_INT&&(Q=s.RG32UI),q===s.BYTE&&(Q=s.RG8I),q===s.SHORT&&(Q=s.RG16I),q===s.INT&&(Q=s.RG32I)),w===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),q===s.UNSIGNED_INT&&(Q=s.RGB32UI),q===s.BYTE&&(Q=s.RGB8I),q===s.SHORT&&(Q=s.RGB16I),q===s.INT&&(Q=s.RGB32I)),w===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),q===s.UNSIGNED_INT&&(Q=s.RGBA32UI),q===s.BYTE&&(Q=s.RGBA8I),q===s.SHORT&&(Q=s.RGBA16I),q===s.INT&&(Q=s.RGBA32I)),w===s.RGB&&(q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),q===s.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),w===s.RGBA){let tt=ht?Ir:te.getTransfer(nt);q===s.FLOAT&&(Q=s.RGBA32F),q===s.HALF_FLOAT&&(Q=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Q=tt===ue?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),q===s.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(I,w){let q;return I?w===null||w===Yi||w===As?q=s.DEPTH24_STENCIL8:w===Zi?q=s.DEPTH32F_STENCIL8:w===or&&(q=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===As?q=s.DEPTH_COMPONENT24:w===Zi?q=s.DEPTH_COMPONENT32F:w===or&&(q=s.DEPTH_COMPONENT16),q}function S(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==qe&&I.minFilter!==di?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);i.get(I).__ref=w,m.add(w),x.register(I,w,w)}function C(I){let w=i.get(I).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function L(I){N(I.target)}function B(I){R(I.target)}function N(I){I.removeEventListener("dispose",L),C(I),F(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function R(I){I.removeEventListener("dispose",B),C(I),Y(I)}function D(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):N(w))}m.clear(),d.clear()}function F(I){let w=i.get(I);if(w.__webglInit===void 0)return;let q=I.source,st=f.get(q);if(st){let nt=st[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&k(I),Object.keys(st).length===0&&f.delete(q)}i.remove(I)}function k(I){let w=i.get(I);s.deleteTexture(w.__webglTexture);let q=I.source,st=f.get(q);delete st[w.__cacheKey],o.memory.textures--}function Y(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&N(q),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ht=0;ht<w.__webglFramebuffer[nt].length;ht++)s.deleteFramebuffer(w.__webglFramebuffer[nt][ht]);else s.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[nt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=I.textures;for(let nt=0,ht=st.length;nt<ht;nt++){let gt=i.get(st[nt]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(st[nt])}i.remove(I)}let V=0;function K(){V=0}function j(){return V}function it(I){V=I}function bt(){let I=V;return I>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,I}function $(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function rt(I,w){let q=i.get(I);if(I.isVideoTexture&&Ue(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let st=I.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(q,I,w);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+w)}function yt(I,w){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ve(q,I,w);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+w)}function Ct(I,w){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ve(q,I,w);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+w)}function pt(I,w){let q=i.get(I);if(I.version>0&&q.__version!==I.version){Oe(q,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+w)}let kt={[sn]:s.REPEAT,[Fi]:s.CLAMP_TO_EDGE,[ma]:s.MIRRORED_REPEAT},fe={[qe]:s.NEAREST,[Ed]:s.NEAREST_MIPMAP_NEAREST,[jr]:s.NEAREST_MIPMAP_LINEAR,[di]:s.LINEAR,[Va]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},It={[Rd]:s.NEVER,[vh]:s.ALWAYS,[Cd]:s.LESS,[_h]:s.LEQUAL,[Pd]:s.EQUAL,[yh]:s.GEQUAL,[Id]:s.GREATER,[Ld]:s.NOTEQUAL};function re(I,w){if(w.type===Zi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===di||w.magFilter===Va||w.magFilter===jr||w.magFilter===Ln||w.minFilter===di||w.minFilter===Va||w.minFilter===jr||w.minFilter===Ln)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,kt[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,kt[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,kt[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,fe[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,It[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==jr&&w.minFilter!==Ln||w.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ot(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),P(w));let st=w.source,nt=f.get(st);nt===void 0&&(nt={},f.set(st,nt));let ht=$(w);if(ht!==I.__cacheKey){nt[ht]===void 0&&(nt[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),nt[ht].usedTimes++;let gt=nt[I.__cacheKey];gt!==void 0&&(nt[I.__cacheKey].usedTimes--,gt.usedTimes===0&&k(w)),I.__cacheKey=ht,I.__webglTexture=nt[ht].texture}return q}function Ft(I,w,q){return Math.floor(Math.floor(I/q)/w)}function pe(I,w,q,st){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,q,st,w.data);else{ht.sort((O,et)=>O.start-et.start);let gt=0;for(let O=1;O<ht.length;O++){let et=ht[gt],J=ht[O],ft=et.start+et.count,lt=Ft(J.start,w.width,4),ut=Ft(et.start,w.width,4);J.start<=ft+1&&lt===ut&&Ft(J.start+J.count-1,w.width,4)===lt?et.count=Math.max(et.count,J.start+J.count-et.start):(++gt,ht[gt]=J)}ht.length=gt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let O=0,et=ht.length;O<et;O++){let J=ht[O],ft=Math.floor(J.start/4),lt=Math.ceil(J.count/4),ut=ft%w.width,Pt=Math.floor(ft/w.width),Kt=lt,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,ut,Pt,Kt,ot,q,st,w.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function ve(I,w,q){let st=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=s.TEXTURE_3D);let nt=Ot(I,w),ht=w.source;e.bindTexture(st,I.__webglTexture,s.TEXTURE0+q);let gt=i.get(ht);if(ht.version!==gt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ot=te.getPrimaries(te.workingColorSpace),Nt=w.colorSpace===Bn?null:te.getPrimaries(w.colorSpace),Yt=w.colorSpace===Bn||ot===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=_(w.image,!1,n.maxTextureSize);tt=Ut(w,tt);let dt=r.convert(w.format,w.colorSpace),O=r.convert(w.type),et=E(w.internalFormat,dt,O,w.normalized,w.colorSpace,w.isVideoTexture);re(st,w);let J,ft=w.mipmaps,lt=w.isVideoTexture!==!0,ut=gt.__version===void 0||nt===!0,Pt=ht.dataReady,Kt=S(w,tt);if(w.isDepthTexture)et=y(w.format===Nn,w.type),ut&&(lt?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,O,null));else if(w.isDataTexture)if(ft.length>0){lt&&ut&&e.texStorage2D(s.TEXTURE_2D,Kt,et,ft[0].width,ft[0].height);for(let ot=0,Nt=ft.length;ot<Nt;ot++)J=ft[ot],lt?Pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,dt,O,J.data):e.texImage2D(s.TEXTURE_2D,ot,et,J.width,J.height,0,dt,O,J.data);w.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(s.TEXTURE_2D,Kt,et,tt.width,tt.height),Pt&&pe(w,tt,dt,O)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,O,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,et,ft[0].width,ft[0].height,tt.depth);for(let ot=0,Nt=ft.length;ot<Nt;ot++)if(J=ft[ot],w.format!==Ki)if(dt!==null)if(lt){if(Pt)if(w.layerUpdates.size>0){let Yt=Ch(J.width,J.height,w.format,w.type);for(let vt of w.layerUpdates){let me=J.data.subarray(vt*Yt/J.data.BYTES_PER_ELEMENT,(vt+1)*Yt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,vt,J.width,J.height,1,dt,me)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,tt.depth,dt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,et,J.width,J.height,tt.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,tt.depth,dt,O,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,et,J.width,J.height,tt.depth,0,dt,O,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(s.TEXTURE_2D,Kt,et,ft[0].width,ft[0].height);for(let ot=0,Nt=ft.length;ot<Nt;ot++)J=ft[ot],w.format!==Ki?dt!==null?lt?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,et,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,dt,O,J.data):e.texImage2D(s.TEXTURE_2D,ot,et,J.width,J.height,0,dt,O,J.data)}else if(w.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,et,tt.width,tt.height,tt.depth),Pt)if(w.layerUpdates.size>0){let ot=Ch(tt.width,tt.height,w.format,w.type);for(let Nt of w.layerUpdates){let Yt=tt.data.subarray(Nt*ot/tt.data.BYTES_PER_ELEMENT,(Nt+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Nt,tt.width,tt.height,1,dt,O,Yt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,O,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,dt,O,tt.data);else if(w.isData3DTexture)lt?(ut&&e.texStorage3D(s.TEXTURE_3D,Kt,et,tt.width,tt.height,tt.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,O,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,dt,O,tt.data);else if(w.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(s.TEXTURE_2D,Kt,et,tt.width,tt.height);else{let ot=tt.width,Nt=tt.height;for(let Yt=0;Yt<Kt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,et,ot,Nt,0,dt,O,null),ot>>=1,Nt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),tt.parentNode!==ot){ot.appendChild(tt),d.add(w),ot.onpaint=Nt=>{let Yt=Nt.changedElements;for(let vt of d)Yt.includes(vt.image)&&(vt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let Yt=s.RGBA,vt=s.RGBA,me=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,vt,me,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(lt&&ut){let ot=Wt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Kt,et,ot.width,ot.height)}for(let ot=0,Nt=ft.length;ot<Nt;ot++)J=ft[ot],lt?Pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,dt,O,J):e.texImage2D(s.TEXTURE_2D,ot,et,dt,O,J);w.generateMipmaps=!1}else if(lt){if(ut){let ot=Wt(tt);e.texStorage2D(s.TEXTURE_2D,Kt,et,ot.width,ot.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,O,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,dt,O,tt);M(w)&&w.mipmapsAutoUpdate===!0&&v(st),gt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Oe(I,w,q){if(w.image.length!==6)return;let st=Ot(I,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+q);let ht=i.get(nt);if(nt.version!==ht.__version||st===!0){e.activeTexture(s.TEXTURE0+q);let gt=te.getPrimaries(te.workingColorSpace),Q=w.colorSpace===Bn?null:te.getPrimaries(w.colorSpace),tt=w.colorSpace===Bn||gt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,et=[];for(let vt=0;vt<6;vt++)!dt&&!O?et[vt]=_(w.image[vt],!0,n.maxCubemapSize):et[vt]=O?w.image[vt].image:w.image[vt],et[vt]=Ut(w,et[vt]);let J=et[0],ft=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),ut=E(w.internalFormat,ft,lt,w.normalized,w.colorSpace),Pt=w.isVideoTexture!==!0,Kt=ht.__version===void 0||st===!0,ot=nt.dataReady,Nt=S(w,J);re(s.TEXTURE_CUBE_MAP,w);let Yt;if(w.isDepthTexture){if(ut=y(w.format===Nn,w.type),Kt)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,J.width,J.height,0,ft,lt,null)}else if(dt){Pt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ut,J.width,J.height);for(let vt=0;vt<6;vt++){Yt=et[vt].mipmaps;for(let me=0;me<Yt.length;me++){let Ge=Yt[me];w.format!==Ki?ft!==null?Pt?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,0,0,Ge.width,Ge.height,ft,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,ut,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,0,0,Ge.width,Ge.height,ft,lt,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,ut,Ge.width,Ge.height,0,ft,lt,Ge.data)}}}else{if(Yt=w.mipmaps,Pt&&Kt){Yt.length>0&&Nt++;let vt=Wt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(O){Pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et[vt].width,et[vt].height,ft,lt,et[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,et[vt].width,et[vt].height,0,ft,lt,et[vt].data);for(let me=0;me<Yt.length;me++){let Wn=Yt[me].image[vt].image;Pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,0,0,Wn.width,Wn.height,ft,lt,Wn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,ut,Wn.width,Wn.height,0,ft,lt,Wn.data)}}else{Pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft,lt,et[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,ft,lt,et[vt]);for(let me=0;me<Yt.length;me++){let Ge=Yt[me];Pt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,0,0,ft,lt,Ge.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,ut,ft,lt,Ge.image[vt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ht.__version=nt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Lt(I,w,q,st,nt,ht){let gt=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),tt=E(q.internalFormat,gt,Q,q.normalized,q.colorSpace),dt=i.get(w),O=i.get(q);if(O.__renderTarget=w,!dt.__hasExternalTextures){let et=Math.max(1,w.width>>ht),J=Math.max(1,w.height>>ht);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,ht,tt,et,J,w.depth,0,gt,Q,null):e.texImage2D(nt,ht,tt,et,J,0,gt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),_t(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,nt,O.__webglTexture,0,we(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,nt,O.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(I,w,q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ht=y(w.stencilBuffer,nt),gt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),ht,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),ht,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ht,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,I)}else{let st=w.textures;for(let nt=0;nt<st.length;nt++){let ht=st[nt],gt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),tt=E(ht.internalFormat,gt,Q,ht.normalized,ht.colorSpace);_t(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),tt,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),tt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,tt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(I,w,q){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(w.depthTexture);nt.__renderTarget=w;let ht=st?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),st?pt(w.depthTexture,0):rt(w.depthTexture,0);let gt=nt.__webglTexture,Q=we(w),tt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,dt=w.depthTexture.format===Nn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Rn)_t(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,gt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,gt,0);else if(w.depthTexture.format===Nn)_t(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,gt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Si(I){let w=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let st=0;st<6;st++)Le(w.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?Le(w.__webglFramebuffer[0],I,0):Le(w.__webglFramebuffer,I,0);else if(q){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=s.createRenderbuffer(),$e(w.__webglDepthbuffer[st],I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ht)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),$e(w.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Li(I,w,q){let st=i.get(I);w!==void 0&&Lt(st.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Si(I)}function Ni(I){let w=I.texture,q=i.get(I),st=i.get(w);I.addEventListener("dispose",B),P(I);let nt=I.textures,ht=I.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=w.version,o.memory.textures++),ht){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let tt=0;tt<w.mipmaps.length;tt++)q.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else q.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)q.__webglFramebuffer[Q]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(gt)for(let Q=0,tt=nt.length;Q<tt;Q++){let dt=i.get(nt[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];q.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let dt=r.convert(tt.format,tt.colorSpace),O=r.convert(tt.type),et=E(tt.internalFormat,dt,O,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),J=we(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,et,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),re(s.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)Lt(q.__webglFramebuffer[Q][tt],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Lt(q.__webglFramebuffer[Q],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,tt=nt.length;Q<tt;Q++){let dt=nt[Q],O=i.get(dt),et=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,O.__webglTexture),re(et,dt),Lt(q.__webglFramebuffer,I,dt,s.COLOR_ATTACHMENT0+Q,et,0),M(dt)&&v(et)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),re(Q,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)Lt(q.__webglFramebuffer[tt],I,w,s.COLOR_ATTACHMENT0,Q,tt);else Lt(q.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,Q,0);M(w)?v(Q):w.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Si(I)}function G(I){let w=I.textures;for(let q=0,st=w.length;q<st;q++){let nt=w[q];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let ht=b(I),gt=i.get(nt).__webglTexture;e.bindTexture(ht,gt),v(ht),e.unbindTexture()}}}let Bi=[];function Ee(I){if(I.samples>0){if(_t(I)===!1){let w=I.textures,q=I.width,st=I.height,nt=s.COLOR_BUFFER_BIT,ht=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(I),Q=w.length>1;if(Q)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let O=i.get(w[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,q,st,0,0,q,st,nt,s.NEAREST),l===!0&&(Bi.length=0,Bi.push(s.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Bi.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let O=i.get(w[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,O,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function we(I){return Math.min(n.maxSamples,I.samples)}function _t(I){let w=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ut(I,w){let q=I.colorSpace,st=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Pr&&q!==Bn&&(te.getTransfer(q)===ue?(st!==Ki||nt!==xi)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",q)),w}function Wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=K,this.getTextureUnits=j,this.setTextureUnits=it,this.setTexture2D=rt,this.setTexture2DArray=yt,this.setTexture3D=Ct,this.setTextureCube=pt,this.rebindTextures=Li,this.setupRenderTarget=Ni,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Si,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=_t,this.dispose=D}function hy(s,t){function e(i,n=Bn){let r,o=te.getTransfer(n);if(i===xi)return s.UNSIGNED_BYTE;if(i===qa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return s.BYTE;if(i===dh)return s.SHORT;if(i===or)return s.UNSIGNED_SHORT;if(i===Wa)return s.INT;if(i===Yi)return s.UNSIGNED_INT;if(i===Zi)return s.FLOAT;if(i===$i)return s.HALF_FLOAT;if(i===mh)return s.ALPHA;if(i===gh)return s.RGB;if(i===Ki)return s.RGBA;if(i===Rn)return s.DEPTH_COMPONENT;if(i===Nn)return s.DEPTH_STENCIL;if(i===xh)return s.RED;if(i===Ya)return s.RED_INTEGER;if(i===ss)return s.RG;if(i===Za)return s.RG_INTEGER;if(i===$a)return s.RGBA_INTEGER;if(i===Qr||i===to||i===eo||i===io)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ka||i===Ja||i===ja||i===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===el||i===il||i===nl||i===sl||i===no||i===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===el)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===il)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return r.COMPRESSED_R11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===no)return r.COMPRESSED_RG11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ol)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vl||i===Ml||i===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===El||i===so||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new an({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new Je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends rn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Uh,g={},_=e.getContextAttributes(),M=null,v=null,b=[],E=[],y=new Zt,S=null,P=null,C=new oi;C.viewport=new Te;let L=new oi;L.viewport=new Te;let B=[C,L],N=new za,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=b[$];return rt===void 0&&(rt=new Js,b[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=b[$];return rt===void 0&&(rt=new Js,b[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=b[$];return rt===void 0&&(rt=new Js,b[$]=rt),rt.getHandSpace()};function F($){let rt=E.indexOf($.inputSource);if(rt===-1)return;let yt=b[rt];yt!==void 0&&(yt.update($.inputSource,$.frame,c||o),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",Y);for(let $=0;$<b.length;$++){let rt=E[$];rt!==null&&(E[$]=null,b[$].disconnect(rt))}R=null,D=null,p.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(M),f=null,u=null,d=null,n=null,v=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",k),n.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ct=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?Nn:Rn,Ct=_.stencil?As:Yi);let kt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(kt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new wi(u.textureWidth,u.textureHeight,{format:Ki,type:xi,depthTexture:new Pn(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wi(f.framebufferWidth,f.framebufferHeight,{format:Ki,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),bt.setContext(n),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y($){for(let rt=0;rt<$.removed.length;rt++){let yt=$.removed[rt],Ct=E.indexOf(yt);Ct>=0&&(E[Ct]=null,b[Ct].disconnect(yt))}for(let rt=0;rt<$.added.length;rt++){let yt=$.added[rt],Ct=E.indexOf(yt);if(Ct===-1){for(let kt=0;kt<b.length;kt++)if(kt>=E.length){E.push(yt),Ct=kt;break}else if(E[kt]===null){E[kt]=yt,Ct=kt;break}if(Ct===-1)break}let pt=b[Ct];pt&&pt.connect(yt)}}function V($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let rt=$.near,yt=$.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),N.near=L.near=C.near=rt,N.far=L.far=C.far=yt,(R!==N.near||D!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,D=N.far),N.layers.mask=$.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ct=$.parent,pt=N.cameras;V(N,Ct);for(let kt=0;kt<pt.length;kt++)V(pt[kt],Ct);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),K($,N,Ct)};function K($,rt,yt){yt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$s*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function($){return g[$]};let j=null;function it($,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ct=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,Ct=!0);for(let It=0;It<yt.length;It++){let re=yt[It],Ot=null;if(f!==null)Ot=f.getViewport(re);else{let pe=d.getViewSubImage(u,re);Ot=pe.viewport,It===0&&(t.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(v))}let Ft=B[It];Ft===void 0&&(Ft=new oi,Ft.layers.enable(It),Ft.viewport=new Te,B[It]=Ft),Ft.matrix.fromArray(re.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(re.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),It===0&&(N.matrix.copy(Ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ct===!0&&N.cameras.push(Ft)}let pt=n.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&p.init(It,n.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let It=0;It<yt.length;It++){let re=yt[It].camera;if(re){let Ot=g[re];Ot||(Ot=new Vr,g[re]=Ot);let Ft=d.getCameraImage(re);Ot.sourceTexture=Ft}}}}for(let yt=0;yt<b.length;yt++){let Ct=E[yt],pt=b[yt];Ct!==null&&pt!==void 0&&pt.update(Ct,rt,c||o)}j&&j($,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let bt=new df;bt.setAnimationLoop(it),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},fy=new ye,Sf=new Gt;Sf.set(-1,0,0,0,1,0,0,0,1);function py(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Th(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===je&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===je&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function my(s,t,e,i){let n={},r={};function o(_,M){let v=M.program;i.uniformBlockBinding(_,v,n[_.id])}function a(_,M){let v=n[_.id];v===void 0&&(m(_),v=l(_),n[_.id]=v,_.addEventListener("dispose",p));let b=M.program;i.updateUBOMapping(_,b);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let M=s.createBuffer(),v=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=n[_.id],v=_.uniforms,b=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,y=v.length;E<y;E++){let S=v[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],E,P,b);else h(S,E,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,v,b){if(u(_,M,v,b)===!0){let E=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let C=y[P],L=x(C,!0);d(C,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,_.__data)}}function d(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function u(_,M,v,b){let E=_.value,y=M+"_"+v;if(Array.isArray(E)){b[y]===void 0&&(b[y]=[]);let S=b[y],P=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(P=!0);return P}return f(E,b,y)}function f(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let b=M[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let M=_.uniforms,v=0,b=16;for(let y=0,S=M.length;y<S;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,L=P.length;C<L;C++){let B=P[C],N=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(M[y])||Array.isArray(B.value),D=v;for(let k=0,Y=N.length;k<Y;k++){let V=N[k],K=x(V,R),j=v%b,it=j%K.boundary,bt=j+it;v+=it,bt!==0&&b-bt<K.storage&&(v+=b-bt),k===0&&(D=v),v+=K.storage}let F=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new F((v-D)/Float32Array.BYTES_PER_ELEMENT),B.__offset=D}}let E=v%b;return E>0&&(v+=b-E),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(_){let M=_.target;M.removeEventListener("dispose",p),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:o,update:a,dispose:g}}var gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cn=null;function xy(){return cn===null&&(cn=new va(gy,16,16,ss,$i),cn.name="DFG_LUT",cn.minFilter=di,cn.magFilter=di,cn.wrapS=Fi,cn.wrapT=Fi,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}var Pl=class{constructor(t={}){let{canvas:e=Bd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=f,p=new Set([$a,Za,Ya]),g=new Set([xi,Yi,or,As,qa,Xa]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,E=null,y=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,B=null,N=null,R=null,D=null;this._outputColorSpace=Ie;let F=0,k=0,Y=null,V=-1,K=null,j=new Te,it=new Te,bt=null,$=new Bt(0),rt=0,yt=e.width,Ct=e.height,pt=1,kt=null,fe=null,It=new Te(0,0,yt,Ct),re=new Te(0,0,yt,Ct),Ot=!1,Ft=new Qn,pe=new Ma,ve=!1,Oe=!1,Lt=new ye,$e=new H,Le=new Te,Si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Li=!1;function Ni(){return Y===null?pt:1}let G=i;function Bi(T,z){return e.getContext(T,z)}let Ee,we,_t,Ue,Ut,Wt,I,w,q,st,nt,ht,gt,Q,tt,dt,O,et,J,ft,lt,ut,Pt;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),G===null){let z="webgl2";if(G=Bi(z,T),G===null)throw Bi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht("WebGLRenderer: "+T.message),T}function Kt(){Ee=new Rx(G),Ee.init(),lt=new hy(G,Ee),we=new xx(G,Ee,t,lt),_t=new ly(G,Ee),we.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),N=G.createFramebuffer(),R=G.createFramebuffer(),D=G.createFramebuffer(),Ue=new Ix(G),Ut=new Z_,Wt=new cy(G,Ee,_t,Ut,we,lt,Ue),I=new Ax(C),w=new Nm(G),ut=new mx(G,w),q=new Cx(G,w,Ue,ut),st=new Nx(G,q,w,ut,Ue),et=new Lx(G,we,Wt),tt=new _x(Ut),nt=new Y_(C,I,Ee,we,ut,tt),ht=new py(C,Ut),gt=new K_,Q=new iy(Ee),O=new px(C,I,_t,st,m,l),dt=new ay(C,st,we),Pt=new my(G,Ue,we,_t),J=new gx(G,Ee,Ue),ft=new Px(G,Ee,Ue),Ue.programs=nt.programs,C.capabilities=we,C.extensions=Ee,C.properties=Ut,C.renderLists=gt,C.shadowMap=dt,C.state=_t,C.info=Ue}x!==xi&&(P=new Dx(x,e.width,e.height,a,n,r));let ot=new zh(C,G);this.xr=ot,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T!==void 0&&(pt=T,this.setSize(yt,Ct,!1))},this.getSize=function(T){return T.set(yt,Ct)},this.setSize=function(T,z,Z=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,Ct=z,e.width=Math.floor(T*pt),e.height=Math.floor(z*pt),Z===!0&&(e.style.width=T+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(yt*pt,Ct*pt).floor()},this.setDrawingBufferSize=function(T,z,Z){yt=T,Ct=z,pt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===xi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(It)},this.setViewport=function(T,z,Z,W){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,z,Z,W),_t.viewport(j.copy(It).multiplyScalar(Ni()).round())},this.getScissor=function(T){return T.copy(re)},this.setScissor=function(T,z,Z,W){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,z,Z,W),_t.scissor(it.copy(re).multiplyScalar(Ni()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(T){_t.setScissorTest(Ot=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,Z=!0){let W=0;if(T){let X=!1;if(Y!==null){let xt=Y.texture.format;X=p.has(xt)}if(X){let xt=Y.texture.type,wt=g.has(xt),mt=O.getClearColor(),St=O.getClearAlpha(),Rt=mt.r,qt=mt.g,jt=mt.b;wt?(_[0]=Rt,_[1]=qt,_[2]=jt,_[3]=St,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=Rt,M[1]=qt,M[2]=jt,M[3]=St,G.clearBufferiv(G.COLOR,0,M))}else W|=G.COLOR_BUFFER_BIT}z&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),O.dispose(),gt.dispose(),Q.dispose(),Wt.dispose(),Ut.dispose(),I.dispose(),st.dispose(),q.dispose(),ut.dispose(),Pt.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",yu),ot.removeEventListener("sessionend",vu),ps.stop()};function Nt(T){T.preventDefault(),Sh("WebGLRenderer: Context Lost."),L=!0}function Yt(){Sh("WebGLRenderer: Context Restored."),L=!1;let T=Ue.autoReset,z=dt.enabled,Z=dt.autoUpdate,W=dt.needsUpdate,X=dt.type;Kt(),Ue.autoReset=T,dt.enabled=z,dt.autoUpdate=Z,dt.needsUpdate=W,dt.type=X}function vt(T){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function me(T){let z=T.target;z.removeEventListener("dispose",me),Ge(z)}function Ge(T){Wn(T),Ut.remove(T)}function Wn(T){let z=Ut.get(T).programs;z!==void 0&&(z.forEach(function(Z){nt.releaseProgram(Z)}),T.isShaderMaterial&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Z,W,X,xt){z===null&&(z=Si);let wt=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=Bp(T,z,Z,W,X);_t.setMaterial(W,wt);let St=Z.index,Rt=1;if(W.wireframe===!0){if(St=q.getWireframeAttribute(Z),St===void 0)return;Rt=2}let qt=Z.drawRange,jt=Z.attributes.position,Tt=qt.start*Rt,Qt=(qt.start+qt.count)*Rt;xt!==null&&(Tt=Math.max(Tt,xt.start*Rt),Qt=Math.min(Qt,(xt.start+xt.count)*Rt)),St!==null?(Tt=Math.max(Tt,0),Qt=Math.min(Qt,St.count)):jt!=null&&(Tt=Math.max(Tt,0),Qt=Math.min(Qt,jt.count));let Ne=Qt-Tt;if(Ne<0||Ne===1/0)return;ut.setup(X,W,mt,Z,St);let Me,_e=J;if(St!==null&&(Me=w.get(St),_e=ft,_e.setIndex(Me)),X.isMesh)W.wireframe===!0?(_t.setLineWidth(W.wireframeLinewidth*Ni()),_e.setMode(G.LINES)):_e.setMode(G.TRIANGLES);else if(X.isLine){let ii=W.linewidth;ii===void 0&&(ii=1),_t.setLineWidth(ii*Ni()),X.isLineSegments?_e.setMode(G.LINES):X.isLineLoop?_e.setMode(G.LINE_LOOP):_e.setMode(G.LINE_STRIP)}else X.isPoints?_e.setMode(G.POINTS):X.isSprite&&_e.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ii=X._multiDrawStarts,At=X._multiDrawCounts,ui=X._multiDrawCount,le=St?w.get(St).bytesPerElement:1,ms=Ut.get(W).currentProgram.getUniforms();for(let ni=0;ni<ui;ni++)ms.setValue(G,"_gl_DrawID",ni),_e.render(ii[ni]/le,At[ni])}else if(X.isInstancedMesh)_e.renderInstances(Tt,Ne,X.count);else if(Z.isInstancedBufferGeometry){let ii=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,ii);_e.renderInstances(Tt,Ne,At)}else _e.render(Tt,Ne)};function _u(T,z,Z,W){B!==null&&T.isNodeMaterial&&B.setObject(W,T),ve===!0&&tt.setState(T,Z,!1),T.transparent===!0&&T.side===Ae&&T.forceSinglePass===!1?(T.side=je,T.needsUpdate=!0,vr(T,z,W),T.side=ns,T.needsUpdate=!0,vr(T,z,W),T.side=Ae):vr(T,z,W)}this.compile=function(T,z,Z=null){Z===null&&(Z=T),B!==null&&B.renderStart(T,z,Z),E=Q.get(Z),E.init(z),S.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Oe=this.localClippingEnabled,ve=tt.init(this.clippingPlanes,Oe),ve===!0&&tt.setGlobalState(this.clippingPlanes,z),B!==null&&dt.render(E.state.shadowsArray,Z,z);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){let mt=xt[wt];_u(mt,Z,z,X),W.add(mt)}else _u(xt,Z,z,X),W.add(xt)}),E=S.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(T,z,Z=null){let W=this.compile(T,z,Z);return new Promise(X=>{function xt(){if(W.forEach(function(wt){let St=Ut.get(wt).currentProgram;(St===void 0||St.isReady())&&W.delete(wt)}),W.size===0){X(T);return}setTimeout(xt,10)}Ee.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let vc=null;function Lp(T){vc&&vc(T)}function yu(){ps.stop()}function vu(){ps.start()}let ps=new df;ps.setAnimationLoop(Lp),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(T){vc=T,ot.setAnimationLoop(T),T===null?ps.stop():ps.start()},ot.addEventListener("sessionstart",yu),ot.addEventListener("sessionend",vu),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(T,z);let Z=ot.enabled===!0&&ot.isPresenting===!0,W=P!==null&&(Y===null||Z)&&P.begin(C,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,z,Y),E=Q.get(T,S.length),E.init(z),E.state.textureUnits=Wt.getTextureUnits(),S.push(E),Lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?pe.setFromArrayCamera(z):Ft.setFromProjectionMatrix(Lt,Oi,z.reversedDepth),Oe=this.localClippingEnabled,ve=tt.init(this.clippingPlanes,Oe),b=gt.get(T,y.length),b.init(),y.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&Mc(wt,z,-1/0,C.sortObjects)}Mc(T,z,0,C.sortObjects),b.finish(),B!==null&&B.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(kt,fe),Li=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Li&&O.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&tt.beginShadows();let X=E.state.shadowsArray;if(dt.render(X,T,z),ve===!0&&tt.endShadows(),(W&&P.hasRenderPass())===!1){let wt=b.opaque,mt=b.transmissive;if(E.setupLights(),z.isArrayCamera){let St=z.cameras;if(mt.length>0)for(let Rt=0,qt=St.length;Rt<qt;Rt++){let jt=St[Rt];Su(wt,mt,T,jt)}Li&&O.render(T);for(let Rt=0,qt=St.length;Rt<qt;Rt++){let jt=St[Rt];Mu(b,T,jt,jt.viewport)}}else mt.length>0&&Su(wt,mt,T,z),Li&&O.render(T),Mu(b,T,z)}Y!==null&&k===0&&(Wt.updateMultisampleRenderTarget(Y),Wt.updateRenderTargetMipmap(Y)),W&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,z),ut.resetDefaultState(),V=-1,K=null,S.pop(),S.length>0?(E=S[S.length-1],Wt.setTextureUnits(E.state.textureUnits),ve===!0&&tt.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,B!==null&&B.renderEnd()};function Mc(T,z,Z,W){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let wt=z.isArrayCamera?pe:Ft;if(!T.frustumCulled||T.intersectsFrustum(wt)){W&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);let mt=st.update(T),St=T.material;St.visible&&b.push(T,mt,St,Z,Le.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let wt=z.isArrayCamera?pe:Ft;if(!T.frustumCulled||T.intersectsFrustum(wt)){let mt=st.update(T),St=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Le.copy(mt.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(St)){let Rt=mt.groups;for(let qt=0,jt=Rt.length;qt<jt;qt++){let Tt=Rt[qt],Qt=St[Tt.materialIndex];Qt&&Qt.visible&&b.push(T,mt,Qt,Z,Le.z,Tt,z)}}else St.visible&&b.push(T,mt,St,Z,Le.z,null,z)}}}let xt=T.children;for(let wt=0,mt=xt.length;wt<mt;wt++)Mc(xt[wt],z,Z,W)}function Mu(T,z,Z,W){let{opaque:X,transmissive:xt,transparent:wt}=T;E.setupLightsView(Z),ve===!0&&tt.setGlobalState(C.clippingPlanes,Z),W&&_t.viewport(j.copy(W)),X.length>0&&Do(X,z,Z),xt.length>0&&Do(xt,z,Z),wt.length>0&&Do(wt,z,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Su(T,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Tt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new wi(1,1,{generateMipmaps:!0,type:Tt?$i:xi,minFilter:Ln,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let xt=E.state.transmissionRenderTarget[W.id],wt=W.viewport||j;xt.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),St=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(xt),C.getClearColor($),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),Li&&O.render(Z);let qt=C.toneMapping;C.toneMapping=ln;let jt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),ve===!0&&tt.setGlobalState(C.clippingPlanes,W),Do(T,Z,W),Wt.updateMultisampleRenderTarget(xt),Wt.updateRenderTargetMipmap(xt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Qt=0,Ne=z.length;Qt<Ne;Qt++){let Me=z[Qt],{object:_e,geometry:ii,material:At,group:ui}=Me;if(At.side===Ae&&_e.layers.test(W.layers)){let le=At.side;At.side=je,At.needsUpdate=!0,bu(_e,Z,W,ii,At,ui),At.side=le,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(Wt.updateMultisampleRenderTarget(xt),Wt.updateRenderTargetMipmap(xt))}C.setRenderTarget(mt,St,Rt),C.setClearColor($,rt),jt!==void 0&&(W.viewport=jt),C.toneMapping=qt}function Do(T,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,xt=T.length;X<xt;X++){let wt=T[X],{object:mt,geometry:St,group:Rt}=wt,qt=wt.material;qt.allowOverride===!0&&W!==null&&(qt=W),mt.layers.test(Z.layers)&&bu(mt,z,Z,St,qt,Rt)}}function bu(T,z,Z,W,X,xt){B!==null&&X.isNodeMaterial&&B.setObject(T,X),T.onBeforeRender(C,z,Z,W,X,xt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(C,z,Z,W,T,xt),X.transparent===!0&&X.side===Ae&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,C.renderBufferDirect(Z,z,W,X,T,xt),X.side=ns,X.needsUpdate=!0,C.renderBufferDirect(Z,z,W,X,T,xt),X.side=Ae):C.renderBufferDirect(Z,z,W,X,T,xt),T.onAfterRender(C,z,Z,W,X,xt)}function Eu(T){let z=0;for(let Z of T)Z.texture!==null&&z++;return z}function vr(T,z,Z){z.isScene!==!0&&(z=Si);let W=Ut.get(T),X=E.state.lights,xt=E.state.shadowsArray,wt=X.state.version,mt=nt.getParameters(T,X.state,xt,z,Z,E.state.lightProbeGridArray),St=nt.getProgramCacheKey(mt),Rt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=I.get(T.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",me),Rt=new Map,W.programs=Rt,W.programVariants=new Map);let jt=Rt.get(St);if(jt!==void 0){if(W.currentProgram===jt&&W.lightsStateVersion===wt)return Tu(T,mt),jt}else mt.uniforms=nt.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,Z,mt),T.onBeforeCompile(mt,C),jt=nt.acquireProgram(mt,St),Rt.set(St,jt),W.uniforms=mt.uniforms;let Tt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=tt.uniform),Tu(T,mt),W.needsLights=Fp(T),W.lightsStateVersion=wt,W.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.lightProbe.value=X.state.probe,Tt.sunLights.value=X.state.sun,Tt.sunLightShadows.value=X.state.sunShadow,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.sunShadowMatrix.value=X.state.sunShadowMatrix,Tt.sunShadowCascade.value=X.state.sunShadowCascade,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Eu(E.state.lightProbeGridArray),W.currentProgram=jt,W.uniformsList=null,jt}function Np(T,z,Z,W,X){let xt=Ut.get(T),wt=xt.currentProgram.id+","+W+","+X,mt=xt.programVariants.get(wt);return mt===void 0?(mt=vr(T,z,Z),xt.programVariants.set(wt,mt)):(xt.currentProgram=mt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),mt}function wu(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=lr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Tu(T,z){let Z=Ut.get(T);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Bp(T,z,Z,W,X){z.isScene!==!0&&(z=Si),Wt.resetTextureUnits();let xt=z.fog,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,mt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:te.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=I.get(W.envMap||wt,St),qt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,Ne=!!Z.morphAttributes.color,Me=ln;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Me=C.toneMapping);let _e=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ii=_e!==void 0?_e.length:0,At=Ut.get(W),ui=E.state.lights;if(ve===!0&&(Oe===!0||T!==K)){let Re=T===K&&W.id===V;tt.setState(W,T,Re)}let le=!1,ms=!1;W.version===At.__version?At.needsLights&&At.lightsStateVersion!==ui.state.version||X.isBatchedMesh&&At.batching===!1||!X.isBatchedMesh&&At.batching===!0||X.isBatchedMesh&&At.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&At.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&At.instancing===!1||!X.isInstancedMesh&&At.instancing===!0||X.isSkinnedMesh&&At.skinning===!1||!X.isSkinnedMesh&&At.skinning===!0||X.isInstancedMesh&&At.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&At.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&At.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&At.instancingMorph===!1&&X.morphTexture!==null||At.envMap!==Rt||W.fog===!0&&At.fog!==xt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==tt.numPlanes||At.numIntersection!==tt.numIntersection)||At.vertexAlphas!==qt||At.vertexTangents!==jt||At.morphTargets!==Tt||At.morphNormals!==Qt||At.morphColors!==Ne||At.morphTargetsCount!==ii||At.numLightProbeGrids!==Eu(E.state.lightProbeGridArray)?le=!0:(At.outputColorSpace!==mt||At.toneMapping!==Me)&&(ms=!0):(le=!0,At.__version=W.version);let ni=At.currentProgram;(le===!0||ms===!0)&&(ni=ms===!0?Np(W,z,X,mt,Me):vr(W,z,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,ni,At));let Fo=!1,qn=!1,gs=!1,oe=ni.getUniforms(),Ke=At.uniforms;if(_t.useProgram(ni.program)&&(Fo=!0,qn=!0,gs=!0),W.id!==V&&(V=W.id,qn=!0),Fo||K!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),oe.setValue(G,"projectionMatrix",T.projectionMatrix),oe.setValue(G,"viewMatrix",T.matrixWorldInverse);let Ve=oe.map.cameraPosition;Ve!==void 0&&Ve.setValue(G,$e.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&oe.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&oe.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,qn=!0,gs=!0)}if(At.needsLights&&(ui.state.sunShadowMap.length>0&&oe.setValue(G,"sunShadowMap",ui.state.sunShadowMap,Wt),ui.state.directionalShadowMap.length>0&&oe.setValue(G,"directionalShadowMap",ui.state.directionalShadowMap,Wt),ui.state.spotShadowMap.length>0&&oe.setValue(G,"spotShadowMap",ui.state.spotShadowMap,Wt),ui.state.pointShadowMap.length>0&&oe.setValue(G,"pointShadowMap",ui.state.pointShadowMap,Wt)),X.isSkinnedMesh){oe.setOptional(G,X,"bindMatrix"),oe.setOptional(G,X,"bindMatrixInverse");let Re=X.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),oe.setValue(G,"boneTexture",Re.boneTexture,Wt))}X.isBatchedMesh&&(oe.setOptional(G,X,"batchingTexture"),oe.setValue(G,"batchingTexture",X._matricesTexture,Wt),oe.setOptional(G,X,"batchingIdTexture"),oe.setValue(G,"batchingIdTexture",X._indirectTexture,Wt),oe.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&oe.setValue(G,"batchingColorTexture",X._colorsTexture,Wt));let Hi=Z.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&et.update(X,Z,ni),(qn||At.receiveShadow!==X.receiveShadow)&&(At.receiveShadow=X.receiveShadow,oe.setValue(G,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(Ke.envMapIntensity.value=z.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=xy()),qn){if(oe.setValue(G,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&Dp(Ke,gs),xt&&W.fog===!0&&ht.refreshFogUniforms(Ke,xt),ht.refreshMaterialUniforms(Ke,W,pt,Ct,E.state.transmissionRenderTarget[T.id]),At.needsLights&&At.numLightProbeGrids>0){let Re=v,Ve=0;for(let Mn of E.state.lightProbeGridArray)Mn.texture!==null&&(Re.textures[Ve]=Mn.texture,Re.min[Ve]=Mn.boundingBox.min,Re.max[Ve]=Mn.boundingBox.max,Re.resolution[Ve]=Mn.resolution,Ve++);for(let Mn in Re)Re[Mn].length=Ve;Ke.probesSH.value=Re.textures,Ke.probesMin.value=Re.min,Ke.probesMax.value=Re.max,Ke.probesResolution.value=Re.resolution}lr.upload(G,wu(At),Ke,Wt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(lr.upload(G,wu(At),Ke,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&oe.setValue(G,"center",X.center),oe.setValue(G,"modelViewMatrix",X.modelViewMatrix),oe.setValue(G,"normalMatrix",X.normalMatrix),oe.setValue(G,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let Ve=0,Mn=Re.length;Ve<Mn;Ve++){let Ru=Re[Ve];Pt.update(Ru,ni),Pt.bind(Ru,ni)}}return ni}function Dp(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Fp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,z,Z){let W=Ut.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ut.get(T.texture).__webglTexture=z,Ut.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let Z=Ut.get(T);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Z=0){Y=T,F=z,k=Z;let W=null,X=!1,xt=!1;if(T){let mt=Ut.get(T);if(mt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(G.FRAMEBUFFER,mt.__webglFramebuffer),j.copy(T.viewport),it.copy(T.scissor),bt=T.scissorTest,_t.viewport(j),_t.scissor(it),_t.setScissorTest(bt),V=-1;return}else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Wt.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(mt.__boundDepthTexture!==qt){if(qt!==null&&Ut.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Rt=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[z])?W=Rt[z][Z]:W=Rt[z],X=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?W=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[Z]:W=Rt,j.copy(T.viewport),it.copy(T.scissor),bt=T.scissorTest}else j.copy(It).multiplyScalar(pt).floor(),it.copy(re).multiplyScalar(pt).floor(),bt=Ot;if(Z!==0&&(W=N),_t.bindFramebuffer(G.FRAMEBUFFER,W)&&_t.drawBuffers(T,W),_t.viewport(j),_t.scissor(it),_t.setScissorTest(bt),X){let mt=Ut.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,Z)}else if(xt){let mt=z;for(let St=0;St<T.textures.length;St++){let Rt=Ut.get(T.textures[St]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+St,Rt.__webglTexture,Z,mt)}}else if(T!==null&&Z!==0){let mt=Ut.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mt.__webglTexture,Z)}V=-1};function Au(T){let z=Ut.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=we.textureFormatReadable(T.format),z.__typeReadable=we.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,Z,W,X,xt,wt,mt=0){if(!(T&&T.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt],Array.isArray(St)&&(St=St[0])),St){_t.bindFramebuffer(G.FRAMEBUFFER,St);try{let Rt=T.textures[mt],qt=Rt.format,jt=Rt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+mt);let Tt=Au(Rt);if(Tt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-W&&Z>=0&&Z<=T.height-X&&G.readPixels(z,Z,W,X,lt.convert(qt),lt.convert(jt),xt)}finally{let Rt=Y!==null?Ut.get(Y).__webglFramebuffer:null;_t.bindFramebuffer(G.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,z,Z,W,X,xt,wt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt],Array.isArray(St)&&(St=St[0])),St)if(z>=0&&z<=T.width-W&&Z>=0&&Z<=T.height-X){_t.bindFramebuffer(G.FRAMEBUFFER,St);let Rt=T.textures[mt],qt=Rt.format,jt=Rt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+mt);let Tt=Au(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Qt),G.bufferData(G.PIXEL_PACK_BUFFER,xt.byteLength,G.STREAM_READ),G.readPixels(z,Z,W,X,lt.convert(qt),lt.convert(jt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ne=Y!==null?Ut.get(Y).__webglFramebuffer:null;_t.bindFramebuffer(G.FRAMEBUFFER,Ne);let Me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Fd(G,Me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Qt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Qt),G.deleteSync(Me),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(T.image.width*W),xt=Math.floor(T.image.height*W),wt=z!==null?z.x:0,mt=z!==null?z.y:0;Wt.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,wt,mt,X,xt),_t.unbindTexture()},this.copyTextureToTexture=function(T,z,Z=null,W=null,X=0,xt=0){let wt,mt,St,Rt,qt,jt,Tt,Qt,Ne,Me=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(Z!==null)wt=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,Rt=Z.min.x,qt=Z.min.y,jt=Z.isBox3?Z.min.z:0;else{let oe=Math.pow(2,-X);wt=Math.floor(Me.width*oe),mt=Math.floor(Me.height*oe),T.isDataArrayTexture?St=Me.depth:T.isData3DTexture?St=Math.floor(Me.depth*oe):St=1,Rt=0,qt=0,jt=0}W!==null?(Tt=W.x,Qt=W.y,Ne=W.z):(Tt=0,Qt=0,Ne=0);let _e=lt.convert(z.format),ii=lt.convert(z.type),At;z.isData3DTexture?(Wt.setTexture3D(z,0),At=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Wt.setTexture2DArray(z,0),At=G.TEXTURE_2D_ARRAY):(Wt.setTexture2D(z,0),At=G.TEXTURE_2D),_t.activeTexture(G.TEXTURE0),_t.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),_t.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_t.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let ui=_t.getParameter(G.UNPACK_ROW_LENGTH),le=_t.getParameter(G.UNPACK_IMAGE_HEIGHT),ms=_t.getParameter(G.UNPACK_SKIP_PIXELS),ni=_t.getParameter(G.UNPACK_SKIP_ROWS),Fo=_t.getParameter(G.UNPACK_SKIP_IMAGES);_t.pixelStorei(G.UNPACK_ROW_LENGTH,Me.width),_t.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me.height),_t.pixelStorei(G.UNPACK_SKIP_PIXELS,Rt),_t.pixelStorei(G.UNPACK_SKIP_ROWS,qt),_t.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);let qn=T.isDataArrayTexture||T.isData3DTexture,gs=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let oe=Ut.get(T),Ke=Ut.get(z),Hi=Ut.get(oe.__renderTarget),Re=Ut.get(Ke.__renderTarget);_t.bindFramebuffer(G.READ_FRAMEBUFFER,Hi.__webglFramebuffer),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ve=0;Ve<St;Ve++)qn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,X,jt+Ve),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,xt,Ne+Ve)),G.blitFramebuffer(Rt,qt,Rt+wt,qt+mt,Tt,Qt,Tt+wt,Qt+mt,G.DEPTH_BUFFER_BIT,G.NEAREST);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ut.has(T)){let oe=Ut.get(T),Ke=Ut.get(z);_t.bindFramebuffer(G.READ_FRAMEBUFFER,R),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let Hi=0;Hi<St;Hi++)qn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,oe.__webglTexture,X,jt+Hi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,oe.__webglTexture,X),gs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.__webglTexture,xt,Ne+Hi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ke.__webglTexture,xt),X!==0?G.blitFramebuffer(Rt,qt,Rt+wt,qt+mt,Tt,Qt,Tt+wt,Qt+mt,G.COLOR_BUFFER_BIT,G.NEAREST):gs?G.copyTexSubImage3D(At,xt,Tt,Qt,Ne+Hi,Rt,qt,wt,mt):G.copyTexSubImage2D(At,xt,Tt,Qt,Rt,qt,wt,mt);_t.bindFramebuffer(G.READ_FRAMEBUFFER,null),_t.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else gs?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(At,xt,Tt,Qt,Ne,wt,mt,St,_e,ii,Me.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(At,xt,Tt,Qt,Ne,wt,mt,St,_e,Me.data):G.texSubImage3D(At,xt,Tt,Qt,Ne,wt,mt,St,_e,ii,Me):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xt,Tt,Qt,wt,mt,_e,ii,Me.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xt,Tt,Qt,Me.width,Me.height,_e,Me.data):G.texSubImage2D(G.TEXTURE_2D,xt,Tt,Qt,wt,mt,_e,ii,Me);_t.pixelStorei(G.UNPACK_ROW_LENGTH,ui),_t.pixelStorei(G.UNPACK_IMAGE_HEIGHT,le),_t.pixelStorei(G.UNPACK_SKIP_PIXELS,ms),_t.pixelStorei(G.UNPACK_SKIP_ROWS,ni),_t.pixelStorei(G.UNPACK_SKIP_IMAGES,Fo),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(At),_t.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){F=0,k=0,Y=null,_t.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Nl=class{constructor({fixedDt:t=1/60,onFixedUpdate:e,onRender:i}){this.fixedDt=t,this.onFixedUpdate=e,this.onRender=i,this.running=!1,this.rafId=null,this.lastTime=0,this.accumulator=0,this.timeScale=1,this.fps=60,this.frameCount=0,this.fpsTimer=0,this.ticksThisFrame=0}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0;let t=e=>{if(!this.running)return;this.rafId=requestAnimationFrame(t);let i=Math.min((e-this.lastTime)/1e3,.05);this.lastTime=e,this.frameCount+=1,this.fpsTimer+=i,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCount/this.fpsTimer),this.frameCount=0,this.fpsTimer=0);let n=i*this.timeScale;this.accumulator+=n;let r=0,o=4;for(;this.accumulator>=this.fixedDt&&r<o;)this.onFixedUpdate(this.fixedDt,i),this.accumulator-=this.fixedDt,r+=1;this.ticksThisFrame=r;let a=this.accumulator/this.fixedDt;this.onRender(i,a)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}};var hr=["ANGLE_CURL","ARC_DRAW","HOOK_FLICK","IMPACT_STRIKE"],un={active:"#e0f2fe",MARSEILLE_TURN:"#facc15",PHANTOM_DRIBBLE:"#e879f9",SHOOT_STRAIGHT:"#22d3ee",SHOOT_CURL:"#fb923c",CUT:"#34d399",NONE:"#cbd5e1"},_y={PURE:"#fde047",CLEAN:"#22d3ee",MISHIT:"#f97316",WHIFF:"#fb7185"},kh={cx:195,cy:650,r:64},Hh=140,Ef=560,Gh=780,yy=16;function xe(s,t,e){return Math.max(t,Math.min(e,s))}function wf(s){return{cx:Number.isFinite(s?.cx)?s.cx:kh.cx,cy:Number.isFinite(s?.cy)?s.cy:kh.cy,r:Math.max(24,Number.isFinite(s?.r)?s.r:kh.r)}}function Tf(s,t){let{cx:e,cy:i}=t,n=1/0,r=s[0].x,o=s[0].y,a=0,l=0,c=0;for(let h=0;h<s.length-1;h++){let d=s[h],u=s[h+1],f=u.x-d.x,m=u.y-d.y,x=f*f+m*m,p=x>0?xe(((e-d.x)*f+(i-d.y)*m)/x,0,1):0,g=d.x+f*p,_=d.y+m*p,M=Math.hypot(g-e,_-i);M<n&&(n=M,r=g,o=_,a=h,l=p,c=p<=.5?h:h+1)}return{dMin:n,hitX:r,hitY:o,hitSegIdx:a,hitS:l,impactIdx:c}}function vy(s,t,e,i,n=14){let{cx:r,cy:o,r:a}=t,l=[0];for(let f=1;f<s.length;f++)l.push(l[f-1]+Math.hypot(s[f].x-s[f-1].x,s[f].y-s[f-1].y));let c=l[l.length-1],h=[];if(c<=1e-6)for(let f=0;f<n;f++)h.push({x:(s[0].x-r)/a,y:(s[0].y-o)/a});else{let f=0;for(let m=0;m<n;m++){let x=c*m/(n-1);for(;f<s.length-2&&l[f+1]<x;)f++;let p=l[f],g=l[f+1]-p,_=g>0?xe((x-p)/g,0,1):0,M=s[f].x+(s[f+1].x-s[f].x)*_,v=s[f].y+(s[f+1].y-s[f].y)*_;h.push({x:(M-r)/a,y:(v-o)/a})}}let d=0,u=1/0;for(let f=0;f<h.length;f++){let m=Math.hypot(h[f].x-e,h[f].y+i);m<u&&(u=m,d=f)}return{swingPoints:h,impactSampleIdx:d}}function My(s){return s?s.type==="MARSEILLE_TURN"?un.MARSEILLE_TURN:s.type==="PHANTOM_DRIBBLE"?un.PHANTOM_DRIBBLE:s.type==="CUT"?un.CUT:s.type==="SHOOT"?s.shotStyle==="IMPACT_STRIKE"&&s.contactGrade?_y[s.contactGrade]||un.SHOOT_STRAIGHT:s.curve===0?un.SHOOT_STRAIGHT:un.SHOOT_CURL:un.NONE:un.NONE}function Sy(s){let t=[],e=s[0].x,i=s[0].x,n=0;for(let r=1;r<s.length;r++){let o=s[r].x;if(n===0){let a=o-e;Math.abs(a)>=6&&(n=a>0?1:-1,i=o)}else n>0?o>=i?i=o:i-o>=6&&(t.push(i-e),e=i,i=o,n=-1):o<=i?i=o:o-i>=6&&(t.push(i-e),e=i,i=o,n=1)}return n!==0&&t.push(i-e),t}function bf(s,t,e,i){let n=e*e+i*i,r=0;if(n>0)for(let o=1;o<s.length-1;o++){let a=s[o],l=xe(((a.x-t.x)*e+(a.y-t.y)*i)/n,0,1),c=t.x+e*l,h=a.x-c;Math.abs(h)>Math.abs(r)&&(r=h)}return r}function by(s,t=null,e=0){let i=wf(t),{cx:n,cy:r,r:o}=i,l=(Array.isArray(s)&&s.length>0?s:[{x:n,y:r,t:0}]).map((Lt,$e)=>({x:Number.isFinite(Lt?.x)?Lt.x:n,y:Number.isFinite(Lt?.y)?Lt.y:r,t:Number.isFinite(Lt?.t)?Lt.t:$e*16}));l.length===1&&l.push({x:l[0].x,y:l[0].y,t:l[0].t+16});let{hitX:c,hitY:h,hitSegIdx:d,impactIdx:u}=Tf(l,i),f=(c-n)/o,m=(r-h)/o,x=Math.hypot(f,m),p=0;for(let Lt=1;Lt<l.length;Lt++)if(Math.hypot(l[Lt].x-l[0].x,l[Lt].y-l[0].y)>14){p=Lt;break}let g=Math.max(0,u-2),_=Math.min(l.length-1,u+2);for(;Math.hypot(l[_].x-l[g].x,l[_].y-l[g].y)<18&&(g>0||_<l.length-1);)g>0&&g--,Math.hypot(l[_].x-l[g].x,l[_].y-l[g].y)<18&&_<l.length-1&&_++;let M=g;for(;M<p&&M<_-1&&l[M+1].t-l[M].t>100;){let Lt=Math.max(1,l[M+1].t-l[M].t)/1e3;if(Math.hypot(l[M+1].x-l[M].x,l[M+1].y-l[M].y)/Lt<150)M++;else break}let v=Math.max(1,l[_].t-l[M].t)/1e3,b=(l[_].x-l[M].x)/v,E=(l[_].y-l[M].y)/v,y=Math.hypot(b,E),S=Math.atan2(b,Math.max(25,-E)),P=0,C=0;for(let Lt=p;Lt<=l.length-2;Lt++){let $e=Math.max(0,l[Lt+1].t-l[Lt].t),Le=Math.hypot(l[Lt+1].x-l[Lt].x,l[Lt+1].y-l[Lt].y);($e>0?Le/($e/1e3):1/0)<150?(C+=$e,C>P&&(P=C)):C=0}let L=l[l.length-1],B=0;if(d+1<l.length){B+=Math.hypot(l[d+1].x-c,l[d+1].y-h);for(let Lt=d+1;Lt<l.length-1;Lt++)B+=Math.hypot(l[Lt+1].x-l[Lt].x,l[Lt+1].y-l[Lt].y)}let N=Math.max(0,L.t-l[u].t),R=N>0?B/(N/1e3):0,D=Math.atan2(L.x-c,Math.max(15,h-L.y)),F=xe(B/(1.35*o),0,1),k=xe(R/Math.max(220,y),0,1.15),Y=P<=60?0:xe((P-60)/170,0,.65),V=xe((F*.58+xe(k,0,1)*.42)*(1-Y),0,1),{swingPoints:K,impactSampleIdx:j}=vy(l,i,f,m,14),it=Math.max(0,Number.isFinite(e)?e:0);if(x>1.38||y<180&&B<18)return{type:"SHOOT",shotStyle:"IMPACT_STRIKE",contactGrade:"WHIFF",speed:5.5,loft:1.3,curve:0,aimOffset:xe(f*.45,-.8,.8),impact:{u:f,v:m,radial:x,quality:0,holdMs:Math.round(it),impactSpeedPxS:Math.round(y),midDwellMs:Math.round(P),followThrough:0,loftDeg:13,spinRpm:0,speedKmh:20,swingPoints:K,impactSampleIdx:j}};let bt=x<=.96?Math.sqrt(Math.max(.24,1-.62*x*x)):xe(.68-(x-.96)*1.15,.28,.68),$=xe((it-Hh)/Ef,0,1),rt=xe((y-320)/1800,.12,1),yt=xe((17.8+rt*8.6+$*8.4)*bt*(.64+.36*V),8.5,35.5),Ct=xe(D-S,-1,1),pt=-f*.95+Ct*.65,kt=Math.abs(pt)<.12?0:xe(pt,-1.25,1.25),fe=it>Gh,It=xe(5.2-m*4.4+(fe?3.2:0)-(P>145?1.4:0),1.4,10.8),re=xe(S/.64-f*.18+(P>155?f>=0?.28:-.28:0),-1.15,1.15),Ot=Math.round(xe(bt*(.52+.48*V)*(fe?.72:1)*100,5,100)),Ft="CLEAN";x>.96||P>155||y<420||it>860||Ot<52?Ft="MISHIT":x<=.72&&y>=900&&V>=.6&&P<=65&&it<=Gh&&Ot>=82&&(Ft="PURE");let pe=Math.round(yt*3.6),ve=Math.round(Math.atan2(It,yt)*180/Math.PI),Oe=Math.round(kt*1650);return{type:"SHOOT",shotStyle:"IMPACT_STRIKE",contactGrade:Ft,speed:yt,loft:It,curve:kt,aimOffset:re,impact:{u:f,v:m,radial:x,quality:Ot,holdMs:Math.round(it),impactSpeedPxS:Math.round(y),midDwellMs:Math.round(P),followThrough:V,loftDeg:ve,spinRpm:Oe,speedKmh:pe,overcharged:fe,swingPoints:K,impactSampleIdx:j}}}function Ey(s,t=null,e=0,i={}){if(!Array.isArray(s)||s.length<2)return null;let n=hr.includes(i?.shotStyle)?i.shotStyle:"ANGLE_CURL",r=s[0],o=s[s.length-1],a=o.x-r.x,l=o.y-r.y,c=Math.hypot(a,l),h=r.x,d=r.x,u=r.y,f=r.y,m=0;for(let v=1;v<s.length;v++){let b=s[v],E=s[v-1];b.x<h&&(h=b.x),b.x>d&&(d=b.x),b.y<u&&(u=b.y),b.y>f&&(f=b.y),m+=Math.hypot(b.x-E.x,b.y-E.y)}let x=d-h,p=f-u,g=(h+d)*.5,_=(u+f)*.5;if(s.length>=8&&m>=120&&x>0&&p>0){let v=x/p,b=Math.max(x,p);if(v>=.38&&v<=2.6&&c<=.78*b){let E=0,y=null;for(let S=0;S<s.length;S++){let P=s[S].x-g,C=s[S].y-_;if(Math.hypot(P,C)<4)continue;let L=Math.atan2(C,P);if(y!==null){let B=L-y;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;E+=B}y=L}if(Math.abs(E)>=3.8)return{type:"MARSEILLE_TURN",spinDir:E>=0?1:-1}}}if(x>=60&&x>=p*.85){let v=Sy(s).filter(b=>Math.abs(b)>=26);for(let b=0;b<v.length-1;b++)if(v[b]*v[b+1]<0)return{type:"PHANTOM_DRIBBLE",firstDir:v[b]>=0?1:-1}}let M=Math.abs(a)>=42&&Math.abs(a)>Math.abs(l)*1.05;if(M){let v=a>0?1:-1;if(t&&typeof t.time=="number"&&e-t.time>=0&&e-t.time<=420&&v===-t.direction)return{type:"PHANTOM_DRIBBLE",firstDir:t.direction}}if(n==="IMPACT_STRIKE"){let v=wf(i?.ballBounds),{dMin:b}=Tf(s,v);if(l<=-45&&Math.abs(l)>=Math.abs(a)*.42||b<=1.25*v.r&&l<=-24)return by(s,i?.ballBounds??null,i?.holdMs??0)}else if(n==="ARC_DRAW"){if(l<=-55&&Math.abs(l)>=Math.abs(a)*.45){let b=xe(a/Math.max(100,Math.abs(l)),-1.15,1.15)*.92,E=Math.abs(b)<.08?0:xe(b,-1,1),y=bf(s,r,a,l);return{type:"SHOOT",curve:Math.abs(y)<12?0:xe(-y/48,-1,1),aimOffset:E,shotStyle:n}}}else if(n==="HOOK_FLICK"){let v=Math.max(1,Math.min(s.length-2,Math.floor(s.length*.55))),b=s[v],E=b.y-r.y,y=b.x-r.x;if(l<=-50&&(Math.abs(l)>=Math.abs(a)*.42||E<=-35&&Math.abs(E)>=Math.abs(y)*.6)){let P=Math.atan2(b.x-r.x,Math.max(20,r.y-b.y)),L=Math.atan2(o.x-b.x,Math.max(12,b.y-o.y))-P,B=Math.abs(L)<.16?0:xe(L/.65,-1,1),N=Math.abs(P)<.1?0:xe(P/.65,-1,1);return{type:"SHOOT",curve:B,aimOffset:N,shotStyle:n}}}else if(l<=-55&&Math.abs(l)>=Math.abs(a)*.5){let v=xe(a/Math.max(100,Math.abs(l)),-1.15,1.15),b=bf(s,r,a,l),E=v*.85+xe(b/70,-1,1)*.45;return{type:"SHOOT",curve:Math.abs(E)<.16?0:xe(E,-1,1),aimOffset:0,shotStyle:n}}return M?{type:"CUT",direction:a>0?1:-1}:null}var Bl=class{constructor(t,e,i={}){this.canvasEl=t||null,this.onGesture=typeof e=="function"?e:()=>{},this.options={enableKeyboard:i.enableKeyboard!==!1,fadeDurationMs:i.fadeDurationMs??.28*1e3},this.enabled=!0,this.shotStyle=hr.includes(i.shotStyle)?i.shotStyle:"ANGLE_CURL",this.points=[],this.trails=[],this._lastCut=null,this._activePointerId=null,this._ballBounds=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1,this._width=0,this._height=0,this._dpr=1,this._ctx=this.canvasEl&&typeof this.canvasEl.getContext=="function"?this.canvasEl.getContext("2d"):null,this._onPointerDown=n=>this._handlePointerDown(n),this._onPointerMove=n=>this._handlePointerMove(n),this._onPointerUp=n=>this._handlePointerUp(n),this._onPointerCancel=n=>this._handlePointerCancel(n),this._onKeyDown=n=>this._handleKeyDown(n),this.canvasEl&&typeof this.canvasEl.addEventListener=="function"&&(this.canvasEl.addEventListener("pointerdown",this._onPointerDown),this.canvasEl.addEventListener("pointermove",this._onPointerMove),this.canvasEl.addEventListener("pointerup",this._onPointerUp),this.canvasEl.addEventListener("pointercancel",this._onPointerCancel),this.resize()),this.options.enableKeyboard&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",this._onKeyDown)}_nowMs(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}_getCanvasPoint(t){let e=this.canvasEl&&typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():{left:0,top:0};return{x:t.clientX-e.left,y:t.clientY-e.top,t:this._nowMs()}}_pushTrail(t,e){!t||t.length<2||this.trails.push({points:t.slice(),color:e,age:0,duration:Math.max(.05,this.options.fadeDurationMs/1e3)})}_handlePointerDown(t){if(!this.enabled||this._activePointerId!==null)return;this._activePointerId=t.pointerId;try{this.canvasEl?.setPointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t);this._holdStartMs=e.t,this._frozenHoldMs=0,this._dragStartedMoving=!1,this.points=[e]}_handlePointerMove(t){if(!this.enabled||t.pointerId!==this._activePointerId)return;let e=this._getCanvasPoint(t);if(!this._dragStartedMoving&&this.points.length>=1){let n=this.points[0];Math.hypot(e.x-n.x,e.y-n.y)>yy&&(this._dragStartedMoving=!0,this._frozenHoldMs=Math.max(0,e.t-(this._holdStartMs??e.t)))}let i=this.points[this.points.length-1];(!i||Math.hypot(e.x-i.x,e.y-i.y)>=2)&&this.points.push(e)}_handlePointerUp(t){if(t.pointerId!==this._activePointerId)return;try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t),i=this.points[this.points.length-1];(!i||e.x!==i.x||e.y!==i.y)&&this.points.push(e);let n=e.t,r=this._dragStartedMoving?this._frozenHoldMs:Math.max(0,n-(this._holdStartMs??n)),o=this.points;if(this.points=[],this._activePointerId=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1,!this.enabled)return;let a=Ey(o,this._lastCut,n,{shotStyle:this.shotStyle,ballBounds:this._ballBounds,holdMs:r});this._pushTrail(o,My(a)),a&&(a.type==="CUT"?this._lastCut={direction:a.direction,time:n}:this._lastCut=null,this.onGesture(a))}_handlePointerCancel(t){if(t.pointerId===this._activePointerId){try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}this._pushTrail(this.points,un.NONE),this.points=[],this._activePointerId=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1}}_handleKeyDown(t){if(!this.enabled||t.repeat)return;let e=t.target;if(e&&(e.isContentEditable||e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;let i=null;switch(t.code){case"KeyA":case"ArrowLeft":i={type:"CUT",direction:-1};break;case"KeyD":case"ArrowRight":i={type:"CUT",direction:1};break;case"KeyO":i={type:"MARSEILLE_TURN",spinDir:1};break;case"KeyF":i={type:"PHANTOM_DRIBBLE",firstDir:1};break;case"KeyW":case"ArrowUp":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyQ":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyE":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle};break;default:return}(t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp")&&t.preventDefault?.(),this.onGesture(i)}setEnabled(t){this.enabled=!!t,this.enabled||(this.points=[],this._activePointerId=null,this._lastCut=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1)}setBallScreenBounds(t){if(!t){this._ballBounds=null;return}Number.isFinite(t.cx)&&Number.isFinite(t.cy)&&Number.isFinite(t.r)&&t.r>0&&(this._ballBounds={cx:t.cx,cy:t.cy,r:t.r})}getChargeState(t=this._nowMs()){let e=this._activePointerId!==null&&this._holdStartMs!==null,i=e?Math.max(0,this._dragStartedMoving?this._frozenHoldMs:t-this._holdStartMs):0,n=e&&this.enabled&&this.shotStyle==="IMPACT_STRIKE"&&!this._dragStartedMoving&&i>=Hh,r=xe((i-Hh)/Ef,0,1),o=i>Gh;return{isCharging:n,holdMs:i,chargeRatio:r,overcharged:o}}setShotStyle(t){return hr.includes(t)&&(this.shotStyle=t),this.shotStyle}getShotStyle(){return this.shotStyle}resize(){if(!this.canvasEl)return;let t=typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():null,e=t&&t.width>0?t.width:this.canvasEl.clientWidth||(typeof window<"u"?window.innerWidth:0),i=t&&t.height>0?t.height:this.canvasEl.clientHeight||(typeof window<"u"?window.innerHeight:0),n=xe(typeof window<"u"&&window.devicePixelRatio||1,1,2);this._width=e,this._height=i,this._dpr=n,e>0&&i>0&&(this.canvasEl.width=Math.round(e*n),this.canvasEl.height=Math.round(i*n),this._ctx?.setTransform?.(n,0,0,n,0,0))}_drawSmoothStroke(t,e,i,n,r){if(!e||e.length<2)return;let o=()=>{t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let l=1;l<e.length-1;l++){let c=(e[l].x+e[l+1].x)*.5,h=(e[l].y+e[l+1].y)*.5;t.quadraticCurveTo(e[l].x,e[l].y,c,h)}let a=e[e.length-1];t.lineTo(a.x,a.y)};t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=n*.85,t.strokeStyle=i,t.shadowColor=i,t.shadowBlur=18,t.lineWidth=r*1.65,o(),t.stroke(),t.globalAlpha=n,t.strokeStyle="#ffffff",t.shadowBlur=6,t.lineWidth=Math.max(1.5,r*.52),o(),t.stroke(),t.restore()}_drawImpactReticle(t,e){let{cx:i,cy:n,r}=this._ballBounds;t.save(),t.beginPath(),t.setLineDash([6,6]),t.arc(i,n,r,0,Math.PI*2),t.strokeStyle="rgba(226, 232, 240, 0.34)",t.lineWidth=1.5,t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(i,n,r*.45,0,Math.PI*2),t.strokeStyle="rgba(56, 189, 248, 0.28)",t.lineWidth=1.25,t.stroke(),t.fillStyle="rgba(248, 250, 252, 0.48)";let o=[[i,n,2],[i-r*.2,n,1.3],[i+r*.2,n,1.3],[i,n-r*.2,1.3],[i,n+r*.2,1.3]];for(let[l,c,h]of o)t.beginPath(),t.arc(l,c,h,0,Math.PI*2),t.fill();let a=this.getChargeState(e);if(a.isCharging){let l=r+8,c=-Math.PI*.5,h=c+Math.max(.06,a.chargeRatio)*Math.PI*2,d="#34d399",u=14;if(a.overcharged){let f=.5+.5*Math.sin(e*.025);d=f>.5?"#ef4444":"#fb7185",u=14+f*14}else a.chargeRatio>=.55&&(d="#fde047",u=18);t.beginPath(),t.arc(i,n,l,0,Math.PI*2),t.strokeStyle="rgba(15, 23, 42, 0.35)",t.lineWidth=4.5,t.stroke(),t.beginPath(),t.arc(i,n,l,c,h),t.lineCap="round",t.strokeStyle=d,t.shadowColor=d,t.shadowBlur=u,t.lineWidth=4.5,t.stroke()}t.restore()}renderTrail(t=0){let e=this._ctx;if(!e)return;let i=Math.max(0,Number.isFinite(t)?t:0);e.clearRect(0,0,this._width,this._height),this.enabled&&this.shotStyle==="IMPACT_STRIKE"&&this._ballBounds&&this._drawImpactReticle(e,this._nowMs());let n=[];for(let r=0;r<this.trails.length;r++){let o=this.trails[r];if(o.age+=i,o.age<o.duration){let a=1-o.age/o.duration,l=Math.pow(a,1.5);this._drawSmoothStroke(e,o.points,o.color,l,2+5*a),n.push(o)}}if(this.trails=n,this.points.length>=2&&this._drawSmoothStroke(e,this.points,un.active,.95,6),this.points.length>=1){let r=this.points[this.points.length-1];e.save(),e.fillStyle="#ffffff",e.shadowColor="#38bdf8",e.shadowBlur=16,e.beginPath(),e.arc(r.x,r.y,5,0,Math.PI*2),e.fill(),e.restore()}}destroy(){this.canvasEl&&typeof this.canvasEl.removeEventListener=="function"&&(this.canvasEl.removeEventListener("pointerdown",this._onPointerDown),this.canvasEl.removeEventListener("pointermove",this._onPointerMove),this.canvasEl.removeEventListener("pointerup",this._onPointerUp),this.canvasEl.removeEventListener("pointercancel",this._onPointerCancel)),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("keydown",this._onKeyDown),this._ctx&&this._ctx.clearRect(0,0,this._width,this._height),this.points=[],this.trails=[],this._activePointerId=null,this._lastCut=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1}};var Af=[523.25,587.33,659.25,783.99,880,1046.5],Dl=class{constructor(){this.ctx=null,this.muted=!1}unlock(){if(!(typeof window>"u")){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t}catch{this.ctx=null}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}toggleMute(){return this.muted=!this.muted,this.muted}haptic(t=20){if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(t)}catch{}}_ready(){return this.muted?!1:(this.unlock(),!!this.ctx)}_createNoiseBuffer(t){let e=this.ctx.sampleRate,i=Math.max(1,Math.floor(e*t)),n=this.ctx.createBuffer(1,i,e),r=n.getChannelData(0);for(let o=0;o<i;o++)r[o]=Math.random()*2-1;return n}playKick(t=.6){if(!this._ready())return;let e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle";let r=135+t*78;i.frequency.setValueAtTime(r,e),i.frequency.exponentialRampToValueAtTime(42,e+.11),n.gain.setValueAtTime(.28+t*.24,e),n.gain.exponentialRampToValueAtTime(.001,e+.13),i.connect(n),n.connect(this.ctx.destination),i.start(e),i.stop(e+.14);let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.06);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400+t*600,e),a.Q.setValueAtTime(1.1,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.11+t*.08,e),l.gain.exponentialRampToValueAtTime(.001,e+.055),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(e)}playPostHit(){if(!this._ready())return;let t=this.ctx.currentTime;[420,695,1180,1740].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=i===0?"triangle":"sine",n.frequency.setValueAtTime(e,t),r.gain.setValueAtTime(.18/(i+1),t),r.gain.exponentialRampToValueAtTime(.001,t+(i===0?.5:.42)),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.52)})}playTackle(){if(!this._ready())return;let t=this.ctx.currentTime,e=this._createNoiseBuffer(.16),i=e.getChannelData(0);for(let a=0;a<i.length;a++)i[a]*=1-a/i.length;let n=this.ctx.createBufferSource();n.buffer=e;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(950,t),r.frequency.exponentialRampToValueAtTime(320,t+.15);let o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t)}playWhistle(t="kickoff"){if(!this._ready())return;let e=this.ctx.currentTime,i=t==="fulltime"?[[0,.16],[.22,.16],[.44,.42]]:[[0,.24]];for(let[n,r]of i){let o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(2750,e+n),a.frequency.setValueAtTime(34,e+n),l.gain.setValueAtTime(95,e+n),a.connect(l),l.connect(o.frequency),c.gain.setValueAtTime(.001,e+n),c.gain.linearRampToValueAtTime(.11,e+n+.02),c.gain.setValueAtTime(.11,e+n+r-.03),c.gain.exponentialRampToValueAtTime(.001,e+n+r),o.connect(c),c.connect(this.ctx.destination),o.start(e+n),a.start(e+n),o.stop(e+n+r+.02),a.stop(e+n+r+.02)}}playGoalCheer(){if(!this._ready())return;let t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((o,a)=>{let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle";let h=t+a*.055;l.frequency.setValueAtTime(o,h),c.gain.setValueAtTime(.001,h),c.gain.linearRampToValueAtTime(.12,h+.04),c.gain.exponentialRampToValueAtTime(.001,h+.78),l.connect(c),c.connect(this.ctx.destination),l.start(h),l.stop(h+.8)});let i=this.ctx.createBufferSource();i.buffer=this._createNoiseBuffer(1.1);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(1180,t+.35),n.frequency.exponentialRampToValueAtTime(520,t+1.08),n.Q.setValueAtTime(.7,t);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.14,t+.14),r.gain.exponentialRampToValueAtTime(.001,t+1.08),i.connect(n),n.connect(r),r.connect(this.ctx.destination),i.start(t)}playComboChime(t=1){if(!this._ready())return;let e=this.ctx.currentTime,i=Math.max(0,Math.min(Af.length-1,Math.floor(t)-1)),n=Af[i],r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,e),o.type="triangle",o.frequency.setValueAtTime(n*2,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.06,e),l.gain.exponentialRampToValueAtTime(.001,e+.12),a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.18,e+.012),a.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(a),o.connect(l),l.connect(a),a.connect(this.ctx.destination),r.start(e),o.start(e),r.stop(e+.36),o.stop(e+.15)}playWhoosh(t="CUT"){if(!this._ready())return;let e=this.ctx.currentTime,i=String(t).toUpperCase(),n=i.includes("MARSEILLE")?.24:i.includes("PHANTOM")?.19:.14,r=i.includes("PHANTOM")?1650:i.includes("MARSEILLE")?760:1200,o=i.includes("MARSEILLE")?2100:380,a=this.ctx.createBufferSource();a.buffer=this._createNoiseBuffer(n);let l=this.ctx.createBiquadFilter();l.type="bandpass",l.Q.setValueAtTime(i.includes("MARSEILLE")?2.2:1.5,e),l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(o,e+n);let c=this.ctx.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(i.includes("CUT")?.16:.21,e+n*.3),c.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(e)}playBlock(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(118,t),e.frequency.exponentialRampToValueAtTime(38,t+.14),i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.17)}playSave(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this._createNoiseBuffer(.09);let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1850,t),i.Q.setValueAtTime(1.2,t);let n=this.ctx.createGain();n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.085),e.connect(i),i.connect(n),n.connect(this.ctx.destination),e.start(t);let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(210,t),r.frequency.exponentialRampToValueAtTime(75,t+.08),o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(o),o.connect(this.ctx.destination),r.start(t),r.stop(t+.1)}playZoneStart(){if(!this._ready())return;let t=this.ctx.currentTime;[261.63,392,523.25].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type=i===0?"sawtooth":"triangle",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*2,t+.48),r.type="lowpass",r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3800,t+.45),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(i===0?.09:.075,t+.12),o.gain.exponentialRampToValueAtTime(.001,t+.56),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t),n.stop(t+.58)})}playPureStrike(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(148,t),e.frequency.exponentialRampToValueAtTime(34,t+.19),i.gain.setValueAtTime(.42,t),i.gain.exponentialRampToValueAtTime(.001,t+.21),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.22);let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(64,t+.11),r.gain.setValueAtTime(.28,t),r.gain.exponentialRampToValueAtTime(.001,t+.12),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.13),[760,1520].forEach((c,h)=>{let d=this.ctx.createOscillator(),u=this.ctx.createGain();d.type=h===0?"triangle":"sine",d.frequency.setValueAtTime(c,t),d.frequency.exponentialRampToValueAtTime(c*.42,t+.065),u.gain.setValueAtTime(h===0?.14:.085,t),u.gain.exponentialRampToValueAtTime(.001,t+.075),d.connect(u),u.connect(this.ctx.destination),d.start(t),d.stop(t+.08)});let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.065);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(2400,t),a.Q.setValueAtTime(1.1,t);let l=this.ctx.createGain();l.gain.setValueAtTime(.26,t),l.gain.exponentialRampToValueAtTime(.001,t+.06),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(t)}playMishit(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(104,t),e.frequency.exponentialRampToValueAtTime(42,t+.11),i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.13);let n=this.ctx.createBufferSource();n.buffer=this._createNoiseBuffer(.11);let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(520,t),r.frequency.exponentialRampToValueAtTime(230,t+.1),r.Q.setValueAtTime(.9,t);let o=this.ctx.createGain();o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.105),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t)}playWhiff(){if(!this._ready())return;let t=this.ctx.currentTime,e=.24,i=this.ctx.createBufferSource();i.buffer=this._createNoiseBuffer(e);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.setValueAtTime(2,t),n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(1380,t+e*.44),n.frequency.exponentialRampToValueAtTime(240,t+e);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.22,t+e*.42),r.gain.exponentialRampToValueAtTime(.001,t+e),i.connect(n),n.connect(r),r.connect(this.ctx.destination),i.start(t)}};var os=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new A);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new A);let i=this.elements,n=t.x,r=t.y,o=t.z;return e.x=i[0]*n+i[1]*r+i[2]*o,e.y=i[3]*n+i[4]*r+i[5]*o,e.z=i[6]*n+i[7]*r+i[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let i=this.elements,n=t.elements,r=e.elements,o=i[0],a=i[1],l=i[2],c=i[3],h=i[4],d=i[5],u=i[6],f=i[7],m=i[8],x=n[0],p=n[1],g=n[2],_=n[3],M=n[4],v=n[5],b=n[6],E=n[7],y=n[8];return r[0]=o*x+a*_+l*b,r[1]=o*p+a*M+l*E,r[2]=o*g+a*v+l*y,r[3]=c*x+h*_+d*b,r[4]=c*p+h*M+d*E,r[5]=c*g+h*v+d*y,r[6]=u*x+f*_+m*b,r[7]=u*p+f*M+m*E,r[8]=u*g+f*v+m*y,e}scale(t,e){e===void 0&&(e=new s);let i=this.elements,n=e.elements;for(let r=0;r!==3;r++)n[3*r+0]=t.x*i[3*r+0],n[3*r+1]=t.y*i[3*r+1],n[3*r+2]=t.z*i[3*r+2];return e}solve(t,e){e===void 0&&(e=new A);let i=3,n=4,r=[],o,a;for(o=0;o<i*n;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+n*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,d=4,u;do{if(o=c-l,r[o+n*o]===0){for(a=o+1;a<c;a++)if(r[o+n*a]!==0){h=d;do u=d-h,r[u+n*o]+=r[u+n*a];while(--h);break}}if(r[o+n*o]!==0)for(a=o+1;a<c;a++){let f=r[o+n*a]/r[o+n*o];h=d;do u=d-h,r[u+n*a]=u<=o?0:r[u+n*a]-r[u+n*o]*f;while(--h)}}while(--l);if(e.z=r[2*n+3]/r[2*n+2],e.y=(r[1*n+3]-r[1*n+2]*e.z)/r[1*n+1],e.x=(r[0*n+3]-r[0*n+2]*e.z-r[0*n+1]*e.y)/r[0*n+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,i){if(i===void 0)return this.elements[e+3*t];this.elements[e+3*t]=i}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let i=0;i<9;i++)t+=this.elements[i]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,i=6,n=wy,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)n[r+i*o]=this.elements[r+3*o];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,l=a,c,h=i,d;do{if(r=l-a,n[r+i*r]===0){for(o=r+1;o<l;o++)if(n[r+i*o]!==0){c=h;do d=h-c,n[d+i*r]+=n[d+i*o];while(--c);break}}if(n[r+i*r]!==0)for(o=r+1;o<l;o++){let u=n[r+i*o]/n[r+i*r];c=h;do d=h-c,n[d+i*o]=d<=r?0:n[d+i*o]-n[d+i*r]*u;while(--c)}}while(--a);r=2;do{o=r-1;do{let u=n[r+i*o]/n[r+i*r];c=i;do d=i-c,n[d+i*o]=n[d+i*o]-n[d+i*r]*u;while(--c)}while(o--)}while(--r);r=2;do{let u=1/n[r+i*r];c=i;do d=i-c,n[d+i*r]=n[d+i*r]*u;while(--c)}while(r--);r=2;do{o=2;do{if(d=n[e+o+i*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,i=t.y,n=t.z,r=t.w,o=e+e,a=i+i,l=n+n,c=e*o,h=e*a,d=e*l,u=i*a,f=i*l,m=n*l,x=r*o,p=r*a,g=r*l,_=this.elements;return _[0]=1-(u+m),_[1]=h-g,_[2]=d+p,_[3]=h+g,_[4]=1-(c+m),_[5]=f-x,_[6]=d-p,_[7]=f+x,_[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,i=t.elements,n;return i[0]=e[0],i[4]=e[4],i[8]=e[8],n=e[1],i[1]=e[3],i[3]=n,n=e[2],i[2]=e[6],i[6]=n,n=e[5],i[5]=e[7],i[7]=n,t}},wy=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],A=class s{constructor(t,e,i){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),this.x=t,this.y=e,this.z=i}cross(t,e){e===void 0&&(e=new s);let i=t.x,n=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*n,e.y=l*i-o*r,e.z=o*n-a*i,e}set(t,e,i){return this.x=t,this.y=e,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new os([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,i=this.z,n=Math.sqrt(t*t+e*e+i*i);if(n>0){let r=1/n;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return n}unit(t){t===void 0&&(t=new s);let e=this.x,i=this.y,n=this.z,r=Math.sqrt(e*e+i*i+n*n);return r>0?(r=1/r,t.x=e*r,t.y=i*r,t.z=n*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,i=this.z;return Math.sqrt(t*t+e*e+i*i)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-i)*(o-i)+(a-n)*(a-n))}distanceSquared(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-i)*(o-i)+(a-n)*(a-n)}scale(t,e){e===void 0&&(e=new s);let i=this.x,n=this.y,r=this.z;return e.x=t*i,e.y=t*n,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,i){return i===void 0&&(i=new s),i.x=this.x+t*e.x,i.y=this.y+t*e.y,i.z=this.z+t*e.z,i}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let i=this.length();if(i>0){let n=Ty,r=1/i;n.set(this.x*r,this.y*r,this.z*r);let o=Ay;Math.abs(n.x)<.9?(o.set(1,0,0),n.cross(o,t)):(o.set(0,1,0),n.cross(o,t)),n.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,i){let n=this.x,r=this.y,o=this.z;i.x=n+(t.x-n)*e,i.y=r+(t.y-r)*e,i.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Rf),Rf.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};A.ZERO=new A(0,0,0);A.UNIT_X=new A(1,0,0);A.UNIT_Y=new A(0,1,0);A.UNIT_Z=new A(0,0,1);var Ty=new A,Ay=new A,Rf=new A,Ri=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new A,this.upperBound=new A,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,i,n){let r=this.lowerBound,o=this.upperBound,a=i;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Cf),c=Cf),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),n&&(r.x-=n,r.y-=n,r.z-=n,o.x+=n,o.y+=n,o.z+=n),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,i=this.upperBound,n=t.lowerBound,r=t.upperBound,o=n.x<=i.x&&i.x<=r.x||e.x<=r.x&&r.x<=i.x,a=n.y<=i.y&&i.y<=r.y||e.y<=r.y&&r.y<=i.y,l=n.z<=i.z&&i.z<=r.z||e.z<=r.z&&r.z<=i.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,i=this.upperBound,n=t.lowerBound,r=t.upperBound;return e.x<=n.x&&i.x>=r.x&&e.y<=n.y&&i.y>=r.y&&e.z<=n.z&&i.z>=r.z}getCorners(t,e,i,n,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let i=Pf,n=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=i[u];t.pointToLocal(f,f)}return e.setFromPoints(i)}toWorldFrame(t,e){let i=Pf,n=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,r,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=i[u];t.pointToWorld(f,f)}return e.setFromPoints(i)}overlapsRay(t){let{direction:e,from:i}=t,n=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*r,h=(this.upperBound.y-i.y)*r,d=(this.lowerBound.z-i.z)*o,u=(this.upperBound.z-i.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(m<0||f>m)}},Cf=new A,Pf=[new A,new A,new A,new A,new A,new A,new A,new A],Hl=class{constructor(){this.matrix=[]}get(t,e){let{index:i}=t,{index:n}=e;if(n>i){let r=n;n=i,i=r}return this.matrix[(i*(i+1)>>1)+n-1]}set(t,e,i){let{index:n}=t,{index:r}=e;if(r>n){let o=r;r=n,n=o}this.matrix[(n*(n+1)>>1)+r-1]=i?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Gl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;return i[t]===void 0&&(i[t]=[]),i[t].includes(e)||i[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return!!(i[t]!==void 0&&i[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let i=this._listeners;if(i[t]===void 0)return this;let n=i[t].indexOf(e);return n!==-1&&i[t].splice(n,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let i=this._listeners[t.type];if(i!==void 0){t.target=this;for(let n=0,r=i.length;n<r;n++)i[n].call(this,t)}return this}},mi=class s{constructor(t,e,i,n){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=t,this.y=e,this.z=i,this.w=n}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let i=Math.sin(e*.5);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new A),this.normalize();let e=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/i,t.y=this.y/i,t.z=this.z/i),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let i=Ry,n=Cy;t.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{let i=t.cross(e);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let i=this.x,n=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=i*h+o*a+n*c-r*l,e.y=n*h+o*l+r*a-i*c,e.z=r*h+o*c+i*l-n*a,e.w=o*h-i*a-n*l-r*c,e}inverse(t){t===void 0&&(t=new s);let e=this.x,i=this.y,n=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+i*i+n*n+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new A);let i=t.x,n=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*r-l*n,d=c*n+l*i-o*r,u=c*r+o*n-a*i,f=-o*i-a*n-l*r;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let i,n,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(i=2*Math.atan2(o,c),n=Math.PI/2,r=0),h<-.499&&(i=-2*Math.atan2(o,c),n=-Math.PI/2,r=0),i===void 0){let d=o*o,u=a*a,f=l*l;i=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),n=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=i,t.z=n,t.x=r}setFromEuler(t,e,i,n){n===void 0&&(n="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(i/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):n==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):n==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):n==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):n==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):n==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,i){i===void 0&&(i=new s);let n=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,m,x,p;return f=n*l+r*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),m=Math.sin(u),x=Math.sin((1-e)*u)/m,p=Math.sin(e*u)/m):(x=1-e,p=e),i.x=x*n+p*l,i.y=x*r+p*c,i.z=x*o+p*h,i.w=x*a+p*d,i}integrate(t,e,i,n){n===void 0&&(n=new s);let r=t.x*i.x,o=t.y*i.y,a=t.z*i.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return n.x+=u*(r*d+o*h-a*c),n.y+=u*(o*d+a*l-r*h),n.z+=u*(a*d+r*c-o*l),n.w+=u*(-r*l-o*c-a*h),n}},Ry=new A,Cy=new A,Py={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Et=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Et.idCounter=0;Et.types=Py;var de=class s{constructor(t){t===void 0&&(t={}),this.position=new A,this.quaternion=new mi,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,i,n){return n===void 0&&(n=new A),i.vsub(t,n),e.conjugate(If),If.vmult(n,n),n}static pointToWorldFrame(t,e,i,n){return n===void 0&&(n=new A),e.vmult(i,n),n.vadd(t,n),n}static vectorToWorldFrame(t,e,i){return i===void 0&&(i=new A),t.vmult(e,i),i}static vectorToLocalFrame(t,e,i,n){return n===void 0&&(n=new A),e.w*=-1,e.vmult(i,n),e.w*=-1,n}},If=new mi,Vl=class s extends Et{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:i=[],normals:n=[],axes:r,boundingSphereRadius:o}=t;super({type:Et.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,i=this.uniqueEdges;i.length=0;let n=new A;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],n),n.normalize();let h=!1;for(let d=0;d!==i.length;d++)if(i[d].almostEquals(n)||i[d].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let n=0;n<this.faces[t].length;n++)if(!this.vertices[this.faces[t][n]])throw new Error(`Vertex ${this.faces[t][n]} not found!`);let e=this.faceNormals[t]||new A;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let i=this.vertices[this.faces[t][0]];if(e.dot(i)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[t].length;n++)console.warn(`.vertices[${this.faces[t][n]}] = Vec3(${this.vertices[this.faces[t][n]].toString()})`)}}}getFaceNormal(t,e){let i=this.faces[t],n=this.vertices[i[0]],r=this.vertices[i[1]],o=this.vertices[i[2]];s.computeNormal(n,r,o,e)}static computeNormal(t,e,i,n){let r=new A,o=new A;e.vsub(t,o),i.vsub(e,r),r.cross(o,n),n.isZero()||n.normalize()}clipAgainstHull(t,e,i,n,r,o,a,l,c){let h=new A,d=-1,u=-Number.MAX_VALUE;for(let m=0;m<i.faces.length;m++){h.copy(i.faceNormals[m]),r.vmult(h,h);let x=h.dot(o);x>u&&(u=x,d=m)}let f=[];for(let m=0;m<i.faces[d].length;m++){let x=i.vertices[i.faces[d][m]],p=new A;p.copy(x),r.vmult(p,p),n.vadd(p,p),f.push(p)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,i,n,r,o,a,l){let c=new A,h=new A,d=new A,u=new A,f=new A,m=new A,x=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let g=0;g!==p.uniqueAxes.length;g++){i.vmult(p.uniqueAxes[g],c);let _=p.testSepAxis(c,t,e,i,n,r);if(_===!1)return!1;_<x&&(x=_,o.copy(c))}else{let g=a?a.length:p.faces.length;for(let _=0;_<g;_++){let M=a?a[_]:_;c.copy(p.faceNormals[M]),i.vmult(c,c);let v=p.testSepAxis(c,t,e,i,n,r);if(v===!1)return!1;v<x&&(x=v,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){r.vmult(t.uniqueAxes[g],h);let _=p.testSepAxis(h,t,e,i,n,r);if(_===!1)return!1;_<x&&(x=_,o.copy(h))}else{let g=l?l.length:t.faces.length;for(let _=0;_<g;_++){let M=l?l[_]:_;h.copy(t.faceNormals[M]),r.vmult(h,h);let v=p.testSepAxis(h,t,e,i,n,r);if(v===!1)return!1;v<x&&(x=v,o.copy(h))}}for(let g=0;g!==p.uniqueEdges.length;g++){i.vmult(p.uniqueEdges[g],u);for(let _=0;_!==t.uniqueEdges.length;_++)if(r.vmult(t.uniqueEdges[_],f),u.cross(f,m),!m.almostZero()){m.normalize();let M=p.testSepAxis(m,t,e,i,n,r);if(M===!1)return!1;M<x&&(x=M,o.copy(m))}}return n.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,i,n,r,o){let a=this;s.project(a,t,i,n,Vh),s.project(e,t,r,o,Wh);let l=Vh[0],c=Vh[1],h=Wh[0],d=Wh[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let i=new A,n=new A;this.computeLocalAABB(n,i);let r=i.x-n.x,o=i.y-n.y,a=i.z-n.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],i=this.faceNormals[t],n=this.vertices[e[0]];return-i.dot(n)}clipFaceAgainstHull(t,e,i,n,r,o,a){let l=new A,c=new A,h=new A,d=new A,u=new A,f=new A,m=new A,x=new A,p=this,g=[],_=n,M=g,v=-1,b=Number.MAX_VALUE;for(let C=0;C<p.faces.length;C++){l.copy(p.faceNormals[C]),i.vmult(l,l);let L=l.dot(t);L<b&&(b=L,v=C)}if(v<0)return;let E=p.faces[v];E.connectedFaces=[];for(let C=0;C<p.faces.length;C++)for(let L=0;L<p.faces[C].length;L++)E.indexOf(p.faces[C][L])!==-1&&C!==v&&E.connectedFaces.indexOf(C)===-1&&E.connectedFaces.push(C);let y=E.length;for(let C=0;C<y;C++){let L=p.vertices[E[C]],B=p.vertices[E[(C+1)%y]];L.vsub(B,c),h.copy(c),i.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[v]),i.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(L),i.vmult(f,f),e.vadd(f,f);let N=E.connectedFaces[C];m.copy(this.faceNormals[N]);let R=this.getPlaneConstantOfFace(N);x.copy(m),i.vmult(x,x);let D=R-x.dot(e);for(this.clipFaceAgainstPlane(_,M,x,D);_.length;)_.shift();for(;M.length;)_.push(M.shift())}m.copy(this.faceNormals[v]);let S=this.getPlaneConstantOfFace(v);x.copy(m),i.vmult(x,x);let P=S-x.dot(e);for(let C=0;C<_.length;C++){let L=x.dot(_[C])+P;if(L<=r&&(console.log(`clamped: depth=${L} to minDist=${r}`),L=r),L<=o){let B=_[C];if(L<=1e-6){let N={point:B,normal:x,depth:L};a.push(N)}}}}clipFaceAgainstPlane(t,e,i,n){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=i.dot(l)+n;for(let h=0;h<a;h++){if(c=t[h],o=i.dot(c)+n,r<0)if(o<0){let d=new A;d.copy(c),e.push(d)}else{let d=new A;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){let d=new A;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new A);let i=this.vertices,n=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(i[r],n[r]),t.vadd(n[r],n[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let i=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){let r=i[n];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new A);let i=this.faceNormals,n=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(i[r],n[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let i=0;i!==e.length;i++){let n=e[i].lengthSquared();n>t&&(t=n)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,i,n){let r=this.vertices,o,a,l,c,h,d,u=new A;for(let f=0;f<r.length;f++){u.copy(r[f]),e.vmult(u,u),t.vadd(u,u);let m=u;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(d===void 0||m.z>d)&&(d=m.z)}i.set(o,a,l),n.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new A);let e=this.vertices;for(let i=0;i<e.length;i++)t.vadd(e[i],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let i=this.vertices.length,n=this.vertices;if(e){for(let r=0;r<i;r++){let o=n[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<i;r++){let o=n[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,i=this.faces,n=this.faceNormals,r=null,o=new A;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=n[a],c=e[i[a][0]],h=new A;t.vsub(c,h);let d=l.dot(h),u=new A;o.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,i,n,r){let o=t.vertices.length,a=Ly,l=0,c=0,h=Ny,d=t.vertices;h.setZero(),de.vectorToLocalFrame(i,n,e,a),de.pointToLocalFrame(i,n,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let m=d[f].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},Vh=[],Wh=[],Iy=new A,Ly=new A,Ny=new A,kn=class s extends Et{constructor(t){super({type:Et.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,i=this.halfExtents.z,n=A,r=[new n(-t,-e,-i),new n(t,-e,-i),new n(t,e,-i),new n(-t,e,-i),new n(-t,-e,i),new n(t,-e,i),new n(t,e,i),new n(-t,e,i)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new Vl({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new A),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,i){let n=t;i.x=1/12*e*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*e*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*e*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(t,e){let i=t,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),e!==void 0)for(let r=0;r!==i.length;r++)e.vmult(i[r],i[r]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,i){let n=this.halfExtents,r=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let o=0;o<r.length;o++)rs.set(r[o][0],r[o][1],r[o][2]),e.vmult(rs,rs),t.vadd(rs,rs),i(rs.x,rs.y,rs.z)}calculateWorldAABB(t,e,i,n){let r=this.halfExtents;dn[0].set(r.x,r.y,r.z),dn[1].set(-r.x,r.y,r.z),dn[2].set(-r.x,-r.y,r.z),dn[3].set(-r.x,-r.y,-r.z),dn[4].set(r.x,-r.y,-r.z),dn[5].set(r.x,r.y,-r.z),dn[6].set(-r.x,r.y,-r.z),dn[7].set(r.x,-r.y,r.z);let o=dn[0];e.vmult(o,o),t.vadd(o,o),n.copy(o),i.copy(o);for(let a=1;a<8;a++){let l=dn[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),d>n.z&&(n.z=d),c<i.x&&(i.x=c),h<i.y&&(i.y=h),d<i.z&&(i.z=d)}}},rs=new A,dn=[new A,new A,new A,new A,new A,new A,new A,new A],su={DYNAMIC:1,STATIC:2,KINEMATIC:4},ru={AWAKE:0,SLEEPY:1,SLEEPING:2},Vt=class s extends Gl{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new A,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new A,this.previousPosition=new A,this.interpolatedPosition=new A,this.initPosition=new A,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new A,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new A,this.force=new A;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new A,this.quaternion=new mi,this.initQuaternion=new mi,this.previousQuaternion=new mi,this.interpolatedQuaternion=new mi,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new A,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new A,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new A,this.invInertia=new A,this.invInertiaWorld=new os,this.invMassSolve=0,this.invInertiaSolve=new A,this.invInertiaWorldSolve=new os,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new A(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new A(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Ri,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new A,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;e===s.AWAKE&&i<n?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&i>n?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new A),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new A),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e}addShape(t,e,i){let n=new A,r=new mi;return e&&n.copy(e),i&&r.copy(i),this.shapes.push(t),this.shapeOffsets.push(n),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,i=t.length,n=0;for(let r=0;r!==i;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){let t=this.shapes,e=this.shapeOffsets,i=this.shapeOrientations,n=t.length,r=By,o=Dy,a=this.quaternion,l=this.aabb,c=Fy;for(let h=0;h!==n;h++){let d=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(i[h],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let i=Oy,n=Uy;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(e,i),i.mmult(n,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let i=ky;e.cross(t,i),this.force.vadd(t,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;let i=Hy,n=Gy;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyForce(i,n)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let i=e,n=Vy;n.copy(t),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);let r=Wy;i.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;let i=qy,n=Xy;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyImpulse(i,n)}updateMassProperties(){let t=Yy;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,i=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),kn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!i?1/e.x:0,e.y>0&&!i?1/e.y:0,e.z>0&&!i?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let i=new A;return t.vsub(this.position,i),this.angularVelocity.cross(i,e),this.velocity.vadd(e,e),e}integrate(t,e,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let n=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;n.x+=a.x*f*u.x,n.y+=a.y*f*u.y,n.z+=a.z*f*u.z;let m=d.elements,x=this.angularFactor,p=l.x*x.x,g=l.y*x.y,_=l.z*x.z;r.x+=t*(m[0]*p+m[1]*g+m[2]*_),r.y+=t*(m[3]*p+m[4]*g+m[5]*_),r.z+=t*(m[6]*p+m[7]*g+m[8]*_),o.x+=n.x*t,o.y+=n.y*t,o.z+=n.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Vt.idCounter=0;Vt.COLLIDE_EVENT_NAME="collide";Vt.DYNAMIC=su.DYNAMIC;Vt.STATIC=su.STATIC;Vt.KINEMATIC=su.KINEMATIC;Vt.AWAKE=ru.AWAKE;Vt.SLEEPY=ru.SLEEPY;Vt.SLEEPING=ru.SLEEPING;Vt.wakeupEvent={type:"wakeup"};Vt.sleepyEvent={type:"sleepy"};Vt.sleepEvent={type:"sleep"};var By=new A,Dy=new mi,Fy=new Ri,Oy=new os,Uy=new os,zy=new os,ky=new A,Hy=new A,Gy=new A,Vy=new A,Wy=new A,qy=new A,Xy=new A,Yy=new A,Wl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Vt.STATIC)!==0||t.sleepState===Vt.SLEEPING)&&((e.type&Vt.STATIC)!==0||e.sleepState===Vt.SLEEPING))}intersectionTest(t,e,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,i,n):this.doBoundingSphereBroadphase(t,e,i,n)}doBoundingSphereBroadphase(t,e,i,n){let r=Zy;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(i.push(t),n.push(e))}doBoundingBoxBroadphase(t,e,i,n){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(i.push(t),n.push(e))}makePairsUnique(t,e){let i=$y,n=Ky,r=Jy,o=t.length;for(let a=0;a!==o;a++)n[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=n[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){let l=i.keys.pop(),c=i[l];t.push(n[c]),e.push(r[c]),delete i[l]}}setWorld(t){}static boundingSphereCheck(t,e){let i=new A;t.position.vsub(e.position,i);let n=t.shapes[0],r=e.shapes[0];return Math.pow(n.boundingSphereRadius+r.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(t,e,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Zy=new A;new A;new mi;new A;var $y={keys:[]},Ky=[],Jy=[];new A;var gT=new A;new A;var $h=class extends Wl{constructor(){super()}collisionPairs(t,e,i){let n=t.bodies,r=n.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=n[l],a=n[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,i)}aabbQuery(t,e,i){i===void 0&&(i=[]);for(let n=0;n<t.bodies.length;n++){let r=t.bodies[n];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&i.push(r)}return i}},fr=class{constructor(){this.rayFromWorld=new A,this.rayToWorld=new A,this.hitNormalWorld=new A,this.hitPointWorld=new A,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,i,n,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=r,this.body=o,this.distance=a}},Vf,Wf,qf,Xf,Yf,Zf,$f,ou={CLOSEST:1,ANY:2,ALL:4};Vf=Et.types.SPHERE;Wf=Et.types.PLANE;qf=Et.types.BOX;Xf=Et.types.CYLINDER;Yf=Et.types.CONVEXPOLYHEDRON;Zf=Et.types.HEIGHTFIELD;$f=Et.types.TRIMESH;var Ui=class s{get[Vf](){return this._intersectSphere}get[Wf](){return this._intersectPlane}get[qf](){return this._intersectBox}get[Xf](){return this._intersectConvex}get[Yf](){return this._intersectConvex}get[Zf](){return this._intersectHeightfield}get[$f](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new A),e===void 0&&(e=new A),this.from=t.clone(),this.to=e.clone(),this.direction=new A,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new fr,this.hasHit=!1,this.callback=i=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new fr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Lf),qh.length=0,t.broadphase.aabbQuery(t,Lf,qh),this.intersectBodies(qh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let i=this.checkCollisionResponse;if(i&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let n=jy,r=Qy;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(i&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],n),n.vadd(t.position,n),this.intersectShape(l,r,n,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let i=0,n=t.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(t[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,i,n){let r=this.from;if(mv(r,this.direction,i)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,i,n,t)}_intersectBox(t,e,i,n,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,i,n,r)}_intersectPlane(t,e,i,n,r){let o=this.from,a=this.to,l=this.direction,c=new A(0,0,1);e.vmult(c,c);let h=new A;o.vsub(i,h);let d=h.dot(c);a.vsub(i,h);let u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let m=new A,x=new A,p=new A;o.vsub(i,m);let g=-c.dot(m)/f;l.scale(g,x),o.vadd(x,p),this.reportIntersection(c,p,r,n,-1)}getAABB(t){let{lowerBound:e,upperBound:i}=t,n=this.to,r=this.from;e.x=Math.min(n.x,r.x),e.y=Math.min(n.y,r.y),e.z=Math.min(n.z,r.z),i.x=Math.max(n.x,r.x),i.y=Math.max(n.y,r.y),i.z=Math.max(n.z,r.z)}_intersectHeightfield(t,e,i,n,r){t.data,t.elementSize;let o=tv;o.from.copy(this.from),o.to.copy(this.to),de.pointToLocalFrame(i,e,o.from,o.from),de.pointToLocalFrame(i,e,o.to,o.to),o.updateDirection();let a=ev,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new Ri;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let m=c;m<d;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),de.pointToWorldFrame(i,e,t.pillarOffset,Fl),this._intersectConvex(t.pillarConvex,e,Fl,n,r,Nf),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),de.pointToWorldFrame(i,e,t.pillarOffset,Fl),this._intersectConvex(t.pillarConvex,e,Fl,n,r,Nf)}}}_intersectSphere(t,e,i,n,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-i.x)+(a.y-o.y)*(o.y-i.y)+(a.z-o.z)*(o.z-i.z)),d=(o.x-i.x)**2+(o.y-i.y)**2+(o.z-i.z)**2-l**2,u=h**2-4*c*d,f=iv,m=nv;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1);else{let x=(-h-Math.sqrt(u))/(2*c),p=(-h+Math.sqrt(u))/(2*c);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1))}}_intersectConvex(t,e,i,n,r,o){let a=sv,l=Bf,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,m=this.from,x=this.to,p=m.distanceTo(x),g=c?c.length:h.length,_=this.result;for(let M=0;!_.shouldStop&&M<g;M++){let v=c?c[M]:M,b=h[v],E=u[v],y=e,S=i;l.copy(d[b[0]]),y.vmult(l,l),l.vadd(S,l),l.vsub(m,l),y.vmult(E,a);let P=f.dot(a);if(Math.abs(P)<this.precision)continue;let C=a.dot(l)/P;if(!(C<0)){f.scale(C,_i),_i.vadd(m,_i),Ji.copy(d[b[0]]),y.vmult(Ji,Ji),S.vadd(Ji,Ji);for(let L=1;!_.shouldStop&&L<b.length-1;L++){fn.copy(d[b[L]]),pn.copy(d[b[L+1]]),y.vmult(fn,fn),y.vmult(pn,pn),S.vadd(fn,fn),S.vadd(pn,pn);let B=_i.distanceTo(m);!(s.pointInTriangle(_i,Ji,fn,pn)||s.pointInTriangle(_i,fn,Ji,pn))||B>p||this.reportIntersection(a,_i,r,n,v)}}}}_intersectTrimesh(t,e,i,n,r,o){let a=av,l=fv,c=pv,h=Bf,d=lv,u=cv,f=hv,m=dv,x=uv,p=t.indices;t.vertices;let g=this.from,_=this.to,M=this.direction;c.position.copy(i),c.quaternion.copy(e),de.vectorToLocalFrame(i,e,M,d),de.pointToLocalFrame(i,e,g,u),de.pointToLocalFrame(i,e,_,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let v=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let b=0,E=l.length;!this.result.shouldStop&&b!==E;b++){let y=l[b];t.getNormal(y,a),t.getVertex(p[y*3],Ji),Ji.vsub(u,h);let S=d.dot(a),P=a.dot(h)/S;if(P<0)continue;d.scale(P,_i),_i.vadd(u,_i),t.getVertex(p[y*3+1],fn),t.getVertex(p[y*3+2],pn);let C=_i.distanceSquared(u);!(s.pointInTriangle(_i,fn,Ji,pn)||s.pointInTriangle(_i,Ji,fn,pn))||C>v||(de.vectorToWorldFrame(e,a,x),de.pointToWorldFrame(i,e,_i,m),this.reportIntersection(x,m,r,n,y))}l.length=0}reportIntersection(t,e,i,n,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(o,a,t,e,i,n,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,i,n){n.vsub(e,Ps),i.vsub(e,ho),t.vsub(e,Xh);let r=Ps.dot(Ps),o=Ps.dot(ho),a=Ps.dot(Xh),l=ho.dot(ho),c=ho.dot(Xh),h,d;return(h=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&h+d<r*l-o*o}};Ui.CLOSEST=ou.CLOSEST;Ui.ANY=ou.ANY;Ui.ALL=ou.ALL;var Lf=new Ri,qh=[],ho=new A,Xh=new A,jy=new A,Qy=new mi,_i=new A,Ji=new A,fn=new A,pn=new A;new A;new fr;var Nf={faceList:[0]},Fl=new A,tv=new Ui,ev=[],iv=new A,nv=new A,sv=new A,rv=new A,ov=new A,Bf=new A,av=new A,lv=new A,cv=new A,hv=new A,uv=new A,dv=new A;new Ri;var fv=[],pv=new de,Ps=new A,Ol=new A;function mv(s,t,e){e.vsub(s,Ps);let i=Ps.dot(t);return t.scale(i,Ol),Ol.vadd(s,Ol),e.distanceTo(Ol)}var ql=class s extends Wl{static checkBounds(t,e,i){let n,r;i===0?(n=t.position.x,r=e.position.x):i===1?(n=t.position.y,r=e.position.y):i===2&&(n=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=n+o;return r-a<l}static insertionSortX(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=n.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=n}return t}static insertionSortY(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=n.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=n}return t}static insertionSortZ(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=n.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=n}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=i=>{e.push(i.body)},this._removeBodyHandler=i=>{let n=e.indexOf(i.body);n!==-1&&e.splice(n,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,i){let n=this.axisList,r=n.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=n[a];for(l=a+1;l<r;l++){let h=n[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,i)}}}}sortList(){let t=this.axisList,e=this.axisIndex,i=t.length;for(let n=0;n!==i;n++){let r=t[n];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,i=0,n=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let m=a[f],x=m.position.x;t+=x,e+=x*x;let p=m.position.y;i+=p,n+=p*p;let g=m.position.z;r+=g,o+=g*g}let h=e-t*t*c,d=n-i*i*c,u=o-r*r*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,i){i===void 0&&(i=[]),this.dirty&&(this.sortList(),this.dirty=!1);let n=this.axisIndex,r="x";n===1&&(r="y"),n===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&i.push(l)}return i}},Xl=class{static defaults(t,e){t===void 0&&(t={});for(let i in e)i in t||(t[i]=e[i]);return t}},Kh=class s{constructor(t,e,i){i===void 0&&(i={}),i=Xl.defaults(i,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=i.collideConnected,i.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Kh.idCounter=0;var Yl=class{constructor(){this.spatial=new A,this.rotational=new A}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},mo=class s{constructor(t,e,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=s.idCounter++,this.minForce=i,this.maxForce=n,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Yl,this.jacobianElementB=new Yl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,i){let n=e,r=t,o=i;this.a=4/(o*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(o*o*r*(1+4*n))}computeB(t,e,i){let n=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-n*e-o*i}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.position,o=n.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.velocity,o=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.vlambda,o=n.vlambda,a=i.wlambda,l=n.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.force,o=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return r.scale(c,Df),a.scale(h,Ff),i.invInertiaWorldSolve.vmult(o,Of),n.invInertiaWorldSolve.vmult(l,Uf),t.multiplyVectors(Df,Of)+e.multiplyVectors(Ff,Uf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.invMassSolve,o=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,Ul),c+=Ul.dot(t.rotational),l.vmult(e.rotational,Ul),c+=Ul.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,r=this.bj,o=gv;n.vlambda.addScaledVector(n.invMassSolve*t,e.spatial,n.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,i.spatial,r.vlambda),n.invInertiaWorldSolve.vmult(e.rotational,o),n.wlambda.addScaledVector(t,o,n.wlambda),r.invInertiaWorldSolve.vmult(i.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};mo.idCounter=0;var Df=new A,Ff=new A,Of=new A,Uf=new A,Ul=new A,gv=new A,Jh=class extends mo{constructor(t,e,i){i===void 0&&(i=1e6),super(t,e,0,i),this.restitution=0,this.ri=new A,this.rj=new A,this.ni=new A}computeB(t){let e=this.a,i=this.b,n=this.bi,r=this.bj,o=this.ri,a=this.rj,l=xv,c=_v,h=n.velocity,d=n.angularVelocity;n.force,n.torque;let u=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=yv,x=this.jacobianElementA,p=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(x.spatial),l.negate(x.rotational),p.spatial.copy(g),p.rotational.copy(c),m.copy(r.position),m.vadd(a,m),m.vsub(n.position,m),m.vsub(o,m);let _=g.dot(m),M=this.restitution+1,v=M*u.dot(g)-M*h.dot(g)+f.dot(c)-d.dot(l),b=this.computeGiMf();return-_*e-v*i-t*b}getImpactVelocityAlongNormal(){let t=vv,e=Mv,i=Sv,n=bv,r=Ev;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,t),this.bj.getVelocityAtWorldPoint(n,e),t.vsub(e,r),this.ni.dot(r)}},xv=new A,_v=new A,yv=new A,vv=new A,Mv=new A,Sv=new A,bv=new A,Ev=new A;var xT=new A,_T=new A;var yT=new A,vT=new A;new A;new A;var MT=new A,ST=new A;var bT=new A,ET=new A,Zl=class extends mo{constructor(t,e,i){super(t,e,-i,i),this.ri=new A,this.rj=new A,this.t=new A}computeB(t){this.a;let e=this.b;this.bi,this.bj;let i=this.ri,n=this.rj,r=wv,o=Tv,a=this.t;i.cross(a,r),n.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},wv=new A,Tv=new A,mn=class s{constructor(t,e,i){i=Xl.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}};mn.idCounter=0;var ji=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ji.idCounter=0;var wT=new A,TT=new A,AT=new A,RT=new A,CT=new A,PT=new A,IT=new A,LT=new A,NT=new A,BT=new A,DT=new A;var FT=new A,OT=new A;new A;new A;new A;var UT=new A,zT=new A,kT=new A;new Ui;new A;var HT=new A,GT=new A,VT=[new A(1,0,0),new A(0,1,0),new A(0,0,1)],WT=new A;var qT=new A,XT=new A,YT=new A;var ZT=new A,$T=new A,KT=new A,JT=new A;var jT=new A,QT=new A,t1=new A;var go=class extends Et{constructor(t){if(super({type:Et.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new A);let i=2*t*this.radius*this.radius/5;return e.x=i,e.y=i,e.z=i,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,i,n){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];i[l]=t[l]-r,n[l]=t[l]+r}}};var e1=new A,i1=new A;var n1=new A,s1=new A,r1=new A,o1=new A,a1=new A,l1=new A,c1=new A,xo=class extends Vl{constructor(t,e,i,n){if(t===void 0&&(t=1),e===void 0&&(e=1),i===void 0&&(i=1),n===void 0&&(n=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=n,o=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;o.push(new A(-e*u(0),-i*.5,e*d(0))),c.push(0),o.push(new A(-t*u(0),i*.5,t*d(0))),h.push(1);for(let m=0;m<r;m++){let x=2*Math.PI/r*(m+1),p=2*Math.PI/r*(m+.5);m<r-1?(o.push(new A(-e*u(x),-i*.5,e*d(x))),c.push(2*m+2),o.push(new A(-t*u(x),i*.5,t*d(x))),h.push(2*m+3),l.push([2*m,2*m+1,2*m+3,2*m+2])):l.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new A(-u(p),0,d(p)))}l.push(c),a.push(new A(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=Et.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=i,this.numSegments=n}};var $l=class extends Et{constructor(){super({type:Et.types.PLANE}),this.worldNormal=new A,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new A),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,i,n){Dn.set(0,0,1),e.vmult(Dn,Dn);let r=Number.MAX_VALUE;i.set(-r,-r,-r),n.set(r,r,r),Dn.x===1?n.x=t.x:Dn.x===-1&&(i.x=t.x),Dn.y===1?n.y=t.y:Dn.y===-1&&(i.y=t.y),Dn.z===1?n.z=t.z:Dn.z===-1&&(i.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Dn=new A;var h1=new A,u1=new A,d1=new A,f1=new A,p1=new A,m1=new A,g1=new A,x1=new A,_1=new A;var y1=new A,v1=new Ri;var M1=new A,S1=new Ri,b1=new A,E1=new A,w1=new A,T1=new A,A1=new A,R1=new A,C1=new A,P1=new Ri,I1=new A,L1=new de,N1=new Ri,jh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,i=e.indexOf(t);i!==-1&&e.splice(i,1)}removeAllEquations(){this.equations.length=0}},Qh=class extends jh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let i=0,n=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,d,u,f,m,x,p;if(a!==0)for(let v=0;v!==c;v++)l[v].updateSolveMassProperties();let g=Rv,_=Cv,M=Av;g.length=a,_.length=a,M.length=a;for(let v=0;v!==a;v++){let b=o[v];M[v]=0,_[v]=b.computeB(h),g[v]=1/b.computeC()}if(a!==0){for(let E=0;E!==c;E++){let y=l[E],S=y.vlambda,P=y.wlambda;S.set(0,0,0),P.set(0,0,0)}for(i=0;i!==n;i++){m=0;for(let E=0;E!==a;E++){let y=o[E];d=_[E],u=g[E],p=M[E],x=y.computeGWlambda(),f=u*(d-x-y.eps*p),p+f<y.minForce?f=y.minForce-p:p+f>y.maxForce&&(f=y.maxForce-p),M[E]+=f,m+=f>0?f:-f,y.addToWlambda(f)}if(m*m<r)break}for(let E=0;E!==c;E++){let y=l[E],S=y.velocity,P=y.angularVelocity;y.vlambda.vmul(y.linearFactor,y.vlambda),S.vadd(y.vlambda,S),y.wlambda.vmul(y.angularFactor,y.wlambda),P.vadd(y.wlambda,P)}let v=o.length,b=1/h;for(;v--;)o[v].multiplier=M[v]*b}return i}},Av=[],Rv=[],Cv=[];var B1=Vt.STATIC;var tu=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},eu=class extends tu{constructor(){super(...arguments),this.type=A}constructObject(){return new A}},be={sphereSphere:Et.types.SPHERE,spherePlane:Et.types.SPHERE|Et.types.PLANE,boxBox:Et.types.BOX|Et.types.BOX,sphereBox:Et.types.SPHERE|Et.types.BOX,planeBox:Et.types.PLANE|Et.types.BOX,convexConvex:Et.types.CONVEXPOLYHEDRON,sphereConvex:Et.types.SPHERE|Et.types.CONVEXPOLYHEDRON,planeConvex:Et.types.PLANE|Et.types.CONVEXPOLYHEDRON,boxConvex:Et.types.BOX|Et.types.CONVEXPOLYHEDRON,sphereHeightfield:Et.types.SPHERE|Et.types.HEIGHTFIELD,boxHeightfield:Et.types.BOX|Et.types.HEIGHTFIELD,convexHeightfield:Et.types.CONVEXPOLYHEDRON|Et.types.HEIGHTFIELD,sphereParticle:Et.types.PARTICLE|Et.types.SPHERE,planeParticle:Et.types.PLANE|Et.types.PARTICLE,boxParticle:Et.types.BOX|Et.types.PARTICLE,convexParticle:Et.types.PARTICLE|Et.types.CONVEXPOLYHEDRON,cylinderCylinder:Et.types.CYLINDER,sphereCylinder:Et.types.SPHERE|Et.types.CYLINDER,planeCylinder:Et.types.PLANE|Et.types.CYLINDER,boxCylinder:Et.types.BOX|Et.types.CYLINDER,convexCylinder:Et.types.CONVEXPOLYHEDRON|Et.types.CYLINDER,heightfieldCylinder:Et.types.HEIGHTFIELD|Et.types.CYLINDER,particleCylinder:Et.types.PARTICLE|Et.types.CYLINDER,sphereTrimesh:Et.types.SPHERE|Et.types.TRIMESH,planeTrimesh:Et.types.PLANE|Et.types.TRIMESH},iu=class{get[be.sphereSphere](){return this.sphereSphere}get[be.spherePlane](){return this.spherePlane}get[be.boxBox](){return this.boxBox}get[be.sphereBox](){return this.sphereBox}get[be.planeBox](){return this.planeBox}get[be.convexConvex](){return this.convexConvex}get[be.sphereConvex](){return this.sphereConvex}get[be.planeConvex](){return this.planeConvex}get[be.boxConvex](){return this.boxConvex}get[be.sphereHeightfield](){return this.sphereHeightfield}get[be.boxHeightfield](){return this.boxHeightfield}get[be.convexHeightfield](){return this.convexHeightfield}get[be.sphereParticle](){return this.sphereParticle}get[be.planeParticle](){return this.planeParticle}get[be.boxParticle](){return this.boxParticle}get[be.convexParticle](){return this.convexParticle}get[be.cylinderCylinder](){return this.convexConvex}get[be.sphereCylinder](){return this.sphereConvex}get[be.planeCylinder](){return this.planeConvex}get[be.boxCylinder](){return this.boxConvex}get[be.convexCylinder](){return this.convexConvex}get[be.heightfieldCylinder](){return this.heightfieldCylinder}get[be.particleCylinder](){return this.particleCylinder}get[be.sphereTrimesh](){return this.sphereTrimesh}get[be.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new eu,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,i,n,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Jh(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&i.collisionResponse&&n.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=i.material||t.material,h=n.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||i,a.sj=o||n,a}createFrictionEquationsFromContact(t,e){let i=t.bi,n=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||i.material,d=o.material||n.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=i.invMass+n.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,x=m.length?m.pop():new Zl(i,n,u*f),p=m.length?m.pop():new Zl(i,n,u*f);return x.bi=p.bi=i,x.bj=p.bj=n,x.minForce=p.minForce=-u*f,x.maxForce=p.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(x.t,p.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),p.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=p.enabled=t.enabled,e.push(x,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];Cs.setZero(),ur.setZero(),dr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Cs.vadd(e.ni,Cs),ur.vadd(e.ri,ur),dr.vadd(e.rj,dr)):(Cs.vsub(e.ni,Cs),ur.vadd(e.rj,ur),dr.vadd(e.ri,dr));let o=1/t;ur.scale(o,i.ri),dr.scale(o,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),Cs.normalize(),Cs.tangents(i.t,n.t)}getContacts(t,e,i,n,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=n,this.frictionResult=o;let l=Lv,c=Nv,h=Pv,d=Iv;for(let u=0,f=t.length;u!==f;u++){let m=t[u],x=e[u],p=null;m.material&&x.material&&(p=i.getContactMaterial(m.material,x.material)||null);let g=m.type&Vt.KINEMATIC&&x.type&Vt.STATIC||m.type&Vt.STATIC&&x.type&Vt.KINEMATIC||m.type&Vt.KINEMATIC&&x.type&Vt.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],l),m.quaternion.vmult(m.shapeOffsets[_],h),h.vadd(m.position,h);let M=m.shapes[_];for(let v=0;v<x.shapes.length;v++){x.quaternion.mult(x.shapeOrientations[v],c),x.quaternion.vmult(x.shapeOffsets[v],d),d.vadd(x.position,d);let b=x.shapes[v];if(!(M.collisionFilterMask&b.collisionFilterGroup&&b.collisionFilterMask&M.collisionFilterGroup)||h.distanceTo(d)>M.boundingSphereRadius+b.boundingSphereRadius)continue;let E=null;M.material&&b.material&&(E=i.getContactMaterial(M.material,b.material)||null),this.currentContactMaterial=E||p||i.defaultContactMaterial;let y=M.type|b.type,S=this[y];if(S){let P=!1;M.type<b.type?P=S.call(this,M,b,h,d,l,c,m,x,M,b,g):P=S.call(this,b,M,d,h,c,l,x,m,M,b,g),P&&g&&(i.shapeOverlapKeeper.set(M.id,b.id),i.bodyOverlapKeeper.set(m.id,x.id))}}}}}sphereSphere(t,e,i,n,r,o,a,l,c,h,d){if(d)return i.distanceSquared(n)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);n.vsub(i,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(i,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(n,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,i,n,r,o,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),i.vsub(n,zl),u.ni.scale(u.ni.dot(zl),zf),zl.vsub(zf,u.rj),-zl.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,m=u.rj;f.vadd(i,f),f.vsub(a.position,f),m.vadd(n,m),m.vsub(l.position,m),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,i,n,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,i,n,r,o,a,l,t,e,d)}sphereBox(t,e,i,n,r,o,a,l,c,h,d){let u=this.v3pool,f=rM;i.vsub(n,kl),e.getSideNormals(f,o);let m=t.radius,x=!1,p=aM,g=lM,_=cM,M=null,v=0,b=0,E=0,y=null;for(let F=0,k=f.length;F!==k&&x===!1;F++){let Y=iM;Y.copy(f[F]);let V=Y.length();Y.normalize();let K=kl.dot(Y);if(K<V+m&&K>0){let j=nM,it=sM;j.copy(f[(F+1)%3]),it.copy(f[(F+2)%3]);let bt=j.length(),$=it.length();j.normalize(),it.normalize();let rt=kl.dot(j),yt=kl.dot(it);if(rt<bt&&rt>-bt&&yt<$&&yt>-$){let Ct=Math.abs(K-V-m);if((y===null||Ct<y)&&(y=Ct,b=rt,E=yt,M=V,p.copy(Y),g.copy(j),_.copy(it),v++,d))return!0}}}if(v){x=!0;let F=this.createContactEquation(a,l,t,e,c,h);p.scale(-m,F.ri),F.ni.copy(p),F.ni.negate(F.ni),p.scale(M,p),g.scale(b,g),p.vadd(g,p),_.scale(E,_),p.vadd(_,F.rj),F.ri.vadd(i,F.ri),F.ri.vsub(a.position,F.ri),F.rj.vadd(n,F.rj),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}let S=u.get(),P=oM;for(let F=0;F!==2&&!x;F++)for(let k=0;k!==2&&!x;k++)for(let Y=0;Y!==2&&!x;Y++)if(S.set(0,0,0),F?S.vadd(f[0],S):S.vsub(f[0],S),k?S.vadd(f[1],S):S.vsub(f[1],S),Y?S.vadd(f[2],S):S.vsub(f[2],S),n.vadd(S,P),P.vsub(i,P),P.lengthSquared()<m*m){if(d)return!0;x=!0;let V=this.createContactEquation(a,l,t,e,c,h);V.ri.copy(P),V.ri.normalize(),V.ni.copy(V.ri),V.ri.scale(m,V.ri),V.rj.copy(S),V.ri.vadd(i,V.ri),V.ri.vsub(a.position,V.ri),V.rj.vadd(n,V.rj),V.rj.vsub(l.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}u.release(S),S=null;let C=u.get(),L=u.get(),B=u.get(),N=u.get(),R=u.get(),D=f.length;for(let F=0;F!==D&&!x;F++)for(let k=0;k!==D&&!x;k++)if(F%3!==k%3){f[k].cross(f[F],C),C.normalize(),f[F].vadd(f[k],L),B.copy(i),B.vsub(L,B),B.vsub(n,B);let Y=B.dot(C);C.scale(Y,N);let V=0;for(;V===F%3||V===k%3;)V++;R.copy(i),R.vsub(N,R),R.vsub(L,R),R.vsub(n,R);let K=Math.abs(Y),j=R.length();if(K<f[V].length()&&j<m){if(d)return!0;x=!0;let it=this.createContactEquation(a,l,t,e,c,h);L.vadd(N,it.rj),it.rj.copy(it.rj),R.negate(it.ni),it.ni.normalize(),it.ri.copy(it.rj),it.ri.vadd(n,it.ri),it.ri.vsub(i,it.ri),it.ri.normalize(),it.ri.scale(m,it.ri),it.ri.vadd(i,it.ri),it.ri.vsub(a.position,it.ri),it.rj.vadd(n,it.rj),it.rj.vsub(l.position,it.rj),this.result.push(it),this.createFrictionEquationsFromContact(it,this.frictionResult)}}u.release(C,L,B,N,R)}planeBox(t,e,i,n,r,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,i,n,r,o,a,l,t,e,d)}convexConvex(t,e,i,n,r,o,a,l,c,h,d,u,f){let m=EM;if(!(i.distanceTo(n)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,i,r,n,o,m,u,f)){let x=[],p=wM;t.clipAgainstHull(i,r,e,n,o,m,-100,100,x);let g=0;for(let _=0;_!==x.length;_++){if(d)return!0;let M=this.createContactEquation(a,l,t,e,c,h),v=M.ri,b=M.rj;m.negate(M.ni),x[_].normal.negate(p),p.scale(x[_].depth,p),x[_].point.vadd(p,v),b.copy(x[_].point),v.vsub(i,v),b.vsub(n,b),v.vadd(i,v),v.vsub(a.position,v),b.vadd(n,b),b.vsub(l.position,b),this.result.push(M),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,i,n,r,o,a,l,c,h,d){let u=this.v3pool;i.vsub(n,hM);let f=e.faceNormals,m=e.faces,x=e.vertices,p=t.radius,g=!1;for(let _=0;_!==x.length;_++){let M=x[_],v=pM;o.vmult(M,v),n.vadd(v,v);let b=fM;if(v.vsub(i,b),b.lengthSquared()<p*p){if(d)return!0;g=!0;let E=this.createContactEquation(a,l,t,e,c,h);E.ri.copy(b),E.ri.normalize(),E.ni.copy(E.ri),E.ri.scale(p,E.ri),v.vsub(n,E.rj),E.ri.vadd(i,E.ri),E.ri.vsub(a.position,E.ri),E.rj.vadd(n,E.rj),E.rj.vsub(l.position,E.rj),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult);return}}for(let _=0,M=m.length;_!==M&&g===!1;_++){let v=f[_],b=m[_],E=mM;o.vmult(v,E);let y=gM;o.vmult(x[b[0]],y),y.vadd(n,y);let S=xM;E.scale(-p,S),i.vadd(S,S);let P=_M;S.vsub(y,P);let C=P.dot(E),L=yM;if(i.vsub(y,L),C<0&&L.dot(E)>0){let B=[];for(let N=0,R=b.length;N!==R;N++){let D=u.get();o.vmult(x[b[N]],D),n.vadd(D,D),B.push(D)}if(eM(B,E,i)){if(d)return!0;g=!0;let N=this.createContactEquation(a,l,t,e,c,h);E.scale(-p,N.ri),E.negate(N.ni);let R=u.get();E.scale(-C,R);let D=u.get();E.scale(-p,D),i.vsub(n,N.rj),N.rj.vadd(D,N.rj),N.rj.vadd(R,N.rj),N.rj.vadd(n,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),u.release(R),u.release(D),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let F=0,k=B.length;F!==k;F++)u.release(B[F]);return}else for(let N=0;N!==b.length;N++){let R=u.get(),D=u.get();o.vmult(x[b[(N+1)%b.length]],R),o.vmult(x[b[(N+2)%b.length]],D),n.vadd(R,R),n.vadd(D,D);let F=uM;D.vsub(R,F);let k=dM;F.unit(k);let Y=u.get(),V=u.get();i.vsub(R,V);let K=V.dot(k);k.scale(K,Y),Y.vadd(R,Y);let j=u.get();if(Y.vsub(i,j),K>0&&K*K<F.lengthSquared()&&j.lengthSquared()<p*p){if(d)return!0;let it=this.createContactEquation(a,l,t,e,c,h);Y.vsub(n,it.rj),Y.vsub(i,it.ni),it.ni.normalize(),it.ni.scale(p,it.ri),it.rj.vadd(n,it.rj),it.rj.vsub(l.position,it.rj),it.ri.vadd(i,it.ri),it.ri.vsub(a.position,it.ri),this.result.push(it),this.createFrictionEquationsFromContact(it,this.frictionResult);for(let bt=0,$=B.length;bt!==$;bt++)u.release(B[bt]);u.release(R),u.release(D),u.release(Y),u.release(j),u.release(V);return}u.release(R),u.release(D),u.release(Y),u.release(j),u.release(V)}for(let N=0,R=B.length;N!==R;N++)u.release(B[N])}}}planeConvex(t,e,i,n,r,o,a,l,c,h,d){let u=vM,f=MM;f.set(0,0,1),r.vmult(f,f);let m=0,x=SM;for(let p=0;p!==e.vertices.length;p++)if(u.copy(e.vertices[p]),o.vmult(u,u),n.vadd(u,u),u.vsub(i,x),f.dot(x)<=0){if(d)return!0;let _=this.createContactEquation(a,l,t,e,c,h),M=bM;f.scale(f.dot(x),M),u.vsub(M,M),M.vsub(i,_.ri),_.ni.copy(f),u.vsub(n,_.rj),_.ri.vadd(i,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(n,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,i,n,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,d)}sphereHeightfield(t,e,i,n,r,o,a,l,c,h,d){let u=e.data,f=t.radius,m=e.elementSize,x=OM,p=FM;de.pointToLocalFrame(n,o,i,p);let g=Math.floor((p.x-f)/m)-1,_=Math.ceil((p.x+f)/m)+1,M=Math.floor((p.y-f)/m)-1,v=Math.ceil((p.y+f)/m)+1;if(_<0||v<0||g>u.length||M>u[0].length)return;g<0&&(g=0),_<0&&(_=0),M<0&&(M=0),v<0&&(v=0),g>=u.length&&(g=u.length-1),_>=u.length&&(_=u.length-1),v>=u[0].length&&(v=u[0].length-1),M>=u[0].length&&(M=u[0].length-1);let b=[];e.getRectMinMax(g,M,_,v,b);let E=b[0],y=b[1];if(p.z-f>y||p.z+f<E)return;let S=this.result;for(let P=g;P<_;P++)for(let C=M;C<v;C++){let L=S.length,B=!1;if(e.getConvexTrianglePillar(P,C,!1),de.pointToWorldFrame(n,o,e.pillarOffset,x),i.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,i,x,r,o,a,l,t,e,d)),d&&B||(e.getConvexTrianglePillar(P,C,!0),de.pointToWorldFrame(n,o,e.pillarOffset,x),i.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,i,x,r,o,a,l,t,e,d)),d&&B))return!0;if(S.length-L>2)return}}boxHeightfield(t,e,i,n,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,d)}convexHeightfield(t,e,i,n,r,o,a,l,c,h,d){let u=e.data,f=e.elementSize,m=t.boundingSphereRadius,x=BM,p=DM,g=NM;de.pointToLocalFrame(n,o,i,g);let _=Math.floor((g.x-m)/f)-1,M=Math.ceil((g.x+m)/f)+1,v=Math.floor((g.y-m)/f)-1,b=Math.ceil((g.y+m)/f)+1;if(M<0||b<0||_>u.length||v>u[0].length)return;_<0&&(_=0),M<0&&(M=0),v<0&&(v=0),b<0&&(b=0),_>=u.length&&(_=u.length-1),M>=u.length&&(M=u.length-1),b>=u[0].length&&(b=u[0].length-1),v>=u[0].length&&(v=u[0].length-1);let E=[];e.getRectMinMax(_,v,M,b,E);let y=E[0],S=E[1];if(!(g.z-m>S||g.z+m<y))for(let P=_;P<M;P++)for(let C=v;C<b;C++){let L=!1;if(e.getConvexTrianglePillar(P,C,!1),de.pointToWorldFrame(n,o,e.pillarOffset,x),i.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,i,x,r,o,a,l,null,null,d,p,null)),d&&L||(e.getConvexTrianglePillar(P,C,!0),de.pointToWorldFrame(n,o,e.pillarOffset,x),i.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,i,x,r,o,a,l,null,null,d,p,null)),d&&L))return!0}}sphereParticle(t,e,i,n,r,o,a,l,c,h,d){let u=CM;if(u.set(0,0,1),n.vsub(i,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let m=this.createContactEquation(l,a,e,t,c,h);u.normalize(),m.rj.copy(u),m.rj.scale(t.radius,m.rj),m.ni.copy(u),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,i,n,r,o,a,l,c,h,d){let u=TM;u.set(0,0,1),a.quaternion.vmult(u,u);let f=AM;if(n.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let p=RM;u.scale(u.dot(n),p),n.vsub(p,p),x.rj.copy(p),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,i,n,r,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,d)}convexParticle(t,e,i,n,r,o,a,l,c,h,d){let u=-1,f=IM,m=LM,x=null,p=PM;if(p.copy(n),p.vsub(i,p),r.conjugate(kf),kf.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(i,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let g=0,_=t.faces.length;g!==_;g++){let M=[t.worldVertices[t.faces[g][0]]],v=t.worldFaceNormals[g];n.vsub(M[0],Hf);let b=-v.dot(Hf);if(x===null||Math.abs(b)<Math.abs(x)){if(d)return!0;x=b,u=g,f.copy(v)}}if(u!==-1){let g=this.createContactEquation(l,a,e,t,c,h);f.scale(x,m),m.vadd(n,m),m.vsub(i,m),g.rj.copy(m),f.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,M=g.rj;_.vadd(n,_),_.vsub(l.position,_),M.vadd(i,M),M.vsub(a.position,M),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,i,n,r,o,a,l,c,h,d){return this.convexHeightfield(e,t,n,i,o,r,l,a,c,h,d)}particleCylinder(t,e,i,n,r,o,a,l,c,h,d){return this.convexParticle(e,t,n,i,o,r,l,a,c,h,d)}sphereTrimesh(t,e,i,n,r,o,a,l,c,h,d){let u=Hv,f=Gv,m=Vv,x=Wv,p=qv,g=Xv,_=Kv,M=kv,v=Uv,b=Jv;de.pointToLocalFrame(n,o,i,p);let E=t.radius;_.lowerBound.set(p.x-E,p.y-E,p.z-E),_.upperBound.set(p.x+E,p.y+E,p.z+E),e.getTrianglesInAABB(_,b);let y=zv,S=t.radius*t.radius;for(let N=0;N<b.length;N++)for(let R=0;R<3;R++)if(e.getVertex(e.indices[b[N]*3+R],y),y.vsub(p,v),v.lengthSquared()<=S){if(M.copy(y),de.pointToWorldFrame(n,o,M,y),y.vsub(i,v),d)return!0;let D=this.createContactEquation(a,l,t,e,c,h);D.ni.copy(v),D.ni.normalize(),D.ri.copy(D.ni),D.ri.scale(t.radius,D.ri),D.ri.vadd(i,D.ri),D.ri.vsub(a.position,D.ri),D.rj.copy(y),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}for(let N=0;N<b.length;N++)for(let R=0;R<3;R++){e.getVertex(e.indices[b[N]*3+R],u),e.getVertex(e.indices[b[N]*3+(R+1)%3],f),f.vsub(u,m),p.vsub(f,g);let D=g.dot(m);p.vsub(u,g);let F=g.dot(m);if(F>0&&D<0&&(p.vsub(u,g),x.copy(m),x.normalize(),F=g.dot(x),x.scale(F,g),g.vadd(u,g),g.distanceTo(p)<t.radius)){if(d)return!0;let Y=this.createContactEquation(a,l,t,e,c,h);g.vsub(p,Y.ni),Y.ni.normalize(),Y.ni.scale(t.radius,Y.ri),Y.ri.vadd(i,Y.ri),Y.ri.vsub(a.position,Y.ri),de.pointToWorldFrame(n,o,g,g),g.vsub(l.position,Y.rj),de.vectorToWorldFrame(o,Y.ni,Y.ni),de.vectorToWorldFrame(o,Y.ri,Y.ri),this.result.push(Y),this.createFrictionEquationsFromContact(Y,this.frictionResult)}}let P=Yv,C=Zv,L=$v,B=Ov;for(let N=0,R=b.length;N!==R;N++){e.getTriangleVertices(b[N],P,C,L),e.getNormal(b[N],B),p.vsub(P,g);let D=g.dot(B);if(B.scale(D,g),p.vsub(g,g),D=g.distanceTo(p),Ui.pointInTriangle(g,P,C,L)&&D<t.radius){if(d)return!0;let F=this.createContactEquation(a,l,t,e,c,h);g.vsub(p,F.ni),F.ni.normalize(),F.ni.scale(t.radius,F.ri),F.ri.vadd(i,F.ri),F.ri.vsub(a.position,F.ri),de.pointToWorldFrame(n,o,g,g),g.vsub(l.position,F.rj),de.vectorToWorldFrame(o,F.ni,F.ni),de.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}b.length=0}planeTrimesh(t,e,i,n,r,o,a,l,c,h,d){let u=new A,f=Bv;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,u);let x=new A;x.copy(u),de.pointToWorldFrame(n,o,x,u);let p=Dv;if(u.vsub(i,p),f.dot(p)<=0){if(d)return!0;let _=this.createContactEquation(a,l,t,e,c,h);_.ni.copy(f);let M=Fv;f.scale(p.dot(f),M),u.vsub(M,M),_.ri.copy(M),_.ri.vsub(a.position,_.ri),_.rj.copy(u),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},Cs=new A,ur=new A,dr=new A,Pv=new A,Iv=new A,Lv=new mi,Nv=new mi,Bv=new A,Dv=new A,Fv=new A,Ov=new A,Uv=new A;new A;var zv=new A,kv=new A,Hv=new A,Gv=new A,Vv=new A,Wv=new A,qv=new A,Xv=new A,Yv=new A,Zv=new A,$v=new A,Kv=new Ri,Jv=[],zl=new A,zf=new A,jv=new A,Qv=new A,tM=new A;function eM(s,t,e){let i=null,n=s.length;for(let r=0;r!==n;r++){let o=s[r],a=jv;s[(r+1)%n].vsub(o,a);let l=Qv;a.cross(t,l);let c=tM;e.vsub(o,c);let h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}var kl=new A,iM=new A,nM=new A,sM=new A,rM=[new A,new A,new A,new A,new A,new A],oM=new A,aM=new A,lM=new A,cM=new A,hM=new A,uM=new A,dM=new A,fM=new A,pM=new A,mM=new A,gM=new A,xM=new A,_M=new A,yM=new A;new A;new A;var vM=new A,MM=new A,SM=new A,bM=new A,EM=new A,wM=new A,TM=new A,AM=new A,RM=new A,CM=new A,kf=new mi,PM=new A;new A;var IM=new A,Hf=new A,LM=new A,NM=new A,BM=new A,DM=[0],FM=new A,OM=new A,Kl=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let i=e;e=t,t=i}return t<<16|e}set(t,e){let i=this.getKey(t,e),n=this.current,r=0;for(;i>n[r];)r++;if(i!==n[r]){for(let o=n.length-1;o>=r;o--)n[o+1]=n[o];n[r]=i}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let i=this.current,n=this.previous,r=i.length,o=n.length,a=0;for(let l=0;l<r;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=h===n[a],c||Gf(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||Gf(e,h)}}};function Gf(s,t){s.push((t&4294901760)>>16,t&65535)}var Yh=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,nu=class{constructor(){this.data={keys:[]}}get(t,e){let i=Yh(t,e);return this.data[i]}set(t,e,i){let n=Yh(t,e);this.get(t,e)||this.data.keys.push(n),this.data[n]=i}delete(t,e){let i=Yh(t,e),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let i=e.pop();delete t[i]}}},Jl=class extends Gl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new A,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new A,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new $h,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Qh,this.constraints=[],this.narrowphase=new iu(this),this.collisionMatrix=new Hl,this.collisionMatrixPrevious=new Hl,this.bodyOverlapKeeper=new Kl,this.shapeOverlapKeeper=new Kl,this.contactmaterials=[],this.contactMaterialTable=new nu,this.defaultMaterial=new ji("default"),this.defaultContactMaterial=new mn(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,i){i instanceof fr?this.raycastClosest(t,e,{skipBackfaces:!0},i):this.raycastAll(t,e,{skipBackfaces:!0},i)}raycastAll(t,e,i,n){return i===void 0&&(i={}),i.mode=Ui.ALL,i.from=t,i.to=e,i.callback=n,Zh.intersectWorld(this,i)}raycastAny(t,e,i,n){return i===void 0&&(i={}),i.mode=Ui.ANY,i.from=t,i.to=e,i.result=n,Zh.intersectWorld(this,i)}raycastClosest(t,e,i,n){return i===void 0&&(i={}),i.mode=Ui.CLOSEST,i.from=t,i.to=e,i.result=n,Zh.intersectWorld(this,i)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Vt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,i=this.bodies,n=i.indexOf(t);if(n!==-1){i.splice(n,1);for(let r=0;r!==i.length;r++)i[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let i=0;i<e.length;i++){let n=e[i].shapes;for(let r=0;r<n.length;r++){let o=n[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let i=He.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let n=i-this.lastCallTime;this.step(t,n,e)}this.lastCallTime=i}step(t,e,i){if(i===void 0&&(i=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let n=He.now(),r=0;for(;this.accumulator>=t&&r<i&&(this.internalStep(t),this.accumulator-=t,r++,!(He.now()-n>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,i=GM,n=VM,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=Vt.DYNAMIC,u=-1/0,f=this.constraints,m=HM;l.length();let x=l.x,p=l.y,g=l.z,_=0;for(c&&(u=He.now()),_=0;_!==r;_++){let N=o[_];if(N.type===d){let R=N.force,D=N.mass;R.x+=D*x,R.y+=D*p,R.z+=D*g}}for(let N=0,R=this.subsystems.length;N!==R;N++)this.subsystems[N].update();c&&(u=He.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=He.now()-u);let M=f.length;for(_=0;_!==M;_++){let N=f[_];if(!N.collideConnected)for(let R=i.length-1;R>=0;R-=1)(N.bodyA===i[R]&&N.bodyB===n[R]||N.bodyB===i[R]&&N.bodyA===n[R])&&(i.splice(R,1),n.splice(R,1))}this.collisionMatrixTick(),c&&(u=He.now());let v=kM,b=e.length;for(_=0;_!==b;_++)v.push(e[_]);e.length=0;let E=this.frictionEquations.length;for(_=0;_!==E;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,e,v,this.frictionEquations,m),c&&(h.narrowphase=He.now()-u),c&&(u=He.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let y=e.length;for(let N=0;N!==y;N++){let R=e[N],D=R.bi,F=R.bj,k=R.si,Y=R.sj,V;if(D.material&&F.material?V=this.getContactMaterial(D.material,F.material)||this.defaultContactMaterial:V=this.defaultContactMaterial,V.friction,D.material&&F.material&&(D.material.friction>=0&&F.material.friction>=0&&D.material.friction*F.material.friction,D.material.restitution>=0&&F.material.restitution>=0&&(R.restitution=D.material.restitution*F.material.restitution)),a.addEquation(R),D.allowSleep&&D.type===Vt.DYNAMIC&&D.sleepState===Vt.SLEEPING&&F.sleepState===Vt.AWAKE&&F.type!==Vt.STATIC){let K=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),j=F.sleepSpeedLimit**2;K>=j*2&&(D.wakeUpAfterNarrowphase=!0)}if(F.allowSleep&&F.type===Vt.DYNAMIC&&F.sleepState===Vt.SLEEPING&&D.sleepState===Vt.AWAKE&&D.type!==Vt.STATIC){let K=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),j=D.sleepSpeedLimit**2;K>=j*2&&(F.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(D,F,!0),this.collisionMatrixPrevious.get(D,F)||(uo.body=F,uo.contact=R,D.dispatchEvent(uo),uo.body=D,F.dispatchEvent(uo)),this.bodyOverlapKeeper.set(D.id,F.id),this.shapeOverlapKeeper.set(k.id,Y.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=He.now()-u,u=He.now()),_=0;_!==r;_++){let N=o[_];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(M=f.length,_=0;_!==M;_++){let N=f[_];N.update();for(let R=0,D=N.equations.length;R!==D;R++){let F=N.equations[R];a.addEquation(F)}}a.solve(t,this),c&&(h.solve=He.now()-u),a.removeAllEquations();let S=Math.pow;for(_=0;_!==r;_++){let N=o[_];if(N.type&d){let R=S(1-N.linearDamping,t),D=N.velocity;D.scale(R,D);let F=N.angularVelocity;if(F){let k=S(1-N.angularDamping,t);F.scale(k,F)}}}this.dispatchEvent(zM),c&&(u=He.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(t,C,L);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=He.now()-u),this.stepnumber+=1,this.dispatchEvent(UM);let B=!0;if(this.allowSleep)for(B=!1,_=0;_!==r;_++){let N=o[_];N.sleepTick(this.time),N.sleepState!==Vt.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Fn,On),t){for(let r=0,o=Fn.length;r<o;r+=2)fo.bodyA=this.getBodyById(Fn[r]),fo.bodyB=this.getBodyById(Fn[r+1]),this.dispatchEvent(fo);fo.bodyA=fo.bodyB=null}if(e){for(let r=0,o=On.length;r<o;r+=2)po.bodyA=this.getBodyById(On[r]),po.bodyB=this.getBodyById(On[r+1]),this.dispatchEvent(po);po.bodyA=po.bodyB=null}Fn.length=On.length=0;let i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(Fn,On),i){for(let r=0,o=Fn.length;r<o;r+=2){let a=this.getShapeById(Fn[r]),l=this.getShapeById(Fn[r+1]);Un.shapeA=a,Un.shapeB=l,a&&(Un.bodyA=a.body),l&&(Un.bodyB=l.body),this.dispatchEvent(Un)}Un.bodyA=Un.bodyB=Un.shapeA=Un.shapeB=null}if(n){for(let r=0,o=On.length;r<o;r+=2){let a=this.getShapeById(On[r]),l=this.getShapeById(On[r+1]);zn.shapeA=a,zn.shapeB=l,a&&(zn.bodyA=a.body),l&&(zn.bodyB=l.body),this.dispatchEvent(zn)}zn.bodyA=zn.bodyB=zn.shapeA=zn.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let i=0;i!==e;i++){let n=t[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}};new Ri;var Zh=new Ui,He=globalThis.performance||{};if(!He.now){let s=Date.now();He.timing&&He.timing.navigationStart&&(s=He.timing.navigationStart),He.now=()=>Date.now()-s}new A;var UM={type:"postStep"},zM={type:"preStep"},uo={type:Vt.COLLIDE_EVENT_NAME,body:null,contact:null},kM=[],HM=[],GM=[],VM=[],Fn=[],On=[],fo={type:"beginContact",bodyA:null,bodyB:null},po={type:"endContact",bodyA:null,bodyB:null},Un={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},zn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var at={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},gn=27.5,pr=5.6,Kf=-12.5,Jf=.08,jf=.23,qM=18,as=1,ls=2,jl=4,au=8,Qf=1/120,XM=4,tp=.45,YM=.1,ZM=.18,$M=.15,KM=3.2,lu=-20,mr={turf:{friction:.38,restitution:.62},post:{friction:.1,restitution:.85},net:{friction:.8,restitution:.12},defender:{friction:.3,restitution:.55},gk:{friction:.35,restitution:.55}};function cs(s,t,e){return Math.max(t,Math.min(e,s))}var Ql=class{constructor(){this.world=new Jl,this.world.broadphase=new ql(this.world),this.world.gravity.set(0,Kf,0),this.world.allowSleep=!1,this.world.solver.iterations=10,this.modifiers={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},this.materials={ball:new ji("ball"),turf:new ji("turf"),post:new ji("post"),net:new ji("net"),defender:new ji("defender"),gk:new ji("gk")},this.contactMaterials={turf:new mn(this.materials.ball,this.materials.turf,{...mr.turf}),post:new mn(this.materials.ball,this.materials.post,{...mr.post}),net:new mn(this.materials.ball,this.materials.net,{...mr.net}),defender:new mn(this.materials.ball,this.materials.defender,{...mr.defender}),gk:new mn(this.materials.ball,this.materials.gk,{...mr.gk})};for(let t of Object.values(this.contactMaterials))this.world.addContactMaterial(t);this.world.defaultContactMaterial.friction=.35,this.world.defaultContactMaterial.restitution=.5,this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.shotContactGrade=null,this.shotSpeed=gn,this.shotLoft=pr,this.shotImpact=null,this.feverBoost=!1,this.flightTime=0,this._simTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.defenderBodies=new Map,this.gkBody=null,this._gkDims={width:1.35,height:2,depth:.95},this._buildEnvironment(),this._buildBall(),this._buildGoalkeeper(),this._onPreStep=()=>this._applyMagnusForce(),this.world.addEventListener("preStep",this._onPreStep),this.resetRun([])}_buildEnvironment(){let t=new Vt({mass:0,material:this.materials.turf,collisionFilterGroup:ls,collisionFilterMask:as});t.addShape(new $l),t.quaternion.setFromEuler(-Math.PI/2,0,0),t.userData={role:"turf"},this.world.addBody(t);let e=new xo(at.postRadius,at.postRadius,at.goalHeight,12),i=(d,u,f,m,x)=>{let p=new Vt({mass:0,material:this.materials.post,collisionFilterGroup:ls,collisionFilterMask:as});return p.addShape(m),p.position.set(d,u,f),x&&p.quaternion.setFromEuler(x[0],x[1],x[2]),p.userData={role:"post"},this.world.addBody(p),p};i(-at.halfGoalWidth,at.goalHeight/2,at.goalZ,e),i(at.halfGoalWidth,at.goalHeight/2,at.goalZ,e);let n=new xo(at.postRadius,at.postRadius,at.halfGoalWidth*2,12);i(0,at.goalHeight,at.goalZ,n,[0,0,Math.PI/2]);let r=new go(at.postRadius);i(-at.halfGoalWidth,at.goalHeight,at.goalZ,r),i(at.halfGoalWidth,at.goalHeight,at.goalZ,r);let o=.125,a=(d,u,f,m,x,p)=>{let g=new Vt({mass:0,material:this.materials.net,collisionFilterGroup:ls,collisionFilterMask:as});g.addShape(new kn(new A(d,u,f))),g.position.set(m,x,p),g.userData={role:"net"},this.world.addBody(g)};a(at.halfGoalWidth+o*2,at.goalHeight/2+o,o,0,at.goalHeight/2,at.goalZ-at.goalDepth-o),a(at.halfGoalWidth+o*2,o,at.goalDepth/2+o,0,at.goalHeight+o,at.goalZ-at.goalDepth/2),a(o,at.goalHeight/2+o,at.goalDepth/2+o,-at.halfGoalWidth-o,at.goalHeight/2,at.goalZ-at.goalDepth/2),a(o,at.goalHeight/2+o,at.goalDepth/2+o,at.halfGoalWidth+o,at.goalHeight/2,at.goalZ-at.goalDepth/2);let l=.4,c=(d,u,f,m,x,p)=>{let g=new Vt({mass:0,material:this.materials.turf,collisionFilterGroup:ls,collisionFilterMask:as});g.addShape(new kn(new A(d,u,f))),g.position.set(m,x,p),g.userData={role:"board"},this.world.addBody(g)},h=Math.max(Math.abs(at.startZ),Math.abs(at.goalZ))+7;c(l,1.5,h,-at.halfWidth-l,1.5,0),c(l,1.5,h,at.halfWidth+l,1.5,0),c(at.halfWidth+l*2,4,l,0,4,at.goalZ-6-l),c(at.halfWidth+l*2,2,l,0,2,at.startZ+6+l)}_buildBall(){this.ballBody=new Vt({mass:tp,material:this.materials.ball,linearDamping:YM,angularDamping:ZM,collisionFilterGroup:as,collisionFilterMask:ls}),this.ballBody.addShape(new go(at.ballRadius)),this.ballBody.userData={role:"ball"},this.world.addBody(this.ballBody),this.ballBody.addEventListener("collide",t=>this._handleBallCollide(t))}_buildGoalkeeper(){let{width:t,height:e,depth:i}=this._gkDims;this.gkBody=new Vt({mass:0,type:Vt.KINEMATIC,material:this.materials.gk,collisionFilterGroup:0,collisionFilterMask:0}),this.gkBody.addShape(new kn(new A(t/2,e/2,i/2))),this.gkBody.position.set(0,lu,0),this.gkBody.userData={role:"gk"},this.world.addBody(this.gkBody)}_replaceBoxShape(t,e,i,n){for(;t.shapes.length>0;)t.removeShape(t.shapes[0]);t.addShape(new kn(new A(e/2,i/2,n/2))),t.updateBoundingRadius()}_handleBallCollide(t){let e=t.body,i=e?.userData?.role;if(i){if(i==="post"){if(this._simTime-this._lastPostTime>=$M){this._lastPostTime=this._simTime,this.hitPost=!0;let n=t.contact?Math.abs(t.contact.getImpactVelocityAlongNormal()):0,r=Math.max(n,this.ballBody.velocity.length());this._pendingEvents.push({type:"post",speed:r})}return}!this.inFlight||this.resolved||(i==="defender"?(this.resolved=!0,this._pendingEvents.push({type:"blocked",defenderId:e.userData.defenderId})):i==="gk"&&(this.resolved=!0,this._pendingEvents.push({type:"saved"})))}}_applyMagnusForce(){if(!this.inFlight||this.resolved||this.ballBody.position.y<=at.ballRadius+.05||Math.abs(this.shotCurve)<=.01)return;let t=this.ballBody.velocity.x,e=this.ballBody.velocity.z,i=Math.hypot(t,e);if(i<.5)return;let n=-e/i,r=t/i,o=this.shotCurve*qM*(this.feverBoost?1.35:1)*Math.min(1.3,i/gn)*tp*this.modifiers.curveScale;this.ballBody.force.x+=n*o,this.ballBody.force.z+=r*o}_computeMissCm(t,e){let i=Math.max(0,Math.abs(t)-at.halfGoalWidth),n=Math.max(0,e-at.goalHeight);return Math.max(1,Math.round(Math.hypot(i,n)*100))}setModifiers({gravityScale:t=1,frictionScale:e=1,restitutionScale:i=1,curveScale:n=1}={}){this.modifiers={gravityScale:t,frictionScale:e,restitutionScale:i,curveScale:n},this.world.gravity.set(0,Kf*t,0);for(let[r,o]of Object.entries(this.contactMaterials)){let a=mr[r];o.friction=Math.max(0,a.friction*e),o.restitution=cs(a.restitution*i,0,.98)}}resetRun(t=[]){for(let e of this.defenderBodies.values())this.world.removeBody(e.body);this.defenderBodies.clear();for(let e of t)this.syncDefenderBody(e.id,e.x??0,e.z??0,e.radius??.62,e.height??1.85,e.active!==!1);this.gkBody.position.set(0,lu,0),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=0,this.gkBody.collisionFilterMask=0,this.gkBody.updateAABB(),this.ballBody.position.set(0,at.ballRadius,at.startZ-1.2),this.ballBody.velocity.set(0,0,0),this.ballBody.angularVelocity.set(0,0,0),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0),this.ballBody.quaternion.set(0,0,0,1),this.ballBody.collisionFilterMask=ls,this.ballBody.updateAABB(),this.ballBody.wakeUp(),this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.shotContactGrade=null,this.shotSpeed=gn,this.shotLoft=pr,this.shotImpact=null,this.feverBoost=!1,this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[]}setBallDribbleTarget(t,e,i=1/60){if(this.inFlight)return;let n=Math.max(i,Qf),r=t-this.ballBody.position.x,o=e-this.ballBody.position.z,a=Math.max(n,.065),l=r/a,c=o/a,h=24,d=Math.hypot(l,c);if(d>h){let u=h/d;l*=u,c*=u}this.ballBody.velocity.x=l,this.ballBody.velocity.z=c,this.ballBody.position.y<at.ballRadius&&(this.ballBody.position.y=at.ballRadius,this.ballBody.velocity.y=Math.max(0,this.ballBody.velocity.y)),this.ballBody.angularVelocity.set(c/at.ballRadius,0,-l/at.ballRadius),this.ballBody.wakeUp()}shootFixedPower(t,e=0,i=!1,n=0,r=0){let o=Number.isFinite(n)?n:0,a=cs(Number.isFinite(e)?e:0,-1,1),l=cs(Number.isFinite(r)?r:0,-1,1),c=o-l*jf,h=-Math.sin(c),d=-Math.cos(c);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=a,this.shotAimOffset=l,this.shotContactGrade=null,this.shotSpeed=gn,this.shotLoft=pr,this.shotImpact=null,this.feverBoost=!!i,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-at.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=ls|jl|au,this.ballBody.position.set(t.x+h*.9,at.ballRadius+.06,t.z+d*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let u=c+a*Jf,f=-Math.sin(u)*gn,m=pr,x=-Math.cos(u)*gn;this.ballBody.velocity.set(f,m,x),this.ballBody.angularVelocity.set(0,-a*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}shootWithImpact(t,e={}){let{speed:i=gn,loft:n=pr,curve:r=0,aimYaw:o=0,aimOffset:a=0,contactGrade:l="CLEAN",feverBoost:c=!1,impact:h=null}=e,d=Number.isFinite(o)?o:0,u=cs(Number.isFinite(i)?i:gn,5,36),f=cs(Number.isFinite(n)?n:pr,1,11.5),m=cs(Number.isFinite(r)?r:0,-1.25,1.25),x=cs(Number.isFinite(a)?a:0,-1.15,1.15),p=d-x*jf,g=-Math.sin(p),_=-Math.cos(p);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=m,this.shotAimOffset=x,this.shotContactGrade=l,this.shotSpeed=u,this.shotLoft=f,this.shotImpact=h,this.feverBoost=!!c,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-at.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=ls|jl|au,this.ballBody.position.set(t.x+g*.9,at.ballRadius+.06,t.z+_*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let M=p+m*(Jf*.65),v=-Math.sin(M)*u,b=f,E=-Math.cos(M)*u;this.ballBody.velocity.set(v,b,E),this.ballBody.angularVelocity.set((f-5.2)*2.4,-m*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}syncDefenderBody(t,e,i,n=.62,r=1.85,o=!0){let a=n*2.05,l=.9,c=this.defenderBodies.get(t);if(c)(Math.abs(c.width-a)>.01||Math.abs(c.height-r)>.01)&&(this._replaceBoxShape(c.body,a,r,l),c.width=a,c.height=r,c.depth=l);else{let h=new Vt({mass:0,type:Vt.KINEMATIC,material:this.materials.defender,collisionFilterGroup:o?jl:0,collisionFilterMask:o?as:0});h.addShape(new kn(new A(a/2,r/2,l/2))),h.userData={role:"defender",defenderId:t},this.world.addBody(h),c={body:h,width:a,height:r,depth:l},this.defenderBodies.set(t,c)}o?(c.body.position.set(e,r/2,i),c.body.collisionFilterGroup=jl,c.body.collisionFilterMask=as):(c.body.position.set(e,lu,i),c.body.collisionFilterGroup=0,c.body.collisionFilterMask=0),c.body.velocity.set(0,0,0),c.body.updateAABB()}syncGoalkeeperBody(t,e,i,n=1.35,r=2){(Math.abs(this._gkDims.width-n)>.01||Math.abs(this._gkDims.height-r)>.01)&&(this._replaceBoxShape(this.gkBody,n,r,.95),this._gkDims={width:n,height:r,depth:.95}),this.gkBody.position.set(t,e,i),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=au,this.gkBody.collisionFilterMask=as,this.gkBody.updateAABB()}step(t){let e=cs(Number.isFinite(t)?t:0,0,.1);this._pendingEvents=[],e>0&&(this.world.step(Qf,e,XM),this._simTime+=e,this.inFlight&&!this.resolved&&(this.flightTime+=e));let i=this._pendingEvents;if(this._pendingEvents=[],this.inFlight&&!this.resolved){let n=this.ballBody.position,r=this.ballBody.velocity,o=n.z<at.goalZ-at.ballRadius*.4,a=Math.abs(n.x)<at.halfGoalWidth-at.ballRadius*.1,l=n.y<at.goalHeight-at.ballRadius*.1;if(o&&a&&l){this.resolved=!0;let c=n.x,h=n.y,d=Math.abs(c)>at.halfGoalWidth-1.35&&h>at.goalHeight-1.15;i.push({type:"goal",meta:{distance:this.shotDistance,curve:this.shotCurve,aimOffset:this.shotAimOffset,contactGrade:this.shotContactGrade,speed:this.shotSpeed,loft:this.shotLoft,topCorner:d,postAndIn:this.hitPost,impactX:c,impactY:h}})}else n.z<at.goalZ-.55?(this.resolved=!0,i.push({type:this.hitPost?"post_miss":"wide",missCm:this._computeMissCm(n.x,n.y)})):this.hitPost&&r.z>.5&&n.z>at.goalZ+.2?(this.resolved=!0,i.push({type:"post_miss",missCm:this._computeMissCm(n.x,n.y)})):this.shotContactGrade==="WHIFF"&&this.flightTime>1.05?(this.resolved=!0,i.push({type:"whiff"})):this.flightTime>KM&&(this.resolved=!0,i.push({type:"wide",missCm:100}))}return i}getBallTransform(){let t=this.ballBody.position,e=this.ballBody.quaternion,i=this.ballBody.velocity;return{pos:{x:t.x,y:t.y,z:t.z},quat:{x:e.x,y:e.y,z:e.z,w:e.w},vel:{x:i.x,y:i.y,z:i.z},spinY:this.shotCurve,inFlight:this.inFlight}}};var _o={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,ballRadius:.34},cu={PRESSER:{color:"#ef4444"},MARKER:{color:"#f97316"},BLOCKER:{color:"#a855f7"},GK:{color:"#facc15"}};function $t(s,t,e){return Math.max(t,Math.min(e,s))}function JM(s,t,e,i,n,r){let o=n-e,a=r-i,l=o*o+a*a;if(l<1e-8)return Math.hypot(s-e,t-i);let c=$t(((s-e)*o+(t-i)*a)/l,0,1);return Math.hypot(s-(e+o*c),t-(i+a*c))}var tc=class{constructor(t=_o){this.pitch={..._o,...t},this.wave=1,this.isSpecialWave=null,this.isShotLab=!1,this.labDefenderMode=null,this.labTime=0,this.defenders=[],this.gk=null,this.spawnWave(1)}_makeDefender(t,e,i,n,r,o=null){return{id:t,role:e,number:i,color:cu[e].color,x:n,y:0,z:r,vx:0,vz:0,facing:0,active:!1,warning:!1,beaten:!1,stunTimer:0,stunVelX:0,runCycle:0,wallOffsetX:o}}_snapshotDefender(t){return{id:t.id,role:t.role,number:t.number,color:t.color,x:t.x,y:t.y,z:t.z,vx:t.vx,vz:t.vz,facing:t.facing,active:t.active,warning:t.warning,beaten:t.beaten,stunTimer:t.stunTimer,stunVelX:t.stunVelX,runCycle:t.runCycle}}spawnWave(t=1){if(this.wave=Math.max(1,Math.floor(t)),this.isShotLab=!1,this.labDefenderMode=null,this.labTime=0,this.wave%3===0?this.isSpecialWave=this.wave/3%2===1?"GOLDEN":"WALL":this.isSpecialWave=null,this.isSpecialWave==="WALL"){let e=[-2.2,-.75,.75,2.2],i=[3,4,5,6];this.defenders=e.map((n,r)=>this._makeDefender(`def-wall-${r+1}`,"BLOCKER",i[r],n,-13,n))}else this.wave===1?this.defenders=[this._makeDefender("def-1","PRESSER",4,.4,16),this._makeDefender("def-2","MARKER",5,-1.6,2),this._makeDefender("def-3","BLOCKER",6,.8,-11)]:this.wave===2?this.defenders=[this._makeDefender("def-1","PRESSER",4,.5,18),this._makeDefender("def-2","MARKER",5,-1.8,6),this._makeDefender("def-3","PRESSER",3,2,-4),this._makeDefender("def-4","BLOCKER",6,-.6,-15)]:this.wave<5?this.defenders=[this._makeDefender("def-1","PRESSER",4,-.6,20),this._makeDefender("def-2","MARKER",5,1.8,11),this._makeDefender("def-3","PRESSER",3,-2,2),this._makeDefender("def-4","MARKER",2,1.2,-7),this._makeDefender("def-5","BLOCKER",6,-.5,-16)]:this.defenders=[this._makeDefender("def-1","PRESSER",4,-.8,20),this._makeDefender("def-2","MARKER",5,2.1,13),this._makeDefender("def-3","PRESSER",3,-2.2,6),this._makeDefender("def-4","MARKER",2,1.6,-1),this._makeDefender("def-5","PRESSER",8,-1.5,-9),this._makeDefender("def-6","BLOCKER",6,.4,-16)];return this.gk={id:"gk-1",role:"GK",number:1,color:cu.GK.color,x:0,y:0,z:this.pitch.goalZ+1.8,vx:0,vz:0,facing:0,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:!1,blockWidth:1.45,diveSpeed:7.2,startDiveX:0,targetDiveX:0,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:this.isSpecialWave}}spawnShotLab({strikerX:t=0,distance:e=20,defenderMode:i="SWAY"}={}){this.isShotLab=!0,this.labDefenderMode=i,this.isSpecialWave=null,this.labTime=0,this.wave=2;let n=$t(Number.isFinite(t)?t:0,-8.5,8.5),r=$t(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ);if(i==="NONE"||i==="GK_RUSH")this.defenders=[];else{let h=Math.min(.65,5.8/Math.max(6,r-this.pitch.goalZ)),d=n*(1-h),u=r+(this.pitch.goalZ-r)*h,f=i==="STATIC",m=f?$t(d+.65,-4.5,4.5):d,x=f?m:$t(d,-5.5,5.5),p=this._makeDefender("lab-blocker-1","BLOCKER",6,x,u);p.labMode=f?"STATIC":"SWAY",p.labBaseX=m,p.labAmp=f?0:2.35,p.facing=Math.atan2(n-x,r-u),this.defenders=[p]}let o=i==="GK_RUSH",a=0,l=this.pitch.goalZ+1.8,c=0;if(o){l=$t(r-4.5,-29,-18);let h=Math.max(.01,r-this.pitch.goalZ),d=$t((l-this.pitch.goalZ)/h,0,1);a=$t(n*d,-2.8,2.8),c=Math.atan2(n-a,r-l)}return this.gk={id:"gk-1",role:"GK",number:1,color:cu.GK.color,x:a,y:0,z:l,vx:0,vz:0,facing:c,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:o,blockWidth:o?1.95:1.45,diveSpeed:7.8,startDiveX:a,targetDiveX:a,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:null}}applyPhantomStun(t,e,i=1){let n=this.defenders.filter(h=>h.beaten||h.z>=e?!1:Math.hypot(h.x-t,h.z-e)<=8.5);if(n.length===0)return[];let r=n.filter(h=>h.role==="BLOCKER"),o=r.length>0?r:n,a=o[0],l=Math.hypot(a.x-t,a.z-e);for(let h=1;h<o.length;h+=1){let d=Math.hypot(o[h].x-t,o[h].z-e);d<l&&(l=d,a=o[h])}let c=i<0?1:-1;return a.stunTimer=1.15,a.stunVelX=c*6.6,a.active=!1,a.warning=!1,[a.id]}onShotFired(t,e,i=0,n=27.5,r=0,o=0){let a=Number.isFinite(r)?r:0,l=$t(Number.isFinite(o)?o:0,-1,1),c=Number.isFinite(i)?i:0,h=Math.max(5,Number.isFinite(n)?n:27.5),u=a-l*.23+c*.08,f=-Math.sin(u)*h,m=-Math.cos(u)*h,x=this.pitch.goalZ+1.8,p=Math.max(.05,(x-e)/Math.min(-1,m)),g=Math.hypot(f,m),_=g>1e-6?-m/g:1,M=c*18,v=t+f*p+.5*M*.78*_*p*p;this.gk.reactionTimer=this.isShotLab?.16:Math.max(.11,.18-(this.wave-1)*.015),this.gk.diveSpeed=this.isShotLab?7.8:Math.min(9.4,7.2+(this.wave-1)*.4),this.gk.startDiveX=this.gk.x,this.gk.targetDiveX=$t(v,-3.5,3.5),this.gk.diveDir=Math.sign(this.gk.targetDiveX-this.gk.x),this.gk.diveProgress=0,this.gk.reacting=!0,this.gk.rushActive=!1}update(t,e,i=!1,n=null){let r=[];if(t<=0)return r;let o=-this.pitch.halfWidth+.8,a=this.pitch.halfWidth-.8,l=this.pitch.goalZ+2.5,c=this.pitch.startZ+4,h=e.skill==="MARSEILLE"&&e.elapsed-e.lastSkillTime<=.25,d=!!e.isCharging&&!this.isShotLab,u=d?1.25:1,f=d?1.42:1.05;this.isShotLab&&(this.labTime+=t);for(let x of this.defenders){if(x.stunTimer>0)x.stunTimer=Math.max(0,x.stunTimer-t),x.active=!1,x.warning=!1,x.x=$t(x.x+x.stunVelX*t,o,a),x.vx=x.stunVelX,x.vz=0,x.stunVelX*=Math.exp(-2.6*t);else if(this.isShotLab)if(x.labMode==="SWAY"){let p=$t(x.labBaseX+Math.sin(this.labTime*1.65)*x.labAmp,-5.5,5.5);x.vx=(p-x.x)/Math.max(t,1e-4),x.x=p,x.vz=0,x.facing=Math.atan2(e.x-x.x,e.z-x.z),x.runCycle+=Math.abs(x.vx)*t*.9}else x.labMode==="STATIC"&&(x.vx=0,x.vz=0,x.facing=Math.atan2(e.x-x.x,e.z-x.z));else if(x.beaten){x.active=!1,x.warning=!1,x.vx*=Math.exp(-5*t),x.vz*=Math.exp(-5*t),x.x=$t(x.x+x.vx*t,o,a),x.z=$t(x.z+x.vz*t,l,c);continue}else if(!i&&!e.hasShot){let p=e.z-x.z,g=e.x-x.x,_=Math.hypot(g,p);if(x.role==="PRESSER")if(x.active=p<15&&p>-1,x.warning=x.active&&_<6.5,x.active){let M=4+this.wave*.25;x.vx=$t(g*3.5,-2.8,2.8),x.vz=p>0?Math.min(M,Math.max(1.5,p*2.5)):0,x.facing=Math.atan2(g,p),x.runCycle+=Math.hypot(x.vx,x.vz)*t*.95}else x.vx=0,x.vz=0;else if(x.role==="MARKER")x.active=p<16&&p>-1,x.warning=_<5,x.active?(x.vx=$t(g*6,-5.4,5.4),x.vz=_<14&&p>0?2.4+this.wave*.18:0,x.facing=Math.atan2(g,p),x.runCycle+=Math.hypot(x.vx,x.vz)*t*.95):(x.vx=0,x.vz=0);else if(x.role==="BLOCKER"){x.active=p<22&&p>-1,x.warning=_<5.5;let M=x.wallOffsetX!==null,v=M?$t(e.x*.35+x.wallOffsetX,-7.5,7.5):e.x*.72,b=M?3.2:4.2;x.vx=$t((v-x.x)*4.5,-b,b),!M&&x.z>-18&&p<18?x.vz=-Math.min(2.3,(x.z+18)*1.4):x.vz=0,x.facing=Math.atan2(g,p),x.runCycle+=Math.hypot(x.vx,x.vz)*t*.9}x.active&&d&&(x.vx*=u,x.vz*=u),x.x=$t(x.x+x.vx*t,o,a),x.z=$t(x.z+x.vz*t,l,c)}else x.warning=!1,x.vx*=Math.exp(-6*t),x.vz*=Math.exp(-6*t);if(!this.isShotLab&&!e.hasShot&&!x.beaten)if(e.z<x.z-.85){x.beaten=!0,x.active=!1,x.warning=!1;let p=e.elapsed-e.lastSkillTime<=.45&&e.lastSkillType!=="NONE",g=Math.abs(e.x-x.x)<1.35;r.push({type:"dodged",defender:this._snapshotDefender(x),perfectTiming:p,closeShave:g,skill:e.lastSkillType})}else x.stunTimer<=0&&!(x.role==="PRESSER"&&(e.skill==="CUT"||e.skill==="MARSEILLE")||x.role==="MARKER"&&e.skill==="MARSEILLE"||x.role==="BLOCKER"&&h)&&Math.hypot(e.x-x.x,e.z-x.z)<f&&r.push({type:"tackled",defender:this._snapshotDefender(x)})}let m=this.defenders.reduce((x,p)=>!p.beaten&&p.z<e.z?x+1:x,0);return this._updateGoalkeeper(t,e,i,n,r,m),r}_updateGoalkeeper(t,e,i,n,r,o=0){let a=this.gk,l=this.pitch.goalZ+1.8;if(!i){let d=e.x-a.x,u=e.z-a.z;if(a.facing=Math.atan2(d,u),this.isShotLab&&this.labDefenderMode==="GK_RUSH"){let f=$t(e.z-4.2,-29,-17),m=Math.max(.01,e.z-this.pitch.goalZ),x=$t((f-this.pitch.goalZ)/m,0,1),g=$t(e.x*x,-2.8,2.8)-a.x,_=f-a.z,M=Math.hypot(g,_);if(M>.005){let v=Math.min(5.8,M*6.5),b=Math.min(M,v*t);a.vx=g/M*(b/t),a.vz=_/M*(b/t),a.x=$t(a.x+a.vx*t,-2.8,2.8),a.z=$t(a.z+a.vz*t,-29,-17),a.runCycle+=b*.85}else a.vx=0,a.vz=0;a.angleClosing=!0,a.blockWidth=1.95,a.rushActive=!1}else if(!this.isShotLab&&!e.hasShot&&o===0&&e.z<-16){a.angleClosing=!0,a.rushActive=!0,a.blockWidth=1.95;let f=e.z-this.pitch.goalZ;if(f<6.5){let m=Math.hypot(d,u);m>.01&&(a.vx=d/m*5.8,a.vz=u/m*5.8,a.x=$t(a.x+a.vx*t,-3.6,3.6),a.z=$t(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=5.8*t*.95),Math.hypot(e.x-a.x,e.z-a.z)<1.15&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{let m=$t(Math.min(-25.5,e.z-3.2),l,this.pitch.goalZ+9),x=Math.max(.01,f),p=$t((m-this.pitch.goalZ)/x,0,1),_=$t(e.x*p,-2.8,2.8)-a.x,M=m-a.z,v=Math.hypot(_,M);if(v>.005){let b=Math.min(6.2,v*4.5),E=Math.min(v,b*t);a.vx=_/v*(E/t),a.vz=M/v*(E/t),a.x=$t(a.x+a.vx*t,-2.8,2.8),a.z=$t(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=E*.95}else a.vx=0,a.vz=0}}else if(!this.isShotLab&&!e.hasShot&&e.z-this.pitch.goalZ<8.5){a.angleClosing=!1,a.blockWidth=1.45,a.rushActive=!0;let f=Math.hypot(d,u);f>.01&&(a.vx=d/f*5.8,a.vz=u/f*5.8,a.x=$t(a.x+a.vx*t,-3.6,3.6),a.z=$t(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=5.8*t*.95),Math.hypot(e.x-a.x,e.z-a.z)<1.05&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{a.angleClosing=!1,a.blockWidth=1.45,a.rushActive=!1;let f=$t(e.x*.45,-2.6,2.6),m=$t((f-a.x)*5,-4.5,4.5);a.vx=m,a.vz=$t((l-a.z)*4,-4,4),a.x=$t(a.x+a.vx*t,-2.6,2.6),a.z=a.z+a.vz*t,a.runCycle+=Math.abs(a.vx)*t*.8}return}if(a.rushActive=!1,a.reactionTimer>0){a.reactionTimer=Math.max(0,a.reactionTimer-t),a.vx=0,a.vz=0,n&&(a.facing=Math.atan2(n.x-a.x,n.z-a.z));return}let c=a.targetDiveX-a.x;if(Math.abs(c)>.01){let d=Math.sign(c)*Math.min(Math.abs(c),a.diveSpeed*t);a.x=$t(a.x+d,-3.5,3.5),a.vx=d/t,a.diveDir=Math.sign(c)}else a.vx=0;let h=Math.abs(a.targetDiveX-a.startDiveX);h>.15?a.diveProgress=$t(Math.abs(a.x-a.startDiveX)/h,0,1):a.diveProgress=$t(a.diveProgress+t*3,0,1)}getDefenders(){return this.defenders.map(t=>this._snapshotDefender(t))}getGoalkeeper(){let t=this.gk;return{id:t.id,role:"GK",number:1,color:t.color,x:t.x,y:t.y,z:t.z,facing:t.facing,diveDir:t.diveDir,diveProgress:t.diveProgress,rushActive:t.rushActive,angleClosing:!!t.angleClosing,blockWidth:t.blockWidth??1.45,beaten:!1,stunTimer:0,runCycle:t.runCycle}}getLaneTelemetry(t,e){let i=0,n=[];for(let o of this.defenders)!o.beaten&&o.z<e&&(i+=1,o.stunTimer<=0&&n.push(o));let r=o=>{for(let a of n)if(JM(a.x,a.z,t,e,o,this.pitch.goalZ)<=1.15)return!1;return!0};return{defendersAhead:i,distanceToGoal:Math.round(Math.hypot(t,Math.max(0,e-this.pitch.goalZ))*10)/10,openAngles:{left:r(-2.4),center:r(0),right:r(2.4)}}}};function Qi(s,t,e){return Math.max(t,Math.min(e,s))}function hu(s){return s<0?-1:1}var ec=class{constructor(t=_o){this.pitch={..._o,...t},this.reset(1)}reset(t=1){let e=Math.max(1,Math.floor(t));this.wave=e,this.x=0,this.z=this.pitch.startZ,this.baseSpeed=8.2+Math.min(1.4,(e-1)*.25),this.vx=0,this.vz=-this.baseSpeed,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.skillDir=1,this.targetX=0,this.hasShot=!1,this.runCycle=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0,this.facingYaw=0,this.shotLabStationary=!1,this.isCharging=!1}setupShotLabSpot({x:t=0,distance:e=20,gkX:i=0}={}){this.shotLabStationary=!0,this.isCharging=!1,this.hasShot=!1,this.x=Qi(Number.isFinite(t)?t:0,-8.5,8.5),this.targetX=this.x,this.z=Qi(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ),this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0;let n=Qi((Number.isFinite(i)?i:0)*.3,-1.8,1.8);this.facingYaw=Math.atan2(this.x-n,Math.max(4.5,this.z-this.pitch.goalZ))}triggerGesture(t,e=null){if(!t||this.hasShot)return{accepted:!1,skill:this.skill,stunnedIds:[]};switch(t.type){case"CUT":{let i=hu(t.direction??1);return this.targetX=Qi(this.x+i*3.1,-8.5,8.5),this.skill="CUT",this.skillDuration=.28,this.skillTimer=.28,this.skillDir=i,this.lastSkillTime=this.elapsed,this.lastSkillType="CUT",{accepted:!0,skill:"CUT",stunnedIds:[]}}case"MARSEILLE_TURN":{let i=hu(t.spinDir??t.direction??1);return this.skill="MARSEILLE",this.skillDuration=.48,this.skillTimer=.48,this.skillDir=i,this.targetX=Qi(this.x+i*1.6,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="MARSEILLE",{accepted:!0,skill:"MARSEILLE",stunnedIds:[]}}case"PHANTOM_DRIBBLE":{let i=hu(t.firstDir??t.direction??1);return this.skill="PHANTOM",this.skillDuration=.46,this.skillTimer=.46,this.skillDir=i,this.targetX=Qi(this.x+i*1.4,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="PHANTOM",{accepted:!0,skill:"PHANTOM",stunnedIds:e?.applyPhantomStun?e.applyPhantomStun(this.x,this.z,i):[]}}case"SHOOT":return this.hasShot=!0,this.isCharging=!1,this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,{accepted:!0,skill:"SHOOT",stunnedIds:[],curve:t.curve??0,aimYaw:this.facingYaw,aimOffset:t.aimOffset??0,shotStyle:t.shotStyle??"ANGLE_CURL",speed:t.speed,loft:t.loft,contactGrade:t.contactGrade,impact:t.impact??null,originPos:{x:this.x,y:0,z:this.z}};default:return{accepted:!1,skill:this.skill,stunnedIds:[]}}}update(t,e=0,i=!1){if(t<=0)return;if(this.elapsed+=t,this.isCharging=!!i&&!this.hasShot,this.hasShot){this.vx=0,this.vz=0;return}let n=this.x,r=this.z;if(!this.shotLabStationary){let f=1;this.skill==="MARSEILLE"?f=.78:this.skill==="PHANTOM"&&(f=.8);let m=this.baseSpeed*f;this.isCharging&&(m*=.55);let x=this.pitch.goalZ+2.2;this.z=Math.max(x,this.z-m*t),this.z<-14&&this.skill!=="CUT"&&(this.targetX*=Math.exp(-.28*t))}let o=this.skill==="CUT"?14:9.5,a=1-Math.exp(-o*t),l=this.pitch.halfWidth-1;this.x=Qi(this.x+(this.targetX-this.x)*a,-l,l);let c=this.skillDuration>0?Qi(1-this.skillTimer/this.skillDuration,0,1):0,h=Qi((Number.isFinite(e)?e:0)*.3,-1.8,1.8),d=Math.atan2(this.x-h,Math.max(4.5,this.z-this.pitch.goalZ)),u=this.skill==="CUT"?d-this.skillDir*.14*Math.sin(c*Math.PI):d;this.facingYaw+=(u-this.facingYaw)*(1-Math.exp(-8.5*t)),this.vx=(this.x-n)/t,this.vz=this.shotLabStationary?0:(this.z-r)/t,this.runCycle+=this.shotLabStationary?Math.abs(this.vx)*t*.8:Math.abs(this.vz)*t*.9,this.skillTimer>0&&(this.skillTimer=Math.max(0,this.skillTimer-t),this.skillTimer===0&&(this.skill="NONE",this.skillDuration=0))}getBallDribbleTarget(){let t=this.skillDuration>0?Qi(1-this.skillTimer/this.skillDuration,0,1):0,e=0,i=1.32;this.skill==="CUT"?e=this.skillDir*.28*Math.sin(t*Math.PI):this.skill==="PHANTOM"?e=this.skillDir*.34*Math.sin(t*Math.PI*2):this.skill==="MARSEILLE"&&(e=this.skillDir*.16*Math.sin(t*Math.PI*2),i=1.12);let n=-Math.sin(this.facingYaw),r=-Math.cos(this.facingYaw),o=Math.cos(this.facingYaw),a=-Math.sin(this.facingYaw);return{x:this.x+n*i+o*e,z:this.z+r*i+a*e}}getState(){return{x:this.x,z:this.z,vx:this.vx,vz:this.vz,facingYaw:this.facingYaw,skill:this.skill,skillProgress:this.skillDuration>0?Qi(1-this.skillTimer/this.skillDuration,0,1):0,skillDir:this.skillDir,hasShot:this.hasShot,isCharging:this.isCharging,runCycle:this.runCycle,lastSkillTime:this.lastSkillTime,lastSkillType:this.lastSkillType,elapsed:this.elapsed}}};var yi={CUT:120,MARSEILLE:220,PHANTOM:280,PERFECT_TIMING:150,CLOSE_SHAVE:150,GOAL_BASE:500,DEFENDER_THREADED:180,CURVE_GOAL:250,TOP_CORNER:300,POST_AND_IN:400},ep="striker_pov_leaderboard_v1",ip=10;function jM(s){if(s&&typeof s.getItem=="function")return s;try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{return null}return null}function np(s){return{name:((s?.name?String(s.name).trim():"")||"PLAYER").slice(0,20),score:Math.max(0,Math.round(Number(s?.score)||0)),wave:Math.max(1,Math.floor(Number(s?.wave)||1)),maxCombo:Math.max(0,Math.floor(Number(s?.maxCombo)||0)),longestGoal:Math.max(0,Math.round((Number(s?.longestGoal)||0)*10)/10),date:s?.date||new Date().toISOString()}}var yo=class{constructor(t=null){this._storage=jM(t),this._memoryEntries=[],this._entries=this._load()}_load(){if(!this._storage)return this._memoryEntries.map(t=>({...t}));try{let t=this._storage.getItem(ep);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.map(np).sort((i,n)=>n.score-i.score||n.wave-i.wave).slice(0,ip):[]}catch{return[]}}_save(){if(!this._storage){this._memoryEntries=this._entries.map(t=>({...t}));return}try{this._storage.setItem(ep,JSON.stringify(this._entries))}catch{this._memoryEntries=this._entries.map(t=>({...t}))}}getEntries(){return this._entries.map(t=>({...t}))}addEntry(t){let e=this._entries.length>0?this._entries[0].score:0,i=this._entries.length>0,n=np(t),o=[...this._entries,n].sort((h,d)=>d.score-h.score||d.wave-h.wave).slice(0,ip);this._entries=o,this._save();let a=o.indexOf(n),l=a>=0?a+1:null,c=l===1&&(i?n.score>e:n.score>0);return{rank:l,isNewBest:c,entries:this.getEntries()}}getTargetToBeat(t=0){if(this._entries.length===0)return null;let e=this._entries[0];if(t>e.score)return{targetName:e.name,targetScore:e.score,diff:t-e.score,isLeading:!0};let i=e;for(let n=this._entries.length-1;n>=0;n-=1)if(this._entries[n].score>=t){i=this._entries[n];break}return{targetName:i.name,targetScore:i.score,diff:Math.max(0,i.score-t),isLeading:!1}}},ic=class{constructor(t=null){this.leaderboard=t||new yo,this.maxHearts=3,this.startNewGame("STRIKER")}startNewGame(t="STRIKER"){let e=t?String(t).trim():"";this.playerName=e||"STRIKER",this.hearts=this.maxHearts,this.wave=1,this.score=0,this.comboCount=0,this.maxCombo=0,this.comboMultiplier=1,this.inZone=!1,this.longestGoal=0,this.goalsScored=0,this.skillsLanded=0,this.passedRecordMidRun=!1,this.lastMissReason=null;let i=this.leaderboard.getEntries();return this._initialRecordScore=i.length>0?i[0].score:0,this.getSnapshot()}startNextWave(){return this.getSnapshot()}_checkBeatRecordNow(){return!this.passedRecordMidRun&&this._initialRecordScore>0&&this.score>this._initialRecordScore?(this.passedRecordMidRun=!0,!0):!1}recordDodge({skill:t="NONE",perfectTiming:e=!1,closeShave:i=!1}={}){let n=[],r=0;if(t&&Object.prototype.hasOwnProperty.call(yi,t)){let d=yi[t];r+=d,n.push({label:t,points:d}),this.skillsLanded+=1}e&&(r+=yi.PERFECT_TIMING,n.push({label:"PERFECT_TIMING",points:yi.PERFECT_TIMING})),i&&(r+=yi.CLOSE_SHAVE,n.push({label:"CLOSE_SHAVE",points:yi.CLOSE_SHAVE}));let o=this.inZone?2:1,a=Math.round(r*this.comboMultiplier*o);this.score+=a,this.comboCount+=1,this.comboCount>this.maxCombo&&(this.maxCombo=this.comboCount),this.comboMultiplier=Math.min(4,1+Math.floor(this.comboCount)*.5);let l=this.inZone;this.comboCount>=3&&(this.inZone=!0);let c=!l&&this.inZone,h=this._checkBeatRecordNow();return{points:a,breakdown:n,comboCount:this.comboCount,comboMultiplier:this.comboMultiplier,inZone:this.inZone,enteredZone:c,beatRecordNow:h}}recordGoal({distance:t=0,defendersAheadAtShot:e=0,curve:i=0,topCorner:n=!1,postAndIn:r=!1,isSpecialWave:o=null}={}){let a=Math.max(0,Number(t)||0),l=[{label:"GOAL_BASE",points:yi.GOAL_BASE}],c=yi.GOAL_BASE,h=a>18?Math.round((a-18)*30):0;h>0&&(c+=h,l.push({label:"LONG_RANGE",points:h}));let d=Math.max(0,Math.floor(e))*yi.DEFENDER_THREADED;d>0&&(c+=d,l.push({label:"DEFENDER_THREADED",points:d}));let u=Math.abs(i)>.2?yi.CURVE_GOAL:0;u>0&&(c+=u,l.push({label:"CURVE_GOAL",points:u})),n&&(c+=yi.TOP_CORNER,l.push({label:"TOP_CORNER",points:yi.TOP_CORNER})),r&&(c+=yi.POST_AND_IN,l.push({label:"POST_AND_IN",points:yi.POST_AND_IN}));let f=o==="WALL"?2:1,m=this.inZone?2:1,x=this.comboMultiplier*m*f,p=Math.round(c*x);this.score+=p,this.goalsScored+=1,this.longestGoal=Math.max(this.longestGoal,Math.round(a*10)/10);let g=!1;o==="GOLDEN"&&this.hearts<this.maxHearts&&(this.hearts+=1,g=!0),this.wave+=1;let _=this._checkBeatRecordNow();return{points:p,basePoints:c,totalMultiplier:x,waveMult:f,zoneMult:m,breakdown:l,healedHeart:g,hearts:this.hearts,wave:this.wave,score:this.score,beatRecordNow:_}}recordMiss(t="MISS"){return this.hearts=Math.max(0,this.hearts-1),this.comboCount=0,this.comboMultiplier=1,this.inZone=!1,this.lastMissReason=t,{hearts:this.hearts,gameOver:this.hearts===0,reason:t}}finalizeGame(){let t={name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded},e=this.leaderboard.addEntry({name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal});return{rank:e.rank,isNewBest:e.isNewBest,entries:e.entries,summary:t}}getSnapshot(){return{playerName:this.playerName,hearts:this.hearts,maxHearts:this.maxHearts,wave:this.wave,score:this.score,comboCount:this.comboCount,maxCombo:this.maxCombo,comboMultiplier:this.comboMultiplier,inZone:this.inZone,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded,passedRecordMidRun:this.passedRecordMidRun,targetToBeat:this.leaderboard.getTargetToBeat(this.score)}}};var sp={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},nc=Math.PI/180,QM=1.66,tS=68,eS=-11.2*nc,uu=.82,du=8*nc,sc=class{constructor(t,e,i=sp){this.camera=t,this.scene=e,this.pitch={...sp,...i},this.baseHeight=QM,this.baseFov=tS,this.basePitch=eS,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.rigGroup=new ge,this.rigGroup.name="FirstPersonCleatsRig";let n=rp("left"),r=rp("right");this.leftFoot=n.group,this.rightFoot=r.group,this._leftAccentMats=n.accentMats,this._rightAccentMats=r.accentMats,this.leftFoot.position.set(-.32,0,-.6),this.rightFoot.position.set(.32,0,-.6),this.rigGroup.add(this.leftFoot,this.rightFoot),this.scene.add(this.rigGroup),this._leftShadow=op(),this._rightShadow=op(),this.rigGroup.add(this._leftShadow,this._rightShadow),this._time=0,this._runCycle=0,this._shake=0,this._fovPunch=0,this._currentFov=this.baseFov,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._currentCamPos=new H(0,this.baseHeight,this.pitch.startZ+uu),this._currentLook=new H(0,.72,this.pitch.startZ-14),this._desiredCamPos=new H,this._desiredLook=new H,this._tmpForward=new H,this._euler=new Xi(0,0,0,"YXZ"),this._lookMatrix=new ye,this._lookQuat=new gi,this._up=new H(0,1,0),this._lastSkill=null,this._skillElapsed=0,this._skillDir=1,this._lastHasShot=!1,this._kickElapsed=-1,this._kickSide=1,this._lastMode="TITLE",this._zoneGlow=0,this._hasSnapped=!1}addShake(t=.25){let e=Number.isFinite(t)?Math.max(0,t):.25;this._shake=Math.min(1,Math.max(this._shake,e)+e*.25)}triggerFovPunch(t=8){let e=Number.isFinite(t)?t:8;this._fovPunch=Math.min(16,Math.max(-8,Math.max(this._fovPunch,e)))}reset(){this._shake=0,this._fovPunch=0,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._lastSkill=null,this._skillElapsed=0,this._lastHasShot=!1,this._kickElapsed=-1,this._hasSnapped=!1}update(t,e={},i=null,n="DRIBBLE",r=!1){let o=Math.min(Math.max(t||0,0),.05);this._time+=o;let a=e.pos?.x??e.x??0,l=e.pos?.y??e.y??0,c=e.pos?.z??e.z??this.pitch.startZ,h=e.vel?.x??e.vx??0,d=e.vel?.z??e.vz??-7.5,u=e.speed??Math.hypot(h,d),f=se.clamp(u/9.5,0,1.35);Number.isFinite(e.runCycle)?this._runCycle=e.runCycle:n==="DRIBBLE"&&(this._runCycle+=o*Math.max(2.2,u*1.12));let m=e.activeSkill??e.skill??e.move??null,x=typeof m=="string"?m.toUpperCase():null;x!==this._lastSkill?(this._lastSkill=x,this._skillElapsed=0,x==="CUT_LEFT"||x==="LEFT"?this._skillDir=-1:x==="CUT_RIGHT"||x==="RIGHT"?this._skillDir=1:Number.isFinite(e.skillDir)&&e.skillDir!==0?this._skillDir=Math.sign(e.skillDir):Math.abs(h)>.4?this._skillDir=Math.sign(h):this._skillDir=-this._skillDir):x&&(this._skillElapsed+=o);let g=Number.isFinite(e.skillDir)&&e.skillDir!==0?Math.sign(e.skillDir):Number.isFinite(e.cutDir)&&e.cutDir!==0?Math.sign(e.cutDir):this._skillDir,_=Number.isFinite(e.skillTimer)&&Number.isFinite(e.skillDuration)&&e.skillDuration>0,M=x!==null&&x.includes("MARSEILLE"),v=x!==null&&x.includes("PHANTOM"),b=x!==null&&(x.includes("CUT")||x==="FEINT")||Number.isFinite(e.cutTimer)&&e.cutTimer>0,E=M?.56:v?.44:.34,y=_?se.clamp(1-e.skillTimer/e.skillDuration,0,1):se.clamp(this._skillElapsed/E,0,1),S=!!e.hasShot;if(S&&!this._lastHasShot){this._kickElapsed=0;let K=i?.spin?.y??i?.angVel?.y??e.lastCurve??0;this._kickSide=K<-.5?-1:1}else!S&&n==="DRIBBLE"&&(this._kickElapsed=-1);this._lastHasShot=S,this._kickElapsed>=0&&(this._kickElapsed+=o),this._shake=Math.max(0,this._shake-o*2.9),this._fovPunch*=Math.exp(-o*7.5),Math.abs(this._fovPunch)<.05&&(this._fovPunch=0);let P=r?1:0;this._zoneGlow=se.lerp(this._zoneGlow,P,1-Math.exp(-o*6));let C=.5+.5*Math.sin(this._time*10),L=this._zoneGlow>.02?2282478:3718648,B=this._zoneGlow>.02?16436245:3718648;for(let K of this._leftAccentMats)K.emissive.setHex(L),K.emissiveIntensity=.25+this._zoneGlow*(.95+C*.45);for(let K of this._rightAccentMats)K.emissive.setHex(B),K.emissiveIntensity=.25+this._zoneGlow*(.95+C*.45);n!==this._lastMode&&(n==="TITLE"||n==="DRIBBLE"?this._hasSnapped=!1:n==="SHOT_CAM"&&(this._currentCamPos.copy(this.camera.position),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this._currentLook.copy(this.camera.position).addScaledVector(this._tmpForward,18),this._euler.setFromQuaternion(this.camera.quaternion,"YXZ"),this._currentRoll=this._euler.z),this._lastMode=n);let N=Number.isFinite(e.facingYaw)?e.facingYaw:Math.atan2(a,Math.max(4.5,c-this.pitch.goalZ)),R=this._shake*this._shake,D=Math.sin(this._time*67.3)*.16*R,F=Math.cos(this._time*83.1)*.14*R,k=Math.sin(this._time*54.7)*.045*R;n==="TITLE"?(this._updateTitleCamera(o,D,F,k),this.rigGroup.visible=!1):n==="DRIBBLE"?(this._updateDribbleCamera(o,a,l,c,h,N,f,M,v,b,g,y,e,r,D,F,k),this.rigGroup.visible=!0,this._updateCleats(a,l,c,N,i,f,M,v,b,g,y)):(this._updateShotCamera(o,a,l,c,N,i,r,D,F,k),this.rigGroup.visible=this._kickElapsed>=0&&this._kickElapsed<.7,this.rigGroup.visible&&this._updateCleats(a,l,c,N,i,.25,!1,!1,!1,1,0));let Y=r&&n!=="TITLE"?3.5:0,V=n==="TITLE"?58:n==="SHOT_CAM"?62+this._fovPunch*.6+Y*.5:this.baseFov+this._fovPunch+Y;this._currentFov=se.lerp(this._currentFov,V,1-Math.exp(-o*12)),Math.abs(this.camera.fov-this._currentFov)>.02&&(this.camera.fov=this._currentFov,this.camera.updateProjectionMatrix())}_updateTitleCamera(t,e,i,n){let r=this._time,o=Math.sin(r*.26)*.62,a=Math.sin(o)*12.5,l=2.4+Math.sin(r*.42)*.48,c=6.5+Math.cos(o)*10.5;if(this._desiredCamPos.set(a+e,l+i,c),this._desiredLook.set(Math.sin(r*.26)*1.4,1.35,this.pitch.goalZ+2.5),!this._hasSnapped)this._currentCamPos.copy(this._desiredCamPos),this._currentLook.copy(this._desiredLook),this._hasSnapped=!0;else{let h=1-Math.exp(-t*4.5);this._currentCamPos.lerp(this._desiredCamPos,h),this._currentLook.lerp(this._desiredLook,h)}this.camera.position.copy(this._currentCamPos),this.camera.lookAt(this._currentLook),this.camera.rotation.z+=n}_updateDribbleCamera(t,e,i,n,r,o,a,l,c,h,d,u,f,m,x,p,g){let _=a*(m?.052:.044),M=Math.abs(Math.sin(this._runCycle))*_,v=Math.cos(this._runCycle)*_*.55,b=0,E=0;if(c){let j=Math.sin(u*Math.PI);b=Math.sin(u*Math.PI*2)*.22*d*j,E=-Math.sin(u*Math.PI*2)*(5.5*nc)*d*j}let y=l?(.5-.5*Math.cos(u*Math.PI))*Math.PI*2*d:0,S=l?o+y:o,P=0;if(h){let j=Math.sin(u*Math.PI);P=-d*du*Math.max(.55,j)}else l?P=-d*(6.5*nc)*Math.sin(u*Math.PI):c?P=E:P=se.clamp(-r*.014,-du*.72,du*.72);let C=Math.sin(this._runCycle*2)*.008*a,L=this._kickElapsed>=0&&this._kickElapsed<.25?Math.sin(this._kickElapsed/.25*Math.PI)*.055:0,B=this.basePitch+C+L,R=(Number.isFinite(f.stunTimer)&&f.stunTimer>0?1:0)?Math.sin(this._time*24)*.08:0,D=-Math.sin(o),F=-Math.cos(o),k=Math.cos(o),Y=-Math.sin(o),V=v+b+x;if(this._desiredCamPos.set(e-D*uu+k*V,i+this.baseHeight+M+p,n-F*uu+Y*V),!this._hasSnapped||this._currentCamPos.distanceTo(this._desiredCamPos)>5)this._currentCamPos.copy(this._desiredCamPos),this._currentYaw=S,this._currentPitch=B,this._currentRoll=P,this._hasSnapped=!0;else{let j=1-Math.exp(-t*18);this._currentCamPos.lerp(this._desiredCamPos,j),l?this._currentYaw=S:this._currentYaw=iS(this._currentYaw,S,1-Math.exp(-t*12)),this._currentPitch=se.lerp(this._currentPitch,B,1-Math.exp(-t*12)),this._currentRoll=se.lerp(this._currentRoll,P,1-Math.exp(-t*14))}let K=l?S:this._currentYaw;this.camera.position.copy(this._currentCamPos),this._euler.set(this._currentPitch,K,this._currentRoll+R+g,"YXZ"),this.camera.quaternion.setFromEuler(this._euler)}_updateShotCamera(t,e,i,n,r,o,a,l,c,h){let d=o?.pos?.x??e,u=o?.pos?.y??.34,f=o?.pos?.z??n-4,m=Math.max(0,f-this.pitch.goalZ),x=se.clamp(1-m/Math.max(6,n-this.pitch.goalZ),0,1),p=-Math.sin(r),g=-Math.cos(r),_=se.clamp(-d*.28,-2.2,2.2),M=d*.44+_*.35,v=se.lerp(5.2,9.8,x),b=se.lerp(1.4,3.6,x),E=e-p*b,y=n-g*b,S=Math.max(this.pitch.goalZ+12.2,Math.min(n+3.4,f+v)),P=se.smoothstep(x,0,.62),C=se.lerp(E,M,P*.85),L=2+Math.min(1.45,Math.max(0,u*.32))+x*.45,B=se.lerp(y,S,P);this._desiredCamPos.set(C+l,Math.max(1.5,L+c),B);let N=se.lerp(d*.72,d*.36,x),R=se.clamp(se.lerp(Math.max(.85,u*.75+.5),1.4,x),.75,2.65),D=se.lerp(Math.min(f-5,this.pitch.goalZ+6),this.pitch.goalZ,.65);this._desiredLook.set(N,R,D);let F=1-Math.exp(-t*5.2),k=1-Math.exp(-t*8);this._currentCamPos.lerp(this._desiredCamPos,F),this._currentLook.lerp(this._desiredLook,k),this.camera.position.copy(this._currentCamPos),this._lookMatrix.lookAt(this._currentCamPos,this._currentLook,this._up),this._lookQuat.setFromRotationMatrix(this._lookMatrix),this._euler.setFromQuaternion(this._lookQuat,"YXZ");let Y=a?se.clamp(-d*.008,-.04,.04):0;this._currentRoll=se.lerp(this._currentRoll,Y,1-Math.exp(-t*7)),this._euler.z=this._currentRoll+h,this.camera.quaternion.setFromEuler(this._euler)}_updateCleats(t,e,i,n,r,o,a,l,c,h,d){this.rigGroup.position.set(t,e,i);let u=a?(.5-.5*Math.cos(d*Math.PI))*Math.PI*2*h:0;this.rigGroup.rotation.y=a?n+u:n;let f=-.6;if(r?.pos){let R=r.pos.x-t,D=r.pos.z-i,F=R*Math.sin(n)+D*Math.cos(n);f=se.clamp(Math.max(-.6,F+.56),-.6,-.2)}let m=this._runCycle,x=Math.sin(m)*.14*Math.min(1,o),p=Math.max(0,Math.cos(m))*.11*Math.min(1,o),g=Math.max(0,-Math.cos(m))*.11*Math.min(1,o),_=-.32,M=p,v=f+x,b=-Math.max(0,Math.cos(m))*.18*o,E=.08,y=0,S=.32,P=g,C=f-x,L=-Math.max(0,-Math.cos(m))*.18*o,B=-.08,N=0;if(c){let R=Math.sin(d*Math.PI),D=R*.22;h<0?(S-=D*.9,P+=R*.1,C-=R*.1,B=.42*R,N=.28*R,_-=R*.12):(_+=D*.9,M+=R*.1,v-=R*.1,E=-.42*R,y=-.28*R,S+=R*.12)}else if(a){let R=Math.sin(d*Math.PI),D=Math.sin(d*Math.PI*2);_=-.28+D*.2*h,S=.28+D*.2*h,M=Math.max(0,D)*.13,P=Math.max(0,-D)*.13,v=f-R*.1,C=f+R*.08,b=-.26*R,L=-.24*R,E=.35*h*R,B=-.35*h*R}else if(l){let R=Math.sin(d*Math.PI),D=Math.max(0,Math.sin(d*Math.PI*2)),F=Math.max(0,-Math.sin(d*Math.PI*2));_=-.3+D*.2*h,S=.3-F*.2*h,M=D*.12,P=F*.12,v=f-(D*.12+.04*R),C=f-(F*.12+.04*R),E=-.38*D*h,B=.38*F*h,y=-.22*D*h,N=.22*F*h}if(this._kickElapsed>=0&&this._kickElapsed<.65){let R=this._kickElapsed/.65,D=Math.sin(Math.min(1,R*1.65)*Math.PI),F=R<.2?-Math.sin(R/.2*Math.PI)*.38:0,k=R>=.15?Math.sin(Math.min(1,(R-.15)/.5)*Math.PI*.72):0;this._kickSide>=0?(S=.24-k*.24,P=.04+D*.34+k*.18,C=f+F-k*.78,L=.52*k-.38*Math.max(0,-F),B=.38*k,N=.22*k,_=-.36,M=0,v=f+.05,b=.04):(_=-.24+k*.24,M=.04+D*.34+k*.18,v=f+F-k*.78,b=.52*k-.38*Math.max(0,-F),E=-.38*k,y=-.22*k,S=.36,P=0,C=f+.05,L=.04)}this.leftFoot.position.set(_,M,v),this.leftFoot.rotation.set(b,E,y,"YXZ"),this.rightFoot.position.set(S,P,C),this.rightFoot.rotation.set(L,B,N,"YXZ"),this._leftShadow.position.set(_,.025,v),this._leftShadow.scale.setScalar(Math.max(.62,1-M*1.1)),this._leftShadow.material.opacity=Math.max(.12,.36-M*.65),this._rightShadow.position.set(S,.025,C),this._rightShadow.scale.setScalar(Math.max(.62,1-P*1.1)),this._rightShadow.material.opacity=Math.max(.12,.36-P*.65)}dispose(){this.rigGroup.parent?.remove(this.rigGroup),this.rigGroup.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}};function iS(s,t,e){let i=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),s+i*e}function rp(s){let t=new ge;t.name=s==="left"?"LeftCleat":"RightCleat";let e=new ne({color:1920728,roughness:.3,metalness:.2}),i=new ne({color:16317180,roughness:.36,metalness:.06}),n=new ne({color:3718648,emissive:3718648,emissiveIntensity:.25,roughness:.25,metalness:.35}),r=new ne({color:988970,roughness:.55,metalness:.25}),o=new ne({color:14870768,roughness:.2,metalness:.85}),a=new ne({color:15857145,roughness:.78}),l=new ct(new ie(.145,.028,.35),r);l.position.set(0,.032,0),l.castShadow=!0,t.add(l);let c=new De(.011,.008,.024,6),h=[[-.046,.012,-.125],[.046,.012,-.125],[-.05,.012,-.02],[.05,.012,-.02],[-.042,.012,.115],[.042,.012,.115]];for(let[b,E,y]of h){let S=new ct(c,o);S.position.set(b,E,y),t.add(S)}let d=new ct(new ie(.14,.088,.28),e);d.position.set(0,.082,.025),d.castShadow=!0,t.add(d);let u=new li(.072,12,10);u.scale(.98,.62,1.38);let f=new ct(u,i);f.position.set(0,.07,-.115),f.castShadow=!0,t.add(f);let m=new ct(new ie(.148,.022,.17),i);m.position.set(0,.084,-.01),m.rotation.x=.09,t.add(m);let x=s==="left"?-1:1;for(let b of[-1,1]){let E=new ct(new ie(.012,.026,.21),n);E.position.set(b*.072,.095,.02),E.rotation.x=-.14,t.add(E)}let p=new ct(new ie(.146,.105,.075),i);p.position.set(0,.092,.135),t.add(p);let g=new ct(new ie(.068,.018,.135),n);g.position.set(0,.128,-.025),g.rotation.x=.28,t.add(g);let _=new ct(new De(.062,.072,.052,12),n);_.position.set(x*-.002,.132,.11),t.add(_);let M=new ct(new De(.062,.056,.14,12),a);M.position.set(0,.18,.15),M.rotation.x=.42,t.add(M);let v=new ct(new De(.064,.062,.028,12),e);return v.position.set(0,.228,.171),v.rotation.x=.42,t.add(v),{group:t,accentMats:[n]}}function op(){let s=new In(.19,16);s.scale(.85,1.45,1);let t=new ce({color:330260,transparent:!0,opacity:.34,depthWrite:!1}),e=new ct(s,t);return e.rotation.x=-Math.PI/2,e.position.y=.025,e}var ap={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},rc=32,lp=-44,nS=44,oc=nS-lp;function cp(s,t=ap){let e={...ap,...t},i=new ge;i.name="StrikerStadium",i.add(sS());let n=new Je(160,180),r=new ne({color:726563,roughness:.96,metalness:0}),o=new ct(n,r);o.rotation.x=-Math.PI/2,o.position.y=-.04,o.receiveShadow=!0,i.add(o);let a=rS(1024,2048,e);a.anisotropy=8,a.colorSpace=Ie;let l=new Je(rc,oc),c=new ne({map:a,roughness:.86,metalness:.02}),h=new ct(l,c);h.rotation.x=-Math.PI/2,h.position.y=0,h.receiveShadow=!0,i.add(h);let d=[];for(let bt of[-1,1]){let{group:$,cloth:rt}=oS(bt*e.halfWidth,e.goalZ);i.add($),d.push({cloth:rt,phase:bt>0?1.4:0})}let u=aS(e);i.add(u.group);let f=cS(e);i.add(f.group);let m=uS(e);i.add(m.group);let x=[[-17.2,-39.5],[17.2,-39.5],[-17.2,16],[17.2,16]],p=[];for(let[bt,$]of x){let{tower:rt,beamMat:yt}=fS(bt,$,e.goalZ);i.add(rt),p.push(yt)}let g=new bs(2282478,1.4,26,1.5);g.position.set(-e.halfGoalWidth-2,5.2,e.goalZ+2.5);let _=new bs(1096065,1.4,26,1.5);_.position.set(e.halfGoalWidth+2,5.2,e.goalZ+2.5);let M=new bs(16498468,0,48,1.2);M.position.set(0,12,e.goalZ+12),i.add(g,_,M),s.add(i);let v=!1,b=null,E={left:0,center:0,right:0},y={left:0,center:0,right:0},S=0,P=0,C=new Bt(1096065),L=new Bt(2282478),B=new Bt(16436245),N=new Bt(16096779),R=new Bt(3462041),D=new Bt(16638023),F=new Bt(3718648),k=new Bt,Y=new Bt;function V(bt={}){for(let $ of["left","center","right"]){let rt=bt[$];typeof rt=="boolean"?E[$]=rt?1:0:Number.isFinite(rt)?E[$]=se.clamp(rt,0,1):E[$]=0}}function K(bt){v=!!bt}function j(bt){b=typeof bt=="string"?bt.toUpperCase():null}function it(bt=.016,$=0){let rt=Math.min(Math.max(bt||0,0),.08),yt=1-Math.exp(-rt*6.5);S=se.lerp(S,v?1:0,yt),P=se.lerp(P,b==="GOLDEN"?1:0,yt);let Ct=1-Math.exp(-rt*8.5),pt=.5+.5*Math.sin($*5.2),kt=.5+.5*Math.sin($*9);for(let Ot of["left","center","right"]){y[Ot]=se.lerp(y[Ot],E[Ot],Ct);let Ft=y[Ot],pe=u.openStrips[Ot],ve=u.openCrossbars[Ot],Oe=u.openSheets[Ot];k.copy(R).lerp(D,Math.max(S,P*.8)),pe.material.color.copy(k),pe.material.opacity=Ft*(.58+pt*.24),ve.material.color.copy(k),ve.material.opacity=Ft*(.55+pt*.26),Oe.material.color.copy(k),Oe.material.opacity=Ft*(.1+pt*.06)}let fe=Math.max(S,P*.72);for(let Ot=0;Ot<u.targetRings.length;Ot++){let Ft=u.targetRings[Ot],pe=Ot===0?k:Y;S>.1?pe.copy(L).lerp(B,.5+.5*Math.sin($*7+Ot*Math.PI)):P>.1?pe.copy(F).lerp(B,P):pe.copy(F),Ft.outer.material.color.copy(pe),Ft.outer.material.emissive.copy(pe),Ft.outer.material.emissiveIntensity=.35+fe*(1.55+kt*.9),Ft.outer.material.opacity=.36+fe*.58,Ft.inner.material.color.copy(pe),Ft.inner.material.opacity=.14+fe*(.34+kt*.16);let ve=1+fe*(.04+kt*.08);Ft.group.scale.setScalar(ve)}let It=Math.max(P*.55,S*.32);u.postMat.emissive.copy(P>S?N:L),u.postMat.emissiveIntensity=It*(.65+pt*.35),f.scrollTex.offset.x=$*(v?.18:.085)%1,k.copy(L).lerp(B,Math.max(S,P)),Y.copy(C).lerp(S>P?L:N,Math.max(S,P)),f.boardMat.emissive.copy(k),f.boardMat.emissiveIntensity=.55+S*.45+P*.5,m.fasciaMat.color.copy(Y),m.fasciaMat.emissive.copy(Y),m.fasciaMat.emissiveIntensity=.85+S*.6+P*.7,g.color.copy(L).lerp(B,Math.max(S*.75,P)),_.color.copy(C).lerp(S>P?L:N,Math.max(S,P)),g.intensity=1.35+S*1.1+P*1,_.intensity=1.35+S*1.1+P*1,M.intensity=P*2.8+S*1.35,M.color.copy(N).lerp(B,.5+.5*pt);let re=k.setHex(14742270).lerp(B,P*.45);for(let Ot of p)Ot.color.copy(re),Ot.opacity=.055+S*.02+P*.028;for(let Ot of d)Ot.cloth.rotation.y=Math.sin($*4.2+Ot.phase)*.28+.15}return it(0,0),{stadiumGroup:i,setOpenAngles:V,setZoneMode:K,setSpecialWave:j,update:it}}function sS(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#040914"),e.addColorStop(.32,"#09152c"),e.addColorStop(.56,"#132a4f"),e.addColorStop(.72,"#1e3a5f"),e.addColorStop(1,"#0b1623"),t.fillStyle=e,t.fillRect(0,0,64,256);let i=new Ti(s);i.colorSpace=Ie;let n=new ct(new li(125,24,16),new ce({map:i,side:je,fog:!1,depthWrite:!1}));return n.name="TwilightSkyDome",n}function rS(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d"),r=y=>(y+rc/2)/rc*s,o=y=>(y-lp)/oc*t,a=18,l=t/a;for(let y=0;y<a;y++)n.fillStyle=y%2===0?"#1b7f46":"#156c3b",n.fillRect(0,y*l,s,l+1);let c=n.createLinearGradient(r(-e.halfGoalWidth-2),0,r(e.halfGoalWidth+2),0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(134,239,172,0.08)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,s,t),n.fillStyle="rgba(5, 22, 16, 0.36)",n.fillRect(0,0,r(-e.halfWidth),t),n.fillRect(r(e.halfWidth),0,s-r(e.halfWidth),t),n.fillRect(0,0,s,o(e.goalZ)),n.fillRect(0,o(e.startZ+6),s,t-o(e.startZ+6)),n.fillStyle="rgba(255,255,255,0.028)";for(let y=0;y<6500;y++){let S=Math.random()*s,P=Math.random()*t;n.fillRect(S,P,2,3)}n.strokeStyle="rgba(248, 252, 250, 0.92)",n.lineWidth=7;let h=r(-e.halfWidth),d=r(e.halfWidth),u=o(e.goalZ),f=o(e.startZ+6);n.strokeRect(h,u,d-h,f-u);let m=Math.min(e.halfWidth-2.2,10.2);n.strokeRect(r(-m),u,r(m)-r(-m),o(e.goalZ+16.5)-u);let p=e.halfGoalWidth+2.1;n.strokeRect(r(-p),u,r(p)-r(-p),o(e.goalZ+5.5)-u);let _=o(e.goalZ+11);n.fillStyle="rgba(248, 252, 250, 0.95)",n.beginPath(),n.arc(r(0),_,9,0,Math.PI*2),n.fill();let M=o(e.goalZ+19.6)-o(e.goalZ+11);n.beginPath(),n.arc(r(0),_,M,.56,Math.PI-.56),n.stroke();let v=o(6);n.beginPath(),n.moveTo(h,v),n.lineTo(d,v),n.stroke(),n.beginPath(),n.arc(r(0),v,128,0,Math.PI*2),n.stroke();let b=26;n.beginPath(),n.arc(h,u,b,0,Math.PI/2),n.stroke(),n.beginPath(),n.arc(d,u,b,Math.PI/2,Math.PI),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.7)",n.beginPath(),n.arc(r(0),o(e.startZ),12,0,Math.PI*2),n.fill();let E=[{dist:30,z:e.goalZ+30,tint:"rgba(226, 232, 240, 0.34)",label:"30M"},{dist:20,z:e.goalZ+20,tint:"rgba(125, 211, 252, 0.42)",label:"20M"},{dist:12,z:e.goalZ+12,tint:"rgba(253, 224, 71, 0.44)",label:"12M"}];for(let y of E){let S=o(y.z);n.save(),n.strokeStyle=y.tint,n.lineWidth=y.dist===12?6:5,n.setLineDash([22,18]),n.beginPath(),n.moveTo(h+16,S),n.lineTo(d-16,S),n.stroke(),n.restore(),n.save(),n.fillStyle=y.tint,n.font="800 38px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="bottom",n.fillText(y.label,r(-9.2),S-10),n.fillText(y.label,r(9.2),S-10),n.restore()}return new Ti(i)}function oS(s,t){let e=new ge;e.position.set(s,0,t);let i=new ct(new De(.035,.04,1.55,8),new ne({color:16707722,roughness:.4}));i.position.y=.775,e.add(i);let n=new Je(.46,.3);n.translate(.23,0,0);let r=new ct(n,new ce({color:16347926,side:Ae}));return r.position.y=1.38,e.add(r),{group:e,cloth:r}}function aS(s){let t=new ge;t.name="TargetGoal";let e=s.postRadius,i=s.halfGoalWidth,n=s.goalHeight,r=s.goalDepth,o=s.goalZ,a=new ne({color:16317180,roughness:.22,metalness:.48,emissive:2282478,emissiveIntensity:0}),l=new De(e,e,n,16);for(let P of[-1,1]){let C=new ct(l,a);C.position.set(P*i,n/2,o),C.castShadow=!0,t.add(C);let L=new ct(new li(e*1.04,12,10),a);L.position.set(P*i,n,o),t.add(L)}let c=new De(e,e,i*2,16),h=new ct(c,a);h.rotation.z=Math.PI/2,h.position.set(0,n,o),h.castShadow=!0,t.add(h);let d=new ne({color:9741240,roughness:.35,metalness:.6}),u=o-r;for(let P of[-1,1]){let C=new ct(new De(.06,.06,n,10),d);C.position.set(P*i,n/2,u),t.add(C);let L=new ct(new De(.06,.06,r,10),d);L.rotation.x=Math.PI/2,L.position.set(P*i,n,o-r/2),t.add(L);let B=new ct(new De(.055,.055,r,8),d);B.rotation.x=Math.PI/2,B.position.set(P*i,.055,o-r/2),t.add(B)}let f=new ct(new De(.055,.055,i*2,10),d);f.rotation.z=Math.PI/2,f.position.set(0,.055,u),t.add(f);let m=lS();m.wrapS=sn,m.wrapT=sn,m.repeat.set(9,4);let x=new ne({map:m,transparent:!0,opacity:.72,side:Ae,roughness:.9,depthWrite:!1}),p=new ct(new Je(i*2,n),x);p.position.set(0,n/2,u),t.add(p);let g=new ct(new Je(i*2,r),x);g.rotation.x=Math.PI/2,g.position.set(0,n,o-r/2),t.add(g);let _=new Je(r,n);for(let P of[-1,1]){let C=new ct(_,x);C.rotation.y=Math.PI/2,C.position.set(P*i,n/2,o-r/2),t.add(C)}let M=(i*2-e*2)/3,v={},b={},E={},y=[{key:"left",cx:-M},{key:"center",cx:0},{key:"right",cx:M}];for(let{key:P,cx:C}of y){let L=new ct(new Je(M-.16,.24),new ce({color:3462041,transparent:!0,opacity:0,blending:pi,depthWrite:!1,side:Ae}));L.rotation.x=-Math.PI/2,L.position.set(C,.032,o+.16),t.add(L),v[P]=L;let B=new ct(new ie(M-.14,.085,.12),new ce({color:3462041,transparent:!0,opacity:0,blending:pi,depthWrite:!1}));B.position.set(C,n-e-.06,o+.06),t.add(B),b[P]=B;let N=new ct(new Je(M-.2,n-e*1.4),new ce({color:3462041,transparent:!0,opacity:0,blending:pi,depthWrite:!1,side:Ae}));N.position.set(C,(n-e)/2,o-.06),t.add(N),E[P]=N}let S=[];for(let P of[-1,1]){let C=new ge;C.position.set(P*(i-.78),n-.72,o+.05);let L=new ct(new Ss(.54,.052,12,28),new ne({color:3718648,emissive:3718648,emissiveIntensity:.35,transparent:!0,opacity:.36,roughness:.2}));C.add(L);let B=new ct(new on(.18,.26,20),new ce({color:3718648,transparent:!0,opacity:.14,side:Ae,blending:pi,depthWrite:!1}));C.add(B),t.add(C),S.push({group:C,outer:L,inner:B})}return{group:t,postMat:a,openStrips:v,openCrossbars:b,openSheets:E,targetRings:S}}function lS(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(241, 245, 249, 0.88)",t.lineWidth=4;let e=32;for(let i=0;i<=128;i+=e)t.beginPath(),t.moveTo(i,0),t.lineTo(i,128),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(128,i),t.stroke();return new Ti(s)}function cS(s){let t=new ge;t.name="LEDBoards";let e=hS();e.wrapS=sn,e.wrapT=Fi,e.repeat.set(8,1),e.colorSpace=Ie;let i=new ne({map:e,emissive:2282478,emissiveMap:e,emissiveIntensity:.55,roughness:.35,metalness:.25}),n=.88,r=.28,o=new ie(r,n,oc);for(let c of[-1,1]){let h=new ct(o,i);h.position.set(c*(s.halfWidth+1.45),n/2,0),h.receiveShadow=!0,t.add(h)}let a=s.halfWidth+1.45-(s.halfGoalWidth+.85),l=new ie(a,n,r);for(let c of[-1,1]){let h=new ct(l,i);h.position.set(c*(s.halfGoalWidth+.85+a/2),n/2,s.goalZ-3),t.add(h)}return{group:t,scrollTex:e,boardMat:i}}function hS(){let s=document.createElement("canvas");s.width=512,s.height=96;let t=s.getContext("2d");return t.fillStyle="#071324",t.fillRect(0,0,512,96),t.fillStyle="#0ea5e9",t.fillRect(0,0,512,10),t.fillStyle="#10b981",t.fillRect(0,86,512,10),t.fillStyle="#e0f2fe",t.font="800 34px system-ui, -apple-system, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STRIKER POV  \u2022  BEND IT",256,50),new Ti(s)}function uS(s){let t=new ge;t.name="Grandstands";let e=dS();e.wrapS=sn,e.wrapT=sn,e.repeat.set(4,1),e.colorSpace=Ie;let i=new ne({map:e,roughness:.9,metalness:.05}),n=new ne({color:1976635,roughness:.88}),r=rc+10;for(let h=0;h<4;h++){let d=1.45*(h+1),u=new ct(new ie(r,d,1.9),h===0?n:i);u.position.set(0,d/2,-40.2-h*1.9),u.receiveShadow=!0,t.add(u)}let o=new ct(new ie(r+3,.5,9.6),new ne({color:988970,roughness:.55,metalness:.35}));o.position.set(0,9.4,-43.2),o.rotation.x=.09,t.add(o);let a=new ne({color:1096065,emissive:1096065,emissiveIntensity:.9,roughness:.25}),l=new ct(new ie(r+3.1,.28,.35),a);l.position.set(0,8.95,-38.4),t.add(l);let c=oc-6;for(let h of[-1,1]){for(let u=0;u<3;u++){let f=1.3*(u+1),m=new ct(new ie(1.75,f,c),u===0?n:i);m.position.set(h*(s.halfWidth+3.1+u*1.75),f/2,0),t.add(m)}let d=new ct(new ie(.24,.22,c),a);d.position.set(h*(s.halfWidth+2.3),1.48,0),t.add(d)}return{group:t,fasciaMat:a}}function dS(){let s=document.createElement("canvas");s.width=512,s.height=128;let t=s.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,512,128);let e=["#1d4ed8","#e11d48","#f8fafc","#0ea5e9","#f59e0b","#334155","#475569"];for(let i=0;i<12;i++){let n=i*10.5+4;for(let r=0;r<64;r++){let o=r*8+i%2*3;Math.random()>.12&&(t.fillStyle=e[(i*7+r*13+Math.floor(Math.random()*5))%e.length],t.fillRect(o,n,5.5,6.5))}}return new Ti(s)}function fS(s,t,e){let i=new ge;i.position.set(s,0,t);let n=new ne({color:3359061,roughness:.42,metalness:.72}),r=new ct(new De(.22,.42,18.5,10),n);r.position.y=9.25,i.add(r);let o=new ct(new ie(3.6,1.5,.45),new ne({color:16317180,emissive:14742270,emissiveIntensity:1.7,roughness:.2}));o.position.y=18.5,o.lookAt(0,1,e*.45),i.add(o);let a=new ce({color:14742270,transparent:!0,opacity:.055,blending:pi,depthWrite:!1,side:Ae}),l=new js(8.2,26,14,1,!0);l.translate(0,-13,0);let c=new ct(l,a);c.position.y=18.3;let h=0-s,d=e*.35-t,u=-18.3,f=new H(h,u,d).normalize();return c.quaternion.setFromUnitVectors(new H(0,-1,0),f),i.add(c),{tower:i,beamMat:a}}var pS=.34,hs=22,ac=class{constructor(t,e=pS){this.scene=t,this.radius=e,this.group=new ge,this.group.name="SoccerBall";let i=mS();i.colorSpace=Ie,i.anisotropy=4;let n=new li(this.radius,28,22),r=new ne({map:i,roughness:.28,metalness:.06});this.mesh=new ct(n,r),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.group.add(this.mesh),this.auraMesh=new ct(new li(this.radius*1.24,18,14),new ce({color:2282478,transparent:!0,opacity:0,blending:pi,depthWrite:!1})),this.group.add(this.auraMesh);let o=new on(.12,this.radius*1.18,24),a=new ce({color:330518,transparent:!0,opacity:.42,side:Ae,depthWrite:!1});this.groundRing=new ct(o,a),this.groundRing.rotation.x=-Math.PI/2,this.groundRing.position.y=.028;let l=new ct(new In(this.radius*.72,20),new ce({color:132631,transparent:!0,opacity:.28,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.026,this._groundCore=l,t.add(this.group),t.add(this.groundRing),t.add(this._groundCore),this.trailGroup=new ge,this.trailGroup.name="BallFlightTrail",this._trailSegGeo=new De(1,.86,1,8,1,!1),this._trailSegments=[],this._trailPoints=[],this._trailSampleTimer=0;for(let c=0;c<hs;c++){let h=new ce({color:3718648,transparent:!0,opacity:0,blending:pi,depthWrite:!1}),d=new ct(this._trailSegGeo,h);d.visible=!1,this.trailGroup.add(d),this._trailSegments.push(d),this._trailPoints.push(new H)}this._trailHead=0,this._trailLength=0,this._wasInFlight=!1,this._lastPos=new H(0,this.radius,32),this._hasLastPos=!1,t.add(this.trailGroup),this._showVectors=!1,this.velArrow=new ir(new H(0,0,-1),new H,1.5,2278750,.42,.22),this.magnusArrow=new ir(new H(1,0,0),new H,1,16096779,.36,.2),this.velArrow.visible=!1,this.magnusArrow.visible=!1,t.add(this.velArrow,this.magnusArrow),this._upAxis=new H(0,1,0),this._tmpA=new H,this._tmpB=new H,this._tmpDir=new H,this._tmpVel=new H,this._tmpSpin=new H,this._tmpMagnus=new H,this._rotAxis=new H,this._deltaQuat=new gi,this._colorA=new Bt,this._colorB=new Bt}setShowVectors(t){this._showVectors=!!t,this._showVectors||(this.velArrow.visible=!1,this.magnusArrow.visible=!1)}clearTrail(){this._trailHead=0,this._trailLength=0,this._trailSampleTimer=0;for(let t=0;t<hs;t++)this._trailSegments[t].visible=!1,this._trailSegments[t].material.opacity=0}sync(t,e=.016,{inZone:i=!1,isGoldenWave:n=!1}={}){if(!t?.pos)return;let r=Math.min(Math.max(e||0,0),.08),{pos:o,quat:a,vel:l}=t,c=t.radius??this.radius;if(this._hasLastPos&&Math.hypot(o.x-this._lastPos.x,o.y-this._lastPos.y,o.z-this._lastPos.z)>4.2&&this.clearTrail(),this._lastPos.set(o.x,o.y,o.z),this._hasLastPos=!0,this.group.position.set(o.x,o.y,o.z),a&&Number.isFinite(a.w))this.mesh.quaternion.set(a.x,a.y,a.z,a.w);else if(l&&r>0){let _=Math.hypot(l.x,l.z);_>.08&&(this._rotAxis.set(l.z,0,-l.x).normalize(),this._deltaQuat.setFromAxisAngle(this._rotAxis,_*r/c),this.mesh.quaternion.premultiply(this._deltaQuat))}this.groundRing.position.set(o.x,.028,o.z),this._groundCore.position.set(o.x,.026,o.z);let h=Math.max(0,o.y-c),d=Math.max(.42,1-h*.11);this.groundRing.scale.setScalar(d),this._groundCore.scale.setScalar(Math.max(.38,1-h*.13)),this.groundRing.material.opacity=Math.max(.1,.42-h*.045),this._groundCore.material.opacity=Math.max(.06,.28-h*.038),i?(this.auraMesh.material.color.setHex(2282478),this.auraMesh.material.opacity=t.inFlight?.34:.18,this.auraMesh.scale.setScalar(t.inFlight?1.12:1)):n?(this.auraMesh.material.color.setHex(16498468),this.auraMesh.material.opacity=t.inFlight?.28:.14,this.auraMesh.scale.setScalar(1.04)):this.auraMesh.material.opacity=0;let u=t.spin??t.angVel??t.omega,f=u?.x??0,m=u?.y??t.curve??0,x=u?.z??0,p=Math.abs(m)>1.2||Math.abs(t.curve??0)>.2,g=!!t.inFlight;if(g){this._wasInFlight||(this.clearTrail(),this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._trailSampleTimer+=r;let _=this._getTrailPoint(0),M=_?Math.hypot(o.x-_.x,o.y-_.y,o.z-_.z):1;(this._trailSampleTimer>=.016||M>=.42)&&(this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._updateTrailMeshes(o,i,n,p)}else(this._wasInFlight||this._trailLength>0)&&this.clearTrail();if(this._wasInFlight=g,this._showVectors&&l){this._tmpVel.set(l.x,l.y,l.z);let _=this._tmpVel.length();if(_>.35){this.velArrow.visible=!0,this.velArrow.position.set(o.x,o.y,o.z),this._tmpDir.copy(this._tmpVel).divideScalar(_),this.velArrow.setDirection(this._tmpDir);let v=se.clamp(_*.14,.85,4.2);this.velArrow.setLength(v,Math.min(.45,v*.28),.22)}else this.velArrow.visible=!1;t.magnusForce?this._tmpMagnus.set(t.magnusForce.x,t.magnusForce.y,t.magnusForce.z):(this._tmpSpin.set(f,m,x),this._tmpMagnus.crossVectors(this._tmpSpin,this._tmpVel));let M=this._tmpMagnus.length();if(M>.6&&_>1.2){this.magnusArrow.visible=!0,this.magnusArrow.position.set(o.x,o.y,o.z),this._tmpMagnus.divideScalar(M),this.magnusArrow.setDirection(this._tmpMagnus);let v=se.clamp(Math.sqrt(M)*.18,.7,3);this.magnusArrow.setLength(v,Math.min(.38,v*.3),.2)}else this.magnusArrow.visible=!1}else this.velArrow.visible=!1,this.magnusArrow.visible=!1}_pushTrailPoint(t,e,i){this._trailHead=(this._trailHead+1)%hs,this._trailPoints[this._trailHead].set(t,e,i),this._trailLength<hs&&this._trailLength++}_getTrailPoint(t){if(t>=this._trailLength)return null;let e=(this._trailHead-t+hs*2)%hs;return this._trailPoints[e]}_updateTrailMeshes(t,e,i,n){e?(this._colorA.setHex(16638023),this._colorB.setHex(2282478)):i?(this._colorA.setHex(16707722),this._colorB.setHex(16096779)):n?(this._colorA.setHex(16486972),this._colorB.setHex(15680580)):(this._colorA.setHex(8246268),this._colorB.setHex(165063));for(let r=0;r<hs;r++){let o=this._trailSegments[r],a=r===0?this._tmpA.set(t.x,t.y,t.z):this._getTrailPoint(r-1),l=r===0?this._getTrailPoint(0):this._getTrailPoint(r);if(!a||!l){o.visible=!1;continue}this._tmpDir.subVectors(a,l);let c=this._tmpDir.length();if(c<.04){o.visible=!1;continue}let h=r/Math.max(1,hs-1),d=this.radius*se.lerp(e?.78:.62,.09,h);o.visible=!0,this._tmpB.addVectors(a,l).multiplyScalar(.5),o.position.copy(this._tmpB),this._tmpDir.divideScalar(c),o.quaternion.setFromUnitVectors(this._upAxis,this._tmpDir),o.scale.set(d,c*1.12,d),o.material.color.copy(this._colorA).lerp(this._colorB,h),o.material.opacity=(1-h)*(1-h)*(e?.78:n?.68:.56)}}dispose(){this.group.parent?.remove(this.group),this.groundRing.parent?.remove(this.groundRing),this._groundCore.parent?.remove(this._groundCore),this.trailGroup.parent?.remove(this.trailGroup),this.velArrow.parent?.remove(this.velArrow),this.magnusArrow.parent?.remove(this.magnusArrow),this.mesh.material.map&&this.mesh.material.map.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.auraMesh.geometry.dispose(),this.auraMesh.material.dispose(),this.groundRing.geometry.dispose(),this.groundRing.material.dispose(),this._groundCore.geometry.dispose(),this._groundCore.material.dispose(),this._trailSegGeo.dispose();for(let t of this._trailSegments)t.material.dispose();this.velArrow.line.geometry.dispose(),this.velArrow.line.material.dispose(),this.velArrow.cone.geometry.dispose(),this.velArrow.cone.material.dispose(),this.magnusArrow.line.geometry.dispose(),this.magnusArrow.line.material.dispose(),this.magnusArrow.cone.geometry.dispose(),this.magnusArrow.cone.material.dispose()}};function mS(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d");t.fillStyle="#f8fafc",t.fillRect(0,0,512,256),t.strokeStyle="#94a3b8",t.lineWidth=3;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.stroke();t.beginPath(),t.moveTo(0,64),t.lineTo(512,64),t.moveTo(0,128),t.lineTo(512,128),t.moveTo(0,192),t.lineTo(512,192),t.stroke(),t.strokeStyle="#0ea5e9",t.lineWidth=6,t.beginPath(),t.moveTo(0,128);for(let i=0;i<=512;i+=16)t.lineTo(i,128+Math.sin(i/512*Math.PI*4)*34);t.stroke(),t.fillStyle="#0f172a";let e=[[64,52],[192,52],[320,52],[448,52],[0,128],[128,128],[256,128],[384,128],[512,128],[64,204],[192,204],[320,204],[448,204]];for(let[i,n]of e)gS(t,i,n,24,5);return t.fillRect(0,0,512,14),t.fillRect(0,242,512,14),new Ti(s)}function gS(s,t,e,i,n){s.beginPath();for(let r=0;r<n;r++){let o=r/n*Math.PI*2-Math.PI/2,a=t+Math.cos(o)*i,l=e+Math.sin(o)*i;r===0?s.moveTo(a,l):s.lineTo(a,l)}s.closePath(),s.fill()}var fu={PRESSER:{jersey:15680580,jerseyHex:"#ef4444",accent:16557477,accentHex:"#ffffff",shorts:1973038,socks:14427686,scale:1,shoulderScale:1},MARKER:{jersey:16347926,jerseyHex:"#f97316",accent:16701354,accentHex:"#0f172a",shorts:1579035,socks:15357964,scale:.99,shoulderScale:.98},BLOCKER:{jersey:11032055,jerseyHex:"#a855f7",accent:15324671,accentHex:"#ffffff",shorts:988970,socks:9647082,scale:1.07,shoulderScale:1.15},GK:{jersey:16436245,jerseyHex:"#facc15",accent:1120295,accentHex:"#0f172a",shorts:988970,socks:15381256,scale:1.05,shoulderScale:1.08}},hp=[15843995,14723456,13010524,9262372],vo=class{constructor(t,e="PRESSER",i=4){this.scene=t,this.role=typeof e=="string"&&fu[e.toUpperCase()]?e.toUpperCase():"PRESSER",this.number=i;let n=fu[this.role];this.root=new ge,this.root.name=`Defender_${this.role}_${i}`,this.bodyPivot=new ge,this.bodyPivot.scale.setScalar(n.scale),this.root.add(this.bodyPivot);let r=hp[Math.abs(Math.floor(i))%hp.length],o=new ne({color:r,roughness:.72}),a=new ne({color:i%2===0?988970:4136203,roughness:.85}),l=new ne({color:n.jersey,roughness:.52,metalness:.08}),c=new ne({color:n.accent,roughness:.45}),h=new ne({color:n.shorts,roughness:.72}),d=new ne({color:n.socks,roughness:.7}),u=new ne({color:988970,roughness:.4,metalness:.2});this._jerseyMat=l,this._textures=[];let f=.56*n.shoulderScale,m=new ct(new ie(f,.74,.36),l);m.position.y=1.18,m.castShadow=!0,this.bodyPivot.add(m);let x=new ct(new ie(f+.03,.1,.38),c);x.position.y=1.48,this.bodyPivot.add(x);let p=xS(i,n.jerseyHex,n.accentHex);p.colorSpace=Ie,this._textures.push(p);let g=new ce({map:p}),_=new ct(new Je(.36,.42),g);_.position.set(0,1.16,.186),this.bodyPivot.add(_);let M=new ct(new Je(.36,.42),g);M.rotation.y=Math.PI,M.position.set(0,1.16,-.186),this.bodyPivot.add(M);let v=new ct(new ie(.52*n.shoulderScale*.96,.31,.35),h);v.position.y=.72,v.castShadow=!0,this.bodyPivot.add(v),this.headGroup=new ge,this.headGroup.position.set(0,1.78,0);let b=new ct(new li(.23,14,12),o);b.castShadow=!0,this.headGroup.add(b);let E=new ct(new li(.244,14,10,0,Math.PI*2,0,Math.PI*.56),a);E.position.set(0,.03,-.02),this.headGroup.add(E);let y=new ce({color:16317180}),S=new ce({color:988970}),P=new li(.038,8,8),C=new li(.022,8,8);for(let k of[-.078,.078]){let Y=new ct(P,y);Y.position.set(k,.02,.195),this.headGroup.add(Y);let V=new ct(C,S);V.position.set(k,.018,.222),this.headGroup.add(V)}this.bodyPivot.add(this.headGroup);let L=this.role==="GK"?new ne({color:16777215,roughness:.35}):o,B=f/2+.095;this.leftArmPivot=up(-B,l,L,this.role==="GK"),this.rightArmPivot=up(B,l,L,this.role==="GK"),this.bodyPivot.add(this.leftArmPivot,this.rightArmPivot),this.leftLegPivot=dp(-.14,o,d,u,c),this.rightLegPivot=dp(.14,o,d,u,c),this.bodyPivot.add(this.leftLegPivot,this.rightLegPivot),this._shadow=new ct(new In(.46,18),new ce({color:264466,transparent:!0,opacity:.38,depthWrite:!1})),this._shadow.rotation.x=-Math.PI/2,this._shadow.position.y=.024,this.root.add(this._shadow);let N=this.role==="BLOCKER"?12616956:16707722;this.warningRing=new ct(new on(.62,.86,28),new ce({color:N,transparent:!0,opacity:0,side:Ae,blending:pi,depthWrite:!1})),this.warningRing.rotation.x=-Math.PI/2,this.warningRing.position.y=.042,this.warningRing.visible=!1,this.root.add(this.warningRing),this._warningPulseRing=new ct(new on(.84,.96,28),new ce({color:n.jersey,transparent:!0,opacity:0,side:Ae,blending:pi,depthWrite:!1})),this._warningPulseRing.rotation.x=-Math.PI/2,this._warningPulseRing.position.y=.038,this._warningPulseRing.visible=!1,this.root.add(this._warningPulseRing),this.dizzyHalo=new ge,this.dizzyHalo.position.set(0,2.26,0);let R=new ct(new Ss(.32,.022,8,22),new ce({color:3718648,transparent:!0,opacity:.82}));R.rotation.x=Math.PI/2,this.dizzyHalo.add(R);let D=new ce({color:16638023}),F=new Wr(.085,0);for(let k=0;k<3;k++){let Y=k/3*Math.PI*2,V=new ct(F,D);V.position.set(Math.cos(Y)*.34,.04,Math.sin(Y)*.34),this.dizzyHalo.add(V)}this.dizzyHalo.visible=!1,this.root.add(this.dizzyHalo),this._runCycle=Math.random()*Math.PI*2,this._lastTime=0,t.add(this.root)}sync(t={},e=0){let i=t.pos?.x??t.x??0,n=t.pos?.y??t.y??0,r=t.pos?.z??t.z??0;this.root.position.set(i,n,r),Number.isFinite(t.facing)?this.root.rotation.y=t.facing:this.root.rotation.y=0;let o=this._lastTime>0?Math.min(.08,Math.max(0,e-this._lastTime)):.016;this._lastTime=e;let a=t.vel?.x??t.vx??0,l=t.vel?.z??t.vz??0,c=t.speed??Math.hypot(a,l),h=se.clamp(c/6.5,0,1.2);Number.isFinite(t.runCycle)?this._runCycle=t.runCycle:this._runCycle+=o*(2.5+h*9.5);let d=t.stunTimer??0,u=!!t.beaten,f=!!t.warning,m=se.clamp(t.diveProgress??0,0,1),x=t.diveDir?Math.sign(t.diveDir):1;if(this.bodyPivot.position.set(0,0,0),this.bodyPivot.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.leftArmPivot.rotation.set(0,0,0),this.rightArmPivot.rotation.set(0,0,0),this.leftLegPivot.rotation.set(0,0,0),this.rightLegPivot.rotation.set(0,0,0),this._jerseyMat.emissive.setHex(f?fu[this.role].jersey:0),this._jerseyMat.emissiveIntensity=f?.25+.2*Math.sin(e*16):0,this.role==="GK"&&m>.01){let g=Math.sin(m*Math.PI);this.bodyPivot.position.y=.28+g*.62,this.bodyPivot.rotation.z=-x*(1.28*Math.min(1,m*1.35)),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.x=-2.85,this.rightArmPivot.rotation.x=-2.85,this.leftArmPivot.rotation.z=.14,this.rightArmPivot.rotation.z=-.14,this.leftLegPivot.rotation.x=.22,this.rightLegPivot.rotation.x=-.12,this._shadow.scale.set(1.85,.72,1),this._shadow.material.opacity=Math.max(.14,.36-g*.16),this.dizzyHalo.visible=!1}else if(d>0){let g=Math.sin(e*13.5),_=Number.isFinite(t.stunDir)&&t.stunDir!==0?Math.sign(t.stunDir):1;this.bodyPivot.position.y=-.16+Math.abs(g)*.04,this.bodyPivot.rotation.z=_*.34+g*.14,this.bodyPivot.rotation.x=-.24,this.headGroup.rotation.z=-g*.22,this.leftArmPivot.rotation.z=-.95-g*.25,this.rightArmPivot.rotation.z=.95-g*.25,this.leftArmPivot.rotation.x=-.4,this.rightArmPivot.rotation.x=.35,this.leftLegPivot.rotation.x=.32,this.rightLegPivot.rotation.x=-.36,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.22,this.dizzyHalo.visible=!0,this.dizzyHalo.rotation.y=e*6.5,this.dizzyHalo.position.set(_*.24,2.08+g*.04,-.18),this._shadow.scale.setScalar(1),this._shadow.material.opacity=.34}else if(u)this.bodyPivot.position.y=-.26,this.bodyPivot.rotation.x=.42,this.headGroup.rotation.x=.38,this.leftArmPivot.rotation.x=-.58,this.rightArmPivot.rotation.x=-.58,this.leftArmPivot.rotation.z=-.18,this.rightArmPivot.rotation.z=.18,this.leftLegPivot.rotation.x=-.28,this.rightLegPivot.rotation.x=-.28,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(.95),this._shadow.material.opacity=.26;else if(this.role==="BLOCKER"){let g=Math.sin(this._runCycle*1.1)*.045;this.bodyPivot.position.y=-.06+Math.abs(g),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.z=-1.12,this.rightArmPivot.rotation.z=1.12,this.leftArmPivot.rotation.x=-.26+Math.sin(e*5)*.1,this.rightArmPivot.rotation.x=-.26-Math.sin(e*5)*.1;let _=Math.sin(this._runCycle)*.32*Math.max(.25,h);this.leftLegPivot.rotation.x=_,this.rightLegPivot.rotation.x=-_,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.18,this.dizzyHalo.visible=!1,this._shadow.scale.set(1.18,.96,1),this._shadow.material.opacity=.4}else if(this.role==="GK"){let g=Math.abs(Math.sin(e*5.2))*.06;this.bodyPivot.position.y=-.08+g,this.bodyPivot.rotation.x=.18,this.leftArmPivot.rotation.z=-.68,this.rightArmPivot.rotation.z=.68,this.leftArmPivot.rotation.x=-.82,this.rightArmPivot.rotation.x=-.82;let _=Math.sin(this._runCycle)*.25*h;this.leftLegPivot.rotation.x=_,this.rightLegPivot.rotation.x=-_,this.leftLegPivot.rotation.z=-.16,this.rightLegPivot.rotation.z=.16,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1.08),this._shadow.material.opacity=.38}else{let g=Math.sin(this._runCycle)*.78*Math.max(.18,h);this.bodyPivot.position.y=Math.abs(Math.sin(this._runCycle))*.08*h,this.bodyPivot.rotation.x=.16*h+(f?.16:0),this.leftArmPivot.rotation.x=-g*.85,this.rightArmPivot.rotation.x=g*.85,this.leftArmPivot.rotation.z=f?-.35:-.1,this.rightArmPivot.rotation.z=f?.35:.1,this.leftLegPivot.rotation.x=g,this.rightLegPivot.rotation.x=-g,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1),this._shadow.material.opacity=.38}let p=f&&d<=0&&!u;if(this.warningRing.visible=p,this._warningPulseRing.visible=p,p){let g=.5+.5*Math.sin(e*18);this.warningRing.scale.setScalar(.95+g*.18),this.warningRing.material.opacity=.55+g*.4;let _=e*2.6%1;this._warningPulseRing.scale.setScalar(.85+_*.85),this._warningPulseRing.material.opacity=(1-_)*.65}}dispose(){this.root.parent?.remove(this.root);let t=new Set,e=new Set;this.root.traverse(i=>{i.geometry&&t.add(i.geometry),i.material&&(Array.isArray(i.material)?i.material.forEach(n=>e.add(n)):e.add(i.material))});for(let i of t)i.dispose();for(let i of e)i.dispose();for(let i of this._textures)i.dispose();this._textures.length=0}};function up(s,t,e,i){let n=new ge;n.position.set(s,1.44,0);let r=new ct(new ie(.17,.28,.17),t);r.position.y=-.14,r.castShadow=!0,n.add(r);let o=new ct(new ie(.145,.3,.145),e);if(o.position.y=-.41,o.castShadow=!0,n.add(o),i){let a=new ct(new ie(.2,.19,.19),e);a.position.set(0,-.58,.02),n.add(a)}return n}function dp(s,t,e,i,n){let r=new ge;r.position.set(s,.62,0);let o=new ct(new ie(.19,.26,.19),t);o.position.y=-.13,o.castShadow=!0,r.add(o);let a=new ct(new ie(.175,.28,.175),e);a.position.y=-.39,a.castShadow=!0,r.add(a);let l=new ct(new ie(.184,.05,.184),n);l.position.y=-.29,r.add(l);let c=new ct(new ie(.19,.12,.32),i);return c.position.set(0,-.56,.06),c.castShadow=!0,r.add(c),r}function xS(s,t,e){let i=document.createElement("canvas");i.width=128,i.height=128;let n=i.getContext("2d");return n.fillStyle=t,n.fillRect(0,0,128,128),n.fillStyle="rgba(255, 255, 255, 0.14)",n.fillRect(50,0,28,128),n.fillStyle=e,n.font="900 78px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s),64,68),new Ti(i)}var mp="striker_pov_player_name_v1",gp="striker_pov_shot_style_v1",us={ANGLE_CURL:{shortLabel:"A \uBC29\uD5A5",hint:"\u2191 \uC9C1\uC120 \xB7 \u2197 \uC6B0\uCE21 \uAC10\uC544\uCC28\uAE30 \xB7 \u2196 \uC88C\uCE21 \uAC10\uC544\uCC28\uAE30",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191/\u2196/\u2197 \uCEE4\uBE0C\uC29B"},ARC_DRAW:{shortLabel:"B \uADA4\uC801",hint:"\u2197 \uB300\uAC01 \uC9C1\uC120\uAC15\uC29B \xB7 ( \uC6B0\uCE21 \uAC10\uAE30 \xB7 ) \uC88C\uCE21 \uAC10\uAE30",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2197 \uC870\uC900 \xB7 ( ) \uAC10\uC544\uCC28\uAE30"},HOOK_FLICK:{shortLabel:"C \uB05D\uAEBE\uAE30",hint:"\uC704\uB85C \uAE0B\uB2E4 \uB05D\uC5D0\uC11C \u2192 \uC6B0\uCE21\uAC10\uAE30 \xB7 \u2190 \uC88C\uCE21\uAC10\uAE30",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191\u2192/\u2190 \uB05D\uAEBE\uAE30 \uC29B"},IMPACT_STRIKE:{shortLabel:"D \uC784\uD329\uD2B8",hint:"\uACF5 \uC704\uB97C \uAFB9(\uBC31\uC2A4\uC719) \u2192 \uD0C0\uC810\xB7\uC2A4\uC719\xB7\uD314\uB85C\uC2A4\uB8E8\uB85C \uC29B! (\uAC00\uC7A5\uC790\uB9AC=\uAC10\uAE30/\uCE69)",strip:"\u25CB \uD134 \xB7 \u2190\u2192 \uAEBE\uAE30 \xB7 \u21C4 \uD32C\uD140 \xB7 \uACF5 \uC2A4\uC640\uC774\uD504(\uD0C0\uC810/\uC138\uAE30/\uD314\uB85C\uC2A4\uB8E8)"}},_S=new H,yS=new H,vS=new H,MS={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},SS=document.getElementById("canvas-container"),To=document.getElementById("gesture-canvas"),Ii=new Fr;Ii.background=new Bt(396572);Ii.fog=new Dr(529190,.0082);var Hn=new oi(68,window.innerWidth/Math.max(1,window.innerHeight),.2,180),bS=()=>window.innerWidth<768,yn=new Pl({antialias:!0,powerPreference:"high-performance"});yn.setSize(window.innerWidth,window.innerHeight);yn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));yn.shadowMap.enabled=!0;yn.shadowMap.type=ka;yn.toneMapping=Jr;yn.toneMappingExposure=1.12;SS.appendChild(yn.domElement);var ES=new Xr(14412542,995100,.95);Ii.add(ES);var ki=new tr(16317180,1.48);ki.position.set(14,34,24);ki.castShadow=!0;var xp=bS()?1024:2048;ki.shadow.mapSize.width=xp;ki.shadow.mapSize.height=xp;ki.shadow.camera.near=4;ki.shadow.camera.far=110;ki.shadow.camera.left=-22;ki.shadow.camera.right=22;ki.shadow.camera.top=42;ki.shadow.camera.bottom=-42;ki.shadow.bias=-5e-4;Ii.add(ki);var _p=new tr(3718648,.52);_p.position.set(-18,16,-28);Ii.add(_p);var Mi=cp(Ii,at),Dt=new Dl,Fe=new Ql,ti=new ec(at),Ze=new tc(at),yp=new yo,Pe=new ic(yp),Ce=new sc(Hn,Ii,at),yr=new ac(Ii,at.ballRadius),uc=new Map,Is=null;function wS(){for(let s of uc.values())s.dispose();uc.clear(),Is&&(Is.dispose(),Is=null)}function mu(s,t){wS();for(let e of s){let i=new vo(Ii,e.role,e.number);i.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},Mo),uc.set(e.id,i)}t&&(Is=new vo(Ii,"GK",t.number),Is.sync(t,Mo))}function TS(s){let t=Ze.getDefenders();for(let e of t){let i=uc.get(e.id);i&&i.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},s)}Is&&Is.sync(Ze.getGoalkeeper(),s)}function Ao(){let s=Ze.getDefenders();for(let e of s)Fe.syncDefenderBody(e.id,e.x,e.z,.62,1.85,e.active&&!e.beaten&&e.stunTimer<=0);let t=Ze.getGoalkeeper();Fe.syncGoalkeeperBody(t.x,1,t.z,t.blockWidth??1.45,1.95)}function AS(s){let t=s.spinY||0;return{...s,curve:t,spin:{x:0,y:-t*18,z:0}}}var lc=[],RS=new ie(.22,.22,.05);function fp(s=0,t=1.6,e=!1){let i=e?[16436245,16096779,2282478,16317180,16707722]:[2282478,3462041,16436245,16317180,3718648];for(let n=0;n<48;n++){let r=new ce({color:i[n%i.length],side:Ae}),o=new ct(RS,r);o.position.set(s+(Math.random()-.5)*4.2,Math.max(.8,t)+(Math.random()-.3)*1.6,at.goalZ+(Math.random()-.5)*1.8),Ii.add(o),lc.push({mesh:o,vx:(Math.random()-.5)*9.5,vy:4.5+Math.random()*8.5,vz:2+Math.random()*8.5,rx:(Math.random()-.5)*11,ry:(Math.random()-.5)*11,life:1.9+Math.random()*.6})}}function CS(s){for(let t=lc.length-1;t>=0;t--){let e=lc[t];if(e.life-=s,e.life<=0){Ii.remove(e.mesh),e.mesh.material.dispose(),lc.splice(t,1);continue}e.vy-=12.5*s,e.mesh.position.x+=e.vx*s,e.mesh.position.y+=e.vy*s,e.mesh.position.z+=e.vz*s,e.mesh.rotation.x+=e.rx*s,e.mesh.rotation.y+=e.ry*s}}var U={zoneVignette:document.getElementById("zone-vignette"),impactFlash:document.getElementById("impact-flash"),hudTop:document.getElementById("hud-top"),scoreValue:document.getElementById("score-value"),beatTarget:document.getElementById("beat-target"),comboPill:document.getElementById("combo-pill"),comboValue:document.getElementById("combo-value"),comboMult:document.getElementById("combo-mult"),waveBadge:document.getElementById("wave-badge"),btnWavePrev:document.getElementById("btn-wave-prev"),btnWaveNext:document.getElementById("btn-wave-next"),defAhead:document.getElementById("def-ahead"),defChip:document.querySelector(".tele-def"),goalDist:document.getElementById("goal-dist"),heartsRow:document.getElementById("hearts-row"),btnMute:document.getElementById("btn-mute"),btnLab:document.getElementById("btn-lab"),btnRestart:document.getElementById("btn-restart"),btnHudHome:document.getElementById("btn-hud-home"),shotLabTop:document.getElementById("shot-lab-top"),shotLabTelemetry:document.getElementById("shot-lab-telemetry"),btnLabMute:document.getElementById("btn-lab-mute"),btnLabPhysics:document.getElementById("btn-lab-physics"),btnShotLabHome:document.getElementById("btn-shot-lab-home"),shotLabPanel:document.getElementById("shot-lab-panel"),shotStyleHint:document.getElementById("shot-style-hint"),shotStyleBtns:Array.from(document.querySelectorAll("[data-shot-style]")),labPosBtns:Array.from(document.querySelectorAll("[data-lab-pos]")),labDistBtns:Array.from(document.querySelectorAll("[data-lab-dist]")),labDefBtns:Array.from(document.querySelectorAll("[data-lab-def]")),btnLabVec:document.getElementById("btn-lab-vec"),physicsLab:document.getElementById("physics-lab"),btnLabClose:document.getElementById("btn-lab-close"),btnLabReset:document.getElementById("btn-lab-reset"),sliderGravity:document.getElementById("slider-gravity"),valGravity:document.getElementById("val-gravity"),sliderFriction:document.getElementById("slider-friction"),valFriction:document.getElementById("val-friction"),sliderRestitution:document.getElementById("slider-restitution"),valRestitution:document.getElementById("val-restitution"),sliderCurve:document.getElementById("slider-curve"),valCurve:document.getElementById("val-curve"),toggleVectors:document.getElementById("toggle-vectors"),waveBanner:document.getElementById("wave-banner"),waveBannerKicker:document.getElementById("wave-banner-kicker"),waveBannerTitle:document.getElementById("wave-banner-title"),calloutLayer:document.getElementById("callout-layer"),impactCard:document.getElementById("impact-card"),impactGrade:document.getElementById("impact-grade"),impactCanvas:document.getElementById("impact-analyzer-canvas"),impSpd:document.getElementById("imp-spd"),impSpin:document.getElementById("imp-spin"),impLoft:document.getElementById("imp-loft"),impTiming:document.getElementById("imp-timing"),skillToast:document.getElementById("skill-toast"),resolutionCard:document.getElementById("resolution-card"),resKicker:document.getElementById("res-kicker"),resTitle:document.getElementById("res-title"),resPoints:document.getElementById("res-points"),resSub:document.getElementById("res-sub"),resChips:document.getElementById("res-chips"),recordToast:document.getElementById("record-toast"),gestureStrip:document.getElementById("gesture-strip"),overlayTitle:document.getElementById("overlay-title"),profileChips:Array.from(document.querySelectorAll(".profile-chip")),playerNameInput:document.getElementById("player-name-input"),btnStart:document.getElementById("btn-start"),btnPractice:document.getElementById("btn-practice"),btnShotLab:document.getElementById("btn-shot-lab"),titleLeaderboard:document.getElementById("title-leaderboard"),overlayGameOver:document.getElementById("overlay-gameover"),goRecordBadge:document.getElementById("go-record-badge"),goScore:document.getElementById("go-score"),goRankPill:document.getElementById("go-rank-pill"),goName:document.getElementById("go-name"),goStatWave:document.getElementById("go-stat-wave"),goStatGoals:document.getElementById("go-stat-goals"),goStatCombo:document.getElementById("go-stat-combo"),goStatLongest:document.getElementById("go-stat-longest"),gameoverLeaderboard:document.getElementById("gameover-leaderboard"),btnRematch:document.getElementById("btn-rematch"),btnShare:document.getElementById("btn-share"),btnHome:document.getElementById("btn-home"),toast:document.getElementById("toast")},he="MATCH",Xt="TITLE",xn=0,Mo=0,Pi=1,Gn=null,Ro=0,Ye=0,tn=null,_n=0,Vn=0,So=0,bo=0,cc=0,hc=0,Eo=0,vi=!1,Co=3,dc=null,gr={...MS},Ci=PS(),zi={x:0,distance:20,defenderMode:"SWAY"},Po=null;function PS(){try{let s=window.localStorage?.getItem(gp);return hr.includes(s)?s:"IMPACT_STRIKE"}catch{return"IMPACT_STRIKE"}}function IS(s){try{window.localStorage?.setItem(gp,s)}catch{}}function LS(){try{let s=window.localStorage?.getItem(mp);return s?s.slice(0,12):"\uD615"}catch{return"\uD615"}}function gu(s){try{window.localStorage?.setItem(mp,s)}catch{}}function vp(){return(U.playerNameInput.value.trim()||"\uD615").slice(0,12)}function fc(s){for(let t of U.profileChips)t.classList.toggle("active",t.dataset.name===s)}function pc(s,t){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}function Io(s){U.impactFlash.className="",U.impactFlash.offsetWidth,U.impactFlash.className=`flash-${s}`}function Qe(s,t="cyan",e=.85){U.skillToast.textContent=s,U.skillToast.className=`skill-toast ${t}`,pc(U.skillToast,t),So=e}function ds(){U.skillToast.classList.add("hidden"),So=0}function Mp(s=1.6){U.recordToast.classList.remove("hidden"),pc(U.recordToast,"record-banner"),cc=s}function Sp(s,t=2){U.toast.textContent=s,U.toast.classList.remove("hidden"),hc=t}function mc(){U.waveBanner.classList.add("hidden")}function NS(s,t,e){U.waveBanner.className="wave-banner";let i=he==="PRACTICE";t==="GOLDEN"?(U.waveBanner.classList.add("golden"),U.waveBannerKicker.textContent=i?"PRACTICE \xB7 \u2605 GOLDEN":"\u2605 GOLDEN WAVE",U.waveBannerTitle.textContent=i?`WAVE ${s} \xB7 ${e} DEF`:"\uACE8 \uB123\uC73C\uBA74 +1\u2665"):t==="WALL"?(U.waveBanner.classList.add("wall"),U.waveBannerKicker.textContent=i?"PRACTICE \xB7 \u{1F9F1} THE WALL":"\u{1F9F1} THE WALL",U.waveBannerTitle.textContent=`\uC810\uC218 x2 \xB7 WAVE ${s}`):(U.waveBannerKicker.textContent=i?`PRACTICE \xB7 WAVE ${s}`:`WAVE ${s}`,U.waveBannerTitle.textContent=`${e} DEF`)}function gc(){U.resolutionCard.classList.add("hidden")}function vn(){bo=0,U.impactCard&&U.impactCard.classList.add("hidden"),U.calloutLayer&&U.calloutLayer.classList.remove("has-impact")}var BS={PURE:"#fde047",CLEAN:"#22d3ee",MISHIT:"#f59e0b",WHIFF:"#fb7185"};function DS(s){let t=s?.impact;if(!t||!U.impactCard||!U.impactCanvas)return;let e=(s.contactGrade||"CLEAN").toUpperCase(),i=e.toLowerCase(),n=BS[e]||"#22d3ee";U.impactGrade.className=`impact-grade ${i}`,U.impactGrade.textContent=e==="WHIFF"?"WHIFF 0%":`${e} ${t.quality}%`,U.impSpd.textContent=String(t.speedKmh??0);let r=t.spinRpm??0;U.impSpin.textContent=`${r>0?"+":""}${r}`,U.impLoft.textContent=`${t.loftDeg??0}\xB0`,U.impTiming.textContent=`${((t.holdMs??0)/1e3).toFixed(1)}s/${t.midDwellMs??0}ms`,U.impactCard.className=`impact-card grade-${i}${he==="SHOT_LAB"?" shot-lab-pos":""}`,pc(U.impactCard,"impact-pop"),U.calloutLayer&&U.calloutLayer.classList.add("has-impact"),bo=he==="SHOT_LAB"?0:2.6;let o=U.impactCanvas.getContext("2d");if(!o)return;let a=U.impactCanvas.width,l=a*.5,c=a*.5,h=37;o.clearRect(0,0,a,a);let d=o.createRadialGradient(l-10,c-12,4,l,c,h);d.addColorStop(0,"#273549"),d.addColorStop(.65,"#111c2e"),d.addColorStop(1,"#070d19"),o.save(),o.beginPath(),o.arc(l,c,h,0,Math.PI*2),o.fillStyle=d,o.fill(),o.strokeStyle="rgba(148, 163, 184, 0.36)",o.lineWidth=1.25,o.stroke(),o.save(),o.beginPath(),o.arc(l,c,h-1,0,Math.PI*2),o.clip();let u=h*.36;o.strokeStyle="rgba(148, 163, 184, 0.2)",o.lineWidth=1,o.beginPath();for(let p=0;p<5;p++){let g=-Math.PI/2+p*Math.PI*2/5,_=l+Math.cos(g)*u,M=c+Math.sin(g)*u;p===0?o.moveTo(_,M):o.lineTo(_,M)}o.closePath(),o.fillStyle="rgba(148, 163, 184, 0.08)",o.fill(),o.stroke();for(let p=0;p<5;p++){let g=-Math.PI/2+p*Math.PI*2/5;o.beginPath(),o.moveTo(l+Math.cos(g)*u,c+Math.sin(g)*u),o.lineTo(l+Math.cos(g)*h,c+Math.sin(g)*h),o.stroke()}o.setLineDash([2,3]),o.strokeStyle="rgba(148, 163, 184, 0.18)",o.beginPath(),o.moveTo(l-h,c),o.lineTo(l+h,c),o.moveTo(l,c-h),o.lineTo(l,c+h),o.stroke(),o.setLineDash([]),o.restore(),o.beginPath(),o.arc(l,c,h*.45,0,Math.PI*2),o.strokeStyle="rgba(34, 211, 238, 0.38)",o.lineWidth=1.2,o.stroke();let f=Array.isArray(t.swingPoints)?t.swingPoints:[];if(f.length>=2){let p=Math.max(0,Math.min(f.length-1,t.impactSampleIdx??Math.floor(f.length/2))),g=M=>Math.max(4,Math.min(a-4,l+M*h)),_=M=>Math.max(4,Math.min(a-4,c+M*h));if(p>=1){o.save(),o.lineCap="round",o.lineJoin="round",o.strokeStyle="#38bdf8",o.shadowColor="#38bdf8",o.shadowBlur=7,o.lineWidth=2.2,o.beginPath(),o.moveTo(g(f[0].x),_(f[0].y));for(let M=1;M<=p;M++)o.lineTo(g(f[M].x),_(f[M].y));o.stroke(),o.restore()}if(p<f.length-1){o.save(),o.lineCap="round",o.lineJoin="round",o.strokeStyle=n,o.shadowColor=n,o.shadowBlur=10,o.lineWidth=2.8,o.beginPath(),o.moveTo(g(f[p].x),_(f[p].y));for(let y=p+1;y<f.length;y++)o.lineTo(g(f[y].x),_(f[y].y));o.stroke();let M=f[f.length-2],v=f[f.length-1],b=g(v.x)-g(M.x),E=_(v.y)-_(M.y);if(Math.hypot(b,E)>1.5){let y=Math.atan2(E,b),S=g(v.x),P=_(v.y);o.fillStyle=n,o.beginPath(),o.moveTo(S,P),o.lineTo(S-Math.cos(y-.55)*5.5,P-Math.sin(y-.55)*5.5),o.lineTo(S-Math.cos(y+.55)*5.5,P-Math.sin(y+.55)*5.5),o.closePath(),o.fill()}o.restore()}}let m=Math.max(7,Math.min(a-7,l+(t.u??0)*h)),x=Math.max(7,Math.min(a-7,c-(t.v??0)*h));o.save(),o.beginPath(),o.arc(m,x,7.5,0,Math.PI*2),o.fillStyle=n,o.globalAlpha=.28,o.fill(),o.globalAlpha=1,o.beginPath(),o.arc(m,x,4.2,0,Math.PI*2),o.fillStyle=n,o.shadowColor=n,o.shadowBlur=12,o.fill(),o.beginPath(),o.arc(m,x,1.8,0,Math.PI*2),o.fillStyle="#ffffff",o.fill(),o.restore(),o.restore()}function wo({variant:s,kicker:t,title:e,points:i=null,sub:n="",chips:r=[]}){U.resolutionCard.className=`resolution-card ${s}`,U.resKicker.textContent=t,U.resTitle.textContent=e,i!==null?(U.resPoints.textContent=`+${i.toLocaleString()}`,U.resPoints.classList.remove("hidden")):U.resPoints.classList.add("hidden"),n?(U.resSub.textContent=n,U.resSub.classList.remove("hidden")):U.resSub.classList.add("hidden"),U.resChips.replaceChildren();for(let o of r){let a=document.createElement("span");a.className=`bonus-chip ${o.tone||""}`.trim(),a.textContent=o.label,U.resChips.appendChild(a)}}function bp(s,t,e=!1){let i=e?s-Co:0;U.heartsRow.replaceChildren();for(let n=0;n<t;n++){let r=document.createElement("span");r.className="heart-icon",n<s||r.classList.add("empty"),i>0&&n===s-1&&r.classList.add("heal"),i<0&&n===s&&r.classList.add("lost"),r.textContent="\u2764\uFE0F",U.heartsRow.appendChild(r)}Co=s}function Ep(){U.heartsRow.replaceChildren();let s=document.createElement("span");s.className="infinity-badge",s.textContent="\u221E \uBB34\uD55C",U.heartsRow.appendChild(s)}function wp(s,t,e=null){if(s.replaceChildren(),!t||t.length===0){let n=document.createElement("li");n.className="board-empty",n.textContent="\uCCAB \uAE30\uB85D\uC744 \uC138\uC6CC\uBCF4\uC138\uC694!",s.appendChild(n);return}let i=["\u{1F947}","\u{1F948}","\u{1F949}"];t.forEach((n,r)=>{let o=r+1,a=document.createElement("li");a.className="board-row",o===1&&a.classList.add("top-one"),e!==null&&o===e&&a.classList.add("current-run");let l=document.createElement("span");l.className="board-rank",l.textContent=i[r]||String(o);let c=document.createElement("span");c.className="board-name",c.textContent=n.name;let h=document.createElement("span");h.className="board-meta",h.textContent=`W${n.wave}`;let d=document.createElement("span");d.className="board-score",d.textContent=n.score.toLocaleString(),a.append(l,c,h,d),s.appendChild(a)})}function Tp(s){let t=Pe.getSnapshot();if(U.scoreValue.textContent=t.score.toLocaleString(),he==="PRACTICE")U.beatTarget.classList.remove("hidden","leading"),U.beatTarget.textContent="\u267E\uFE0F PRACTICE";else{let i=t.targetToBeat;i?(U.beatTarget.classList.remove("hidden"),i.isLeading?(U.beatTarget.classList.add("leading"),U.beatTarget.textContent=`\u{1F451} #1 +${i.diff.toLocaleString()}`):(U.beatTarget.classList.remove("leading"),U.beatTarget.textContent=i.diff===0?`TIED ${i.targetName}`:`Beat ${i.targetName} \xB7 ${i.diff.toLocaleString()}`)):U.beatTarget.classList.add("hidden")}t.comboCount>0||t.inZone?(U.comboPill.classList.remove("hidden"),U.comboValue.textContent=String(t.comboCount),U.comboMult.textContent=t.inZone?"ZONE x2":`x${t.comboMultiplier.toFixed(1)}`,U.comboPill.classList.toggle("zone",t.inZone)):(U.comboPill.classList.add("hidden"),U.comboPill.classList.remove("zone")),U.zoneVignette.classList.toggle("active",t.inZone&&Xt!=="TITLE"&&Xt!=="GAME_OVER"),Gn==="GOLDEN"?(U.waveBadge.className="tele-chip tele-wave golden",U.waveBadge.textContent=`\u2605 GOLDEN W${Pi}`):Gn==="WALL"?(U.waveBadge.className="tele-chip tele-wave wall",U.waveBadge.textContent=`WALL x2 W${Pi}`):(U.waveBadge.className="tele-chip tele-wave",U.waveBadge.textContent=`W${Pi}`);let e=s.defendersAhead;e===0?(U.defChip.classList.add("one-v-one"),U.defAhead.textContent="1v1!"):(U.defChip.classList.remove("one-v-one"),U.defAhead.textContent=String(e)),U.goalDist.textContent=`${Math.round(s.distanceToGoal)}m`,he==="PRACTICE"?U.heartsRow.querySelector(".infinity-badge")||Ep():t.hearts!==Co&&bp(t.hearts,t.maxHearts,!0)}function _r(s){_n=0,Vn=0,hi.timeScale=1,tn=null,Ro=0,Ye=0,Eo=0,gc(),ds();let t=Ze.spawnWave(s);Pi=s,Gn=t.isSpecialWave,Mi.setSpecialWave(Gn),Mi.setZoneMode(Pe.inZone),Fe.resetRun(t.defenders),ti.reset(s),yr.clearTrail(),Ce.reset(),mu(t.defenders,t.goalkeeper),Ao();let e=Ze.getLaneTelemetry(ti.x,ti.z);Mi.setOpenAngles(e.openAngles),Tp(e),Xt="WAVE_INTRO",xn=.55,ei.setEnabled(!1),U.hudTop.classList.remove("hidden"),U.gestureStrip.classList.remove("hidden"),NS(s,Gn,t.defenders.length),Dt.playWhistle("kickoff")}function Lo(s,{announce:t=!1}={}){Ci=hr.includes(s)?s:"IMPACT_STRIKE",IS(Ci),typeof ei<"u"&&ei&&ei.setShotStyle(Ci);let e=us[Ci]||us.IMPACT_STRIKE;for(let i of U.shotStyleBtns)i.classList.toggle("active",i.dataset.shotStyle===Ci);U.shotStyleHint&&(U.shotStyleHint.textContent=e.hint),U.gestureStrip&&(U.gestureStrip.textContent=e.strip),he==="SHOT_LAB"&&Xt==="DRIBBLE"&&U.shotLabTelemetry&&(U.shotLabTelemetry.textContent=`${e.shortLabel} \xB7 SWIPE TO SHOOT`),t&&Qe(e.shortLabel,"cyan",.65)}function xc(){for(let s of U.labPosBtns)s.classList.toggle("active",Number(s.dataset.labPos)===zi.x);for(let s of U.labDistBtns)s.classList.toggle("active",Number(s.dataset.labDist)===zi.distance);for(let s of U.labDefBtns)s.classList.toggle("active",s.dataset.labDef===zi.defenderMode);U.btnLabVec&&U.btnLabVec.classList.toggle("active",!!U.toggleVectors?.checked)}function No(){_n=0,Vn=0,hi.timeScale=1,tn=null,Ro=0,Ye=0,Eo=0,Po=null,mc(),gc(),ds(),Mi.setSpecialWave(null),Mi.setZoneMode(!1);let s=Ze.spawnShotLab({strikerX:zi.x,distance:zi.distance,defenderMode:zi.defenderMode});ti.setupShotLabSpot({x:zi.x,distance:zi.distance,gkX:Ze.getGoalkeeper().x}),Fe.resetRun(s.defenders);let t=ti.getBallDribbleTarget();Fe.ballBody.position.set(t.x,at.ballRadius,t.z),Fe.ballBody.velocity.set(0,0,0),Fe.ballBody.angularVelocity.set(0,0,0),Fe.ballBody.updateAABB(),mu(s.defenders,s.goalkeeper),Ao(),yr.clearTrail(),Ce.reset();let e=Ze.getLaneTelemetry(ti.x,ti.z);Mi.setOpenAngles(e.openAngles),Xt="DRIBBLE",ei.setEnabled(!vi);let i=us[Ci]||us.IMPACT_STRIKE;U.shotLabTelemetry.textContent=`${i.shortLabel} \xB7 SWIPE TO SHOOT`}function Ap(){Dt.unlock(),he="SHOT_LAB",fs(!1),vn(),U.overlayTitle.classList.add("hidden"),U.overlayGameOver.classList.add("hidden"),U.hudTop.classList.add("hidden"),U.gestureStrip.classList.add("hidden"),U.recordToast.classList.add("hidden"),U.zoneVignette.classList.remove("active"),U.shotLabTop.classList.remove("hidden"),U.shotLabPanel.classList.remove("hidden"),Lo(Ci),xc(),No()}function _c(s=1){Dt.unlock(),he="PRACTICE",fs(!1),vn(),U.overlayTitle.classList.add("hidden"),U.overlayGameOver.classList.add("hidden"),U.shotLabTop.classList.add("hidden"),U.shotLabPanel.classList.add("hidden"),U.recordToast.classList.add("hidden"),U.hudTop.classList.remove("hidden"),U.gestureStrip.classList.remove("hidden"),U.btnHudHome.classList.remove("hidden"),U.btnWavePrev.classList.remove("hidden"),U.btnWaveNext.classList.remove("hidden"),Lo(Ci),Pe.startNewGame(vp()),Co=Pe.maxHearts,Ep(),dc=null,_r(s)}function xr(){Dt.unlock(),he="MATCH",fs(!1),vn();let s=vp();gu(s),U.playerNameInput.value=s,fc(s),U.shotLabTop.classList.add("hidden"),U.shotLabPanel.classList.add("hidden"),U.overlayTitle.classList.add("hidden"),U.overlayGameOver.classList.add("hidden"),U.recordToast.classList.add("hidden"),U.btnHudHome.classList.add("hidden"),U.btnWavePrev.classList.add("hidden"),U.btnWaveNext.classList.add("hidden"),Lo(Ci);let t=Pe.startNewGame(s);Co=t.hearts,bp(t.hearts,t.maxHearts,!1),dc=null,_r(1)}function yc(){he="MATCH",Xt="TITLE",fs(!1),vn(),hi.timeScale=1,_n=0,Vn=0,tn=null,ei.setEnabled(!1),mc(),gc(),ds(),U.recordToast.classList.add("hidden"),U.zoneVignette.classList.remove("active"),U.hudTop.classList.add("hidden"),U.btnHudHome.classList.add("hidden"),U.btnWavePrev.classList.add("hidden"),U.btnWaveNext.classList.add("hidden"),U.shotLabTop.classList.add("hidden"),U.shotLabPanel.classList.add("hidden"),U.gestureStrip.classList.add("hidden"),U.overlayGameOver.classList.add("hidden"),U.overlayTitle.classList.remove("hidden");let s=Ze.spawnWave(1);Pi=1,Gn=null,Mi.setSpecialWave(null),Mi.setZoneMode(!1),Fe.resetRun(s.defenders),ti.reset(1),yr.clearTrail(),Ce.reset(),mu(s.defenders,s.goalkeeper),Ao(),wp(U.titleLeaderboard,yp.getEntries())}function FS(){let s=Pe.finalizeGame();dc=s,Xt="GAME_OVER",hi.timeScale=1,_n=0,ei.setEnabled(!1),vn(),mc(),gc(),ds(),U.zoneVignette.classList.remove("active"),U.gestureStrip.classList.add("hidden"),U.overlayGameOver.classList.remove("hidden"),U.goRecordBadge.classList.toggle("hidden",!s.isNewBest),U.goScore.textContent=s.summary.score.toLocaleString(),U.goRankPill.textContent=s.rank?`#${s.rank}`:"TOP 10+",U.goName.textContent=s.summary.name,U.goStatWave.textContent=`W${s.summary.wave}`,U.goStatGoals.textContent=String(s.summary.goalsScored),U.goStatCombo.textContent=`${s.summary.maxCombo}x`,U.goStatLongest.textContent=`${s.summary.longestGoal.toFixed(1)}m`,wp(U.gameoverLeaderboard,s.entries,s.rank),Dt.playWhistle("fulltime")}function OS(s){if(Dt.unlock(),Xt!=="DRIBBLE"||vi)return;let t=ti.triggerGesture(s,Ze);if(t.accepted){if(s.type==="CUT")Dt.playWhoosh("CUT"),Dt.haptic(16),Ce.triggerFovPunch(3.5),Qe("CUT!","emerald",.65);else if(s.type==="MARSEILLE_TURN")Dt.playWhoosh("MARSEILLE"),Dt.haptic([18,22,20]),Ce.triggerFovPunch(6.5),Qe("MARSEILLE 360\xB0!","gold",.85);else if(s.type==="PHANTOM_DRIBBLE")Dt.playWhoosh("PHANTOM"),Dt.haptic([16,18,16]),Ce.triggerFovPunch(7.5),t.stunnedIds&&t.stunnedIds.length>0?(Ce.addShake(.2),Qe("ANKLE BREAKER!","magenta",.95)):Qe("PHANTOM!","magenta",.78);else if(s.type==="SHOOT"){Ro=Ze.getLaneTelemetry(t.originPos.x,t.originPos.z).defendersAhead,Ye=Math.max(-1.25,Math.min(1.25,t.curve??0));let i=t.aimOffset??0,n=he!=="SHOT_LAB"&&Pe.inZone,r=t.shotStyle||Ci,o=(us[r]||us.IMPACT_STRIKE).shortLabel,a=Math.round(i*(.23*180/Math.PI)),l=Math.abs(Ye)<.05?"STRAIGHT":Ye>0?"RIGHT CURL":"LEFT CURL",c=`aim ${a>0?"+":""}${a}\xB0`,h=`curve ${Ye>=0?"+":""}${Ye.toFixed(2)}`;if(r==="IMPACT_STRIKE"&&t.impact){let d=t.impact,u=t.contactGrade||"CLEAN";Fe.shootWithImpact(t.originPos,{speed:t.speed,loft:t.loft,curve:Ye,aimYaw:t.aimYaw,aimOffset:i,contactGrade:u,feverBoost:n,impact:d}),Ze.onShotFired(t.originPos.x,t.originPos.z,Ye,t.speed,t.aimYaw,i),DS(t);let f=`${d.spinRpm>0?"+":""}${d.spinRpm}rpm`;Po={styleShort:o,curveText:l,aimDeg:a,aimStr:c,curveStr:h,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-at.goalZ)))},he==="SHOT_LAB"&&(U.shotLabTelemetry.textContent=`${o} \xB7 ${u} ${d.quality}% \xB7 ${d.speedKmh}km/h \xB7 ${f}`),Xt="SHOT_FLIGHT",ei.setEnabled(!1),u==="PURE"?(Dt.playPureStrike(),Dt.haptic([34,14,28]),Ce.addShake(n?.3:.22),Ce.triggerFovPunch(n?10.5:7.5),Qe(`PURE STRIKE! ${d.quality}%`,"gold",.85)):u==="MISHIT"?(Dt.playMishit(),Dt.haptic([18,22,14]),Ce.addShake(.11),Ce.triggerFovPunch(3),Qe(`MISHIT ${d.quality}%`,"amber",.72)):u==="WHIFF"?(Dt.playWhiff(),Dt.haptic(14),Ce.addShake(.06),Qe("WHIFF!","amber",.65)):(Dt.playKick(n?1:.82),Dt.haptic(n?[28,18,22]:26),Ce.addShake(n?.24:.14),Ce.triggerFovPunch(n?9.5:5.5),Math.abs(Ye)>=.12?Qe(Ye<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Qe(`CLEAN ${d.quality}%`,"cyan",.65))}else Fe.shootFixedPower(t.originPos,Ye,n,t.aimYaw,i),Ze.onShotFired(t.originPos.x,t.originPos.z,Ye,gn,t.aimYaw,i),Po={styleShort:o,curveText:l,aimDeg:a,aimStr:c,curveStr:h,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-at.goalZ)))},he==="SHOT_LAB"&&(U.shotLabTelemetry.textContent=`${o} \xB7 ${l} \xB7 ${c} \xB7 ${h}`),Xt="SHOT_FLIGHT",ei.setEnabled(!1),Dt.playKick(n?1:.78),Dt.haptic(n?[28,18,22]:26),Ce.addShake(n?.24:.14),Ce.triggerFovPunch(n?9.5:5.5),Math.abs(Ye)>=.05?Qe(Ye<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Math.abs(a)>=3?Qe(`AIM ${a>0?"+":""}${a}\xB0!`,"cyan",.65):he==="SHOT_LAB"&&Qe("STRAIGHT SHOT!","cyan",.65)}}}function US(s){let t=Pe.recordDodge({skill:s.skill,perfectTiming:s.perfectTiming,closeShave:s.closeShave});Dt.playComboChime(t.comboCount),pc(U.comboPill,"pop"),t.enteredZone?(Dt.playZoneStart(),Mi.setZoneMode(!0),Ce.triggerFovPunch(10),Io("zone"),Qe("\u26A1 ZONE MODE x2!","gold",1.15)):s.perfectTiming?(_n=.16,hi.timeScale=.35,Ce.triggerFovPunch(8),Dt.haptic([20,18,28]),Qe(s.closeShave?`PERFECT & CLOSE! +${t.points}`:`PERFECT! +${t.points}`,"cyan",.85)):s.closeShave&&(Dt.haptic(20),Qe(`CLOSE SHAVE! +${t.points}`,"emerald",.78)),t.beatRecordNow&&he!=="PRACTICE"&&Mp(1.65)}function Rp(s=null){if(Po)return Po;let t=s?.curve??Ye,e=s?.aimOffset??0,i=Math.round(e*(.23*180/Math.PI)),n=Math.abs(t)<.05?"STRAIGHT":t>0?"RIGHT CURL":"LEFT CURL";return{styleShort:(us[Ci]||us.ANGLE_CURL).shortLabel,curveText:n,aimDeg:i,aimStr:`aim ${i>0?"+":""}${i}\xB0`,curveStr:`curve ${t>=0?"+":""}${t.toFixed(2)}`,distM:Math.round(s?.distance??zi.distance)}}function pu(s,t={}){ei.setEnabled(!1),_n=0,Vn=0,hi.timeScale=1;let e="MISS",i="WIDE!",n="",r=.32,o="miss",a="WIDE";if(s==="blocked")Dt.playBlock(),e="DEFLECTED",i="BLOCKED!",n="\uC218\uBE44\uC218\uC5D0\uAC8C \uB9C9\uD614\uC5B4\uC694",r=.35,a="BLOCKED";else if(s==="saved")Dt.playSave(),e="KEEPER",i="SUPER SAVE!",n="\uACE8\uD0A4\uD37C \uC120\uBC29!",r=.35,a="SAVED";else if(s==="tackled")Dt.playTackle(),e="DISPOSSESSED",i="TACKLED!",n="\uD0C0\uC774\uBC0D\uC744 \uB193\uCCE4\uC5B4\uC694",r=.42,a="TACKLED";else if(s==="whiff")Dt.playWhiff(),e="MISSED CONTACT",i="WHIFF! / \uD5DB\uBCFC!",n="\uACF5\uC744 \uBE57\uCCE4\uC5B4\uC694!",r=.14,a="WHIFF";else if(s==="post_miss")o="post",e="POST CLANG!!",i="SO CLOSE!",n=t.missCm?`${t.missCm}cm OFF!`:"\uACE8\uB300\uB97C \uB9DE\uACE0 \uD295\uACBC\uC5B4\uC694",r=.38,a="POST";else{let c=Math.max(1,Math.round(t.missCm||100));e=c<=90?"RAZOR CLOSE":"OFF TARGET",i=c<=90?"SO CLOSE!":"WIDE!",n=c<=90?`${c}cm OFF!`:`${(c/100).toFixed(1)}m OFF`,r=.28,a="WIDE"}if(Ce.addShake(r),Dt.haptic([50,28,50]),Io(s==="post_miss"?"post":"miss"),ds(),he==="SHOT_LAB"){let c=Rp();U.shotLabTelemetry.textContent=`${c.styleShort} \xB7 ${c.curveText} \xB7 ${c.aimStr} \xB7 ${c.curveStr} \xB7 ${a}`,wo({variant:o,kicker:`SHOT LAB \xB7 ${a}`,title:i,sub:`${c.curveText} \xB7 ${n}`,chips:[{label:c.aimStr,tone:"cyan"},{label:c.curveStr,tone:"amber"},{label:`${c.distM}m`,tone:"emerald"},{label:a,tone:o==="post"?"gold":"magenta"}]}),Xt="RESOLUTION",xn=1.15,tn={kind:"RESET_SHOT_LAB"};return}if(he==="PRACTICE"){Pe.comboCount=0,Pe.comboMultiplier=1,Pe.inZone=!1,Pe.hearts=Pe.maxHearts,Mi.setZoneMode(!1),wo({variant:o,kicker:e,title:i,sub:n,chips:[{label:"\u221E RETRY",tone:"cyan"}]}),Xt="RESOLUTION",xn=1,tn={kind:"RETRY_WAVE",wave:Pi};return}let l=Pe.recordMiss(s.toUpperCase());Mi.setZoneMode(!1),wo({variant:o,kicker:e,title:i,sub:n,chips:l.gameOver?[{label:"GAME OVER",tone:"magenta"}]:[]}),Xt="RESOLUTION",xn=1.25,tn=l.gameOver?{kind:"GAME_OVER"}:{kind:"RETRY_WAVE",wave:Pe.wave}}function zS(s){if(ei.setEnabled(!1),_n=0,he==="SHOT_LAB"){Dt.playGoalCheer(),Dt.haptic([40,20,50,20,85]),Ce.addShake(.42),Io("goal"),fp(s.impactX,s.impactY,!1);let o=Rp(s),a=Math.round(s.distance??o.distM);U.shotLabTelemetry.textContent=`${o.styleShort} \xB7 ${o.curveText} \xB7 ${o.aimStr} \xB7 ${o.curveStr} \xB7 GOAL!`;let l=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"GOAL!!";ds(),wo({variant:"goal",kicker:"SHOT LAB \xB7 GOAL",title:l,sub:`${o.curveText} \xB7 ${o.aimStr} \xB7 ${o.curveStr}`,chips:[{label:o.aimStr,tone:"cyan"},{label:o.curveStr,tone:"amber"},{label:`${a}m`,tone:"emerald"},{label:"GOAL!",tone:"gold"}]}),Xt="RESOLUTION",xn=1.15,Vn=.35,hi.timeScale=.55,tn={kind:"RESET_SHOT_LAB"};return}let t=Pe.recordGoal({distance:s.distance,defendersAheadAtShot:Ro,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,isSpecialWave:Gn}),e=he==="PRACTICE";e&&(Pe.hearts=Pe.maxHearts),Dt.playGoalCheer(),Dt.haptic([40,20,50,20,85]),Ce.addShake(.42),Io("goal"),fp(s.impactX,s.impactY,Gn==="GOLDEN"||Pe.inZone);let i=Math.round(s.distance),n=[];for(let o of t.breakdown)o.label==="GOAL_BASE"?n.push({label:`GOAL +${o.points}`,tone:"emerald"}):o.label==="DEFENDER_THREADED"?n.push({label:`${Ro} THREADED +${o.points}`,tone:"cyan"}):o.label==="LONG_RANGE"?n.push({label:`${i}M SNIPE! +${o.points}`,tone:"gold"}):o.label==="CURVE_GOAL"?n.push({label:`CURVE +${o.points}`,tone:"amber"}):o.label==="TOP_CORNER"?n.push({label:`TOP CORNER! +${o.points}`,tone:"gold"}):o.label==="POST_AND_IN"&&n.push({label:`POST & IN! +${o.points}`,tone:"gold"});t.zoneMult===2&&n.push({label:"ZONE x2!",tone:"cyan"}),t.waveMult===2&&n.push({label:"WALL x2!",tone:"magenta"}),!e&&t.healedHeart&&n.push({label:"+1 HEART!",tone:"gold"}),!e&&t.beatRecordNow&&(n.push({label:"NEW #1 RECORD!",tone:"gold"}),Mp(1.8));let r=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":i>=24?`${i}M ROCKET!`:"GOAL!!";ds(),wo({variant:"goal",kicker:e?`PRACTICE \xB7 W${Pi} CLEAR`:`WAVE ${Pi} CLEAR`,title:r,points:t.points,sub:t.totalMultiplier>1?`MULTIPLIER x${t.totalMultiplier.toFixed(1)}`:"",chips:n}),Xt="RESOLUTION",xn=1.65,Vn=.45,hi.timeScale=.48,tn={kind:"NEXT_WAVE",wave:e?Pi+1:t.wave}}function kS(s){for(let t of s)t.type==="post"?(Dt.playPostHit(),Ce.addShake(.45),Dt.haptic([45,25,45]),Io("post"),Qe("POST CLANG!!","gold",.9)):Xt==="SHOT_FLIGHT"&&(t.type==="goal"?zS(t.meta):(t.type==="blocked"||t.type==="saved"||t.type==="wide"||t.type==="post_miss"||t.type==="whiff")&&pu(t.type,t))}var hi=new Nl({fixedDt:1/60,onFixedUpdate:s=>{if(!vi)if(Xt==="DRIBBLE"){let t=Ze.getGoalkeeper().x,e=ei.getChargeState(performance.now());ti.update(s,t,e.isCharging);let i=ti.getState(),n=ti.getBallDribbleTarget();Fe.setBallDribbleTarget(n.x,n.z,s);let r=Fe.getBallTransform(),o=Ze.update(s,i,!1,r.pos);for(let a of o)if(a.type==="dodged")US(a);else if(a.type==="tackled"&&Xt==="DRIBBLE"){pu("tackled");break}Ao(),Fe.step(s),he!=="SHOT_LAB"&&Xt==="DRIBBLE"&&ti.z<=at.goalZ+2.45?(Eo+=s,Eo>.55&&pu("tackled")):Eo=0}else if(Xt==="SHOT_FLIGHT"){let t=ti.getState(),e=Fe.getBallTransform();Ze.update(s,t,!0,e.pos),Ao();let i=Fe.step(s);kS(i)}else Xt==="RESOLUTION"&&Fe.step(s)},onRender:s=>{let t=vi?0:s;if(!vi){if(Mo+=s,Xt==="WAVE_INTRO")xn-=s,xn<=0&&(mc(),Xt="DRIBBLE",ei.setEnabled(!0));else if(Xt==="RESOLUTION"&&(xn-=s,xn<=0&&tn)){let c=tn;tn=null,c.kind==="NEXT_WAVE"?(Pe.startNextWave(),_r(c.wave)):c.kind==="RETRY_WAVE"?_r(c.wave):c.kind==="GAME_OVER"?FS():c.kind==="RESET_SHOT_LAB"&&No()}if(_n>0)_n=Math.max(0,_n-s),hi.timeScale=.35;else if(Xt==="SHOT_FLIGHT"){let c=Fe.getBallTransform(),h=c.pos.z<at.goalZ+10&&c.pos.z>at.goalZ-1.5,d=Math.abs(Ye)>.15||he!=="SHOT_LAB"&&Pe.inZone,u=h&&d?.42:1;hi.timeScale+=(u-hi.timeScale)*Math.min(1,s*9)}else Xt==="RESOLUTION"&&Vn>0?(Vn=Math.max(0,Vn-s),hi.timeScale+=(1-hi.timeScale)*Math.min(1,s*5)):hi.timeScale=1;So>0&&(So-=s,So<=0&&ds()),bo>0&&(bo-=s,bo<=0&&vn()),cc>0&&(cc-=s,cc<=0&&U.recordToast.classList.add("hidden"))}hc>0&&(hc-=s,hc<=0&&U.toast.classList.add("hidden"));let e=Fe.getBallTransform(),i=AS(e),n=ti.getState(),r={...n,skillDuration:1,skillTimer:1-(n.skillProgress??0),lastCurve:Ye},o=Xt==="TITLE"||Xt==="GAME_OVER"?"TITLE":Xt==="SHOT_FLIGHT"||Xt==="RESOLUTION"&&n.hasShot?"SHOT_CAM":"DRIBBLE",a=he!=="SHOT_LAB"&&Pe.inZone&&o!=="TITLE";if(Ce.update(t,r,i,o,a),Xt==="DRIBBLE"||Xt==="WAVE_INTRO"){Hn.updateMatrixWorld();let c=e.pos,h=_S.set(c.x,c.y,c.z).project(Hn),d=yS.copy(Hn.position).set(1,0,0).applyQuaternion(Hn.quaternion).multiplyScalar(at.ballRadius),u=vS.set(c.x+d.x,c.y+d.y,c.z+d.z).project(Hn),f=To.clientWidth||window.innerWidth,m=To.clientHeight||window.innerHeight;if(h.z>=-1&&h.z<=1){let x=(h.x*.5+.5)*f,p=(-h.y*.5+.5)*m,g=(u.x*.5+.5)*f,_=(-u.y*.5+.5)*m,M=Math.max(28,Math.min(115,Math.hypot(g-x,_-p)));ei.setBallScreenBounds({cx:x,cy:p,r:M})}}yr.sync(i,t*hi.timeScale,{inZone:a,isGoldenWave:he!=="SHOT_LAB"&&Gn==="GOLDEN"}),TS(Mo);let l=Ze.getLaneTelemetry(ti.x,ti.z);Xt==="DRIBBLE"||Xt==="WAVE_INTRO"?Mi.setOpenAngles(l.openAngles):Xt==="TITLE"&&Mi.setOpenAngles({left:.4,center:.7,right:.4}),Mi.update(t,Mo),vi||CS(s),(he==="MATCH"||he==="PRACTICE")&&Xt!=="TITLE"&&Xt!=="GAME_OVER"&&Tp(l),ei.renderTrail(t),yn.render(Ii,Hn)}}),ei=new Bl(To,OS,{shotStyle:Ci}),Cp=s=>{s.preventDefault()};To.addEventListener("touchstart",Cp,{passive:!1});To.addEventListener("touchmove",Cp,{passive:!1});var Pp=LS();U.playerNameInput.value=Pp;fc(Pp);for(let s of U.profileChips)s.addEventListener("click",()=>{let t=s.dataset.name||"\uD615";U.playerNameInput.value=t,gu(t),fc(t),Dt.unlock(),Dt.haptic(12)});U.playerNameInput.addEventListener("input",()=>{let s=U.playerNameInput.value.trim();fc(s),s&&gu(s)});U.btnStart.addEventListener("click",xr);U.btnPractice.addEventListener("click",()=>_c(1));U.btnShotLab.addEventListener("click",Ap);U.btnShotLabHome.addEventListener("click",yc);U.btnHudHome.addEventListener("click",yc);U.btnWavePrev.addEventListener("click",()=>{he==="PRACTICE"&&(Dt.unlock(),Dt.haptic(12),_r(Math.max(1,Pi-1)))});U.btnWaveNext.addEventListener("click",()=>{he==="PRACTICE"&&(Dt.unlock(),Dt.haptic(12),_r(Math.min(12,Pi+1)))});U.btnRematch.addEventListener("click",xr);U.btnHome.addEventListener("click",yc);U.btnRestart.addEventListener("click",()=>{he==="PRACTICE"?_c(Pi):xr()});function HS(s){let t=s?"\u{1F507}":"\u{1F50A}";U.btnMute.textContent=t,U.btnMute.classList.toggle("active",s),U.btnLabMute&&(U.btnLabMute.textContent=t,U.btnLabMute.classList.toggle("active",s))}function xu(){let s=Dt.toggleMute();HS(s)}U.btnMute.addEventListener("click",xu);U.btnLabMute.addEventListener("click",xu);function fs(s){vi=!!s,U.physicsLab.classList.toggle("hidden",!vi),U.btnLab.classList.toggle("active",vi),U.btnLabPhysics&&U.btnLabPhysics.classList.toggle("active",vi),ei.setEnabled(!vi&&Xt==="DRIBBLE")}U.btnLab.addEventListener("click",()=>fs(!vi));U.btnLabPhysics.addEventListener("click",()=>fs(!vi));U.btnLabClose.addEventListener("click",()=>fs(!1));function Bo(){gr={gravityScale:parseFloat(U.sliderGravity.value),frictionScale:parseFloat(U.sliderFriction.value),restitutionScale:parseFloat(U.sliderRestitution.value),curveScale:parseFloat(U.sliderCurve.value)},U.valGravity.textContent=`${gr.gravityScale.toFixed(2)}x`,U.valFriction.textContent=`${gr.frictionScale.toFixed(2)}x`,U.valRestitution.textContent=`${gr.restitutionScale.toFixed(2)}x`,U.valCurve.textContent=`${gr.curveScale.toFixed(2)}x`,Fe.setModifiers(gr)}U.sliderGravity.addEventListener("input",Bo);U.sliderFriction.addEventListener("input",Bo);U.sliderRestitution.addEventListener("input",Bo);U.sliderCurve.addEventListener("input",Bo);U.toggleVectors.addEventListener("change",()=>{let s=!!U.toggleVectors.checked;yr.setShowVectors(s),U.btnLabVec&&U.btnLabVec.classList.toggle("active",s)});U.btnLabVec.addEventListener("click",()=>{Dt.unlock(),Dt.haptic(12);let s=!U.toggleVectors.checked;U.toggleVectors.checked=s,yr.setShowVectors(s),U.btnLabVec.classList.toggle("active",s)});for(let s of U.shotStyleBtns)s.addEventListener("click",()=>{Dt.unlock(),Dt.haptic(12),vn(),Lo(s.dataset.shotStyle,{announce:!0})});for(let s of U.labPosBtns)s.addEventListener("click",()=>{Dt.unlock(),Dt.haptic(12),vn(),zi.x=Number(s.dataset.labPos)||0,xc(),No()});for(let s of U.labDistBtns)s.addEventListener("click",()=>{Dt.unlock(),Dt.haptic(12),vn(),zi.distance=Number(s.dataset.labDist)||20,xc(),No()});for(let s of U.labDefBtns)s.addEventListener("click",()=>{Dt.unlock(),Dt.haptic(12),vn(),zi.defenderMode=s.dataset.labDef||"SWAY",xc(),No()});U.btnLabReset.addEventListener("click",()=>{U.sliderGravity.value="1",U.sliderFriction.value="1",U.sliderRestitution.value="1",U.sliderCurve.value="1",Bo(),Sp("\uBB3C\uB9AC \uC124\uC815 \uCD08\uAE30\uD654 \uC644\uB8CC",1.4)});async function GS(){let s=dc?.summary||Pe.getSnapshot(),e=`\u26BD STRIKER POV
${s.name||s.playerName||"STRIKER"} \xB7 ${s.score.toLocaleString()} PTS
Wave ${s.wave} \xB7 ${s.goalsScored}\uACE8 \xB7 Best ${s.maxCombo}x \xB7 ${Number(s.longestGoal||0).toFixed(1)}m`;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")await navigator.clipboard.writeText(e);else throw new Error("Clipboard unavailable")}catch{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();try{document.execCommand("copy")}catch{}document.body.removeChild(i)}Sp("\u{1F4CB} \uC810\uC218\uAC00 \uBCF5\uC0AC\uB410\uC5B4\uC694!",2)}U.btnShare.addEventListener("click",GS);window.addEventListener("keydown",s=>{let t=s.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){s.key==="Enter"&&Xt==="TITLE"&&(s.preventDefault(),xr());return}s.code==="KeyL"?fs(!vi):s.code==="KeyM"?xu():s.code==="KeyR"&&he==="PRACTICE"&&Xt!=="TITLE"?_c(Pi):(s.code==="KeyR"&&he==="MATCH"&&Xt==="GAME_OVER"||s.code==="Enter"&&he==="MATCH"&&(Xt==="TITLE"||Xt==="GAME_OVER"))&&xr()});function Ip(){let s=window.innerWidth,t=Math.max(1,window.innerHeight);Hn.aspect=s/t,Hn.updateProjectionMatrix(),yn.setSize(s,t),yn.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ei.resize()}window.addEventListener("resize",Ip);Ip();Lo(Ci);var pp=new URLSearchParams(window.location.search).get("mode");pp==="shotlab"?Ap():pp==="practice"?_c(1):yc();hi.start();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
