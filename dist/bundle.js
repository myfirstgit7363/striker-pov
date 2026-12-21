(()=>{var _u=0,lh=1,yu=2;var oo=1,Ya=2,lr=3,cs=0,ii=1,Le=2,As=0,cr=1,yi=2,ch=3,hh=4,vu=5;var Rs=100,Mu=101,Su=102,bu=103,Eu=104,Tu=200,wu=201,Au=202,Ru=203,dh=204,uh=205,Cu=206,Pu=207,Iu=208,Lu=209,Nu=210,Bu=211,Du=212,Fu=213,Ou=214,ma=0,ga=1,xa=2,Js=3,_a=4,ya=5,va=6,Ma=7,fh=0,Uu=1,zu=2,mn=0,ph=1,mh=2,gh=3,ao=4,xh=5,_h=6,yh=7;var vh=300,Cs=301,hr=302,Za=303,Ka=304,dn=1e3,Hi=1001,Sa=1002,je=1003,ku=1004;var lo=1005;var xi=1006,$a=1007;var On=1008;var Ai=1009,Mh=1010,Sh=1011,dr=1012,Ja=1013,en=1014,nn=1015,sn=1016,ja=1017,Qa=1018,Ps=1020,bh=35902,Eh=35899,Th=1021,wh=1022,rn=1023,Nn=1026,Un=1027,Ah=1028,tl=1029,hs=1030,el=1031;var il=1033,co=33776,ho=33777,uo=33778,fo=33779,nl=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37488,dl=37489,po=37490,ul=37491,fl=37808,pl=37809,ml=37810,gl=37811,xl=37812,_l=37813,yl=37814,vl=37815,Ml=37816,Sl=37817,bl=37818,El=37819,Tl=37820,wl=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,mo=36285,Ll=36286;var zr=2300,ba=2301,fa=2302,th=2303,eh=2400,ih=2401,nh=2402;var Hu=3200;var Nl=0,Gu=1,zn="",Be="srgb",kr="srgb-linear",Hr="linear",ue="srgb";var pa=7680;var Vu=519,Wu=512,Xu=513,qu=514,Rh=515,Yu=516,Zu=517,Ch=518,Ph=519,Ku=35044;var Ih="300 es",Gi=2e3,js=2001;function Jp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $u(){let s=Gr("canvas");return s.style.display="block",s}var Xd={},Qs=null;function Lh(...s){let t="THREE."+s.shift();Qs?Qs("log",t,...s):console.log(t,...s)}function Ju(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Ju(s);let t="THREE."+s.shift();if(Qs)Qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=Ju(s);let t="THREE."+s.shift();if(Qs)Qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Fr(...s){let t=s.join(" ");t in Xd||(Xd[t]=!0,zt(...s))}function ju(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Qu={[ma]:ma,[xa]:va,[_a]:_a,[Js]:ya,[ga]:ga,[va]:xa,[Ma]:Ma,[ya]:Js},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Or=Math.PI/180,tr=180/Math.PI;function ur(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function Nh(s,t){return(s%t+t)%t}function Qp(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function tm(s,t,e){return s!==t?(e-s)/(t-s):0}function Ur(s,t,e){return(1-e)*s+e*t}function em(s,t,e,i){return Ur(s,t,1-Math.exp(-e*i))}function im(s,t=1){return t-Math.abs(Nh(s,t*2)-t)}function nm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function sm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function rm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function om(s,t){return s+Math.random()*(t-s)}function am(s){return s*(.5-Math.random())}function lm(s){s!==void 0&&(qd=s);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cm(s){return s*Or}function hm(s){return s*tr}function dm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function um(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fm(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Dh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(s,t){if(t.constructor===Float32Array)return s;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ef(s,t){if(t.constructor===Float32Array)return s;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var se={DEG2RAD:Or,RAD2DEG:tr,generateUUID:ur,clamp:ee,euclideanModulo:Nh,mapLinear:Qp,inverseLerp:tm,lerp:Ur,damp:em,pingpong:im,smoothstep:nm,smootherstep:sm,randInt:rm,randFloat:om,randFloatSpread:am,seededRandom:lm,degToRad:cm,radToDeg:hm,isPowerOfTwo:dm,ceilPowerOfTwo:um,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:fm,normalize:ef,denormalize:tf},Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let p=Math.acos(g),S=Math.sin(p);x=Math.sin(x*p)/S,a=Math.sin(a*p)/S,l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+y*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+m*a,u=u*x+y*a;let p=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=p,c*=p,h*=p,u*=p}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new H,Yd=new wi,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],y=n[0],g=n[3],x=n[6],p=n[1],S=n[4],v=n[7],E=n[2],b=n[5],_=n[8];return r[0]=o*y+a*p+l*E,r[3]=o*g+a*S+l*b,r[6]=o*x+a*v+l*_,r[1]=c*y+h*p+u*E,r[4]=c*g+h*S+u*b,r[7]=c*x+h*v+u*_,r[2]=d*y+f*p+m*E,r[5]=d*g+f*S+m*b,r[8]=d*x+f*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(n*c-h*i)*y,t[2]=(a*i-n*o)*y,t[3]=d*y,t[4]=(h*e-n*l)*y,t[5]=(n*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Xt,Zd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let s={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(n.r=$s(n.r),n.g=$s(n.g),n.b=$s(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zn?Hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[kr]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}var te=pm();function Ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Os,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Os===void 0&&(Os=Gr("canvas")),Os.width=t.width,Os.height=t.height;let n=Os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Ln(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ln(e[i]/255)*255):e[i]=Ln(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Bc(n[o].image)):r.push(Bc(n[o]))}else r=Bc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var gm=0,Dc=new H,_i=class s extends un{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Hi,n=Hi,r=xi,o=On,a=rn,l=Ai,c=s.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=ur(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=vh;_i.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,E=(x+1)/2,b=(h+d)/4,_=(u+y)/4,M=(m+g)/4;return S>v&&S>E?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=b/i,r=_/i):v>E?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=b/n,r=M/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=_/r,n=M/r),this.set(i,n,r,e),this}let p=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(p)<.001&&(p=1),this.x=(g-m)/p,this.y=(u-y)/p,this.z=(d-h)/p,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new er(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends _i{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,g)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,_m)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),jn.crossVectors(i,Ii),jn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),jn.crossVectors(i,Ii)),jn.normalize(),Wo.crossVectors(Ii,jn),n[0]=jn.x,n[4]=Wo.x,n[8]=Ii.x,n[1]=jn.y,n[5]=Wo.y,n[9]=Ii.y,n[2]=jn.z,n[6]=Wo.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],x=i[14],p=i[3],S=i[7],v=i[11],E=i[15],b=n[0],_=n[4],M=n[8],C=n[12],R=n[1],I=n[5],D=n[9],F=n[13],P=n[2],N=n[6],O=n[10],k=n[14],X=n[3],W=n[7],$=n[11],j=n[15];return r[0]=o*b+a*R+l*P+c*X,r[4]=o*_+a*I+l*N+c*W,r[8]=o*M+a*D+l*O+c*$,r[12]=o*C+a*F+l*k+c*j,r[1]=h*b+u*R+d*P+f*X,r[5]=h*_+u*I+d*N+f*W,r[9]=h*M+u*D+d*O+f*$,r[13]=h*C+u*F+d*k+f*j,r[2]=m*b+y*R+g*P+x*X,r[6]=m*_+y*I+g*N+x*W,r[10]=m*M+y*D+g*O+x*$,r[14]=m*C+y*F+g*k+x*j,r[3]=p*b+S*R+v*P+E*X,r[7]=p*_+S*I+v*N+E*W,r[11]=p*M+S*D+v*O+E*$,r[15]=p*C+S*F+v*k+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],y=t[7],g=t[11],x=t[15],p=l*f-c*d,S=a*f-c*u,v=a*d-l*u,E=o*f-c*h,b=o*d-l*h,_=o*u-a*h;return e*(y*p-g*S+x*v)-i*(m*p-g*E+x*b)+n*(m*S-y*E+x*_)-r*(m*v-y*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],y=t[13],g=t[14],x=t[15],p=e*a-i*o,S=e*l-n*o,v=e*c-r*o,E=i*l-n*a,b=i*c-r*a,_=n*c-r*l,M=h*y-u*m,C=h*g-d*m,R=h*x-f*m,I=u*g-d*y,D=u*x-f*y,F=d*x-f*g,P=p*F-S*D+v*I+E*R-b*C+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(a*F-l*D+c*I)*N,t[1]=(n*D-i*F-r*I)*N,t[2]=(y*_-g*b+x*E)*N,t[3]=(d*b-u*_-f*E)*N,t[4]=(l*R-o*F-c*C)*N,t[5]=(e*F-n*R+r*C)*N,t[6]=(g*v-m*_-x*S)*N,t[7]=(h*_-d*v+f*S)*N,t[8]=(o*D-a*R+c*M)*N,t[9]=(i*R-e*D-r*M)*N,t[10]=(m*b-y*v+x*p)*N,t[11]=(u*v-h*b-f*p)*N,t[12]=(a*C-o*I-l*M)*N,t[13]=(e*I-i*C+n*M)*N,t[14]=(y*S-m*E-g*p)*N,t[15]=(h*E-u*S+d*p)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,g=o*u,x=a*u,p=l*c,S=l*h,v=l*u,E=i.x,b=i.y,_=i.z;return n[0]=(1-(y+x))*E,n[1]=(f+v)*E,n[2]=(m-S)*E,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(d+x))*b,n[6]=(g+p)*b,n[7]=0,n[8]=(m+S)*_,n[9]=(g-p)*_,n[10]=(1-(d+y))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Us.set(n[0],n[1],n[2]).length(),a=Us.set(n[4],n[5],n[6]).length(),l=Us.set(n[8],n[9],n[10]).length();r<0&&(o=-o),$i.copy(this);let c=1/o,h=1/a,u=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,e.setFromRotationMatrix($i),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Gi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===js)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Gi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===js)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Us=new H,$i=new Se,xm=new H(0,0,0),_m=new H(1,1,1),jn=new H,Wo=new H,Ii=new H,$d=new Se,Jd=new wi,tn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,jd=new H,zs=new wi,An=new Se,Xo=new H,Ir=new H,vm=new H,Mm=new wi,Qd=new H(1,0,0),tu=new H(0,1,0),eu=new H(0,0,1),iu={type:"added"},Sm={type:"removed"},ks={type:"childadded",child:null},Fc={type:"childremoved",child:null},Qe=class s extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new tn,i=new wi,n=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Se},normalMatrix:{value:new Xt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ir,Xo,this.up):An.lookAt(Xo,Ir,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),zs.setFromRotationMatrix(An),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),ks.child=t,this.dispatchEvent(ks),ks.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new H(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xe=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Oc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Dt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=Nh(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Oc(o,r,t+1/3),this.g=Oc(o,r,t),this.b=Oc(o,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=nf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return te.workingToColorSpace(li.copy(this),t),Math.round(ee(li.r*255,0,255))*65536+Math.round(ee(li.g*255,0,255))*256+Math.round(ee(li.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(li.copy(this),e);let i=li.r,n=li.g,r=li.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=Be){te.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,n=li.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(qo);let i=Ur(Qn.h,qo.h,e),n=Ur(Qn.s,qo.s,e),r=Ur(Qn.l,qo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new Dt;Dt.NAMES=nf;var Xr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=new H,Rn=new H,Uc=new H,Cn=new H,Hs=new H,Gs=new H,nu=new H,zc=new H,kc=new H,Hc=new H,Gc=new Ie,Vc=new Ie,Wc=new Ie,ns=class s{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ji.subVectors(t,e),n.cross(Ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ji.subVectors(n,e),Rn.subVectors(i,e),Uc.subVectors(t,e);let o=Ji.dot(Ji),a=Ji.dot(Rn),l=Ji.dot(Uc),c=Rn.dot(Rn),h=Rn.dot(Uc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Gc.setScalar(0),Vc.setScalar(0),Wc.setScalar(0),Gc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,i,n){return Ji.subVectors(i,e),Rn.subVectors(t,e),Ji.cross(Rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Ji.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Hs.subVectors(n,i),Gs.subVectors(r,i),zc.subVectors(t,i);let l=Hs.dot(zc),c=Gs.dot(zc);if(l<=0&&c<=0)return e.copy(i);kc.subVectors(t,n);let h=Hs.dot(kc),u=Gs.dot(kc);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Hs,o);Hc.subVectors(t,r);let f=Hs.dot(Hc),m=Gs.dot(Hc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Gs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return nu.subVectors(r,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(nu,a);let x=1/(g+y+d);return o=y*x,a=d*x,e.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Zo.subVectors(this.max,Lr),Vs.subVectors(t.a,Lr),Ws.subVectors(t.b,Lr),Xs.subVectors(t.c,Lr),ts.subVectors(Ws,Vs),es.subVectors(Xs,Ws),vs.subVectors(Vs,Xs);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-vs.z,vs.y,ts.z,0,-ts.x,es.z,0,-es.x,vs.z,0,-vs.x,-ts.y,ts.x,0,-es.y,es.x,0,-vs.y,vs.x,0];return!Xc(e,Vs,Ws,Xs,Zo)||(e=[1,0,0,0,1,0,0,0,1],!Xc(e,Vs,Ws,Xs,Zo))?!1:(Ko.crossVectors(ts,es),e=[Ko.x,Ko.y,Ko.z],Xc(e,Vs,Ws,Xs,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new H,new H,new H,new H,new H,new H,new H,new H],ji=new H,Yo=new ss,Vs=new H,Ws=new H,Xs=new H,ts=new H,es=new H,vs=new H,Lr=new H,Zo=new H,Ko=new H,Ms=new H;function Xc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);let a=n.x*Math.abs(Ms.x)+n.y*Math.abs(Ms.y)+n.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new H,$o=new Kt,Em=0,hn=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var Yr=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zr=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tm=new ss,Nr=new H,qc=new H,Es=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Nr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(qc)),this.expandByPoint(Nr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wm=0,ki=new Se,Yc=new Qe,qs=new H,Li=new ss,Br=new ss,Je=new H,hi=class s extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Li.min,Br.min),Li.expandByPoint(Je),Je.addVectors(Li.max,Br.max),Li.expandByPoint(Je)):(Li.expandByPoint(Br.min),Li.expandByPoint(Br.max))}Li.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(t,c),Je.add(qs)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new H,l[C]=new H;let h=new H,u=new H,d=new H,f=new Kt,m=new Kt,y=new Kt,g=new H,x=new H;function p(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),y.sub(f);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(D),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(D),a[C].add(g),a[R].add(g),a[I].add(g),l[C].add(x),l[R].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let I=S[C],D=I.start,F=I.count;for(let P=D,N=D+F;P<N;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new H,E=new H,b=new H,_=new H;function M(C){b.fromBufferAttribute(n,C),_.copy(b);let R=a[C];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),E.crossVectors(_,R);let D=E.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,R=i.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new hn(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new H,Am=new H,Rm=new Xt,Qi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Zc.subVectors(i,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Zc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rm.getNormalMatrix(t),n=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cm=0,Bn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=cr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=uh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new H,Kc=new H,Jo=new H,jo=new H,Kr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Kc.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jo),a=jo.dot(this.direction),l=-jo.dot(Jo),c=jo.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Kc).addScaledVector(Jo,d),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let i=In.dot(this.direction),n=In.dot(In)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,p=i.y-o.y,S=i.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),_,M,C,R,I,D,F,P,N,O,k,X;if(v>=E&&v>=b?(C=l,D=u,N=m,X=x,l>=0?(_=c,M=h,R=d,I=f,F=y,P=g,O=p,k=S):(_=h,M=c,R=f,I=d,F=g,P=y,O=S,k=p)):E>=b?(C=c,D=d,N=y,X=p,c>=0?(_=h,M=l,R=f,I=u,F=g,P=m,O=S,k=x):(_=l,M=h,R=u,I=f,F=m,P=g,O=x,k=S)):(C=h,D=f,N=g,X=S,h>=0?(_=l,M=c,R=u,I=d,F=m,P=y,O=x,k=p):(_=c,M=l,R=d,I=u,F=y,P=m,O=p,k=x)),C===0)return null;let W=_/C,$=M/C,j=1/C,nt=R-W*D,Et=I-$*D,Z=F-W*N,rt=P-$*N,yt=O-W*X,Pt=k-$*X,gt=yt*rt-Pt*Z,kt=nt*Pt-Et*yt,me=Z*Et-rt*nt;if(n){if(gt<0||kt<0||me<0)return null}else if((gt<0||kt<0||me<0)&&(gt>0||kt>0||me>0))return null;let Lt=gt+kt+me;if(Lt===0)return null;let oe=j*(gt*D+kt*N+me*X);return(Lt>0?oe<0:oe>0)?null:this.at(oe/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new Se,Ss=new Kr,Qo=new Es,ru=new H,ta=new H,ea=new H,ia=new H,$c=new H,na=new H,ou=new H,sa=new H,ht=class extends Qe{constructor(t=new hi,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,t),o?na.addScaledVector($c,h):na.addScaledVector($c.sub(e),h))}e.add(na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Qo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Qo,ru)===null||Ss.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],p=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=p,E=S;v<E;v+=3){let b=a.getX(v),_=a.getX(v+1),M=a.getX(v+2);n=ra(this,x,t,i,c,h,u,b,_,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let p=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);n=ra(this,o,t,i,c,h,u,p,S,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],p=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=p,E=S;v<E;v+=3){let b=v,_=v+1,M=v+2;n=ra(this,x,t,i,c,h,u,b,_,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,x=y;g<x;g+=3){let p=g,S=g+1,v=g+2;n=ra(this,o,t,i,c,h,u,p,S,v),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Pm(s,t,e,i,n,r,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===cs,a),l===null)return null;sa.copy(a),sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:s}}function ra(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ta),s.getVertexPosition(l,ea),s.getVertexPosition(c,ia);let h=Pm(s,t,e,i,ta,ea,ia,ou);if(h){let u=new H;ns.getBarycoord(ou,ta,ea,ia,u),n&&(h.uv=ns.getInterpolatedAttribute(n,a,l,c,u,new Kt)),r&&(h.uv1=ns.getInterpolatedAttribute(r,a,l,c,u,new Kt)),o&&(h.normal=ns.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};ns.getNormal(ta,ea,ia,d.normal),h.face=d,h.barycoord=u}return h}var Aa=class extends _i{constructor(t=null,e=1,i=1,n,r,o,a,l,c=je,h=je,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=new Es,Im=new Kt(.5,.5),oa=new H,rs=class{constructor(t=new Qi,e=new Qi,i=new Qi,n=new Qi,r=new Qi,o=new Qi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],x=r[11],p=r[12],S=r[13],v=r[14],E=r[15];if(n[0].setComponents(c-o,f-h,x-m,E-p).normalize(),n[1].setComponents(c+o,f+h,x+m,E+p).normalize(),n[2].setComponents(c+a,f+u,x+y,E+S).normalize(),n[3].setComponents(c-a,f-u,x-y,E-S).normalize(),i)n[4].setComponents(l,d,g,v).normalize(),n[5].setComponents(c-l,f-d,x-g,E-v).normalize();else if(n[4].setComponents(c-l,f-d,x-g,E-v).normalize(),e===Gi)n[5].setComponents(c+l,f+d,x+g,E+v).normalize();else if(e===js)n[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Im.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(oa.x=n.normal.x>0?t.max.x:t.min.x,oa.y=n.normal.y>0?t.max.y:t.min.y,oa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},au=new Se,Ra=class s{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new rs),i[n].setFromProjectionMatrix(au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new rs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var $r=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ca=new H,Pa=new H,lu=new Se,Dr=new Kr,aa=new Es,Jc=new H,cu=new H,Ia=class extends Qe{constructor(t=new hi,e=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Ca.fromBufferAttribute(e,n-1),Pa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ca.distanceTo(Pa);t.setAttribute("lineDistance",new le(i,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(n),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;lu.copy(n).invert(),Dr.copy(t.ray).applyMatrix4(lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=c){let x=h.getX(y),p=h.getX(y+1),S=la(this,t,Dr,l,x,p,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(f),x=la(this,t,Dr,l,y,g,m-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=f,g=m-1;y<g;y+=c){let x=la(this,t,Dr,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=la(this,t,Dr,l,m-1,f,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function la(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Ca.fromBufferAttribute(a,n),Pa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ca,Pa,Jc,cu)>i)return;Jc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jc);if(!(c<t.near||c>t.far))return{distance:c,point:cu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Jr=class extends _i{constructor(t=[],e=Cs,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends _i{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends _i{constructor(t,e,i=en,n,r,o,a=je,l=je,c,h=Nn,u=1){if(h!==Nn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends Dn{constructor(t,e=en,i=Cs,n,r,o=je,a=je,l,c=Nn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ie=class s extends hi{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function m(y,g,x,p,S,v,E,b,_,M,C){let R=v/_,I=E/M,D=v/2,F=E/2,P=b/2,N=_+1,O=M+1,k=0,X=0,W=new H;for(let $=0;$<O;$++){let j=$*I-F;for(let nt=0;nt<N;nt++){let Et=nt*R-D;W[y]=Et*p,W[g]=j*S,W[x]=P,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[x]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(nt/_),u.push(1-$/M),k+=1}}for(let $=0;$<M;$++)for(let j=0;j<_;j++){let nt=d+j+N*$,Et=d+j+N*($+1),Z=d+(j+1)+N*($+1),rt=d+(j+1)+N*$;l.push(nt,Et,rt),l.push(Et,Z,rt),X+=6}a.addGroup(f,X,C),f+=X,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fn=class s extends hi{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class s extends hi{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],g=i/2,x=0;p(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function p(){let v=new H,E=new H,b=0,_=(e-t)/i;for(let M=0;M<=r;M++){let C=[],R=M/r,I=R*(e-t)+t;for(let D=0;D<=n;D++){let F=D/n,P=F*l+a,N=Math.sin(P),O=Math.cos(P);E.x=I*N,E.y=-R*i+g,E.z=I*O,u.push(E.x,E.y,E.z),v.set(N,_,O).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-R),C.push(m++)}y.push(C)}for(let M=0;M<n;M++)for(let C=0;C<r;C++){let R=y[C][M],I=y[C+1][M],D=y[C+1][M+1],F=y[C][M+1];(t>0||C!==0)&&(h.push(R,I,F),b+=3),(e>0||C!==r-1)&&(h.push(I,D,F),b+=3)}c.addGroup(x,b,0),x+=b}function S(v){let E=m,b=new Kt,_=new H,M=0,C=v===!0?t:e,R=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let I=m;for(let D=0;D<=n;D++){let P=D/n*l+a,N=Math.cos(P),O=Math.sin(P);_.x=C*O,_.y=g*R,_.z=C*N,u.push(_.x,_.y,_.z),d.push(0,R,0),b.x=N*.5+.5,b.y=O*.5*R+.5,f.push(b.x,b.y),m++}for(let D=0;D<n;D++){let F=E+D,P=I+D;v===!0?h.push(P,P+1,F):h.push(P+1,P,F),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class s extends Ge{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class s extends hi{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(p){let S=new H,v=new H,E=new H;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],v),f(e[b+2],E),l(S,v,E,p)}function l(p,S,v,E){let b=E+1,_=[];for(let M=0;M<=b;M++){_[M]=[];let C=p.clone().lerp(v,M/b),R=S.clone().lerp(v,M/b),I=b-M;for(let D=0;D<=I;D++)D===0&&M===b?_[M][D]=C:_[M][D]=C.clone().lerp(R,D/I)}for(let M=0;M<b;M++)for(let C=0;C<2*(b-M)-1;C++){let R=Math.floor(C/2);C%2===0?(d(_[M][R+1]),d(_[M+1][R]),d(_[M][R])):(d(_[M][R+1]),d(_[M+1][R+1]),d(_[M+1][R]))}}function c(p){let S=new H;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(p),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let p=new H;for(let S=0;S<r.length;S+=3){p.x=r[S+0],p.y=r[S+1],p.z=r[S+2];let v=g(p)/2/Math.PI+.5,E=x(p)/Math.PI+.5;o.push(v,1-E)}m(),u()}function u(){for(let p=0;p<o.length;p+=6){let S=o[p+0],v=o[p+2],E=o[p+4],b=Math.max(S,v,E),_=Math.min(S,v,E);b>.9&&_<.1&&(S<.2&&(o[p+0]+=1),v<.2&&(o[p+2]+=1),E<.2&&(o[p+4]+=1))}}function d(p){r.push(p.x,p.y,p.z)}function f(p,S){let v=p*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function m(){let p=new H,S=new H,v=new H,E=new H,b=new Kt,_=new Kt,M=new Kt;for(let C=0,R=0;C<r.length;C+=9,R+=6){p.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),E.copy(p).add(S).add(v).divideScalar(3);let I=g(E);y(b,R+0,p,I),y(_,R+2,S,I),y(M,R+4,v,I)}}function y(p,S,v,E){E<0&&p.x===1&&(o[S]=p.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function x(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var to=class s extends La{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ei=class s extends hi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let p=x*d-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-p,0),y.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let p=0;p<a;p++){let S=p+c*x,v=p+c*(x+1),E=p+1+c*(x+1),b=p+1+c*x;f.push(S,v,b),f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fn=class s extends hi{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new H,m=new Kt;for(let y=0;y<=n;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;f.x=u*Math.cos(x),f.y=u*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<n;y++){let g=y*(i+1);for(let x=0;x<i;x++){let p=x+g,S=p,v=p+i+1,E=p+i+2,b=p+1;a.push(S,v,b),a.push(v,E,b)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var di=class s extends hi{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],m=[],y=[],g=[];for(let x=0;x<=i;x++){let p=[],S=x/i,v=o+S*a,E=t*Math.cos(v),b=Math.sqrt(t*t-E*E),_=0;x===0&&o===0?_=.5/e:x===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let C=M/e,R=n+C*r;u.x=-b*Math.cos(R),u.y=E,u.z=b*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(C+_,1-S),p.push(c++)}h.push(p)}for(let x=0;x<i;x++)for(let p=0;p<e;p++){let S=h[x][p+1],v=h[x][p],E=h[x+1][p],b=h[x+1][p+1];(x!==0||o>0)&&f.push(S,v,b),(x!==i-1||l<Math.PI)&&f.push(v,E,b)}this.setIndex(f),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class s extends hi{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new H,f=new H,m=new H;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let x=0;x<=n;x++){let p=x/n*r;f.x=(t+e*Math.cos(g))*Math.cos(p),f.y=(t+e*Math.cos(g))*Math.sin(p),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(p),d.y=t*Math.sin(p),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=n;g++){let x=(n+1)*y+g-1,p=(n+1)*(y-1)+g-1,S=(n+1)*(y-1)+g,v=(n+1)*y+g;l.push(x,p,v),l.push(p,S,v)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(hu(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(hu(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ui(s){let t={};for(let e=0;e<s.length;e++){let i=Is(s[e]);for(let n in i)t[n]=i[n]}return t}function hu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Lm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var sf={clone:Is,merge:ui},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new H().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ba=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends os{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-i;break;case nh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*i-e;break;case nh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,p=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*y+.5*m,v=f*g-f*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+p*o[c+E]+S*o[l+E]+v*o[u+E];return r}},Oa=class extends os{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ua=class extends os{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends os{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=f*d+m*2,p=u[x],S=u[x+1],v=t*d+m*2,E=h[v],b=h[v+1],_=Fm(i,e,p,E,n);r[m]=rf(_,y,S,b,g)}return r}};function rf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Dm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Fm(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=rf(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Dm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ca(t.settings)&&(i.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ca(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ca(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&jp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ca(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function du(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function uu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=ba;var as=class extends Di{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=zr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};ka.prototype.ValueTypeName="color";var Ha=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Ha.prototype.ValueTypeName="number";var Ga=class extends os{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},eo=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Di{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=zr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Di{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},io=class extends sr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jc=new Se,fu=new H,pu=new H,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new H,da=new wi,cn=new H,so=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,da,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ha,da,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new H,mu=new Kt,gu=new Kt,ci=class extends so{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sh=class extends no{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends sr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ro=class extends so{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends no{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Ks=1,or=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ci(Zs,Ks,t,e);n.layers=this.layers,this.add(n);let r=new ci(Zs,Ks,t,e);r.layers=this.layers,this.add(r);let o=new ci(Zs,Ks,t,e);o.layers=this.layers,this.add(o);let a=new ci(Zs,Ks,t,e);a.layers=this.layers,this.add(a);let l=new ci(Zs,Ks,t,e);l.layers=this.layers,this.add(l);let c=new ci(Zs,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qa=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",Om=new RegExp("["+Oh+"]","g"),Uh="[^"+Oh+"]",Um="[^"+Oh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Uh),km=/(WCOD+)?/.source.replace("WCOD",Um),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Vm=new RegExp("^"+zm+km+Hm+Gm+"$"),Wm=["material","materials","bones","map"],oh=class{constructor(t,e,i){let n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Wm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=oh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var db=new Float32Array(1);var ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var xu=new H,ua,Qc,ar=class extends Qe{constructor(t=new H(0,0,1),e=new H(0,0,0),i=1,n=16776960,r=i*.2,o=r*.2){super(),this.type="ArrowHelper",ua===void 0&&(ua=new hi,ua.setAttribute("position",new le([0,0,0,0,1,0],3)),Qc=new nr(.5,1,5,1),Qc.translate(0,-.5,0)),this.position.copy(e),this.line=new Ia(ua,new $r({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ht(Qc,new de({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{xu.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(xu,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function zh(s,t,e,i){let n=Xm(i);switch(e){case Th:return s*t;case Ah:return s*t/n.components*n.byteLength;case tl:return s*t/n.components*n.byteLength;case hs:return s*t*2/n.components*n.byteLength;case el:return s*t*2/n.components*n.byteLength;case wh:return s*t*3/n.components*n.byteLength;case rn:return s*t*4/n.components*n.byteLength;case il:return s*t*4/n.components*n.byteLength;case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(s,16)*Math.max(t,8)/4;case nl:case rl:return Math.max(s,8)*Math.max(t,8)/2;case al:case ll:case hl:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cl:case po:case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*8;case mo:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(s){switch(s){case Ai:case Mh:return{byteLength:1,components:1};case dr:case Sh:case sn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case en:case Ja:case nn:return{byteLength:4,components:1};case bh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Rf(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ym(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`uniform sampler2D dfgLUT;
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,vx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Zm,alphahash_pars_fragment:Km,alphamap_fragment:$m,alphamap_pars_fragment:Jm,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:i0,batching_vertex:n0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:u0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:_0,displacementmap_pars_vertex:y0,displacementmap_vertex:v0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:b0,colorspace_pars_fragment:E0,envmap_fragment:T0,envmap_common_pars_fragment:w0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:z0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:I0,fog_fragment:L0,fog_pars_fragment:N0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:D0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:U0,lights_toon_fragment:k0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:Z0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ig,map_particle_pars_fragment:ng,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:dg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:yg,iridescence_pars_fragment:vg,opaque_fragment:Mg,packing:Sg,premultiplied_alpha_fragment:bg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:wg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Ng,skinning_pars_vertex:Bg,skinning_vertex:Dg,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Ug,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Hg,transmission_pars_fragment:Gg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Kg,backgroundCube_frag:$g,cube_vert:Jg,cube_frag:jg,depth_vert:Qg,depth_frag:tx,distance_vert:ex,distance_frag:ix,equirect_vert:nx,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:dx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:yx,meshtoon_frag:vx,points_vert:Mx,points_frag:Sx,shadow_vert:bx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:wx},Mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},xn={basic:{uniforms:ui([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ui([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ui([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ui([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ui([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ui([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ui([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ui([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ui([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ui([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ui([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:ui([Mt.common,Mt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:ui([Mt.lights,Mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};xn.physical={uniforms:ui([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Bl={r:0,b:0,g:0},Ax=new Se,Cf=new Xt;Cf.set(-1,0,0,0,1,0,0,0,1);function Rx(s,t,e,i,n,r){let o=new Dt(0),a=n===!0?0:1,l,c,h=null,u=0,d=null;function f(p){let S=p.isScene===!0?p.background:null;if(S&&S.isTexture){let v=p.backgroundBlurriness>0;S=t.get(S,v)}return S}function m(p){let S=!1,v=f(p);v===null?g(o,a):v&&v.isColor&&(g(v,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(p,S){let v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new ht(new ie(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Is(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cf),c.material.toneMapped=te.getTransfer(v.colorSpace)!==ue,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new ei(2,2),new pn({name:"BackgroundMaterial",uniforms:Is(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=te.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,S){p.getRGB(Bl,Fh(s)),e.buffers.color.setClear(Bl.r,Bl.g,Bl.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,S=1){o.set(p),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,g(o,a)},render:m,addToRenderList:y,dispose:x}}function Cx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(I,D,F,P,N){let O=!1,k=u(I,P,F,D);r!==k&&(r=k,c(r.object)),O=f(I,P,F,N),O&&m(I,P,F,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(I,D,F,P),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,D,F,P){let N=P.wireframe===!0,O=i[D.id];O===void 0&&(O={},i[D.id]=O);let k=I.isInstancedMesh===!0?I.id:0,X=O[k];X===void 0&&(X={},O[k]=X);let W=X[F.id];W===void 0&&(W={},X[F.id]=W);let $=W[N];return $===void 0&&($=d(l()),W[N]=$),$}function d(I){let D=[],F=[],P=[];for(let N=0;N<e;N++)D[N]=0,F[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,D,F,P){let N=r.attributes,O=D.attributes,k=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let j=N[W],nt=O[W];if(nt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function m(I,D,F,P){let N={},O=D.attributes,k=0,X=F.getAttributes();for(let W in X)if(X[W].location>=0){let j=O[W];j===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),N[W]=nt,k++}r.attributes=N,r.attributesNum=k,r.index=P}function y(){let I=r.newAttributes;for(let D=0,F=I.length;D<F;D++)I[D]=0}function g(I){x(I,0)}function x(I,D){let F=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;F[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),N[I]!==D&&(s.vertexAttribDivisor(I,D),N[I]=D)}function p(){let I=r.newAttributes,D=r.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==I[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function S(I,D,F,P,N,O,k){k===!0?s.vertexAttribIPointer(I,D,F,N,O):s.vertexAttribPointer(I,D,F,P,N,O)}function v(I,D,F,P){y();let N=P.attributes,O=F.getAttributes(),k=D.defaultAttributeValues;for(let X in O){let W=O[X];if(W.location>=0){let $=N[X];if($===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let j=$.normalized,nt=$.itemSize,Et=t.get($);if(Et===void 0)continue;let Z=Et.buffer,rt=Et.type,yt=Et.bytesPerElement,Pt=rt===s.INT||rt===s.UNSIGNED_INT||$.gpuType===Ja;if($.isInterleavedBufferAttribute){let gt=$.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,me=$.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)x(W.location+Lt,gt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)g(W.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Lt=0;Lt<W.locationSize;Lt++)S(W.location+Lt,nt/W.locationSize,rt,j,kt*yt,(me+nt/W.locationSize*Lt)*yt,Pt)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)x(W.location+gt,$.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let gt=0;gt<W.locationSize;gt++)S(W.location+gt,nt/W.locationSize,rt,j,nt*yt,nt/W.locationSize*gt*yt,Pt)}}else if(k!==void 0){let j=k[X];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(W.location,j);break;case 3:s.vertexAttrib3fv(W.location,j);break;case 4:s.vertexAttrib4fv(W.location,j);break;default:s.vertexAttrib1fv(W.location,j)}}}}p()}function E(){C();for(let I in i){let D=i[I];for(let F in D){let P=D[F];for(let N in P){let O=P[N];for(let k in O)h(O[k].object),delete O[k];delete P[N]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let F in D){let P=D[F];for(let N in P){let O=P[N];for(let k in O)h(O[k].object),delete O[k];delete P[N]}}delete i[I.id]}function _(I){for(let D in i){let F=i[D];for(let P in F){let N=F[P];if(N[I.id]===void 0)continue;let O=N[I.id];for(let k in O)h(O[k].object),delete O[k];delete N[I.id]}}}function M(I){for(let D in i){let F=i[D],P=I.isInstancedMesh===!0?I.id:0,N=F[P];if(N!==void 0){for(let O in N){let k=N[O];for(let X in k)h(k[X].object),delete k[X];delete N[O]}delete F[P],Object.keys(F).length===0&&delete i[D]}}}function C(){R(),o=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:p}}function Px(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(_){return!(_!==rn&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ai&&_!==nn&&!M&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:b}}function Lx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Qi,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let p=r?0:i,S=p*4,v=x.clippingState||null;l.value=v,v=h(m,d,S,f);for(let E=0;E!==S;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=f+y*4,p=d.matrixWorldInverse;a.getNormalMatrix(p),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=f;S!==y;++S,v+=4)o.copy(u[S]).applyMatrix4(p,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var _o=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Jr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ie(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:As});r.uniforms.tEquirect.value=e;let o=new ht(n,r),a=e.minFilter;return e.minFilter===On&&(e.minFilter=xi),new or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},af=256,Nx=3,Bx=20,Pf=256,If=16,Dx=3,Fx=new H,Ox=new Dt,Fl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new or(1,10,null),this._boxMesh=new ht(new ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ox));let g=new or(i,n,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(af,Bh(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===hr?this._setSize(t.image.length===0?af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=lf(t,!1,!1),i=Math.log2(t)-Nx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cs||t.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ux(),this._integrationMaterial=zx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/If);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Dx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Pf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function lf(s,t,e){return new _o(s,{minFilter:On,generateMipmaps:t,type:sn,colorSpace:kr,depthBuffer:e})}function yo(s,t,e){return new pn({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ii,blending:As,depthTest:!1,depthWrite:!1})}function Ux(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function zx(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function kx(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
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
	`)}function cf(){return yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hf(){return yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Za||f===Ka)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new _o(m.height);return y.fromEquirectangularTexture(s,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Za||f===Ka,y=f===Cs||f===hr;if(m||y){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Fl(s)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let p=d.image;return m&&p&&p.height>0||y&&p&&l(p)?(i===null&&(i=new Fl(s)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Za?d.mapping=Cs:f===Ka&&(d.mapping=hr),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Gx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Fr("WebGLRenderer: "+i+" extension not supported."),n}}}function Vx(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return n[y.id]!==void 0||(y.addEventListener("dispose",a),n[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],s.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let p=y!==null?y.array.length:g.array.length/3-1,S=g.count>=65535?Zr:Yr,v=new S(Math.ceil(p/3)*6,1),E=v.array;if(y!==null){let _=y.array;x=y.version;for(let M=0,C=0;M<p;M+=3){let R=_[M+0],I=_[M+1],D=_[M+2];E[C++]=R,E[C++]=I,E[C++]=I,E[C++]=D,E[C++]=D,E[C++]=R}}else{x=g.version;for(let _=0,M=0;_<p;_+=3){let C=_+0,R=_+1,I=_+2;E[M++]=C,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=C}}v.version=x;let b=r.get(m);b&&t.remove(b),r.set(m,v)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let y=n[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Wx(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];e.update(y,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function qx(s,t,e){let i=new WeakMap,n=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*u),_=new Vr(b,v,E,u);_.type=nn,_.needsUpdate=!0;let M=S*4;for(let R=0;R<u;R++){let I=g[R],D=x[R],F=p[R],P=v*E*4*R;for(let N=0;N<I.count;N++){let O=N*M;f===!0&&(n.fromBufferAttribute(I,N),b[P+O+0]=n.x,b[P+O+1]=n.y,b[P+O+2]=n.z,b[P+O+3]=0),m===!0&&(n.fromBufferAttribute(D,N),b[P+O+4]=n.x,b[P+O+5]=n.y,b[P+O+6]=n.z,b[P+O+7]=0),y===!0&&(n.fromBufferAttribute(F,N),b[P+O+8]=n.x,b[P+O+9]=n.y,b[P+O+10]=n.z,b[P+O+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:_,size:new Kt(v,E)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Kx(s,t,e,i,n,r){let o=new Ni(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new hi;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,u),f=new ro(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,p=null,S=[],v=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(E,b)}},this.setEffects=function(E){S=E,v=S.length>0&&S[0].isRenderPass===!0;let b=o.width,_=o.height;S.length>0&&a===null&&(a=new Ni(b,_,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Ni(b,_,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Dn(b,_),r===!0&&(c.format=Un,c.type=Ps)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){let R=S[C];R.setSize&&R.setSize(b,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,b){if(g||E.toneMapping===mn&&S.length===0)return!1;if(p=b,b!==null){let _=b.width,M=b.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return v===!1&&E.setRenderTarget(o),x=E.toneMapping,E.toneMapping=mn,!0},this.hasRenderPass=function(){return v},this.end=function(E,b){E.toneMapping=x,g=!0;let _=o,M=a;for(let C=0;C<S.length;C++){let R=S[C];R.enabled!==!1&&(R.render(E,M,_,b),R.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,u.defines={},te.getTransfer(m)===ue&&(u.defines.SRGB_TRANSFER="");let C=Zx[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(p),E.render(d,f),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Lf=new _i,Nf=new Dn(1,1),Bf=new jr(1),Df=new Vr,Ff=new wa,Of=new Jr,df=[],uf=[],ff=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function pr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=df[n];if(r===void 0&&(r=new Float32Array(n),df[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ul(s,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function $x(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function t_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;mf.set(i),s.uniformMatrix2fv(this.addr,!1,mf),Ye(e,i)}}function e_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;pf.set(i),s.uniformMatrix3fv(this.addr,!1,pf),Ye(e,i)}}function i_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;ff.set(i),s.uniformMatrix4fv(this.addr,!1,ff),Ye(e,i)}}function n_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function a_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function zl(s){return s.version===0&&(s.compareFunction=Ph,s.needsUpdate=!0),s}function d_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=zl(Nf):r=Lf,e.setTexture2D(t||r,n)}function u_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ff,n)}function f_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zl(Bf):r=Of,e.setTextureCube(t||r,n)}function p_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Df,n)}function m_(s){switch(s){case 5126:return $x;case 35664:return Jx;case 35665:return jx;case 35666:return Qx;case 35674:return t_;case 35675:return e_;case 35676:return i_;case 5124:case 35670:return n_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(s,t){s.uniform1fv(this.addr,t)}function x_(s,t){let e=pr(t,this.size,2);s.uniform2fv(this.addr,e)}function __(s,t){let e=pr(t,this.size,3);s.uniform3fv(this.addr,e)}function y_(s,t){let e=pr(t,this.size,4);s.uniform4fv(this.addr,e)}function v_(s,t){let e=pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function M_(s,t){let e=pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function S_(s,t){let e=pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function b_(s,t){s.uniform1iv(this.addr,t)}function E_(s,t){s.uniform2iv(this.addr,t)}function T_(s,t){s.uniform3iv(this.addr,t)}function w_(s,t){s.uniform4iv(this.addr,t)}function A_(s,t){s.uniform1uiv(this.addr,t)}function R_(s,t){s.uniform2uiv(this.addr,t)}function C_(s,t){s.uniform3uiv(this.addr,t)}function P_(s,t){s.uniform4uiv(this.addr,t)}function I_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=zl(Nf):o=Lf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function L_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Ff,r[o])}function N_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=zl(Bf):o=Of;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function B_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Df,r[o])}function D_(s){switch(s){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return y_;case 35674:return v_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return w_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return B_}}var Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},Vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function gf(s,t){s.seq.push(t),s.map[t.id]=t}function F_(s,t,e){let i=s.name,n=i.length;for(kh.lastIndex=0;;){let r=kh.exec(i),o=kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){gf(e,c===void 0?new Gh(a,s,t):new Vh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Wh(a),gf(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);F_(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function xf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var O_=37297,U_=0;function z_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var _f=new Xt;function k_(s){te._getMatrix(_f,te.workingColorSpace,s);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+z_(s.getShaderSource(t),a)}else return r}function H_(s,t){let e=k_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[ao]:"ACESFilmic",[_h]:"AgX",[yh]:"Neutral",[xh]:"Custom"};function V_(s,t){let e=G_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new H;function W_(){te.getLuminanceCoefficients(Dl);let s=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function q_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function xo(s){return s!==""}function vf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(s){return s.replace(Z_,K_)}function K_(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xh(e)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(s){return s.replace($_,J_)}function J_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function bf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var j_={[oo]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Q_(s){return j_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[hr]:"ENVMAP_MODE_REFRACTION"};function ey(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function ny(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iy[s.combine]||"ENVMAP_BLENDING_NONE"}function sy(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ey(e),u=ny(e),d=X_(e),f=q_(r),m=n.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(y=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==mn?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=Xh(o),o=vf(o,e),o=Mf(o,e),a=Xh(a),a=vf(a,e),a=Mf(a,e),o=Sf(o),a=Sf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=x+y+o,S=x+g+a,v=xf(n,n.VERTEX_SHADER,p),E=xf(n,n.FRAGMENT_SHADER,S);n.attachShader(m,v),n.attachShader(m,E),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function b(R){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(v)||"",F=n.getShaderInfoLog(E)||"",P=I.trim(),N=D.trim(),O=F.trim(),k=!0,X=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,v,E);else{let W=yf(n,v,"vertex"),$=yf(n,E,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(N===""||O==="")&&(X=!1);X&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:N,prefix:y},fragmentShader:{log:O,prefix:g}})}n.deleteShader(v),n.deleteShader(E),_=new fr(n,m),M=Y_(n,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,O_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var ry=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yh(t),e.set(t,i)),i}},Yh=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};function oy(s){return s===hs||s===po||s===mo}function ay(s,t,e,i,n,r){let o=new Wr,a=new qh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,C,R,I,D){let F=R.fog,P=I.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||N,O),X=d[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=$!==void 0?$.length:0,nt=0;P.morphAttributes.position!==void 0&&(nt=1),P.morphAttributes.normal!==void 0&&(nt=2),P.morphAttributes.color!==void 0&&(nt=3);let Et,Z,rt,yt;if(X){let vt=xn[X];Et=vt.vertexShader,Z=vt.fragmentShader}else{Et=_.vertexShader,Z=_.fragmentShader;let vt=a.getVertexShaderStage(_),ge=a.getFragmentShaderStage(_);a.update(_,vt,ge),rt=vt.id,yt=ge.id}let Pt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,me=I.isBatchedMesh===!0,Lt=!!_.map,oe=!!_.matcap,Ht=!!k,Ut=Ht&&k.isPMREMTexture===!0,ce=!!_.aoMap,ye=!!_.lightMap,Fe=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,zi=!!_.displacementMap,Xe=!!_.emissiveMap,Ei=!!_.metalnessMap,Ti=!!_.roughnessMap,mi=_.anisotropy>0,V=_.clearcoat>0,si=_.diffuseRoughness>0,ve=_.dispersion>0,be=_.retroreflectivity>0,_t=_.iridescence>0,we=_.sheen>0,Nt=_.transmission>0,Gt=mi&&!!_.anisotropyMap,L=V&&!!_.clearcoatMap,T=V&&!!_.clearcoatNormalMap,G=V&&!!_.clearcoatRoughnessMap,st=si&&!!_.diffuseRoughnessMap,it=_t&&!!_.iridescenceMap,ct=_t&&!!_.iridescenceThicknessMap,dt=we&&!!_.sheenColorMap,Q=we&&!!_.sheenRoughnessMap,tt=!!_.specularMap,ft=!!_.specularColorMap,U=!!_.specularIntensityMap,et=Nt&&!!_.transmissionMap,J=Nt&&!!_.thicknessMap,pt=!!_.gradientMap,lt=!!_.alphaMap,ut=_.alphaTest>0,It=!!_.alphaHash,$t=!!_.extensions,ot=mn;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ot=s.toneMapping);let Bt=Ut?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Zt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:Z,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:me,batchingColor:me&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:oe,envMap:Ht,envMapMode:Ht&&k.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?Bt.length-1:null,envMapSize:Ut?Bt[0].width:null,aoMap:ce,lightMap:ye,bumpMap:Fe,normalMap:Te,displacementMap:zi,emissiveMap:Xe,normalMapObjectSpace:Te&&_.normalMapType===Gu,normalMapTangentSpace:Te&&_.normalMapType===Nl,packedNormalMap:Te&&_.normalMapType===Nl&&oy(_.normalMap.format),metalnessMap:Ei,roughnessMap:Ti,anisotropy:mi,anisotropyMap:Gt,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:si,diffuseRoughnessMap:st,dispersion:ve,retroreflection:be,iridescence:_t,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:we,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:ft,specularIntensityMap:U,transmission:Nt,transmissionMap:et,thicknessMap:J,gradientMap:pt,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:It,combine:_.combine,mapUv:Lt&&f(_.map.channel),aoMapUv:ce&&f(_.aoMap.channel),lightMapUv:ye&&f(_.lightMap.channel),bumpMapUv:Fe&&f(_.bumpMap.channel),normalMapUv:Te&&f(_.normalMap.channel),displacementMapUv:zi&&f(_.displacementMap.channel),emissiveMapUv:Xe&&f(_.emissiveMap.channel),metalnessMapUv:Ei&&f(_.metalnessMap.channel),roughnessMapUv:Ti&&f(_.roughnessMap.channel),anisotropyMapUv:Gt&&f(_.anisotropyMap.channel),clearcoatMapUv:L&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:tt&&f(_.specularMap.channel),specularColorMapUv:ft&&f(_.specularColorMap.channel),specularIntensityMapUv:U&&f(_.specularIntensityMap.channel),transmissionMapUv:et&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:lt&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||mi),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Lt||lt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:nt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:Xe&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(M,_),x(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function p(_){let M=d[_.type],C;if(M){let R=xn[M];C=sf.clone(R.uniforms)}else C=_.uniforms;return C}function S(_,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new sy(s,M,_,n),c.push(C),h.set(M,C)),C}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:p,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function ly(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function cy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ef(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,g,x){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.materialVariant=o(d),p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=g,p.group=x),t++,p}function l(d,f,m,y,g,x,p){p.reversedDepth===!0&&(g=-g);let S=a(d,f,m,y,g,x);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(d,f,m,y,g,x){let p=a(d,f,m,y,g,x);m.transmission>0?i.unshift(p):m.transparent===!0?n.unshift(p):e.unshift(p)}function h(d,f){e.length>1&&e.sort(d||cy),i.length>1&&i.sort(f||Ef),n.length>1&&n.sort(f||Ef)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function hy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Tf,s.set(i,[o])):n>=r.length?(o=new Tf,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function dy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Dt};break;case"SpotLight":e={position:new H,direction:new H,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function uy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var fy=0;function py(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function my(s){let t=new dy,e=uy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let n=new H,r=new Se,o=new Se;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,m=0,y=0,g=0,x=0,p=0,S=0,v=0,E=0,b=0,_=0,M=0,C=0,R=0;c.sort(py);for(let D=0,F=c.length;D<F;D++){let P=c[D],N=P.color,O=P.intensity,k=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===hs?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],O);R++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=X;let nt=$.getViewportCount();for(let Et=0;Et<nt;Et++)i.sunShadowMatrix[y+Et]=$.getMatrix(Et),i.sunShadowCascade[y+Et]=$._cascadeData[Et];y+=nt,m++}i.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=W,g++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(O),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[p]=W;let $=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,$.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[p]=$.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=X,_++}p++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=W,S++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=P.shadow.matrix,b++}i.point[x]=W,x++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[v]=W,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==p||I.rectAreaLength!==S||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=p,i.rectArea.length=S,i.point.length=x,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,I.sunLength=f,I.directionalLength=g,I.pointLength=x,I.spotLength=p,I.rectAreaLength=S,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=R,i.version=fy++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let v=c[p];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(x),d++}else if(v.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(x),m++}else if(v.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),f++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function wf(s){let t=new my(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gy(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new wf(s),t.set(n,[a])):r>=o.length?(a=new wf(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,yy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],vy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Af=new Se,go=new H,Hh=new H;function My(s,t,e){let i=new rs,n=new Kt,r=new Kt,o=new Ie,a=new Ba,l=new Da,c={},h=e.maxTextureSize,u={[cs]:ii,[ii]:cs,[Le]:Le},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:xy,fragmentShader:_y}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new hi;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let x=this.type;this.render=function(b,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Ya&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(As),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=x!==this.type;F&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=b.length;P<N;P++){let O=b[P],k=O.shadow;if(k===void 0){zt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let X=k.getFrameExtents();n.multiply(X),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/X.x),n.x=r.x*X.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/X.y),n.y=r.y*X.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===lr){if(O.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ni(n.x,n.y,{format:hs,type:sn,minFilter:xi,magFilter:xi,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Dn(n.x,n.y,nn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Nn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else O.isPointLight?(k.map=new _o(n.x),k.map.depthTexture=new jr(n.x,en)):(k.map=new Ni(n.x,n.y),k.map.depthTexture=new Dn(n.x,n.y,en)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Nn,this.type===oo?(k.map.depthTexture.compareFunction=W?Ch:Rh,k.map.depthTexture.minFilter=xi,k.map.depthTexture.magFilter=xi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,M);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let nt=0;nt<$;nt++){let Et=k.getCamera(nt);if(O.isPointLight){let Z=k.camera,rt=k.matrix,yt=O.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),go.setFromMatrixPosition(O.matrixWorld),Z.position.copy(go),Hh.copy(Z.position),Hh.add(yy[nt]),Z.up.copy(vy[nt]),Z.lookAt(Hh),Z.updateMatrixWorld(),rt.makeTranslation(-go.x,-go.y,-go.z),Af.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Af,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(k.map),s.clear());let Z=k.getViewport(nt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}i=k.getFrustum(nt),v(_,M,Et,O,j,this.type)}k.isPointLightShadow!==!0&&this.type===lr&&p(k,M),k.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(C,R,I)};function p(b,_){let M=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ni(n.x,n.y,{format:hs,type:sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,M,d,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,M,f,y,null)}function S(b,_,M,C){let R=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=R.uuid,F=_.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let N=P[F];N===void 0&&(N=R.clone(),P[F]=N,_.addEventListener("dispose",E)),R=N}if(R.visible=_.visible,R.wireframe=_.wireframe,C===lr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=M}return R}function v(b,_,M,C,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===lr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=t.update(b),N=b.material;if(Array.isArray(N)){let O=P.groups;for(let k=0,X=O.length;k<X;k++){let W=O[k],$=N[W.materialIndex];if($&&$.visible){let j=S(b,$,C,I);b.onBeforeShadow(s,b,_,M,P,j,W),s.renderBufferDirect(M,null,P,j,b,W),b.onAfterShadow(s,b,_,M,P,j,W)}}}else if(N.visible){let O=S(b,N,C,I);b.onBeforeShadow(s,b,_,M,P,O,null),s.renderBufferDirect(M,null,P,O,b,null),b.onAfterShadow(s,b,_,M,P,O,null)}}let F=b.children;for(let P=0,N=F.length;P<N;P++)v(F[P],_,M,C,R,I)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let C=c[M],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Sy(s,t){function e(){let U=!1,et=new Ie,J=null,pt=new Ie(0,0,0,0);return{setMask:function(lt){J!==lt&&!U&&(s.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){U=lt},setClear:function(lt,ut,It,$t,ot){ot===!0&&(lt*=$t,ut*=$t,It*=$t),et.set(lt,ut,It,$t),pt.equals(et)===!1&&(s.clearColor(lt,ut,It,$t),pt.copy(et))},reset:function(){U=!1,J=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,et=!1,J=null,pt=null,lt=null;return{setReversed:function(ut){if(et!==ut){let It=t.get("EXT_clip_control");ut?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let $t=lt;lt=null,this.setClear($t)}},getReversed:function(){return et},setTest:function(ut){ut?gt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(ut){J!==ut&&!U&&(s.depthMask(ut),J=ut)},setFunc:function(ut){if(et&&(ut=Qu[ut]),pt!==ut){switch(ut){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case xa:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case _a:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case va:s.depthFunc(s.GREATER);break;case Ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ut}},setLocked:function(ut){U=ut},setClear:function(ut){lt!==ut&&(lt=ut,et&&(ut=1-ut),s.clearDepth(ut))},reset:function(){U=!1,J=null,pt=null,lt=null,et=!1}}}function n(){let U=!1,et=null,J=null,pt=null,lt=null,ut=null,It=null,$t=null,ot=null;return{setTest:function(Bt){U||(Bt?gt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Bt){et!==Bt&&!U&&(s.stencilMask(Bt),et=Bt)},setFunc:function(Bt,Zt,vt){(J!==Bt||pt!==Zt||lt!==vt)&&(s.stencilFunc(Bt,Zt,vt),J=Bt,pt=Zt,lt=vt)},setOp:function(Bt,Zt,vt){(ut!==Bt||It!==Zt||$t!==vt)&&(s.stencilOp(Bt,Zt,vt),ut=Bt,It=Zt,$t=vt)},setLocked:function(Bt){U=Bt},setClear:function(Bt){ot!==Bt&&(s.clearStencil(Bt),ot=Bt)},reset:function(){U=!1,et=null,J=null,pt=null,lt=null,ut=null,It=null,$t=null,ot=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,g=!1,x=null,p=null,S=null,v=null,E=null,b=null,_=null,M=new Dt(0,0,0),C=0,R=!1,I=null,D=null,F=null,P=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=X>=2);let $=null,j={},nt=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),Z=new Ie().fromArray(nt),rt=new Ie().fromArray(Et);function yt(U,et,J,pt){let lt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(U,ut),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<J;It++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(et+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ut}let Pt={};Pt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(s.DEPTH_TEST),o.setFunc(Js),Fe(!1),Te(lh),gt(s.CULL_FACE),ce(As);function gt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function kt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function me(U,et){return d[U]!==et?(s.bindFramebuffer(U,et),d[U]=et,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=et),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=et),!0):!1}function Lt(U,et){let J=m,pt=!1;if(U){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let lt=U.textures;if(J.length!==lt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,It=lt.length;ut<It;ut++)J[ut]=s.COLOR_ATTACHMENT0+ut;J.length=lt.length,pt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,pt=!0);pt&&s.drawBuffers(J)}function oe(U){return y!==U?(s.useProgram(U),y=U,!0):!1}let Ht={[Rs]:s.FUNC_ADD,[Mu]:s.FUNC_SUBTRACT,[Su]:s.FUNC_REVERSE_SUBTRACT};Ht[bu]=s.MIN,Ht[Eu]=s.MAX;let Ut={[Tu]:s.ZERO,[wu]:s.ONE,[Au]:s.SRC_COLOR,[dh]:s.SRC_ALPHA,[Nu]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Cu]:s.DST_ALPHA,[Ru]:s.ONE_MINUS_SRC_COLOR,[uh]:s.ONE_MINUS_SRC_ALPHA,[Lu]:s.ONE_MINUS_DST_COLOR,[Pu]:s.ONE_MINUS_DST_ALPHA,[Bu]:s.CONSTANT_COLOR,[Du]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Ou]:s.ONE_MINUS_CONSTANT_ALPHA};function ce(U,et,J,pt,lt,ut,It,$t,ot,Bt){if(U===As){g===!0&&(kt(s.BLEND),g=!1);return}if(g===!1&&(gt(s.BLEND),g=!0),U!==vu){if(U!==x||Bt!==R){if((p!==Rs||E!==Rs)&&(s.blendEquation(s.FUNC_ADD),p=Rs,E=Rs),Bt)switch(U){case cr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yi:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",U);break}else switch(U){case cr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case yi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ch:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",U);break}S=null,v=null,b=null,_=null,M.set(0,0,0),C=0,x=U,R=Bt}return}lt=lt||et,ut=ut||J,It=It||pt,(et!==p||lt!==E)&&(s.blendEquationSeparate(Ht[et],Ht[lt]),p=et,E=lt),(J!==S||pt!==v||ut!==b||It!==_)&&(s.blendFuncSeparate(Ut[J],Ut[pt],Ut[ut],Ut[It]),S=J,v=pt,b=ut,_=It),($t.equals(M)===!1||ot!==C)&&(s.blendColor($t.r,$t.g,$t.b,ot),M.copy($t),C=ot),x=U,R=!1}function ye(U,et){U.side===Le?kt(s.CULL_FACE):gt(s.CULL_FACE);let J=U.side===ii;et&&(J=!J),Fe(J),U.blending===cr&&U.transparent===!1?ce(As):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;a.setTest(pt),pt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function Te(U){U!==_u?(gt(s.CULL_FACE),U!==D&&(U===lh?s.cullFace(s.BACK):U===yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),D=U}function zi(U){U!==F&&(k&&s.lineWidth(U),F=U)}function Xe(U,et,J){U?(gt(s.POLYGON_OFFSET_FILL),(P!==et||N!==J)&&(P=et,N=J,o.getReversed()&&(et=-et,J=-J),s.polygonOffset(et,J))):kt(s.POLYGON_OFFSET_FILL)}function Ei(U){U?gt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function Ti(U){U===void 0&&(U=s.TEXTURE0+O-1),$!==U&&(s.activeTexture(U),$=U)}function mi(U,et,J){J===void 0&&($===null?J=s.TEXTURE0+O-1:J=$);let pt=j[J];pt===void 0&&(pt={type:void 0,texture:void 0},j[J]=pt),(pt.type!==U||pt.texture!==et)&&($!==J&&(s.activeTexture(J),$=J),s.bindTexture(U,et||Pt[U]),pt.type=U,pt.texture=et)}function V(){let U=j[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function si(){try{s.compressedTexImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function ve(){try{s.compressedTexImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function be(){try{s.texSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function _t(){try{s.texSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function we(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Gt(){try{s.texStorage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function L(){try{s.texStorage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function T(){try{s.texImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function G(){try{s.texImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function st(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function it(U,et){u[U]!==et&&(s.pixelStorei(U,et),u[U]=et)}function ct(U){Z.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function dt(U){rt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Q(U,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let pt=J.get(U);pt===void 0&&(pt=s.getUniformBlockIndex(et,U.name),s.uniformBlockBinding(et,pt,pt),J.set(U,pt))}function tt(U,et,J){let lt=c.get(et).get(U);l[lt]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,lt,J),l[lt]=J)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},d={},l={},f=new WeakMap,m=[],y=null,g=!1,x=null,p=null,S=null,v=null,E=null,b=null,_=null,M=new Dt(0,0,0),C=0,R=!1,I=null,D=null,F=null,P=null,N=null,Z.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:kt,bindFramebuffer:me,drawBuffers:Lt,useProgram:oe,setBlending:ce,setMaterial:ye,setFlipSided:Fe,setCullFace:Te,setLineWidth:zi,setPolygonOffset:Xe,setScissorTest:Ei,activeTexture:Ti,bindTexture:mi,unbindTexture:V,compressedTexImage2D:si,compressedTexImage3D:ve,texImage2D:T,texImage3D:G,pixelStorei:it,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Gt,texStorage3D:L,texSubImage2D:be,texSubImage3D:_t,compressedTexSubImage2D:we,compressedTexSubImage3D:Nt,scissor:ct,viewport:dt,reset:ft}}function by(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return g?new OffscreenCanvas(L,T):Gr("canvas")}function p(L,T,G){let st=1,it=Gt(L);if((it.width>G||it.height>G)&&(st=G/Math.max(it.width,it.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ct=Math.floor(st*it.width),dt=Math.floor(st*it.height);d===void 0&&(d=x(ct,dt));let Q=T?x(ct,dt):d;return Q.width=ct,Q.height=dt,Q.getContext("2d").drawImage(L,0,0,ct,dt),zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+dt+")."),Q}else return"data"in L&&zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function S(L){return L.generateMipmaps}function v(L){s.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(L,T,G,st,it,ct=!1){if(L!==null){if(s[L]!==void 0)return s[L];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(G===s.FLOAT&&(Q=s.R32F),G===s.HALF_FLOAT&&(Q=s.R16F),G===s.UNSIGNED_BYTE&&(Q=s.R8),G===s.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),G===s.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.R8UI),G===s.UNSIGNED_SHORT&&(Q=s.R16UI),G===s.UNSIGNED_INT&&(Q=s.R32UI),G===s.BYTE&&(Q=s.R8I),G===s.SHORT&&(Q=s.R16I),G===s.INT&&(Q=s.R32I)),T===s.RG&&(G===s.FLOAT&&(Q=s.RG32F),G===s.HALF_FLOAT&&(Q=s.RG16F),G===s.UNSIGNED_BYTE&&(Q=s.RG8),G===s.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),G===s.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RG8UI),G===s.UNSIGNED_SHORT&&(Q=s.RG16UI),G===s.UNSIGNED_INT&&(Q=s.RG32UI),G===s.BYTE&&(Q=s.RG8I),G===s.SHORT&&(Q=s.RG16I),G===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),G===s.UNSIGNED_INT&&(Q=s.RGB32UI),G===s.BYTE&&(Q=s.RGB8I),G===s.SHORT&&(Q=s.RGB16I),G===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),G===s.UNSIGNED_INT&&(Q=s.RGBA32UI),G===s.BYTE&&(Q=s.RGBA8I),G===s.SHORT&&(Q=s.RGBA16I),G===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),G===s.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){let tt=ct?Hr:te.getTransfer(it);G===s.FLOAT&&(Q=s.RGBA32F),G===s.HALF_FLOAT&&(Q=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Q=tt===ue?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),G===s.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(L,T){let G;return L?T===null||T===en||T===Ps?G=s.DEPTH24_STENCIL8:T===nn?G=s.DEPTH32F_STENCIL8:T===dr&&(G=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===en||T===Ps?G=s.DEPTH_COMPONENT24:T===nn?G=s.DEPTH_COMPONENT32F:T===dr&&(G=s.DEPTH_COMPONENT16),G}function M(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==je&&L.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=new WeakRef(L);i.get(L).__ref=T,m.add(T),y.register(L,T,T)}function R(L){let T=i.get(L).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function I(L){F(L.target)}function D(L){P(L.target)}function F(L){L.removeEventListener("dispose",I),R(L),O(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function P(L){L.removeEventListener("dispose",D),R(L),X(L)}function N(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):F(T))}m.clear(),u.clear()}function O(L){let T=i.get(L);if(T.__webglInit===void 0)return;let G=L.source,st=f.get(G);if(st){let it=st[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(L),Object.keys(st).length===0&&f.delete(G)}i.remove(L)}function k(L){let T=i.get(L);s.deleteTexture(T.__webglTexture);let G=L.source,st=f.get(G);delete st[T.__cacheKey],o.memory.textures--}function X(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=L.depthTexture;if(G&&G.renderTarget===L&&F(G),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ct=0;ct<T.__webglFramebuffer[it].length;ct++)s.deleteFramebuffer(T.__webglFramebuffer[it][ct]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=L.textures;for(let it=0,ct=st.length;it<ct;it++){let dt=i.get(st[it]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(st[it])}i.remove(L)}let W=0;function $(){W=0}function j(){return W}function nt(L){W=L}function Et(){let L=W;return L>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,L}function Z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function rt(L,T){let G=i.get(L);if(L.isVideoTexture&&we(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let st=L.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(G,L,T);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function yt(L,T){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ye(G,L,T);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Pt(L,T){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ye(G,L,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function gt(L,T){let G=i.get(L);if(L.version>0&&G.__version!==L.version){Fe(G,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let kt={[dn]:s.REPEAT,[Hi]:s.CLAMP_TO_EDGE,[Sa]:s.MIRRORED_REPEAT},me={[je]:s.NEAREST,[ku]:s.NEAREST_MIPMAP_NEAREST,[lo]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[$a]:s.LINEAR_MIPMAP_NEAREST,[On]:s.LINEAR_MIPMAP_LINEAR},Lt={[Wu]:s.NEVER,[Ph]:s.ALWAYS,[Xu]:s.LESS,[Rh]:s.LEQUAL,[qu]:s.EQUAL,[Ch]:s.GEQUAL,[Yu]:s.GREATER,[Zu]:s.NOTEQUAL};function oe(L,T){if(T.type===nn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===$a||T.magFilter===lo||T.magFilter===On||T.minFilter===xi||T.minFilter===$a||T.minFilter===lo||T.minFilter===On)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,kt[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,kt[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,kt[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,me[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,me[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==lo&&T.minFilter!==On||T.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ht(L,T){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),C(T));let st=T.source,it=f.get(st);it===void 0&&(it={},f.set(st,it));let ct=Z(T);if(ct!==L.__cacheKey){it[ct]===void 0&&(it[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[ct].usedTimes++;let dt=it[L.__cacheKey];dt!==void 0&&(it[L.__cacheKey].usedTimes--,dt.usedTimes===0&&k(T)),L.__cacheKey=ct,L.__webglTexture=it[ct].texture}return G}function Ut(L,T,G){return Math.floor(Math.floor(L/G)/T)}function ce(L,T,G,st){let ct=L.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,st,T.data);else{ct.sort((U,et)=>U.start-et.start);let dt=0;for(let U=1;U<ct.length;U++){let et=ct[dt],J=ct[U],pt=et.start+et.count,lt=Ut(J.start,T.width,4),ut=Ut(et.start,T.width,4);J.start<=pt+1&&lt===ut&&Ut(J.start+J.count-1,T.width,4)===lt?et.count=Math.max(et.count,J.start+J.count-et.start):(++dt,ct[dt]=J)}ct.length=dt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let U=0,et=ct.length;U<et;U++){let J=ct[U],pt=Math.floor(J.start/4),lt=Math.ceil(J.count/4),ut=pt%T.width,It=Math.floor(pt/T.width),$t=lt,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,ut,It,$t,ot,G,st,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ye(L,T,G){let st=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=s.TEXTURE_3D);let it=Ht(L,T),ct=T.source;e.bindTexture(st,L.__webglTexture,s.TEXTURE0+G);let dt=i.get(ct);if(ct.version!==dt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=te.getPrimaries(te.workingColorSpace),Bt=T.colorSpace===zn?null:te.getPrimaries(T.colorSpace),Zt=T.colorSpace===zn||ot===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=p(T.image,!1,n.maxTextureSize);tt=Nt(T,tt);let ft=r.convert(T.format,T.colorSpace),U=r.convert(T.type),et=b(T.internalFormat,ft,U,T.normalized,T.colorSpace,T.isVideoTexture);oe(st,T);let J,pt=T.mipmaps,lt=T.isVideoTexture!==!0,ut=dt.__version===void 0||it===!0,It=ct.dataReady,$t=M(T,tt);if(T.isDepthTexture)et=_(T.format===Un,T.type),ut&&(lt?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,ft,U,null));else if(T.isDataTexture)if(pt.length>0){lt&&ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,pt[0].width,pt[0].height);for(let ot=0,Bt=pt.length;ot<Bt;ot++)J=pt[ot],lt?It&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,ft,U,J.data):e.texImage2D(s.TEXTURE_2D,ot,et,J.width,J.height,0,ft,U,J.data);T.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,tt.width,tt.height),It&&ce(T,tt,ft,U)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,ft,U,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,et,pt[0].width,pt[0].height,tt.depth);for(let ot=0,Bt=pt.length;ot<Bt;ot++)if(J=pt[ot],T.format!==rn)if(ft!==null)if(lt){if(It)if(T.layerUpdates.size>0){let Zt=zh(J.width,J.height,T.format,T.type);for(let vt of T.layerUpdates){let ge=J.data.subarray(vt*Zt/J.data.BYTES_PER_ELEMENT,(vt+1)*Zt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,vt,J.width,J.height,1,ft,ge)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,tt.depth,ft,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,et,J.width,J.height,tt.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,tt.depth,ft,U,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,et,J.width,J.height,tt.depth,0,ft,U,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(s.TEXTURE_2D,$t,et,pt[0].width,pt[0].height);for(let ot=0,Bt=pt.length;ot<Bt;ot++)J=pt[ot],T.format!==rn?ft!==null?lt?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,et,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?It&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,ft,U,J.data):e.texImage2D(s.TEXTURE_2D,ot,et,J.width,J.height,0,ft,U,J.data)}else if(T.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,et,tt.width,tt.height,tt.depth),It)if(T.layerUpdates.size>0){let ot=zh(tt.width,tt.height,T.format,T.type);for(let Bt of T.layerUpdates){let Zt=tt.data.subarray(Bt*ot/tt.data.BYTES_PER_ELEMENT,(Bt+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,tt.width,tt.height,1,ft,U,Zt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,U,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,ft,U,tt.data);else if(T.isData3DTexture)lt?(ut&&e.texStorage3D(s.TEXTURE_3D,$t,et,tt.width,tt.height,tt.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,U,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,ft,U,tt.data);else if(T.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(s.TEXTURE_2D,$t,et,tt.width,tt.height);else{let ot=tt.width,Bt=tt.height;for(let Zt=0;Zt<$t;Zt++)e.texImage2D(s.TEXTURE_2D,Zt,et,ot,Bt,0,ft,U,null),ot>>=1,Bt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),tt.parentNode!==ot){ot.appendChild(tt),u.add(T),ot.onpaint=Bt=>{let Zt=Bt.changedElements;for(let vt of u)Zt.includes(vt.image)&&(vt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let Zt=s.RGBA,vt=s.RGBA,ge=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Zt,vt,ge,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(lt&&ut){let ot=Gt(pt[0]);e.texStorage2D(s.TEXTURE_2D,$t,et,ot.width,ot.height)}for(let ot=0,Bt=pt.length;ot<Bt;ot++)J=pt[ot],lt?It&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,ft,U,J):e.texImage2D(s.TEXTURE_2D,ot,et,ft,U,J);T.generateMipmaps=!1}else if(lt){if(ut){let ot=Gt(tt);e.texStorage2D(s.TEXTURE_2D,$t,et,ot.width,ot.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,U,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,ft,U,tt);S(T)&&T.mipmapsAutoUpdate===!0&&v(st),dt.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Fe(L,T,G){if(T.image.length!==6)return;let st=Ht(L,T),it=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);let ct=i.get(it);if(it.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+G);let dt=te.getPrimaries(te.workingColorSpace),Q=T.colorSpace===zn?null:te.getPrimaries(T.colorSpace),tt=T.colorSpace===zn||dt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,et=[];for(let vt=0;vt<6;vt++)!ft&&!U?et[vt]=p(T.image[vt],!0,n.maxCubemapSize):et[vt]=U?T.image[vt].image:T.image[vt],et[vt]=Nt(T,et[vt]);let J=et[0],pt=r.convert(T.format,T.colorSpace),lt=r.convert(T.type),ut=b(T.internalFormat,pt,lt,T.normalized,T.colorSpace),It=T.isVideoTexture!==!0,$t=ct.__version===void 0||st===!0,ot=it.dataReady,Bt=M(T,J);oe(s.TEXTURE_CUBE_MAP,T);let Zt;if(T.isDepthTexture){if(ut=_(T.format===Un,T.type),$t)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,J.width,J.height,0,pt,lt,null)}else if(ft){It&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ut,J.width,J.height);for(let vt=0;vt<6;vt++){Zt=et[vt].mipmaps;for(let ge=0;ge<Zt.length;ge++){let Ke=Zt[ge];T.format!==rn?pt!==null?It?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,Ke.width,Ke.height,pt,Ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,ut,Ke.width,Ke.height,0,Ke.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,0,0,Ke.width,Ke.height,pt,lt,Ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge,ut,Ke.width,Ke.height,0,pt,lt,Ke.data)}}}else{if(Zt=T.mipmaps,It&&$t){Zt.length>0&&Bt++;let vt=Gt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(U){It?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et[vt].width,et[vt].height,pt,lt,et[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,et[vt].width,et[vt].height,0,pt,lt,et[vt].data);for(let ge=0;ge<Zt.length;ge++){let $n=Zt[ge].image[vt].image;It?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,$n.width,$n.height,pt,lt,$n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,ut,$n.width,$n.height,0,pt,lt,$n.data)}}else{It?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,lt,et[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,pt,lt,et[vt]);for(let ge=0;ge<Zt.length;ge++){let Ke=Zt[ge];It?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,0,0,pt,lt,Ke.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ge+1,ut,pt,lt,Ke.image[vt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ct.__version=it.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Te(L,T,G,st,it,ct){let dt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),tt=b(G.internalFormat,dt,Q,G.normalized,G.colorSpace),ft=i.get(T),U=i.get(G);if(U.__renderTarget=T,!ft.__hasExternalTextures){let et=Math.max(1,T.width>>ct),J=Math.max(1,T.height>>ct);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,tt,et,J,T.depth,0,dt,Q,null):e.texImage2D(it,ct,tt,et,J,0,dt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,it,U.__webglTexture,0,be(T)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,it,U.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function zi(L,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let st=T.depthTexture,it=st&&st.isDepthTexture?st.type:null,ct=_(T.stencilBuffer,it),dt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(T),ct,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(T),ct,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ct,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,L)}else{let st=T.textures;for(let it=0;it<st.length;it++){let ct=st[it],dt=r.convert(ct.format,ct.colorSpace),Q=r.convert(ct.type),tt=b(ct.internalFormat,dt,Q,ct.normalized,ct.colorSpace);_t(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(T),tt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(T),tt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,tt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(L,T,G){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let ct=st?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),st?gt(T.depthTexture,0):rt(T.depthTexture,0);let dt=it.__webglTexture,Q=be(T),tt=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=T.depthTexture.format===Un?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Nn)_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,tt,dt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,tt,dt,0);else if(T.depthTexture.format===Un)_t(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,tt,dt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ft,tt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ei(L){let T=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let st=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",it)};st.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=st}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Xe(T.__webglFramebuffer[st],L,st);else L.texture.mipmaps.length>0?Xe(T.__webglFramebuffer[0],L,0):Xe(T.__webglFramebuffer,L,0);else if(G){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=s.createRenderbuffer(),zi(T.__webglDepthbuffer[st],L,!1);else{let it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),zi(T.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ti(L,T,G){let st=i.get(L);T!==void 0&&Te(st.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ei(L)}function mi(L){let T=L.texture,G=i.get(L),st=i.get(T);L.addEventListener("dispose",D),C(L);let it=L.textures,ct=L.isWebGLCubeRenderTarget===!0,dt=it.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=T.version,o.memory.textures++),ct){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let tt=0;tt<T.mipmaps.length;tt++)G.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else G.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[Q]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Q=0,tt=it.length;Q<tt;Q++){let ft=i.get(it[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&_t(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];G.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ft=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),et=b(tt.internalFormat,ft,U,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),J=be(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,et,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),zi(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),oe(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Te(G.__webglFramebuffer[Q][tt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Te(G.__webglFramebuffer[Q],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,tt=it.length;Q<tt;Q++){let ft=it[Q],U=i.get(ft),et=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),oe(et,ft),Te(G.__webglFramebuffer,L,ft,s.COLOR_ATTACHMENT0+Q,et,0),S(ft)&&v(et)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),oe(Q,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)Te(G.__webglFramebuffer[tt],L,T,s.COLOR_ATTACHMENT0,Q,tt);else Te(G.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Q,0);S(T)?v(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ei(L)}function V(L){let T=L.textures;for(let G=0,st=T.length;G<st;G++){let it=T[G];if(S(it)&&it.mipmapsAutoUpdate===!0){let ct=E(L),dt=i.get(it).__webglTexture;e.bindTexture(ct,dt),v(ct),e.unbindTexture()}}}let si=[];function ve(L){if(L.samples>0){if(_t(L)===!1){let T=L.textures,G=L.width,st=L.height,it=s.COLOR_BUFFER_BIT,ct=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(L),Q=T.length>1;if(Q)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let U=i.get(T[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,it,s.NEAREST),l===!0&&(si.length=0,si.push(s.COLOR_ATTACHMENT0+ft),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&si.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,si))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let U=i.get(T[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function be(L){return Math.min(n.maxSamples,L.samples)}function _t(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Nt(L,T){let G=L.colorSpace,st=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==kr&&G!==zn&&(te.getTransfer(G)===ue?(st!==rn||it!==Ai)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),T}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=nt,this.setTexture2D=rt,this.setTexture2DArray=yt,this.setTexture3D=Pt,this.setTextureCube=gt,this.rebindTextures=Ti,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ei,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=_t,this.dispose=N}function Ey(s,t){function e(i,n=zn){let r,o=te.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===ja)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mh)return s.BYTE;if(i===Sh)return s.SHORT;if(i===dr)return s.UNSIGNED_SHORT;if(i===Ja)return s.INT;if(i===en)return s.UNSIGNED_INT;if(i===nn)return s.FLOAT;if(i===sn)return s.HALF_FLOAT;if(i===Th)return s.ALPHA;if(i===wh)return s.RGB;if(i===rn)return s.RGBA;if(i===Nn)return s.DEPTH_COMPONENT;if(i===Un)return s.DEPTH_STENCIL;if(i===Ah)return s.RED;if(i===tl)return s.RED_INTEGER;if(i===hs)return s.RG;if(i===el)return s.RG_INTEGER;if(i===il)return s.RGBA_INTEGER;if(i===co||i===ho||i===uo||i===fo)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===sl||i===rl||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ll||i===cl||i===hl||i===dl||i===po||i===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ll)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===Sl||i===bl||i===El||i===Tl||i===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Rl||i===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Il||i===mo||i===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pn({vertexShader:Ty,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends un{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new Zh,x={},p=e.getContextAttributes(),S=null,v=null,E=[],b=[],_=new Kt,M=null,C=null,R=new ci;R.viewport=new Ie;let I=new ci;I.viewport=new Ie;let D=[R,I],F=new qa,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=E[Z];return rt===void 0&&(rt=new ir,E[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=E[Z];return rt===void 0&&(rt=new ir,E[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=E[Z];return rt===void 0&&(rt=new ir,E[Z]=rt),rt.getHandSpace()};function O(Z){let rt=b.indexOf(Z.inputSource);if(rt===-1)return;let yt=E[rt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",X);for(let Z=0;Z<E.length;Z++){let rt=b[Z];rt!==null&&(b[Z]=null,E[Z].disconnect(rt))}P=null,N=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(S),f=null,d=null,u=null,n=null,v=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",k),n.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=p.stencil?Un:Nn,Pt=p.stencil?Ps:en);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ni(d.textureWidth,d.textureHeight,{format:rn,type:Ai,depthTexture:new Dn(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ni(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Z){for(let rt=0;rt<Z.removed.length;rt++){let yt=Z.removed[rt],Pt=b.indexOf(yt);Pt>=0&&(b[Pt]=null,E[Pt].disconnect(yt))}for(let rt=0;rt<Z.added.length;rt++){let yt=Z.added[rt],Pt=b.indexOf(yt);if(Pt===-1){for(let kt=0;kt<E.length;kt++)if(kt>=b.length){b.push(yt),Pt=kt;break}else if(b[kt]===null){b[kt]=yt,Pt=kt;break}if(Pt===-1)break}let gt=E[Pt];gt&&gt.connect(yt)}}function W(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let rt=Z.near,yt=Z.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),F.near=I.near=R.near=rt,F.far=I.far=R.far=yt,(P!==F.near||N!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,N=F.far),F.layers.mask=Z.layers.mask|6,R.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let Pt=Z.parent,gt=F.cameras;W(F,Pt);for(let kt=0;kt<gt.length;kt++)W(gt[kt],Pt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,F,Pt)};function $(Z,rt,yt){yt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return x[Z]};let j=null;function nt(Z,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Pt=!1;yt.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let Lt=0;Lt<yt.length;Lt++){let oe=yt[Lt],Ht=null;if(f!==null)Ht=f.getViewport(oe);else{let ce=u.getViewSubImage(d,oe);Ht=ce.viewport,Lt===0&&(t.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(v))}let Ut=D[Lt];Ut===void 0&&(Ut=new ci,Ut.layers.enable(Lt),Ut.viewport=new Ie,D[Lt]=Ut),Ut.matrix.fromArray(oe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(oe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Lt===0&&(F.matrix.copy(Ut.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(Ut)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Lt=u.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,n.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Lt=0;Lt<yt.length;Lt++){let oe=yt[Lt].camera;if(oe){let Ht=x[oe];Ht||(Ht=new Qr,x[oe]=Ht);let Ut=u.getCameraImage(oe);Ht.sourceTexture=Ut}}}}for(let yt=0;yt<E.length;yt++){let Pt=b[yt],gt=E[yt];Pt!==null&&gt!==void 0&&gt.update(Pt,rt,c||o)}j&&j(Z,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Et=new Rf;Et.setAnimationLoop(nt),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},Ay=new Se,Uf=new Xt;Uf.set(-1,0,0,0,1,0,0,0,1);function Ry(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Fh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function n(g,x,p,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,p,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===ii&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===ii&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let p=t.get(x),S=p.envMap,v=p.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,p,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*p,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,p){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ii&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let p=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Cy(s,t,e,i){let n={},r={};function o(p,S){let v=S.program;i.uniformBlockBinding(p,v,n[p.id])}function a(p,S){let v=n[p.id];v===void 0&&(m(p),v=l(p),n[p.id]=v,p.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(p,E);let b=t.render.frame;r[p.id]!==b&&(c(p),r[p.id]=b)}function l(p){let S=s.createBuffer(),v=p.__size,E=p.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(p){let S=n[p.id],v=p.uniforms,E=p.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,_=v.length;b<_;b++){let M=v[b];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)h(M[C],b,C,E);else h(M,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(p,S,v,E){if(d(p,S,v,E)===!0){let b=p.__offset,_=p.value;if(Array.isArray(_)){let M=0;for(let C=0;C<_.length;C++){let R=_[C],I=y(R,!0);u(R,p.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,p.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,p.__data)}}function u(p,S,v){typeof p=="number"||typeof p=="boolean"?S[v]=p:p.isMatrix3?(S[v]=p.elements[0],S[v+1]=p.elements[1],S[v+2]=p.elements[2],S[v+3]=0,S[v+4]=p.elements[3],S[v+5]=p.elements[4],S[v+6]=p.elements[5],S[v+7]=0,S[v+8]=p.elements[6],S[v+9]=p.elements[7],S[v+10]=p.elements[8],S[v+11]=0):ArrayBuffer.isView(p)?S.set(p.subarray(0,S.length-v),v):p.toArray(S,v)}function d(p,S,v,E){let b=p.value,_=S+"_"+v;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let M=E[_],C=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(C=!0);return C}return f(b,E,_)}function f(p,S,v){if(S[v]===void 0)return typeof p=="number"||typeof p=="boolean"?S[v]=p:ArrayBuffer.isView(p)?S[v]=p.slice():S[v]=p.clone(),!0;{let E=S[v];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return S[v]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function m(p){let S=p.uniforms,v=0,E=16;for(let _=0,M=S.length;_<M;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,I=C.length;R<I;R++){let D=C[R],F=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[_])||Array.isArray(D.value),N=v;for(let k=0,X=F.length;k<X;k++){let W=F[k],$=y(W,P),j=v%E,nt=j%$.boundary,Et=j+nt;v+=nt,Et!==0&&E-Et<$.storage&&(v+=E-Et),k===0&&(N=v),v+=$.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((v-N)/Float32Array.BYTES_PER_ELEMENT),D.__offset=N}}let b=v%E;return b>0&&(v+=E-b),p.__size=v,p.__cache={},this}function y(p,S){let v={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(v.boundary=4,v.storage=4):p.isVector2?(v.boundary=8,v.storage=8):p.isVector3||p.isColor?(v.boundary=16,v.storage=12):p.isVector4?(v.boundary=16,v.storage=16):p.isMatrix3?(v.boundary=16,v.storage=48):p.isMatrix4?(v.boundary=16,v.storage=64):p.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(v.boundary=16,v.storage=p.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",p),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(p){let S=p.target;S.removeEventListener("dispose",g),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function x(){for(let p in n)s.deleteBuffer(n[p]);n={},r={}}return{bind:o,update:a,dispose:x}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function Iy(){return gn===null&&(gn=new Aa(Py,16,16,hs,sn),gn.name="DFG_LUT",gn.minFilter=xi,gn.magFilter=xi,gn.wrapS=Hi,gn.wrapT=Hi,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var Ol=class{constructor(t={}){let{canvas:e=$u(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ai}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,g=new Set([il,el,tl]),x=new Set([Ai,en,dr,Ps,ja,Qa]),p=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,b=null,_=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,F=null,P=null,N=null;this._outputColorSpace=Be;let O=0,k=0,X=null,W=-1,$=null,j=new Ie,nt=new Ie,Et=null,Z=new Dt(0),rt=0,yt=e.width,Pt=e.height,gt=1,kt=null,me=null,Lt=new Ie(0,0,yt,Pt),oe=new Ie(0,0,yt,Pt),Ht=!1,Ut=new rs,ce=new Ra,ye=!1,Fe=!1,Te=new Se,zi=new H,Xe=new Ie,Ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ti=!1;function mi(){return X===null?gt:1}let V=i;function si(w,z){return e.getContext(w,z)}let ve,be,_t,we,Nt,Gt,L,T,G,st,it,ct,dt,Q,tt,ft,U,et,J,pt,lt,ut,It;try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){let z="webgl2";if(V=si(z,w),V===null)throw si(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(w){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Vt("WebGLRenderer: "+w.message),w}function $t(){ve=new Gx(V),ve.init(),lt=new Ey(V,ve),be=new Ix(V,ve,t,lt),_t=new Sy(V,ve),be.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),F=V.createFramebuffer(),P=V.createFramebuffer(),N=V.createFramebuffer(),we=new Xx(V),Nt=new ly,Gt=new by(V,ve,_t,Nt,be,lt,we),L=new Hx(R),T=new Ym(V),ut=new Cx(V,T),G=new Vx(V,T,we,ut),st=new Yx(V,G,T,ut,we),et=new qx(V,be,Gt),tt=new Lx(Nt),it=new ay(R,L,ve,be,ut,tt),ct=new Ry(R,Nt),dt=new hy,Q=new gy(ve),U=new Rx(R,L,_t,st,m,l),ft=new My(R,st,be),It=new Cy(V,we,be,_t),J=new Px(V,ve,we),pt=new Wx(V,ve,we),we.programs=it.programs,R.capabilities=be,R.extensions=ve,R.properties=Nt,R.renderLists=dt,R.shadowMap=ft,R.state=_t,R.info=we}y!==Ai&&(C=new Kx(y,e.width,e.height,a,n,r));let ot=new Kh(R,V);this.xr=ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=ve.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ve.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(w){w!==void 0&&(gt=w,this.setSize(yt,Pt,!1))},this.getSize=function(w){return w.set(yt,Pt)},this.setSize=function(w,z,K=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=w,Pt=z,e.width=Math.floor(w*gt),e.height=Math.floor(z*gt),K===!0&&(e.style.width=w+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(yt*gt,Pt*gt).floor()},this.setDrawingBufferSize=function(w,z,K){yt=w,Pt=z,gt=K,e.width=Math.floor(w*K),e.height=Math.floor(z*K),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(y===Ai){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Lt)},this.setViewport=function(w,z,K,q){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,z,K,q),_t.viewport(j.copy(Lt).multiplyScalar(mi()).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,z,K,q){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,z,K,q),_t.scissor(nt.copy(oe).multiplyScalar(mi()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){_t.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,K=!0){let q=0;if(w){let Y=!1;if(X!==null){let xt=X.texture.format;Y=g.has(xt)}if(Y){let xt=X.texture.type,wt=x.has(xt),mt=U.getClearColor(),St=U.getClearAlpha(),Ct=mt.r,Yt=mt.g,jt=mt.b;wt?(p[0]=Ct,p[1]=Yt,p[2]=jt,p[3]=St,V.clearBufferuiv(V.COLOR,0,p)):(S[0]=Ct,S[1]=Yt,S[2]=jt,S[3]=St,V.clearBufferiv(V.COLOR,0,S))}else q|=V.COLOR_BUFFER_BIT}z&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),U.dispose(),dt.dispose(),Q.dispose(),Gt.dispose(),Nt.dispose(),L.dispose(),st.dispose(),G.dispose(),ut.dispose(),It.dispose(),it.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Dd),ot.removeEventListener("sessionend",Fd),xs.stop()};function Bt(w){w.preventDefault(),Lh("WebGLRenderer: Context Lost."),I=!0}function Zt(){Lh("WebGLRenderer: Context Restored."),I=!1;let w=we.autoReset,z=ft.enabled,K=ft.autoUpdate,q=ft.needsUpdate,Y=ft.type;$t(),we.autoReset=w,ft.enabled=z,ft.autoUpdate=K,ft.needsUpdate=q,ft.type=Y}function vt(w){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let z=w.target;z.removeEventListener("dispose",ge),Ke(z)}function Ke(w){$n(w),Nt.remove(w)}function $n(w){let z=Nt.get(w).programs;z!==void 0&&(z.forEach(function(K){it.releaseProgram(K)}),w.isShaderMaterial&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,K,q,Y,xt){z===null&&(z=Ei);let wt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=Zp(w,z,K,q,Y);_t.setMaterial(q,wt);let St=K.index,Ct=1;if(q.wireframe===!0){if(St=G.getWireframeAttribute(K),St===void 0)return;Ct=2}let Yt=K.drawRange,jt=K.attributes.position,At=Yt.start*Ct,Qt=(Yt.start+Yt.count)*Ct;xt!==null&&(At=Math.max(At,xt.start*Ct),Qt=Math.min(Qt,(xt.start+xt.count)*Ct)),St!==null?(At=Math.max(At,0),Qt=Math.min(Qt,St.count)):jt!=null&&(At=Math.max(At,0),Qt=Math.min(Qt,jt.count));let ke=Qt-At;if(ke<0||ke===1/0)return;ut.setup(Y,q,mt,K,St);let Ee,Me=J;if(St!==null&&(Ee=T.get(St),Me=pt,Me.setIndex(Ee)),Y.isMesh)q.wireframe===!0?(_t.setLineWidth(q.wireframeLinewidth*mi()),Me.setMode(V.LINES)):Me.setMode(V.TRIANGLES);else if(Y.isLine){let ri=q.linewidth;ri===void 0&&(ri=1),_t.setLineWidth(ri*mi()),Y.isLineSegments?Me.setMode(V.LINES):Y.isLineLoop?Me.setMode(V.LINE_LOOP):Me.setMode(V.LINE_STRIP)}else Y.isPoints?Me.setMode(V.POINTS):Y.isSprite&&Me.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ri=Y._multiDrawStarts,Rt=Y._multiDrawCounts,gi=Y._multiDrawCount,he=St?T.get(St).bytesPerElement:1,_s=Nt.get(q).currentProgram.getUniforms();for(let oi=0;oi<gi;oi++)_s.setValue(V,"_gl_DrawID",oi),Me.render(ri[oi]/he,Rt[oi])}else if(Y.isInstancedMesh)Me.renderInstances(At,ke,Y.count);else if(K.isInstancedBufferGeometry){let ri=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,ri);Me.renderInstances(At,ke,Rt)}else Me.render(At,ke)};function Bd(w,z,K,q){D!==null&&w.isNodeMaterial&&D.setObject(q,w),ye===!0&&tt.setState(w,K,!1),w.transparent===!0&&w.side===Le&&w.forceSinglePass===!1?(w.side=ii,w.needsUpdate=!0,Pr(w,z,q),w.side=cs,w.needsUpdate=!0,Pr(w,z,q),w.side=Le):Pr(w,z,q)}this.compile=function(w,z,K=null){K===null&&(K=w),D!==null&&D.renderStart(w,z,K),b=Q.get(K),b.init(z),M.push(b),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Fe=this.localClippingEnabled,ye=tt.init(this.clippingPlanes,Fe),ye===!0&&tt.setGlobalState(this.clippingPlanes,z),D!==null&&ft.render(b.state.shadowsArray,K,z);let q=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){let mt=xt[wt];Bd(mt,K,z,Y),q.add(mt)}else Bd(xt,K,z,Y),q.add(xt)}),b=M.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(w,z,K=null){let q=this.compile(w,z,K);return new Promise(Y=>{function xt(){if(q.forEach(function(wt){let St=Nt.get(wt).currentProgram;(St===void 0||St.isReady())&&q.delete(wt)}),q.size===0){Y(w);return}setTimeout(xt,10)}ve.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Pc=null;function qp(w){Pc&&Pc(w)}function Dd(){xs.stop()}function Fd(){xs.start()}let xs=new Rf;xs.setAnimationLoop(qp),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(w){Pc=w,ot.setAnimationLoop(w),w===null?xs.stop():xs.start()},ot.addEventListener("sessionstart",Dd),ot.addEventListener("sessionend",Fd),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(w,z);let K=ot.enabled===!0&&ot.isPresenting===!0,q=C!==null&&(X===null||K)&&C.begin(R,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,z,X),b=Q.get(w,M.length),b.init(z),b.state.textureUnits=Gt.getTextureUnits(),M.push(b),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ce.setFromArrayCamera(z):Ut.setFromProjectionMatrix(Te,Gi,z.reversedDepth),Fe=this.localClippingEnabled,ye=tt.init(this.clippingPlanes,Fe),E=dt.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&Ic(wt,z,-1/0,R.sortObjects)}Ic(w,z,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(kt,me),Ti=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ti&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ye===!0&&tt.beginShadows();let Y=b.state.shadowsArray;if(ft.render(Y,w,z),ye===!0&&tt.endShadows(),(q&&C.hasRenderPass())===!1){let wt=E.opaque,mt=E.transmissive;if(b.setupLights(),z.isArrayCamera){let St=z.cameras;if(mt.length>0)for(let Ct=0,Yt=St.length;Ct<Yt;Ct++){let jt=St[Ct];Ud(wt,mt,w,jt)}Ti&&U.render(w);for(let Ct=0,Yt=St.length;Ct<Yt;Ct++){let jt=St[Ct];Od(E,w,jt,jt.viewport)}}else mt.length>0&&Ud(wt,mt,w,z),Ti&&U.render(w),Od(E,w,z)}X!==null&&k===0&&(Gt.updateMultisampleRenderTarget(X),Gt.updateRenderTargetMipmap(X)),q&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,z),ut.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(b=M[M.length-1],Gt.setTextureUnits(b.state.textureUnits),ye===!0&&tt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,D!==null&&D.renderEnd()};function Ic(w,z,K,q){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let wt=z.isArrayCamera?ce:Ut;if(!w.frustumCulled||w.intersectsFrustum(wt)){q&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Te);let mt=st.update(w),St=w.material;St.visible&&E.push(w,mt,St,K,Xe.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let wt=z.isArrayCamera?ce:Ut;if(!w.frustumCulled||w.intersectsFrustum(wt)){let mt=st.update(w),St=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Xe.copy(mt.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(Te)),Array.isArray(St)){let Ct=mt.groups;for(let Yt=0,jt=Ct.length;Yt<jt;Yt++){let At=Ct[Yt],Qt=St[At.materialIndex];Qt&&Qt.visible&&E.push(w,mt,Qt,K,Xe.z,At,z)}}else St.visible&&E.push(w,mt,St,K,Xe.z,null,z)}}}let xt=w.children;for(let wt=0,mt=xt.length;wt<mt;wt++)Ic(xt[wt],z,K,q)}function Od(w,z,K,q){let{opaque:Y,transmissive:xt,transparent:wt}=w;b.setupLightsView(K),ye===!0&&tt.setGlobalState(R.clippingPlanes,K),q&&_t.viewport(j.copy(q)),Y.length>0&&Go(Y,z,K),xt.length>0&&Go(xt,z,K),wt.length>0&&Go(wt,z,K),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ud(w,z,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let At=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Ni(1,1,{generateMipmaps:!0,type:At?sn:Ai,minFilter:On,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let xt=b.state.transmissionRenderTarget[q.id],wt=q.viewport||j;xt.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),St=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),Ti&&U.render(K);let Yt=R.toneMapping;R.toneMapping=mn;let jt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),ye===!0&&tt.setGlobalState(R.clippingPlanes,q),Go(w,K,q),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Qt=0,ke=z.length;Qt<ke;Qt++){let Ee=z[Qt],{object:Me,geometry:ri,material:Rt,group:gi}=Ee;if(Rt.side===Le&&Me.layers.test(q.layers)){let he=Rt.side;Rt.side=ii,Rt.needsUpdate=!0,zd(Me,K,q,ri,Rt,gi),Rt.side=he,Rt.needsUpdate=!0,At=!0}}At===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt))}R.setRenderTarget(mt,St,Ct),R.setClearColor(Z,rt),jt!==void 0&&(q.viewport=jt),R.toneMapping=Yt}function Go(w,z,K){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,xt=w.length;Y<xt;Y++){let wt=w[Y],{object:mt,geometry:St,group:Ct}=wt,Yt=wt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),mt.layers.test(K.layers)&&zd(mt,z,K,St,Yt,Ct)}}function zd(w,z,K,q,Y,xt){D!==null&&Y.isNodeMaterial&&D.setObject(w,Y),w.onBeforeRender(R,z,K,q,Y,xt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,z,K,q,w,xt),Y.transparent===!0&&Y.side===Le&&Y.forceSinglePass===!1?(Y.side=ii,Y.needsUpdate=!0,R.renderBufferDirect(K,z,q,Y,w,xt),Y.side=cs,Y.needsUpdate=!0,R.renderBufferDirect(K,z,q,Y,w,xt),Y.side=Le):R.renderBufferDirect(K,z,q,Y,w,xt),w.onAfterRender(R,z,K,q,Y,xt)}function kd(w){let z=0;for(let K of w)K.texture!==null&&z++;return z}function Pr(w,z,K){z.isScene!==!0&&(z=Ei);let q=Nt.get(w),Y=b.state.lights,xt=b.state.shadowsArray,wt=Y.state.version,mt=it.getParameters(w,Y.state,xt,z,K,b.state.lightProbeGridArray),St=it.getProgramCacheKey(mt),Ct=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=L.get(w.envMap||q.environment,Yt),q.envMapRotation=q.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",ge),Ct=new Map,q.programs=Ct,q.programVariants=new Map);let jt=Ct.get(St);if(jt!==void 0){if(q.currentProgram===jt&&q.lightsStateVersion===wt)return Gd(w,mt),jt}else mt.uniforms=it.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,K,mt),w.onBeforeCompile(mt,R),jt=it.acquireProgram(mt,St),Ct.set(St,jt),q.uniforms=mt.uniforms;let At=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=tt.uniform),Gd(w,mt),q.needsLights=$p(w),q.lightsStateVersion=wt,q.needsLights&&(At.ambientLightColor.value=Y.state.ambient,At.lightProbe.value=Y.state.probe,At.sunLights.value=Y.state.sun,At.sunLightShadows.value=Y.state.sunShadow,At.directionalLights.value=Y.state.directional,At.directionalLightShadows.value=Y.state.directionalShadow,At.spotLights.value=Y.state.spot,At.spotLightShadows.value=Y.state.spotShadow,At.rectAreaLights.value=Y.state.rectArea,At.ltc_1.value=Y.state.rectAreaLTC1,At.ltc_2.value=Y.state.rectAreaLTC2,At.pointLights.value=Y.state.point,At.pointLightShadows.value=Y.state.pointShadow,At.hemisphereLights.value=Y.state.hemi,At.sunShadowMatrix.value=Y.state.sunShadowMatrix,At.sunShadowCascade.value=Y.state.sunShadowCascade,At.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,At.spotLightMatrix.value=Y.state.spotLightMatrix,At.spotLightMap.value=Y.state.spotLightMap,At.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=kd(b.state.lightProbeGridArray),q.currentProgram=jt,q.uniformsList=null,jt}function Yp(w,z,K,q,Y){let xt=Nt.get(w),wt=xt.currentProgram.id+","+q+","+Y,mt=xt.programVariants.get(wt);return mt===void 0?(mt=Pr(w,z,K),xt.programVariants.set(wt,mt)):(xt.currentProgram=mt,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=Y),mt}function Hd(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Gd(w,z){let K=Nt.get(w);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Zp(w,z,K,q,Y){z.isScene!==!0&&(z=Ei),Gt.resetTextureUnits();let xt=z.fog,wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,mt=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:te.workingColorSpace,St=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ct=L.get(q.envMap||wt,St),Yt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),At=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,ke=!!K.morphAttributes.color,Ee=mn;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ee=R.toneMapping);let Me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ri=Me!==void 0?Me.length:0,Rt=Nt.get(q),gi=b.state.lights;if(ye===!0&&(Fe===!0||w!==$)){let Ne=w===$&&q.id===W;tt.setState(q,w,Ne)}let he=!1,_s=!1;q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==gi.state.version||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==Ct||q.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==Yt||Rt.vertexTangents!==jt||Rt.morphTargets!==At||Rt.morphNormals!==Qt||Rt.morphColors!==ke||Rt.morphTargetsCount!==ri||Rt.numLightProbeGrids!==kd(b.state.lightProbeGridArray)?he=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==Ee)&&(_s=!0):(he=!0,Rt.__version=q.version);let oi=Rt.currentProgram;(he===!0||_s===!0)&&(oi=_s===!0?Yp(q,z,Y,mt,Ee):Pr(q,z,Y),D&&q.isNodeMaterial&&D.onUpdateProgram(q,oi,Rt));let Vo=!1,Jn=!1,ys=!1,ae=oi.getUniforms(),ti=Rt.uniforms;if(_t.useProgram(oi.program)&&(Vo=!0,Jn=!0,ys=!0),q.id!==W&&(W=q.id,Jn=!0),Vo||$!==w){_t.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ae.setValue(V,"projectionMatrix",w.projectionMatrix),ae.setValue(V,"viewMatrix",w.matrixWorldInverse);let $e=ae.map.cameraPosition;$e!==void 0&&$e.setValue(V,zi.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&ae.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ae.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,Jn=!0,ys=!0)}if(Rt.needsLights&&(gi.state.sunShadowMap.length>0&&ae.setValue(V,"sunShadowMap",gi.state.sunShadowMap,Gt),gi.state.directionalShadowMap.length>0&&ae.setValue(V,"directionalShadowMap",gi.state.directionalShadowMap,Gt),gi.state.spotShadowMap.length>0&&ae.setValue(V,"spotShadowMap",gi.state.spotShadowMap,Gt),gi.state.pointShadowMap.length>0&&ae.setValue(V,"pointShadowMap",gi.state.pointShadowMap,Gt)),Y.isSkinnedMesh){ae.setOptional(V,Y,"bindMatrix"),ae.setOptional(V,Y,"bindMatrixInverse");let Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ae.setValue(V,"boneTexture",Ne.boneTexture,Gt))}Y.isBatchedMesh&&(ae.setOptional(V,Y,"batchingTexture"),ae.setValue(V,"batchingTexture",Y._matricesTexture,Gt),ae.setOptional(V,Y,"batchingIdTexture"),ae.setValue(V,"batchingIdTexture",Y._indirectTexture,Gt),ae.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ae.setValue(V,"batchingColorTexture",Y._colorsTexture,Gt));let Ki=K.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&et.update(Y,K,oi),(Jn||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,ae.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=Iy()),Jn){if(ae.setValue(V,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Kp(ti,ys),xt&&q.fog===!0&&ct.refreshFogUniforms(ti,xt),ct.refreshMaterialUniforms(ti,q,gt,Pt,b.state.transmissionRenderTarget[w.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ne=v,$e=0;for(let wn of b.state.lightProbeGridArray)wn.texture!==null&&(Ne.textures[$e]=wn.texture,Ne.min[$e]=wn.boundingBox.min,Ne.max[$e]=wn.boundingBox.max,Ne.resolution[$e]=wn.resolution,$e++);for(let wn in Ne)Ne[wn].length=$e;ti.probesSH.value=Ne.textures,ti.probesMin.value=Ne.min,ti.probesMax.value=Ne.max,ti.probesResolution.value=Ne.resolution}fr.upload(V,Hd(Rt),ti,Gt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fr.upload(V,Hd(Rt),ti,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ae.setValue(V,"center",Y.center),ae.setValue(V,"modelViewMatrix",Y.modelViewMatrix),ae.setValue(V,"normalMatrix",Y.normalMatrix),ae.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ne=q.uniformsGroups;for(let $e=0,wn=Ne.length;$e<wn;$e++){let Wd=Ne[$e];It.update(Wd,oi),It.bind(Wd,oi)}}return oi}function Kp(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function $p(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,z,K){let q=Nt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=z,Nt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let K=Nt.get(w);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,K=0){X=w,O=z,k=K;let q=null,Y=!1,xt=!1;if(w){let mt=Nt.get(w);if(mt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(V.FRAMEBUFFER,mt.__webglFramebuffer),j.copy(w.viewport),nt.copy(w.scissor),Et=w.scissorTest,_t.viewport(j),_t.scissor(nt),_t.setScissorTest(Et),W=-1;return}else if(mt.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Gt.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(mt.__boundDepthTexture!==Yt){if(Yt!==null&&Nt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let St=w.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Ct=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[z])?q=Ct[z][K]:q=Ct[z],Y=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?q=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?q=Ct[K]:q=Ct,j.copy(w.viewport),nt.copy(w.scissor),Et=w.scissorTest}else j.copy(Lt).multiplyScalar(gt).floor(),nt.copy(oe).multiplyScalar(gt).floor(),Et=Ht;if(K!==0&&(q=F),_t.bindFramebuffer(V.FRAMEBUFFER,q)&&_t.drawBuffers(w,q),_t.viewport(j),_t.scissor(nt),_t.setScissorTest(Et),Y){let mt=Nt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,K)}else if(xt){let mt=z;for(let St=0;St<w.textures.length;St++){let Ct=Nt.get(w.textures[St]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+St,Ct.__webglTexture,K,mt)}}else if(w!==null&&K!==0){let mt=Nt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mt.__webglTexture,K)}W=-1};function Vd(w){let z=Nt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=be.textureFormatReadable(w.format),z.__typeReadable=be.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,K,q,Y,xt,wt,mt=0){if(!(w&&w.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt],Array.isArray(St)&&(St=St[0])),St){_t.bindFramebuffer(V.FRAMEBUFFER,St);try{let Ct=w.textures[mt],Yt=Ct.format,jt=Ct.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+mt);let At=Vd(Ct);if(At.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-q&&K>=0&&K<=w.height-Y&&V.readPixels(z,K,q,Y,lt.convert(Yt),lt.convert(jt),xt)}finally{let Ct=X!==null?Nt.get(X).__webglFramebuffer:null;_t.bindFramebuffer(V.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,z,K,q,Y,xt,wt,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(St=St[wt],Array.isArray(St)&&(St=St[0])),St)if(z>=0&&z<=w.width-q&&K>=0&&K<=w.height-Y){_t.bindFramebuffer(V.FRAMEBUFFER,St);let Ct=w.textures[mt],Yt=Ct.format,jt=Ct.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+mt);let At=Vd(Ct);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.bufferData(V.PIXEL_PACK_BUFFER,xt.byteLength,V.STREAM_READ),V.readPixels(z,K,q,Y,lt.convert(Yt),lt.convert(jt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let ke=X!==null?Nt.get(X).__webglFramebuffer:null;_t.bindFramebuffer(V.FRAMEBUFFER,ke);let Ee=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ju(V,Ee,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,xt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qt),V.deleteSync(Ee),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(w.image.width*q),xt=Math.floor(w.image.height*q),wt=z!==null?z.x:0,mt=z!==null?z.y:0;Gt.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,wt,mt,Y,xt),_t.unbindTexture()},this.copyTextureToTexture=function(w,z,K=null,q=null,Y=0,xt=0){let wt,mt,St,Ct,Yt,jt,At,Qt,ke,Ee=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(K!==null)wt=K.max.x-K.min.x,mt=K.max.y-K.min.y,St=K.isBox3?K.max.z-K.min.z:1,Ct=K.min.x,Yt=K.min.y,jt=K.isBox3?K.min.z:0;else{let ae=Math.pow(2,-Y);wt=Math.floor(Ee.width*ae),mt=Math.floor(Ee.height*ae),w.isDataArrayTexture?St=Ee.depth:w.isData3DTexture?St=Math.floor(Ee.depth*ae):St=1,Ct=0,Yt=0,jt=0}q!==null?(At=q.x,Qt=q.y,ke=q.z):(At=0,Qt=0,ke=0);let Me=lt.convert(z.format),ri=lt.convert(z.type),Rt;z.isData3DTexture?(Gt.setTexture3D(z,0),Rt=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Gt.setTexture2DArray(z,0),Rt=V.TEXTURE_2D_ARRAY):(Gt.setTexture2D(z,0),Rt=V.TEXTURE_2D),_t.activeTexture(V.TEXTURE0),_t.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),_t.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_t.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let gi=_t.getParameter(V.UNPACK_ROW_LENGTH),he=_t.getParameter(V.UNPACK_IMAGE_HEIGHT),_s=_t.getParameter(V.UNPACK_SKIP_PIXELS),oi=_t.getParameter(V.UNPACK_SKIP_ROWS),Vo=_t.getParameter(V.UNPACK_SKIP_IMAGES);_t.pixelStorei(V.UNPACK_ROW_LENGTH,Ee.width),_t.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee.height),_t.pixelStorei(V.UNPACK_SKIP_PIXELS,Ct),_t.pixelStorei(V.UNPACK_SKIP_ROWS,Yt),_t.pixelStorei(V.UNPACK_SKIP_IMAGES,jt);let Jn=w.isDataArrayTexture||w.isData3DTexture,ys=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let ae=Nt.get(w),ti=Nt.get(z),Ki=Nt.get(ae.__renderTarget),Ne=Nt.get(ti.__renderTarget);_t.bindFramebuffer(V.READ_FRAMEBUFFER,Ki.__webglFramebuffer),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<St;$e++)Jn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,Y,jt+$e),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(z).__webglTexture,xt,ke+$e)),V.blitFramebuffer(Ct,Yt,Ct+wt,Yt+mt,At,Qt,At+wt,Qt+mt,V.DEPTH_BUFFER_BIT,V.NEAREST);_t.bindFramebuffer(V.READ_FRAMEBUFFER,null),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Nt.has(w)){let ae=Nt.get(w),ti=Nt.get(z);_t.bindFramebuffer(V.READ_FRAMEBUFFER,P),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let Ki=0;Ki<St;Ki++)Jn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.__webglTexture,Y,jt+Ki):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ae.__webglTexture,Y),ys?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ti.__webglTexture,xt,ke+Ki):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ti.__webglTexture,xt),Y!==0?V.blitFramebuffer(Ct,Yt,Ct+wt,Yt+mt,At,Qt,At+wt,Qt+mt,V.COLOR_BUFFER_BIT,V.NEAREST):ys?V.copyTexSubImage3D(Rt,xt,At,Qt,ke+Ki,Ct,Yt,wt,mt):V.copyTexSubImage2D(Rt,xt,At,Qt,Ct,Yt,wt,mt);_t.bindFramebuffer(V.READ_FRAMEBUFFER,null),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ys?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Rt,xt,At,Qt,ke,wt,mt,St,Me,ri,Ee.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,xt,At,Qt,ke,wt,mt,St,Me,Ee.data):V.texSubImage3D(Rt,xt,At,Qt,ke,wt,mt,St,Me,ri,Ee):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,xt,At,Qt,wt,mt,Me,ri,Ee.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,xt,At,Qt,Ee.width,Ee.height,Me,Ee.data):V.texSubImage2D(V.TEXTURE_2D,xt,At,Qt,wt,mt,Me,ri,Ee);_t.pixelStorei(V.UNPACK_ROW_LENGTH,gi),_t.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he),_t.pixelStorei(V.UNPACK_SKIP_PIXELS,_s),_t.pixelStorei(V.UNPACK_SKIP_ROWS,oi),_t.pixelStorei(V.UNPACK_SKIP_IMAGES,Vo),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Rt),_t.unbindTexture()},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),_t.unbindTexture()},this.resetState=function(){O=0,k=0,X=null,_t.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var kl=class{constructor({fixedDt:t=1/60,onFixedUpdate:e,onRender:i}){this.fixedDt=t,this.onFixedUpdate=e,this.onRender=i,this.running=!1,this.rafId=null,this.lastTime=0,this.accumulator=0,this.timeScale=1,this.fps=60,this.frameCount=0,this.fpsTimer=0,this.ticksThisFrame=0}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now(),this.accumulator=0;let t=e=>{if(!this.running)return;this.rafId=requestAnimationFrame(t);let i=Math.min((e-this.lastTime)/1e3,.05);this.lastTime=e,this.frameCount+=1,this.fpsTimer+=i,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCount/this.fpsTimer),this.frameCount=0,this.fpsTimer=0);let n=i*this.timeScale;this.accumulator+=n;let r=0,o=4;for(;this.accumulator>=this.fixedDt&&r<o;)this.onFixedUpdate(this.fixedDt,i),this.accumulator-=this.fixedDt,r+=1;this.ticksThisFrame=r;let a=this.accumulator/this.fixedDt;this.onRender(i,a)};this.rafId=requestAnimationFrame(t)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}};var mr=["ANGLE_CURL","ARC_DRAW","HOOK_FLICK","IMPACT_STRIKE"],Vi={active:"#e0f2fe",MARSEILLE_TURN:"#facc15",PHANTOM_DRIBBLE:"#e879f9",SHOOT_STRAIGHT:"#22d3ee",SHOOT_CURL:"#fb923c",CUT:"#34d399",TAP_TOUCH:"#34d399",NONE:"#cbd5e1"},Ly={PURE:"#fde047",CLEAN:"#22d3ee",MISHIT:"#f97316",WHIFF:"#fb7185"},Mo={cx:195,cy:650,r:64},Jh=140,kf=560,jh=780,Ny=16,By=20,Dy=24,Fy=190;function re(s,t,e){return Math.max(t,Math.min(e,s))}function Hf(s){return{cx:Number.isFinite(s?.cx)?s.cx:Mo.cx,cy:Number.isFinite(s?.cy)?s.cy:Mo.cy,r:Math.max(24,Number.isFinite(s?.r)?s.r:Mo.r)}}function Oy(s,t){let{cx:e,cy:i}=t,n=1/0,r=s[0].x,o=s[0].y,a=0,l=0,c=0;for(let h=0;h<s.length-1;h++){let u=s[h],d=s[h+1],f=d.x-u.x,m=d.y-u.y,y=f*f+m*m,g=y>0?re(((e-u.x)*f+(i-u.y)*m)/y,0,1):0,x=u.x+f*g,p=u.y+m*g,S=Math.hypot(x-e,p-i);S<n&&(n=S,r=x,o=p,a=h,l=g,c=g<=.5?h:h+1)}return{dMin:n,hitX:r,hitY:o,hitSegIdx:a,hitS:l,impactIdx:c}}function Uy(s,t,e,i,n=14){let{cx:r,cy:o,r:a}=t,l=[0];for(let f=1;f<s.length;f++)l.push(l[f-1]+Math.hypot(s[f].x-s[f-1].x,s[f].y-s[f-1].y));let c=l[l.length-1],h=[];if(c<=1e-6)for(let f=0;f<n;f++)h.push({x:(s[0].x-r)/a,y:(s[0].y-o)/a});else{let f=0;for(let m=0;m<n;m++){let y=c*m/(n-1);for(;f<s.length-2&&l[f+1]<y;)f++;let g=l[f],x=l[f+1]-g,p=x>0?re((y-g)/x,0,1):0,S=s[f].x+(s[f+1].x-s[f].x)*p,v=s[f].y+(s[f+1].y-s[f].y)*p;h.push({x:(S-r)/a,y:(v-o)/a})}}let u=0,d=1/0;for(let f=0;f<h.length;f++){let m=Math.hypot(h[f].x-e,h[f].y+i);m<d&&(d=m,u=f)}return{swingPoints:h,impactSampleIdx:u}}function $h(s){return s?s.type==="MARSEILLE_TURN"?Vi.MARSEILLE_TURN:s.type==="PHANTOM_DRIBBLE"?Vi.PHANTOM_DRIBBLE:s.type==="TAP_TOUCH"?s.direction===0?"#38bdf8":Vi.TAP_TOUCH:s.type==="CUT"?Vi.CUT:s.type==="SHOOT"?s.shotStyle==="IMPACT_STRIKE"&&s.contactGrade?Ly[s.contactGrade]||Vi.SHOOT_STRAIGHT:s.curve===0?Vi.SHOOT_STRAIGHT:Vi.SHOOT_CURL:Vi.NONE:Vi.NONE}function zy(s){let t=[],e=s[0].x,i=s[0].x,n=0;for(let r=1;r<s.length;r++){let o=s[r].x;if(n===0){let a=o-e;Math.abs(a)>=6&&(n=a>0?1:-1,i=o)}else n>0?o>=i?i=o:i-o>=6&&(t.push(i-e),e=i,i=o,n=-1):o<=i?i=o:o-i>=6&&(t.push(i-e),e=i,i=o,n=1)}return n!==0&&t.push(i-e),t}function Qh(s,t,e,i){let n=e*e+i*i,r=0;if(n>0)for(let o=1;o<s.length-1;o++){let a=s[o],l=re(((a.x-t.x)*e+(a.y-t.y)*i)/n,0,1),c=t.x+e*l,h=a.x-c;Math.abs(h)>Math.abs(r)&&(r=h)}return r}function ky(s,t=null,e=0){let i=Hf(t),{cx:n,cy:r,r:o}=i,l=(Array.isArray(s)&&s.length>0?s:[{x:n,y:r,t:0}]).map((G,st)=>({x:Number.isFinite(G?.x)?G.x:n,y:Number.isFinite(G?.y)?G.y:r,t:Number.isFinite(G?.t)?G.t:st*16}));l.length===1&&l.push({x:l[0].x,y:l[0].y,t:l[0].t+16});let{hitX:c,hitY:h,hitSegIdx:u,impactIdx:d}=Oy(l,i),f=(c-n)/o,m=(r-h)/o,y=Math.hypot(l[0].x-n,l[0].y-r),g=m;if(y<=.92*o&&Math.abs(l[0].x-n)<=.65*o){let G=(r-l[0].y)/o;if(G<=-.55||G>=.45){let st=l[l.length-1].x-l[0].x,it=l[l.length-1].y-l[0].y,dt=Math.abs(it)>Math.abs(st)*1.1?.65:.55;g=re(m*(1-dt)+G*dt,-1.2,1.2)}}let x=Math.hypot(f,g),p=Math.max(0,Number.isFinite(e)?e:0),S=0;for(let G=1;G<l.length;G++)if(Math.hypot(l[G].x-l[0].x,l[G].y-l[0].y)>14){S=G;break}let v=Math.max(0,d-2),E=Math.min(l.length-1,d+2);for(;Math.hypot(l[E].x-l[v].x,l[E].y-l[v].y)<18&&(v>0||E<l.length-1);)v>0&&v--,Math.hypot(l[E].x-l[v].x,l[E].y-l[v].y)<18&&E<l.length-1&&E++;let b=S>0&&(p>=80||l[S].t-l[0].t>90),_=v;if(b&&S<l.length-1)for(_=Math.max(v,S),E<=_&&(E=Math.min(l.length-1,_+1));E<l.length-1&&Math.hypot(l[E].x-l[_].x,l[E].y-l[_].y)<18;)E++;else for(;_<S&&_<E-1&&l[_+1].t-l[_].t>100;){let G=Math.max(1,l[_+1].t-l[_].t)/1e3;if(Math.hypot(l[_+1].x-l[_].x,l[_+1].y-l[_].y)/G<150)_++;else break}let M=Math.max(1,l[E].t-l[_].t);b&&_===0&&(M=Math.max(16,M-p));let C=M/1e3,R=(l[E].x-l[_].x)/C,I=(l[E].y-l[_].y)/C,D=Math.hypot(R,I),F=Math.atan2(R,Math.max(25,-I)),P=0,N=0;for(let G=S;G<=l.length-2;G++){let st=Math.max(0,l[G+1].t-l[G].t),it=Math.hypot(l[G+1].x-l[G].x,l[G+1].y-l[G].y);(st>0?it/(st/1e3):1/0)<150?(N+=st,N>P&&(P=N)):N=0}let O=l[l.length-1],k=0;if(u+1<l.length){k+=Math.hypot(l[u+1].x-c,l[u+1].y-h);for(let G=u+1;G<l.length-1;G++)k+=Math.hypot(l[G+1].x-l[G].x,l[G+1].y-l[G].y)}let X=Math.max(0,O.t-l[d].t),W=X>0?k/(X/1e3):0,$=Math.atan2(O.x-c,Math.max(15,h-O.y)),j=re(k/(1.35*o),0,1),nt=re(W/Math.max(220,D),0,1.15),Et=P<=60?0:re((P-60)/170,0,.65),Z=re((j*.58+re(nt,0,1)*.42)*(1-Et),0,1),{swingPoints:rt,impactSampleIdx:yt}=Uy(l,i,f,g,14);if(x>1.38||D<180&&k<18)return{type:"SHOOT",shotStyle:"IMPACT_STRIKE",contactGrade:"WHIFF",speed:5.5,loft:1.3,curve:0,aimOffset:re(f*.45,-.8,.8),impact:{u:f,v:g,radial:x,quality:0,holdMs:Math.round(p),impactSpeedPxS:Math.round(D),midDwellMs:Math.round(P),followThrough:0,loftDeg:13,spinRpm:0,speedKmh:20,swingPoints:rt,impactSampleIdx:yt}};let Pt=x<=1.02?Math.sqrt(Math.max(.36,1-.45*x*x)):re(.68-(x-1.02)*1.15,.28,.68),gt=re((p-Jh)/kf,0,1),kt=re((D-280)/1150,.15,1),me=re((20.5+kt*8+gt*7.5)*Pt*(.66+.34*Z),8.5,36),Lt=l[0],oe=O.x-Lt.x,Ht=O.y-Lt.y,Ut=Math.atan2(oe,Math.max(30,-Ht)),ce=Qh(l,Lt,oe,Ht),ye=Math.abs(ce)<10?0:re(-ce/58,-1,1),Fe=re($-F,-1,1),Te=Math.abs(Fe)<.12?0:re(Fe*.72,-.85,.85),zi=(Lt.x-n)/o,Ei=Math.abs(ce)<12&&Math.abs(Fe)<.14&&Math.abs(zi)<.3&&Math.abs(Ut)>.16?.15:1,Ti=-f*.92*Ei,mi=ye*.75+Te*.35+Ti,V=Math.abs(mi)<.12?0:re(mi,-1.25,1.25),si=p>jh,ve=re(5.2-g*4.4+(si?3.2:0)-(P>145?1.4:0),1.4,10.8),be=Ut-ye*.12,_t=re(be/.56+(P>155?f>=0?.28:-.28:0),-1.15,1.15),we=Math.round(re(Pt*(.52+.48*Z)*(si?.72:1)*re(.45+.55*kt,.45,1)*100,5,100)),Nt="CLEAN";x>1.02||P>155||D<420||p>860||we<52?Nt="MISHIT":x<=.72&&D>=780&&Z>=.55&&P<=75&&p<=jh&&we>=78&&(Nt="PURE"),Nt==="MISHIT"&&(we=Math.min(we,58));let Gt=Math.round(me*3.6),L=Math.round(Math.atan2(ve,me)*180/Math.PI),T=Math.round(V*1650);return{type:"SHOOT",shotStyle:"IMPACT_STRIKE",contactGrade:Nt,speed:me,loft:ve,curve:V,aimOffset:_t,impact:{u:f,v:g,radial:x,quality:we,holdMs:Math.round(p),impactSpeedPxS:Math.round(D),midDwellMs:Math.round(P),followThrough:Z,loftDeg:L,spinRpm:T,speedKmh:Gt,overcharged:si,swingPoints:rt,impactSampleIdx:yt}}}function zf(s,t=null,e=0,i={}){if(!Array.isArray(s)||s.length===0)return null;if(i?.allowTap===!0){let _=s[0],M=s[s.length-1],C=Math.hypot(M.x-_.x,M.y-_.y),R=0;for(let D=1;D<s.length;D++)R+=Math.hypot(s[D].x-s[D-1].x,s[D].y-s[D-1].y);let I=s.length>=2&&Number.isFinite(_.t)&&Number.isFinite(M.t)&&M.t>=_.t?M.t-_.t:Math.max(0,Number.isFinite(i?.holdMs)?i.holdMs:0);if(C<=By&&R<=Dy&&I<=Fy){let D=Number.isFinite(i?.ballBounds?.cx)?i.ballBounds.cx:Number.isFinite(i?.viewportWidth)&&i.viewportWidth>0?i.viewportWidth*.5:Mo.cx,F=Number.isFinite(i?.ballBounds?.r)?i.ballBounds.r:Mo.r,P=re(F*.72,46,72);return{type:"TAP_TOUCH",direction:M.x<D-P?-1:M.x>D+P?1:0,x:M.x,y:M.y}}}if(s.length<2)return null;let n=mr.includes(i?.shotStyle)?i.shotStyle:"ANGLE_CURL",r=s[0],o=s[s.length-1],a=o.x-r.x,l=o.y-r.y,c=Math.hypot(a,l),h=r.x,u=r.x,d=r.y,f=r.y,m=0;for(let _=1;_<s.length;_++){let M=s[_],C=s[_-1];M.x<h&&(h=M.x),M.x>u&&(u=M.x),M.y<d&&(d=M.y),M.y>f&&(f=M.y),m+=Math.hypot(M.x-C.x,M.y-C.y)}let y=u-h,g=f-d,x=(h+u)*.5,p=(d+f)*.5;if(s.length>=8&&m>=120&&y>0&&g>0){let _=y/g,M=Math.max(y,g);if(_>=.38&&_<=2.6&&c<=.78*M){let C=0,R=null;for(let I=0;I<s.length;I++){let D=s[I].x-x,F=s[I].y-p;if(Math.hypot(D,F)<4)continue;let P=Math.atan2(F,D);if(R!==null){let N=P-R;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;C+=N}R=P}if(Math.abs(C)>=3.8)return{type:"MARSEILLE_TURN",spinDir:C>=0?1:-1}}}let S=l<=-60,v=n==="IMPACT_STRIKE"?Hf(i?.ballBounds):null,E=!!(v&&l<=-68&&Math.abs(l)>=Math.abs(a)*.8&&o.y<=v.cy-.3*v.r);if(!S&&!E&&y>=60&&y>=g*1.45&&Math.abs(l)<=y*.65){let _=zy(s).filter(M=>Math.abs(M)>=26);for(let M=0;M<_.length-1;M++)if(_[M]*_[M+1]<0)return{type:"PHANTOM_DRIBBLE",firstDir:_[M]>=0?1:-1}}let b=Math.abs(a)>=38&&Math.abs(a)>Math.abs(l)*1.15&&!E;if(b){let _=a>0?1:-1;if(t&&typeof t.time=="number"&&e-t.time>=0&&e-t.time<=420&&_===-t.direction)return{type:"PHANTOM_DRIBBLE",firstDir:t.direction}}if(n==="IMPACT_STRIKE"){if(E)return ky(s,i?.ballBounds??null,i?.holdMs??0)}else if(n==="ARC_DRAW"){if(l<=-55&&Math.abs(l)>=Math.abs(a)*.45){let M=re(a/Math.max(100,Math.abs(l)),-1.15,1.15)*.92,C=Math.abs(M)<.08?0:re(M,-1,1),R=Qh(s,r,a,l);return{type:"SHOOT",curve:Math.abs(R)<12?0:re(-R/48,-1,1),aimOffset:C,shotStyle:n}}}else if(n==="HOOK_FLICK"){let _=Math.max(1,Math.min(s.length-2,Math.floor(s.length*.55))),M=s[_],C=M.y-r.y,R=M.x-r.x;if(l<=-50&&(Math.abs(l)>=Math.abs(a)*.42||C<=-35&&Math.abs(C)>=Math.abs(R)*.6)){let D=Math.atan2(M.x-r.x,Math.max(20,r.y-M.y)),P=Math.atan2(o.x-M.x,Math.max(12,M.y-o.y))-D,N=Math.abs(P)<.16?0:re(P/.65,-1,1),O=Math.abs(D)<.1?0:re(D/.65,-1,1);return{type:"SHOOT",curve:N,aimOffset:O,shotStyle:n}}}else if(l<=-55&&Math.abs(l)>=Math.abs(a)*.5){let _=re(a/Math.max(100,Math.abs(l)),-1.15,1.15),M=Qh(s,r,a,l),C=_*.85+re(M/70,-1,1)*.45;return{type:"SHOOT",curve:Math.abs(C)<.16?0:re(C,-1,1),aimOffset:0,shotStyle:n}}if(b){let M=Number.isFinite(r.t)&&Number.isFinite(o.t)&&o.t>r.t?Math.max(40,o.t-r.t):160,C=re((Math.abs(a)-38)/150,.35,1.35),R=Math.abs(a)/(M/1e3),I=re((R-320)/1400,-.1,.25),D=re(C*.88+I+.08,.35,1.35),F=D>=.92;return{type:"CUT",direction:a>0?1:-1,touchStrength:D,isHeavyTouch:F}}return null}var Hl=class{constructor(t,e,i={}){this.canvasEl=t||null,this.onGesture=typeof e=="function"?e:()=>{},this.options={enableKeyboard:i.enableKeyboard!==!1,fadeDurationMs:i.fadeDurationMs??.28*1e3},this.enabled=!0,this.allowTap=i.allowTap!==!1,this.shotStyle=mr.includes(i.shotStyle)?i.shotStyle:"ANGLE_CURL",this.points=[],this.trails=[],this.ripples=[],this._lastCut=null,this._lastTap=null,this._activePointerId=null,this._ballBounds=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1,this._width=0,this._height=0,this._dpr=1,this._ctx=this.canvasEl&&typeof this.canvasEl.getContext=="function"?this.canvasEl.getContext("2d"):null,this._onPointerDown=n=>this._handlePointerDown(n),this._onPointerMove=n=>this._handlePointerMove(n),this._onPointerUp=n=>this._handlePointerUp(n),this._onPointerCancel=n=>this._handlePointerCancel(n),this._onKeyDown=n=>this._handleKeyDown(n),this.canvasEl&&typeof this.canvasEl.addEventListener=="function"&&(this.canvasEl.addEventListener("pointerdown",this._onPointerDown),this.canvasEl.addEventListener("pointermove",this._onPointerMove),this.canvasEl.addEventListener("pointerup",this._onPointerUp),this.canvasEl.addEventListener("pointercancel",this._onPointerCancel),this.resize()),this.options.enableKeyboard&&typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("keydown",this._onKeyDown)}_nowMs(){return typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now()}_getCanvasPoint(t){let e=this.canvasEl&&typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():{left:0,top:0};return{x:t.clientX-e.left,y:t.clientY-e.top,t:this._nowMs()}}_pushTrail(t,e){!t||t.length<2||this.trails.push({points:t.slice(),color:e,age:0,duration:Math.max(.05,this.options.fadeDurationMs/1e3)})}_pushRipple(t,e,i,n){this.ripples.push({x:t,y:e,direction:i,color:n,age:0,duration:.28})}_handlePointerDown(t){if(!this.enabled||this._activePointerId!==null)return;this._activePointerId=t.pointerId;try{this.canvasEl?.setPointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t);this._holdStartMs=e.t,this._frozenHoldMs=0,this._dragStartedMoving=!1,this.points=[e]}_handlePointerMove(t){if(!this.enabled||t.pointerId!==this._activePointerId)return;let e=this._getCanvasPoint(t);if(!this._dragStartedMoving&&this.points.length>=1){let n=this.points[0];Math.hypot(e.x-n.x,e.y-n.y)>Ny&&(this._dragStartedMoving=!0,this._frozenHoldMs=Math.max(0,e.t-(this._holdStartMs??e.t)))}let i=this.points[this.points.length-1];(!i||Math.hypot(e.x-i.x,e.y-i.y)>=2)&&this.points.push(e)}_handlePointerUp(t){if(t.pointerId!==this._activePointerId)return;try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}let e=this._getCanvasPoint(t),i=this.points[this.points.length-1];(!i||e.x!==i.x||e.y!==i.y)&&this.points.push(e);let n=e.t,r=this._dragStartedMoving?this._frozenHoldMs:Math.max(0,n-(this._holdStartMs??n)),o=this.points;if(this.points=[],this._activePointerId=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1,!this.enabled)return;let a=zf(o,this._lastCut,n,{shotStyle:this.shotStyle,ballBounds:this._ballBounds,holdMs:r,allowTap:this.allowTap,viewportWidth:this._width});if(a?.type==="TAP_TOUCH"){this._lastTap&&n-this._lastTap.time>=0&&n-this._lastTap.time<=380&&(a.direction!==0&&this._lastTap.direction!==0&&a.direction===-this._lastTap.direction?a.rapidSwitch=!0:a.direction===0&&this._lastTap.direction===0&&(a.rapidForward=!0)),this._lastTap={direction:a.direction,time:n},this._lastCut=null,this._pushRipple(a.x,a.y,a.direction,$h(a)),this.onGesture(a);return}this._lastTap=null,this._pushTrail(o,$h(a)),a&&(a.type==="CUT"?this._lastCut={direction:a.direction,time:n}:this._lastCut=null,this.onGesture(a))}_handlePointerCancel(t){if(t.pointerId===this._activePointerId){try{this.canvasEl?.releasePointerCapture?.(t.pointerId)}catch{}this._pushTrail(this.points,Vi.NONE),this.points=[],this._activePointerId=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1}}_handleKeyDown(t){if(!this.enabled||t.repeat)return;let e=t.target;if(e&&(e.isContentEditable||e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;let i=null;switch(t.code){case"KeyA":case"ArrowLeft":i={type:"CUT",direction:-1};break;case"KeyD":case"ArrowRight":i={type:"CUT",direction:1};break;case"KeyO":i={type:"MARSEILLE_TURN",spinDir:1};break;case"KeyF":i={type:"PHANTOM_DRIBBLE",firstDir:1};break;case"KeyW":case"ArrowUp":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:0,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyQ":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:-.78,aimOffset:0,shotStyle:this.shotStyle};break;case"KeyE":i=this.shotStyle==="IMPACT_STRIKE"?{type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle,speed:27.5,loft:5.6,contactGrade:"CLEAN",impact:null}:{type:"SHOOT",curve:.78,aimOffset:0,shotStyle:this.shotStyle};break;default:return}(t.code==="ArrowLeft"||t.code==="ArrowRight"||t.code==="ArrowUp")&&t.preventDefault?.(),this.onGesture(i)}setEnabled(t){this.enabled=!!t,this.enabled||(this.points=[],this._activePointerId=null,this._lastCut=null,this._lastTap=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1)}setAllowTap(t){this.allowTap=!!t,this.allowTap||(this._lastTap=null)}setBallScreenBounds(t){if(!t){this._ballBounds=null;return}Number.isFinite(t.cx)&&Number.isFinite(t.cy)&&Number.isFinite(t.r)&&t.r>0&&(this._ballBounds={cx:t.cx,cy:t.cy,r:t.r})}getChargeState(t=this._nowMs()){let e=this._activePointerId!==null&&this._holdStartMs!==null,i=e?Math.max(0,this._dragStartedMoving?this._frozenHoldMs:t-this._holdStartMs):0,n=e&&this.enabled&&this.shotStyle==="IMPACT_STRIKE"&&!this._dragStartedMoving&&i>=Jh,r=re((i-Jh)/kf,0,1),o=i>jh;return{isCharging:n,holdMs:i,chargeRatio:r,overcharged:o}}setShotStyle(t){return mr.includes(t)&&(this.shotStyle=t),this.shotStyle}getShotStyle(){return this.shotStyle}resize(){if(!this.canvasEl)return;let t=typeof this.canvasEl.getBoundingClientRect=="function"?this.canvasEl.getBoundingClientRect():null,e=t&&t.width>0?t.width:this.canvasEl.clientWidth||(typeof window<"u"?window.innerWidth:0),i=t&&t.height>0?t.height:this.canvasEl.clientHeight||(typeof window<"u"?window.innerHeight:0),n=re(typeof window<"u"&&window.devicePixelRatio||1,1,2);this._width=e,this._height=i,this._dpr=n,e>0&&i>0&&(this.canvasEl.width=Math.round(e*n),this.canvasEl.height=Math.round(i*n),this._ctx?.setTransform?.(n,0,0,n,0,0))}_drawSmoothStroke(t,e,i,n,r){if(!e||e.length<2)return;let o=()=>{t.beginPath(),t.moveTo(e[0].x,e[0].y);for(let l=1;l<e.length-1;l++){let c=(e[l].x+e[l+1].x)*.5,h=(e[l].y+e[l+1].y)*.5;t.quadraticCurveTo(e[l].x,e[l].y,c,h)}let a=e[e.length-1];t.lineTo(a.x,a.y)};t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=n*.85,t.strokeStyle=i,t.shadowColor=i,t.shadowBlur=18,t.lineWidth=r*1.65,o(),t.stroke(),t.globalAlpha=n,t.strokeStyle="#ffffff",t.shadowBlur=6,t.lineWidth=Math.max(1.5,r*.52),o(),t.stroke(),t.restore()}_drawImpactReticle(t,e){let{cx:i,cy:n,r}=this._ballBounds;t.save(),t.beginPath(),t.setLineDash([6,6]),t.arc(i,n,r,0,Math.PI*2),t.strokeStyle="rgba(226, 232, 240, 0.34)",t.lineWidth=1.5,t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(i,n,r*.45,0,Math.PI*2),t.strokeStyle="rgba(56, 189, 248, 0.28)",t.lineWidth=1.25,t.stroke(),t.fillStyle="rgba(248, 250, 252, 0.48)";let o=[[i,n,2],[i-r*.2,n,1.3],[i+r*.2,n,1.3],[i,n-r*.2,1.3],[i,n+r*.2,1.3]];for(let[l,c,h]of o)t.beginPath(),t.arc(l,c,h,0,Math.PI*2),t.fill();let a=this.getChargeState(e);if(a.isCharging){let l=r+8,c=-Math.PI*.5,h=c+Math.max(.06,a.chargeRatio)*Math.PI*2,u="#34d399",d=14;if(a.overcharged){let f=.5+.5*Math.sin(e*.025);u=f>.5?"#ef4444":"#fb7185",d=14+f*14}else a.chargeRatio>=.55&&(u="#fde047",d=18);t.beginPath(),t.arc(i,n,l,0,Math.PI*2),t.strokeStyle="rgba(15, 23, 42, 0.35)",t.lineWidth=4.5,t.stroke(),t.beginPath(),t.arc(i,n,l,c,h),t.lineCap="round",t.strokeStyle=u,t.shadowColor=u,t.shadowBlur=d,t.lineWidth=4.5,t.stroke()}t.restore()}renderTrail(t=0){let e=this._ctx;if(!e)return;let i=Math.max(0,Number.isFinite(t)?t:0);e.clearRect(0,0,this._width,this._height),this.enabled&&this.shotStyle==="IMPACT_STRIKE"&&this._ballBounds&&this._drawImpactReticle(e,this._nowMs());let n=[];for(let l=0;l<this.trails.length;l++){let c=this.trails[l];if(c.age+=i,c.age<c.duration){let h=1-c.age/c.duration,u=Math.pow(h,1.5);this._drawSmoothStroke(e,c.points,c.color,u,2+5*h),n.push(c)}}this.trails=n;let r=[];for(let l=0;l<this.ripples.length;l++){let c=this.ripples[l];if(c.age+=i,c.age<c.duration){let h=c.age/c.duration,u=12+h*34;e.save(),e.globalAlpha=(1-h)*.85,e.strokeStyle=c.color,e.lineWidth=Math.max(1.5,3.4*(1-h)),e.beginPath(),e.arc(c.x,c.y,u,0,Math.PI*2),e.stroke();let d=6+h*4;e.beginPath(),c.direction<0?(e.moveTo(c.x+d*.4,c.y-d),e.lineTo(c.x-d*.6,c.y),e.lineTo(c.x+d*.4,c.y+d)):c.direction>0?(e.moveTo(c.x-d*.4,c.y-d),e.lineTo(c.x+d*.6,c.y),e.lineTo(c.x-d*.4,c.y+d)):(e.moveTo(c.x-d,c.y+d*.4),e.lineTo(c.x,c.y-d*.6),e.lineTo(c.x+d,c.y+d*.4)),e.stroke(),e.restore(),r.push(c)}}this.ripples=r;let o=Vi.active,a=!1;if(this.points.length>=2){let l=this._nowMs(),c=this._dragStartedMoving?this._frozenHoldMs:Math.max(0,l-(this._holdStartMs??l)),h=zf(this.points,this._lastCut,l,{shotStyle:this.shotStyle,ballBounds:this._ballBounds,holdMs:c,allowTap:!1,viewportWidth:this._width});o=h?$h(h):Vi.active,a=h?.type==="SHOOT",this._drawSmoothStroke(e,this.points,o,.95,a?7:6)}if(this.points.length>=1){let l=this.points[this.points.length-1];e.save(),e.fillStyle="#ffffff",e.shadowColor=o,e.shadowBlur=a?20:16,e.beginPath(),e.arc(l.x,l.y,a?7:5,0,Math.PI*2),e.fill(),e.restore()}}destroy(){this.canvasEl&&typeof this.canvasEl.removeEventListener=="function"&&(this.canvasEl.removeEventListener("pointerdown",this._onPointerDown),this.canvasEl.removeEventListener("pointermove",this._onPointerMove),this.canvasEl.removeEventListener("pointerup",this._onPointerUp),this.canvasEl.removeEventListener("pointercancel",this._onPointerCancel)),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("keydown",this._onKeyDown),this._ctx&&this._ctx.clearRect(0,0,this._width,this._height),this.points=[],this.trails=[],this.ripples=[],this._activePointerId=null,this._lastCut=null,this._lastTap=null,this._holdStartMs=null,this._frozenHoldMs=0,this._dragStartedMoving=!1}};var Gf=[523.25,587.33,659.25,783.99,880,1046.5],Gl=class{constructor(){this.ctx=null,this.muted=!1}unlock(){if(!(typeof window>"u")){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t}catch{this.ctx=null}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}toggleMute(){return this.muted=!this.muted,this.muted}haptic(t=20){if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate(t)}catch{}}_ready(){return this.muted?!1:(this.unlock(),!!this.ctx)}_createNoiseBuffer(t){let e=this.ctx.sampleRate,i=Math.max(1,Math.floor(e*t)),n=this.ctx.createBuffer(1,i,e),r=n.getChannelData(0);for(let o=0;o<i;o++)r[o]=Math.random()*2-1;return n}playKick(t=.6){if(!this._ready())return;let e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle";let r=135+t*78;i.frequency.setValueAtTime(r,e),i.frequency.exponentialRampToValueAtTime(42,e+.11),n.gain.setValueAtTime(.28+t*.24,e),n.gain.exponentialRampToValueAtTime(.001,e+.13),i.connect(n),n.connect(this.ctx.destination),i.start(e),i.stop(e+.14);let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.06);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400+t*600,e),a.Q.setValueAtTime(1.1,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.11+t*.08,e),l.gain.exponentialRampToValueAtTime(.001,e+.055),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(e)}playPostHit(){if(!this._ready())return;let t=this.ctx.currentTime;[420,695,1180,1740].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=i===0?"triangle":"sine",n.frequency.setValueAtTime(e,t),r.gain.setValueAtTime(.18/(i+1),t),r.gain.exponentialRampToValueAtTime(.001,t+(i===0?.5:.42)),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.52)})}playTackle(){if(!this._ready())return;let t=this.ctx.currentTime,e=this._createNoiseBuffer(.16),i=e.getChannelData(0);for(let a=0;a<i.length;a++)i[a]*=1-a/i.length;let n=this.ctx.createBufferSource();n.buffer=e;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(950,t),r.frequency.exponentialRampToValueAtTime(320,t+.15);let o=this.ctx.createGain();o.gain.setValueAtTime(.24,t),o.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t)}playWhistle(t="kickoff"){if(!this._ready())return;let e=this.ctx.currentTime,i=t==="fulltime"?[[0,.16],[.22,.16],[.44,.42]]:[[0,.24]];for(let[n,r]of i){let o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(2750,e+n),a.frequency.setValueAtTime(34,e+n),l.gain.setValueAtTime(95,e+n),a.connect(l),l.connect(o.frequency),c.gain.setValueAtTime(.001,e+n),c.gain.linearRampToValueAtTime(.11,e+n+.02),c.gain.setValueAtTime(.11,e+n+r-.03),c.gain.exponentialRampToValueAtTime(.001,e+n+r),o.connect(c),c.connect(this.ctx.destination),o.start(e+n),a.start(e+n),o.stop(e+n+r+.02),a.stop(e+n+r+.02)}}playGoalCheer(){if(!this._ready())return;let t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((o,a)=>{let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="triangle";let h=t+a*.055;l.frequency.setValueAtTime(o,h),c.gain.setValueAtTime(.001,h),c.gain.linearRampToValueAtTime(.12,h+.04),c.gain.exponentialRampToValueAtTime(.001,h+.78),l.connect(c),c.connect(this.ctx.destination),l.start(h),l.stop(h+.8)});let i=this.ctx.createBufferSource();i.buffer=this._createNoiseBuffer(1.1);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(720,t),n.frequency.exponentialRampToValueAtTime(1180,t+.35),n.frequency.exponentialRampToValueAtTime(520,t+1.08),n.Q.setValueAtTime(.7,t);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.14,t+.14),r.gain.exponentialRampToValueAtTime(.001,t+1.08),i.connect(n),n.connect(r),r.connect(this.ctx.destination),i.start(t)}playComboChime(t=1){if(!this._ready())return;let e=this.ctx.currentTime,i=Math.max(0,Math.min(Gf.length-1,Math.floor(t)-1)),n=Gf[i],r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,e),o.type="triangle",o.frequency.setValueAtTime(n*2,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.06,e),l.gain.exponentialRampToValueAtTime(.001,e+.12),a.gain.setValueAtTime(.001,e),a.gain.linearRampToValueAtTime(.18,e+.012),a.gain.exponentialRampToValueAtTime(.001,e+.34),r.connect(a),o.connect(l),l.connect(a),a.connect(this.ctx.destination),r.start(e),o.start(e),r.stop(e+.36),o.stop(e+.15)}playWhoosh(t="CUT"){if(!this._ready())return;let e=this.ctx.currentTime,i=String(t).toUpperCase(),n=i.includes("MARSEILLE")?.24:i.includes("PHANTOM")?.19:.14,r=i.includes("PHANTOM")?1650:i.includes("MARSEILLE")?760:1200,o=i.includes("MARSEILLE")?2100:380,a=this.ctx.createBufferSource();a.buffer=this._createNoiseBuffer(n);let l=this.ctx.createBiquadFilter();l.type="bandpass",l.Q.setValueAtTime(i.includes("MARSEILLE")?2.2:1.5,e),l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(o,e+n);let c=this.ctx.createGain();c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(i.includes("CUT")?.16:.21,e+n*.3),c.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(l),l.connect(c),c.connect(this.ctx.destination),a.start(e)}playBlock(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(118,t),e.frequency.exponentialRampToValueAtTime(38,t+.14),i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.17)}playSave(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this._createNoiseBuffer(.09);let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1850,t),i.Q.setValueAtTime(1.2,t);let n=this.ctx.createGain();n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.085),e.connect(i),i.connect(n),n.connect(this.ctx.destination),e.start(t);let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(210,t),r.frequency.exponentialRampToValueAtTime(75,t+.08),o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.09),r.connect(o),o.connect(this.ctx.destination),r.start(t),r.stop(t+.1)}playZoneStart(){if(!this._ready())return;let t=this.ctx.currentTime;[261.63,392,523.25].forEach((e,i)=>{let n=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),o=this.ctx.createGain();n.type=i===0?"sawtooth":"triangle",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*2,t+.48),r.type="lowpass",r.frequency.setValueAtTime(600,t),r.frequency.exponentialRampToValueAtTime(3800,t+.45),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(i===0?.09:.075,t+.12),o.gain.exponentialRampToValueAtTime(.001,t+.56),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t),n.stop(t+.58)})}playPureStrike(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(148,t),e.frequency.exponentialRampToValueAtTime(34,t+.19),i.gain.setValueAtTime(.42,t),i.gain.exponentialRampToValueAtTime(.001,t+.21),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.22);let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(64,t+.11),r.gain.setValueAtTime(.28,t),r.gain.exponentialRampToValueAtTime(.001,t+.12),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.13),[760,1520].forEach((c,h)=>{let u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type=h===0?"triangle":"sine",u.frequency.setValueAtTime(c,t),u.frequency.exponentialRampToValueAtTime(c*.42,t+.065),d.gain.setValueAtTime(h===0?.14:.085,t),d.gain.exponentialRampToValueAtTime(.001,t+.075),u.connect(d),d.connect(this.ctx.destination),u.start(t),u.stop(t+.08)});let o=this.ctx.createBufferSource();o.buffer=this._createNoiseBuffer(.065);let a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(2400,t),a.Q.setValueAtTime(1.1,t);let l=this.ctx.createGain();l.gain.setValueAtTime(.26,t),l.gain.exponentialRampToValueAtTime(.001,t+.06),o.connect(a),a.connect(l),l.connect(this.ctx.destination),o.start(t)}playMishit(){if(!this._ready())return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(104,t),e.frequency.exponentialRampToValueAtTime(42,t+.11),i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(i),i.connect(this.ctx.destination),e.start(t),e.stop(t+.13);let n=this.ctx.createBufferSource();n.buffer=this._createNoiseBuffer(.11);let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(520,t),r.frequency.exponentialRampToValueAtTime(230,t+.1),r.Q.setValueAtTime(.9,t);let o=this.ctx.createGain();o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.105),n.connect(r),r.connect(o),o.connect(this.ctx.destination),n.start(t)}playWhiff(){if(!this._ready())return;let t=this.ctx.currentTime,e=.24,i=this.ctx.createBufferSource();i.buffer=this._createNoiseBuffer(e);let n=this.ctx.createBiquadFilter();n.type="bandpass",n.Q.setValueAtTime(2,t),n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(1380,t+e*.44),n.frequency.exponentialRampToValueAtTime(240,t+e);let r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.22,t+e*.42),r.gain.exponentialRampToValueAtTime(.001,t+e),i.connect(n),n.connect(r),r.connect(this.ctx.destination),i.start(t)}playBallTap(t=!1){if(!this._ready())return;let e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(t?240:210,e),i.frequency.exponentialRampToValueAtTime(92,e+.055),n.gain.setValueAtTime(.2,e),n.gain.exponentialRampToValueAtTime(.001,e+.06),i.connect(n),n.connect(this.ctx.destination),i.start(e),i.stop(e+.065);let r=this.ctx.createBufferSource();r.buffer=this._createNoiseBuffer(.03);let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1600,e),o.Q.setValueAtTime(1.4,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.11,e),a.gain.exponentialRampToValueAtTime(.001,e+.03),r.connect(o),o.connect(a),a.connect(this.ctx.destination),r.start(e)}};var us=class s{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new A);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new A);let i=this.elements,n=t.x,r=t.y,o=t.z;return e.x=i[0]*n+i[1]*r+i[2]*o,e.y=i[3]*n+i[4]*r+i[5]*o,e.z=i[6]*n+i[7]*r+i[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new s);let i=this.elements,n=t.elements,r=e.elements,o=i[0],a=i[1],l=i[2],c=i[3],h=i[4],u=i[5],d=i[6],f=i[7],m=i[8],y=n[0],g=n[1],x=n[2],p=n[3],S=n[4],v=n[5],E=n[6],b=n[7],_=n[8];return r[0]=o*y+a*p+l*E,r[1]=o*g+a*S+l*b,r[2]=o*x+a*v+l*_,r[3]=c*y+h*p+u*E,r[4]=c*g+h*S+u*b,r[5]=c*x+h*v+u*_,r[6]=d*y+f*p+m*E,r[7]=d*g+f*S+m*b,r[8]=d*x+f*v+m*_,e}scale(t,e){e===void 0&&(e=new s);let i=this.elements,n=e.elements;for(let r=0;r!==3;r++)n[3*r+0]=t.x*i[3*r+0],n[3*r+1]=t.y*i[3*r+1],n[3*r+2]=t.z*i[3*r+2];return e}solve(t,e){e===void 0&&(e=new A);let i=3,n=4,r=[],o,a;for(o=0;o<i*n;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+n*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,u=4,d;do{if(o=c-l,r[o+n*o]===0){for(a=o+1;a<c;a++)if(r[o+n*a]!==0){h=u;do d=u-h,r[d+n*o]+=r[d+n*a];while(--h);break}}if(r[o+n*o]!==0)for(a=o+1;a<c;a++){let f=r[o+n*a]/r[o+n*o];h=u;do d=u-h,r[d+n*a]=d<=o?0:r[d+n*a]-r[d+n*o]*f;while(--h)}}while(--l);if(e.z=r[2*n+3]/r[2*n+2],e.y=(r[1*n+3]-r[1*n+2]*e.z)/r[1*n+1],e.x=(r[0*n+3]-r[0*n+2]*e.z-r[0*n+1]*e.y)/r[0*n+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,i){if(i===void 0)return this.elements[e+3*t];this.elements[e+3*t]=i}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let i=0;i<9;i++)t+=this.elements[i]+",";return t}reverse(t){t===void 0&&(t=new s);let e=3,i=6,n=Hy,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)n[r+i*o]=this.elements[r+3*o];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,l=a,c,h=i,u;do{if(r=l-a,n[r+i*r]===0){for(o=r+1;o<l;o++)if(n[r+i*o]!==0){c=h;do u=h-c,n[u+i*r]+=n[u+i*o];while(--c);break}}if(n[r+i*r]!==0)for(o=r+1;o<l;o++){let d=n[r+i*o]/n[r+i*r];c=h;do u=h-c,n[u+i*o]=u<=r?0:n[u+i*o]-n[u+i*r]*d;while(--c)}}while(--a);r=2;do{o=r-1;do{let d=n[r+i*o]/n[r+i*r];c=i;do u=i-c,n[u+i*o]=n[u+i*o]-n[u+i*r]*d;while(--c)}while(o--)}while(--r);r=2;do{let d=1/n[r+i*r];c=i;do u=i-c,n[u+i*r]=n[u+i*r]*d;while(--c)}while(r--);r=2;do{o=2;do{if(u=n[e+o+i*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,u)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,i=t.y,n=t.z,r=t.w,o=e+e,a=i+i,l=n+n,c=e*o,h=e*a,u=e*l,d=i*a,f=i*l,m=n*l,y=r*o,g=r*a,x=r*l,p=this.elements;return p[0]=1-(d+m),p[1]=h-x,p[2]=u+g,p[3]=h+x,p[4]=1-(c+m),p[5]=f-y,p[6]=u-g,p[7]=f+y,p[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new s);let e=this.elements,i=t.elements,n;return i[0]=e[0],i[4]=e[4],i[8]=e[8],n=e[1],i[1]=e[3],i[3]=n,n=e[2],i[2]=e[6],i[6]=n,n=e[5],i[5]=e[7],i[7]=n,t}},Hy=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],A=class s{constructor(t,e,i){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),this.x=t,this.y=e,this.z=i}cross(t,e){e===void 0&&(e=new s);let i=t.x,n=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*n,e.y=l*i-o*r,e.z=o*n-a*i,e}set(t,e,i){return this.x=t,this.y=e,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new s(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new s(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new us([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,i=this.z,n=Math.sqrt(t*t+e*e+i*i);if(n>0){let r=1/n;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return n}unit(t){t===void 0&&(t=new s);let e=this.x,i=this.y,n=this.z,r=Math.sqrt(e*e+i*i+n*n);return r>0?(r=1/r,t.x=e*r,t.y=i*r,t.z=n*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,i=this.z;return Math.sqrt(t*t+e*e+i*i)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-i)*(o-i)+(a-n)*(a-n))}distanceSquared(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-i)*(o-i)+(a-n)*(a-n)}scale(t,e){e===void 0&&(e=new s);let i=this.x,n=this.y,r=this.z;return e.x=t*i,e.y=t*n,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new s),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,i){return i===void 0&&(i=new s),i.x=this.x+t*e.x,i.y=this.y+t*e.y,i.z=this.z+t*e.z,i}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let i=this.length();if(i>0){let n=Gy,r=1/i;n.set(this.x*r,this.y*r,this.z*r);let o=Vy;Math.abs(n.x)<.9?(o.set(1,0,0),n.cross(o,t)):(o.set(0,1,0),n.cross(o,t)),n.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,i){let n=this.x,r=this.y,o=this.z;i.x=n+(t.x-n)*e,i.y=r+(t.y-r)*e,i.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Vf),Vf.almostEquals(t,e)}clone(){return new s(this.x,this.y,this.z)}};A.ZERO=new A(0,0,0);A.UNIT_X=new A(1,0,0);A.UNIT_Y=new A(0,1,0);A.UNIT_Z=new A(0,0,1);var Gy=new A,Vy=new A,Vf=new A,Fi=class s{constructor(t){t===void 0&&(t={}),this.lowerBound=new A,this.upperBound=new A,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,i,n){let r=this.lowerBound,o=this.upperBound,a=i;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Wf),c=Wf),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),n&&(r.x-=n,r.y-=n,r.z-=n,o.x+=n,o.y+=n,o.z+=n),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new s().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,i=this.upperBound,n=t.lowerBound,r=t.upperBound,o=n.x<=i.x&&i.x<=r.x||e.x<=r.x&&r.x<=i.x,a=n.y<=i.y&&i.y<=r.y||e.y<=r.y&&r.y<=i.y,l=n.z<=i.z&&i.z<=r.z||e.z<=r.z&&r.z<=i.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,i=this.upperBound,n=t.lowerBound,r=t.upperBound;return e.x<=n.x&&i.x>=r.x&&e.y<=n.y&&i.y>=r.y&&e.z<=n.z&&i.z>=r.z}getCorners(t,e,i,n,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let i=Xf,n=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],u=i[7];this.getCorners(n,r,o,a,l,c,h,u);for(let d=0;d!==8;d++){let f=i[d];t.pointToLocal(f,f)}return e.setFromPoints(i)}toWorldFrame(t,e){let i=Xf,n=i[0],r=i[1],o=i[2],a=i[3],l=i[4],c=i[5],h=i[6],u=i[7];this.getCorners(n,r,o,a,l,c,h,u);for(let d=0;d!==8;d++){let f=i[d];t.pointToWorld(f,f)}return e.setFromPoints(i)}overlapsRay(t){let{direction:e,from:i}=t,n=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*r,h=(this.upperBound.y-i.y)*r,u=(this.lowerBound.z-i.z)*o,d=(this.upperBound.z-i.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(m<0||f>m)}},Wf=new A,Xf=[new A,new A,new A,new A,new A,new A,new A,new A],Zl=class{constructor(){this.matrix=[]}get(t,e){let{index:i}=t,{index:n}=e;if(n>i){let r=n;n=i,i=r}return this.matrix[(i*(i+1)>>1)+n-1]}set(t,e,i){let{index:n}=t,{index:r}=e;if(r>n){let o=r;r=n,n=o}this.matrix[(n*(n+1)>>1)+r-1]=i?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Kl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;return i[t]===void 0&&(i[t]=[]),i[t].includes(e)||i[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return!!(i[t]!==void 0&&i[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let i=this._listeners;if(i[t]===void 0)return this;let n=i[t].indexOf(e);return n!==-1&&i[t].splice(n,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let i=this._listeners[t.type];if(i!==void 0){t.target=this;for(let n=0,r=i.length;n<r;n++)i[n].call(this,t)}return this}},vi=class s{constructor(t,e,i,n){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=t,this.y=e,this.z=i,this.w=n}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let i=Math.sin(e*.5);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new A),this.normalize();let e=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/i,t.y=this.y/i,t.z=this.z/i),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let i=Wy,n=Xy;t.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{let i=t.cross(e);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new s);let i=this.x,n=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=i*h+o*a+n*c-r*l,e.y=n*h+o*l+r*a-i*c,e.z=r*h+o*c+i*l-n*a,e.w=o*h-i*a-n*l-r*c,e}inverse(t){t===void 0&&(t=new s);let e=this.x,i=this.y,n=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+i*i+n*n+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new s),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new A);let i=t.x,n=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*r-l*n,u=c*n+l*i-o*r,d=c*r+o*n-a*i,f=-o*i-a*n-l*r;return e.x=h*c+f*-o+u*-l-d*-a,e.y=u*c+f*-a+d*-o-h*-l,e.z=d*c+f*-l+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let i,n,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(i=2*Math.atan2(o,c),n=Math.PI/2,r=0),h<-.499&&(i=-2*Math.atan2(o,c),n=-Math.PI/2,r=0),i===void 0){let u=o*o,d=a*a,f=l*l;i=Math.atan2(2*a*c-2*o*l,1-2*d-2*f),n=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=i,t.z=n,t.x=r}setFromEuler(t,e,i,n){n===void 0&&(n="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(i/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):n==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):n==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):n==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):n==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):n==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(t,e,i){i===void 0&&(i=new s);let n=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,u=t.w,d,f,m,y,g;return f=n*l+r*c+o*h+a*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),m=Math.sin(d),y=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(y=1-e,g=e),i.x=y*n+g*l,i.y=y*r+g*c,i.z=y*o+g*h,i.w=y*a+g*u,i}integrate(t,e,i,n){n===void 0&&(n=new s);let r=t.x*i.x,o=t.y*i.y,a=t.z*i.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return n.x+=d*(r*u+o*h-a*c),n.y+=d*(o*u+a*l-r*h),n.z+=d*(a*u+r*c-o*l),n.w+=d*(-r*l-o*c-a*h),n}},Wy=new A,Xy=new A,qy={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Tt=class s{constructor(t){t===void 0&&(t={}),this.id=s.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Tt.idCounter=0;Tt.types=qy;var fe=class s{constructor(t){t===void 0&&(t={}),this.position=new A,this.quaternion=new vi,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return s.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return s.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,i,n){return n===void 0&&(n=new A),i.vsub(t,n),e.conjugate(qf),qf.vmult(n,n),n}static pointToWorldFrame(t,e,i,n){return n===void 0&&(n=new A),e.vmult(i,n),n.vadd(t,n),n}static vectorToWorldFrame(t,e,i){return i===void 0&&(i=new A),t.vmult(e,i),i}static vectorToLocalFrame(t,e,i,n){return n===void 0&&(n=new A),e.w*=-1,e.vmult(i,n),e.w*=-1,n}},qf=new vi,$l=class s extends Tt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:i=[],normals:n=[],axes:r,boundingSphereRadius:o}=t;super({type:Tt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,i=this.uniqueEdges;i.length=0;let n=new A;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],n),n.normalize();let h=!1;for(let u=0;u!==i.length;u++)if(i[u].almostEquals(n)||i[u].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let n=0;n<this.faces[t].length;n++)if(!this.vertices[this.faces[t][n]])throw new Error(`Vertex ${this.faces[t][n]} not found!`);let e=this.faceNormals[t]||new A;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let i=this.vertices[this.faces[t][0]];if(e.dot(i)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[t].length;n++)console.warn(`.vertices[${this.faces[t][n]}] = Vec3(${this.vertices[this.faces[t][n]].toString()})`)}}}getFaceNormal(t,e){let i=this.faces[t],n=this.vertices[i[0]],r=this.vertices[i[1]],o=this.vertices[i[2]];s.computeNormal(n,r,o,e)}static computeNormal(t,e,i,n){let r=new A,o=new A;e.vsub(t,o),i.vsub(e,r),r.cross(o,n),n.isZero()||n.normalize()}clipAgainstHull(t,e,i,n,r,o,a,l,c){let h=new A,u=-1,d=-Number.MAX_VALUE;for(let m=0;m<i.faces.length;m++){h.copy(i.faceNormals[m]),r.vmult(h,h);let y=h.dot(o);y>d&&(d=y,u=m)}let f=[];for(let m=0;m<i.faces[u].length;m++){let y=i.vertices[i.faces[u][m]],g=new A;g.copy(y),r.vmult(g,g),n.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,i,n,r,o,a,l){let c=new A,h=new A,u=new A,d=new A,f=new A,m=new A,y=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let x=0;x!==g.uniqueAxes.length;x++){i.vmult(g.uniqueAxes[x],c);let p=g.testSepAxis(c,t,e,i,n,r);if(p===!1)return!1;p<y&&(y=p,o.copy(c))}else{let x=a?a.length:g.faces.length;for(let p=0;p<x;p++){let S=a?a[p]:p;c.copy(g.faceNormals[S]),i.vmult(c,c);let v=g.testSepAxis(c,t,e,i,n,r);if(v===!1)return!1;v<y&&(y=v,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){r.vmult(t.uniqueAxes[x],h);let p=g.testSepAxis(h,t,e,i,n,r);if(p===!1)return!1;p<y&&(y=p,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let p=0;p<x;p++){let S=l?l[p]:p;h.copy(t.faceNormals[S]),r.vmult(h,h);let v=g.testSepAxis(h,t,e,i,n,r);if(v===!1)return!1;v<y&&(y=v,o.copy(h))}}for(let x=0;x!==g.uniqueEdges.length;x++){i.vmult(g.uniqueEdges[x],d);for(let p=0;p!==t.uniqueEdges.length;p++)if(r.vmult(t.uniqueEdges[p],f),d.cross(f,m),!m.almostZero()){m.normalize();let S=g.testSepAxis(m,t,e,i,n,r);if(S===!1)return!1;S<y&&(y=S,o.copy(m))}}return n.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,i,n,r,o){let a=this;s.project(a,t,i,n,td),s.project(e,t,r,o,ed);let l=td[0],c=td[1],h=ed[0],u=ed[1];if(l<u||h<c)return!1;let d=l-u,f=h-c;return d<f?d:f}calculateLocalInertia(t,e){let i=new A,n=new A;this.computeLocalAABB(n,i);let r=i.x-n.x,o=i.y-n.y,a=i.z-n.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],i=this.faceNormals[t],n=this.vertices[e[0]];return-i.dot(n)}clipFaceAgainstHull(t,e,i,n,r,o,a){let l=new A,c=new A,h=new A,u=new A,d=new A,f=new A,m=new A,y=new A,g=this,x=[],p=n,S=x,v=-1,E=Number.MAX_VALUE;for(let R=0;R<g.faces.length;R++){l.copy(g.faceNormals[R]),i.vmult(l,l);let I=l.dot(t);I<E&&(E=I,v=R)}if(v<0)return;let b=g.faces[v];b.connectedFaces=[];for(let R=0;R<g.faces.length;R++)for(let I=0;I<g.faces[R].length;I++)b.indexOf(g.faces[R][I])!==-1&&R!==v&&b.connectedFaces.indexOf(R)===-1&&b.connectedFaces.push(R);let _=b.length;for(let R=0;R<_;R++){let I=g.vertices[b[R]],D=g.vertices[b[(R+1)%_]];I.vsub(D,c),h.copy(c),i.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[v]),i.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(I),i.vmult(f,f),e.vadd(f,f);let F=b.connectedFaces[R];m.copy(this.faceNormals[F]);let P=this.getPlaneConstantOfFace(F);y.copy(m),i.vmult(y,y);let N=P-y.dot(e);for(this.clipFaceAgainstPlane(p,S,y,N);p.length;)p.shift();for(;S.length;)p.push(S.shift())}m.copy(this.faceNormals[v]);let M=this.getPlaneConstantOfFace(v);y.copy(m),i.vmult(y,y);let C=M-y.dot(e);for(let R=0;R<p.length;R++){let I=y.dot(p[R])+C;if(I<=r&&(console.log(`clamped: depth=${I} to minDist=${r}`),I=r),I<=o){let D=p[R];if(I<=1e-6){let F={point:D,normal:y,depth:I};a.push(F)}}}}clipFaceAgainstPlane(t,e,i,n){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=i.dot(l)+n;for(let h=0;h<a;h++){if(c=t[h],o=i.dot(c)+n,r<0)if(o<0){let u=new A;u.copy(c),e.push(u)}else{let u=new A;l.lerp(c,r/(r-o),u),e.push(u)}else if(o<0){let u=new A;l.lerp(c,r/(r-o),u),e.push(u),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new A);let i=this.vertices,n=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(i[r],n[r]),t.vadd(n[r],n[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let i=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){let r=i[n];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new A);let i=this.faceNormals,n=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(i[r],n[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let i=0;i!==e.length;i++){let n=e[i].lengthSquared();n>t&&(t=n)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,i,n){let r=this.vertices,o,a,l,c,h,u,d=new A;for(let f=0;f<r.length;f++){d.copy(r[f]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(u===void 0||m.z>u)&&(u=m.z)}i.set(o,a,l),n.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new A);let e=this.vertices;for(let i=0;i<e.length;i++)t.vadd(e[i],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let i=this.vertices.length,n=this.vertices;if(e){for(let r=0;r<i;r++){let o=n[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<i;r++){let o=n[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,i=this.faces,n=this.faceNormals,r=null,o=new A;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=n[a],c=e[i[a][0]],h=new A;t.vsub(c,h);let u=l.dot(h),d=new A;o.vsub(c,d);let f=l.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(t,e,i,n,r){let o=t.vertices.length,a=Zy,l=0,c=0,h=Ky,u=t.vertices;h.setZero(),fe.vectorToLocalFrame(i,n,e,a),fe.pointToLocalFrame(i,n,h,h);let d=h.dot(a);c=l=u[0].dot(a);for(let f=1;f<o;f++){let m=u[f].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=d,l-=d,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},td=[],ed=[],Yy=new A,Zy=new A,Ky=new A,Xn=class s extends Tt{constructor(t){super({type:Tt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,i=this.halfExtents.z,n=A,r=[new n(-t,-e,-i),new n(t,-e,-i),new n(t,e,-i),new n(-t,e,-i),new n(-t,-e,i),new n(t,-e,i),new n(t,e,i),new n(-t,e,i)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new $l({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new A),s.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,i){let n=t;i.x=1/12*e*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*e*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*e*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(t,e){let i=t,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),e!==void 0)for(let r=0;r!==i.length;r++)e.vmult(i[r],i[r]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,i){let n=this.halfExtents,r=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let o=0;o<r.length;o++)ds.set(r[o][0],r[o][1],r[o][2]),e.vmult(ds,ds),t.vadd(ds,ds),i(ds.x,ds.y,ds.z)}calculateWorldAABB(t,e,i,n){let r=this.halfExtents;_n[0].set(r.x,r.y,r.z),_n[1].set(-r.x,r.y,r.z),_n[2].set(-r.x,-r.y,r.z),_n[3].set(-r.x,-r.y,-r.z),_n[4].set(r.x,-r.y,-r.z),_n[5].set(r.x,r.y,-r.z),_n[6].set(-r.x,r.y,-r.z),_n[7].set(r.x,-r.y,r.z);let o=_n[0];e.vmult(o,o),t.vadd(o,o),n.copy(o),i.copy(o);for(let a=1;a<8;a++){let l=_n[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),u>n.z&&(n.z=u),c<i.x&&(i.x=c),h<i.y&&(i.y=h),u<i.z&&(i.z=u)}}},ds=new A,_n=[new A,new A,new A,new A,new A,new A,new A,new A],md={DYNAMIC:1,STATIC:2,KINEMATIC:4},gd={AWAKE:0,SLEEPY:1,SLEEPING:2},qt=class s extends Kl{constructor(t){t===void 0&&(t={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new A,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new A,this.previousPosition=new A,this.interpolatedPosition=new A,this.initPosition=new A,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new A,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new A,this.force=new A;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?s.STATIC:s.DYNAMIC,typeof t.type==typeof s.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new A,this.quaternion=new vi,this.initQuaternion=new vi,this.previousQuaternion=new vi,this.interpolatedQuaternion=new vi,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new A,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new A,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new A,this.invInertia=new A,this.invInertiaWorld=new us,this.invMassSolve=0,this.invInertiaSolve=new A,this.invInertiaWorldSolve=new us,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new A(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new A(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Fi,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new A,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,t===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;e===s.AWAKE&&i<n?(this.sleepState=s.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(s.sleepyEvent)):e===s.SLEEPY&&i>n?this.wakeUp():e===s.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new A),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new A),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new A),this.quaternion.vmult(t,e),e}addShape(t,e,i){let n=new A,r=new vi;return e&&n.copy(e),i&&r.copy(i),this.shapes.push(t),this.shapeOffsets.push(n),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,i=t.length,n=0;for(let r=0;r!==i;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){let t=this.shapes,e=this.shapeOffsets,i=this.shapeOrientations,n=t.length,r=$y,o=Jy,a=this.quaternion,l=this.aabb,c=jy;for(let h=0;h!==n;h++){let u=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(i[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let i=Qy,n=tv;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(e,i),i.mmult(n,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let i=iv;e.cross(t,i),this.force.vadd(t,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;let i=nv,n=sv;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyForce(i,n)}applyTorque(t){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let i=e,n=rv;n.copy(t),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);let r=ov;i.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new A),this.type!==s.DYNAMIC)return;let i=av,n=lv;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyImpulse(i,n)}updateMassProperties(){let t=cv;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,i=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Xn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!i?1/e.x:0,e.y>0&&!i?1/e.y:0,e.z>0&&!i?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let i=new A;return t.vsub(this.position,i),this.angularVelocity.cross(i,e),this.velocity.vadd(e,e),e}integrate(t,e,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let n=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;n.x+=a.x*f*d.x,n.y+=a.y*f*d.y,n.z+=a.z*f*d.z;let m=u.elements,y=this.angularFactor,g=l.x*y.x,x=l.y*y.y,p=l.z*y.z;r.x+=t*(m[0]*g+m[1]*x+m[2]*p),r.y+=t*(m[3]*g+m[4]*x+m[5]*p),r.z+=t*(m[6]*g+m[7]*x+m[8]*p),o.x+=n.x*t,o.y+=n.y*t,o.z+=n.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};qt.idCounter=0;qt.COLLIDE_EVENT_NAME="collide";qt.DYNAMIC=md.DYNAMIC;qt.STATIC=md.STATIC;qt.KINEMATIC=md.KINEMATIC;qt.AWAKE=gd.AWAKE;qt.SLEEPY=gd.SLEEPY;qt.SLEEPING=gd.SLEEPING;qt.wakeupEvent={type:"wakeup"};qt.sleepyEvent={type:"sleepy"};qt.sleepEvent={type:"sleep"};var $y=new A,Jy=new vi,jy=new Fi,Qy=new us,tv=new us,ev=new us,iv=new A,nv=new A,sv=new A,rv=new A,ov=new A,av=new A,lv=new A,cv=new A,Jl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&qt.STATIC)!==0||t.sleepState===qt.SLEEPING)&&((e.type&qt.STATIC)!==0||e.sleepState===qt.SLEEPING))}intersectionTest(t,e,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,i,n):this.doBoundingSphereBroadphase(t,e,i,n)}doBoundingSphereBroadphase(t,e,i,n){let r=hv;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(i.push(t),n.push(e))}doBoundingBoxBroadphase(t,e,i,n){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(i.push(t),n.push(e))}makePairsUnique(t,e){let i=dv,n=uv,r=fv,o=t.length;for(let a=0;a!==o;a++)n[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=n[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){let l=i.keys.pop(),c=i[l];t.push(n[c]),e.push(r[c]),delete i[l]}}setWorld(t){}static boundingSphereCheck(t,e){let i=new A;t.position.vsub(e.position,i);let n=t.shapes[0],r=e.shapes[0];return Math.pow(n.boundingSphereRadius+r.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(t,e,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},hv=new A;new A;new vi;new A;var dv={keys:[]},uv=[],fv=[];new A;var Uw=new A;new A;var od=class extends Jl{constructor(){super()}collisionPairs(t,e,i){let n=t.bodies,r=n.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=n[l],a=n[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,i)}aabbQuery(t,e,i){i===void 0&&(i=[]);for(let n=0;n<t.bodies.length;n++){let r=t.bodies[n];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&i.push(r)}return i}},_r=class{constructor(){this.rayFromWorld=new A,this.rayToWorld=new A,this.hitNormalWorld=new A,this.hitPointWorld=new A,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,i,n,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=r,this.body=o,this.distance=a}},sp,rp,op,ap,lp,cp,hp,xd={CLOSEST:1,ANY:2,ALL:4};sp=Tt.types.SPHERE;rp=Tt.types.PLANE;op=Tt.types.BOX;ap=Tt.types.CYLINDER;lp=Tt.types.CONVEXPOLYHEDRON;cp=Tt.types.HEIGHTFIELD;hp=Tt.types.TRIMESH;var Wi=class s{get[sp](){return this._intersectSphere}get[rp](){return this._intersectPlane}get[op](){return this._intersectBox}get[ap](){return this._intersectConvex}get[lp](){return this._intersectConvex}get[cp](){return this._intersectHeightfield}get[hp](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new A),e===void 0&&(e=new A),this.from=t.clone(),this.to=e.clone(),this.direction=new A,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new _r,this.hasHit=!1,this.callback=i=>{}}intersectWorld(t,e){return this.mode=e.mode||s.ANY,this.result=e.result||new _r,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Yf),id.length=0,t.broadphase.aabbQuery(t,Yf,id),this.intersectBodies(id),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let i=this.checkCollisionResponse;if(i&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let n=pv,r=mv;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(i&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],n),n.vadd(t.position,n),this.intersectShape(l,r,n,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let i=0,n=t.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(t[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,i,n){let r=this.from;if(Iv(r,this.direction,i)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,i,n,t)}_intersectBox(t,e,i,n,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,i,n,r)}_intersectPlane(t,e,i,n,r){let o=this.from,a=this.to,l=this.direction,c=new A(0,0,1);e.vmult(c,c);let h=new A;o.vsub(i,h);let u=h.dot(c);a.vsub(i,h);let d=h.dot(c);if(u*d>0||o.distanceTo(a)<u)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let m=new A,y=new A,g=new A;o.vsub(i,m);let x=-c.dot(m)/f;l.scale(x,y),o.vadd(y,g),this.reportIntersection(c,g,r,n,-1)}getAABB(t){let{lowerBound:e,upperBound:i}=t,n=this.to,r=this.from;e.x=Math.min(n.x,r.x),e.y=Math.min(n.y,r.y),e.z=Math.min(n.z,r.z),i.x=Math.max(n.x,r.x),i.y=Math.max(n.y,r.y),i.z=Math.max(n.z,r.z)}_intersectHeightfield(t,e,i,n,r){t.data,t.elementSize;let o=gv;o.from.copy(this.from),o.to.copy(this.to),fe.pointToLocalFrame(i,e,o.from,o.from),fe.pointToLocalFrame(i,e,o.to,o.to),o.updateDirection();let a=xv,l,c,h,u;l=c=0,h=u=t.data.length-1;let d=new Fi;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=l;f<h;f++)for(let m=c;m<u;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,m,!1),fe.pointToWorldFrame(i,e,t.pillarOffset,Vl),this._intersectConvex(t.pillarConvex,e,Vl,n,r,Zf),this.result.shouldStop)return;t.getConvexTrianglePillar(f,m,!0),fe.pointToWorldFrame(i,e,t.pillarOffset,Vl),this._intersectConvex(t.pillarConvex,e,Vl,n,r,Zf)}}}_intersectSphere(t,e,i,n,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-i.x)+(a.y-o.y)*(o.y-i.y)+(a.z-o.z)*(o.z-i.z)),u=(o.x-i.x)**2+(o.y-i.y)**2+(o.z-i.z)**2-l**2,d=h**2-4*c*u,f=_v,m=yv;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1);else{let y=(-h-Math.sqrt(d))/(2*c),g=(-h+Math.sqrt(d))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(i,m),m.normalize(),this.reportIntersection(m,f,r,n,-1))}}_intersectConvex(t,e,i,n,r,o){let a=vv,l=Kf,c=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,m=this.from,y=this.to,g=m.distanceTo(y),x=c?c.length:h.length,p=this.result;for(let S=0;!p.shouldStop&&S<x;S++){let v=c?c[S]:S,E=h[v],b=d[v],_=e,M=i;l.copy(u[E[0]]),_.vmult(l,l),l.vadd(M,l),l.vsub(m,l),_.vmult(b,a);let C=f.dot(a);if(Math.abs(C)<this.precision)continue;let R=a.dot(l)/C;if(!(R<0)){f.scale(R,Ri),Ri.vadd(m,Ri),on.copy(u[E[0]]),_.vmult(on,on),M.vadd(on,on);for(let I=1;!p.shouldStop&&I<E.length-1;I++){yn.copy(u[E[I]]),vn.copy(u[E[I+1]]),_.vmult(yn,yn),_.vmult(vn,vn),M.vadd(yn,yn),M.vadd(vn,vn);let D=Ri.distanceTo(m);!(s.pointInTriangle(Ri,on,yn,vn)||s.pointInTriangle(Ri,yn,on,vn))||D>g||this.reportIntersection(a,Ri,r,n,v)}}}}_intersectTrimesh(t,e,i,n,r,o){let a=bv,l=Cv,c=Pv,h=Kf,u=Ev,d=Tv,f=wv,m=Rv,y=Av,g=t.indices;t.vertices;let x=this.from,p=this.to,S=this.direction;c.position.copy(i),c.quaternion.copy(e),fe.vectorToLocalFrame(i,e,S,u),fe.pointToLocalFrame(i,e,x,d),fe.pointToLocalFrame(i,e,p,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();let v=d.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let E=0,b=l.length;!this.result.shouldStop&&E!==b;E++){let _=l[E];t.getNormal(_,a),t.getVertex(g[_*3],on),on.vsub(d,h);let M=u.dot(a),C=a.dot(h)/M;if(C<0)continue;u.scale(C,Ri),Ri.vadd(d,Ri),t.getVertex(g[_*3+1],yn),t.getVertex(g[_*3+2],vn);let R=Ri.distanceSquared(d);!(s.pointInTriangle(Ri,yn,on,vn)||s.pointInTriangle(Ri,on,yn,vn))||R>v||(fe.vectorToWorldFrame(e,a,y),fe.pointToWorldFrame(i,e,Ri,m),this.reportIntersection(y,m,r,n,_))}l.length=0}reportIntersection(t,e,i,n,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(o,a,t,e,i,n,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,i,n){n.vsub(e,Ns),i.vsub(e,So),t.vsub(e,nd);let r=Ns.dot(Ns),o=Ns.dot(So),a=Ns.dot(nd),l=So.dot(So),c=So.dot(nd),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};Wi.CLOSEST=xd.CLOSEST;Wi.ANY=xd.ANY;Wi.ALL=xd.ALL;var Yf=new Fi,id=[],So=new A,nd=new A,pv=new A,mv=new vi,Ri=new A,on=new A,yn=new A,vn=new A;new A;new _r;var Zf={faceList:[0]},Vl=new A,gv=new Wi,xv=[],_v=new A,yv=new A,vv=new A,Mv=new A,Sv=new A,Kf=new A,bv=new A,Ev=new A,Tv=new A,wv=new A,Av=new A,Rv=new A;new Fi;var Cv=[],Pv=new fe,Ns=new A,Wl=new A;function Iv(s,t,e){e.vsub(s,Ns);let i=Ns.dot(t);return t.scale(i,Wl),Wl.vadd(s,Wl),e.distanceTo(Wl)}var jl=class s extends Jl{static checkBounds(t,e,i){let n,r;i===0?(n=t.position.x,r=e.position.x):i===1?(n=t.position.y,r=e.position.y):i===2&&(n=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=n+o;return r-a<l}static insertionSortX(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=n.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=n}return t}static insertionSortY(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=n.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=n}return t}static insertionSortZ(t){for(let e=1,i=t.length;e<i;e++){let n=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=n.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=n}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=i=>{e.push(i.body)},this._removeBodyHandler=i=>{let n=e.indexOf(i.body);n!==-1&&e.splice(n,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,i){let n=this.axisList,r=n.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=n[a];for(l=a+1;l<r;l++){let h=n[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,i)}}}}sortList(){let t=this.axisList,e=this.axisIndex,i=t.length;for(let n=0;n!==i;n++){let r=t[n];r.aabbNeedsUpdate&&r.updateAABB()}e===0?s.insertionSortX(t):e===1?s.insertionSortY(t):e===2&&s.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,i=0,n=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let m=a[f],y=m.position.x;t+=y,e+=y*y;let g=m.position.y;i+=g,n+=g*g;let x=m.position.z;r+=x,o+=x*x}let h=e-t*t*c,u=n-i*i*c,d=o-r*r*c;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,i){i===void 0&&(i=[]),this.dirty&&(this.sortList(),this.dirty=!1);let n=this.axisIndex,r="x";n===1&&(r="y"),n===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&i.push(l)}return i}},Ql=class{static defaults(t,e){t===void 0&&(t={});for(let i in e)i in t||(t[i]=e[i]);return t}},ad=class s{constructor(t,e,i){i===void 0&&(i={}),i=Ql.defaults(i,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=s.idCounter++,this.collideConnected=i.collideConnected,i.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};ad.idCounter=0;var tc=class{constructor(){this.spatial=new A,this.rotational=new A}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},wo=class s{constructor(t,e,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=s.idCounter++,this.minForce=i,this.maxForce=n,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new tc,this.jacobianElementB=new tc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,i){let n=e,r=t,o=i;this.a=4/(o*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(o*o*r*(1+4*n))}computeB(t,e,i){let n=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-n*e-o*i}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.position,o=n.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.velocity,o=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.vlambda,o=n.vlambda,a=i.wlambda,l=n.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.force,o=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return r.scale(c,$f),a.scale(h,Jf),i.invInertiaWorldSolve.vmult(o,jf),n.invInertiaWorldSolve.vmult(l,Qf),t.multiplyVectors($f,jf)+e.multiplyVectors(Jf,Qf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,r=i.invMassSolve,o=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,Xl),c+=Xl.dot(t.rotational),l.vmult(e.rotational,Xl),c+=Xl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,r=this.bj,o=Lv;n.vlambda.addScaledVector(n.invMassSolve*t,e.spatial,n.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,i.spatial,r.vlambda),n.invInertiaWorldSolve.vmult(e.rotational,o),n.wlambda.addScaledVector(t,o,n.wlambda),r.invInertiaWorldSolve.vmult(i.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};wo.idCounter=0;var $f=new A,Jf=new A,jf=new A,Qf=new A,Xl=new A,Lv=new A,ld=class extends wo{constructor(t,e,i){i===void 0&&(i=1e6),super(t,e,0,i),this.restitution=0,this.ri=new A,this.rj=new A,this.ni=new A}computeB(t){let e=this.a,i=this.b,n=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Nv,c=Bv,h=n.velocity,u=n.angularVelocity;n.force,n.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let m=Dv,y=this.jacobianElementA,g=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(y.spatial),l.negate(y.rotational),g.spatial.copy(x),g.rotational.copy(c),m.copy(r.position),m.vadd(a,m),m.vsub(n.position,m),m.vsub(o,m);let p=x.dot(m),S=this.restitution+1,v=S*d.dot(x)-S*h.dot(x)+f.dot(c)-u.dot(l),E=this.computeGiMf();return-p*e-v*i-t*E}getImpactVelocityAlongNormal(){let t=Fv,e=Ov,i=Uv,n=zv,r=kv;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,t),this.bj.getVelocityAtWorldPoint(n,e),t.vsub(e,r),this.ni.dot(r)}},Nv=new A,Bv=new A,Dv=new A,Fv=new A,Ov=new A,Uv=new A,zv=new A,kv=new A;var zw=new A,kw=new A;var Hw=new A,Gw=new A;new A;new A;var Vw=new A,Ww=new A;var Xw=new A,qw=new A,ec=class extends wo{constructor(t,e,i){super(t,e,-i,i),this.ri=new A,this.rj=new A,this.t=new A}computeB(t){this.a;let e=this.b;this.bi,this.bj;let i=this.ri,n=this.rj,r=Hv,o=Gv,a=this.t;i.cross(a,r),n.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}},Hv=new A,Gv=new A,Mn=class s{constructor(t,e,i){i=Ql.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[t,e],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}};Mn.idCounter=0;var an=class s{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=s.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};an.idCounter=0;var Yw=new A,Zw=new A,Kw=new A,$w=new A,Jw=new A,jw=new A,Qw=new A,t1=new A,e1=new A,i1=new A,n1=new A;var s1=new A,r1=new A;new A;new A;new A;var o1=new A,a1=new A,l1=new A;new Wi;new A;var c1=new A,h1=new A,d1=[new A(1,0,0),new A(0,1,0),new A(0,0,1)],u1=new A;var f1=new A,p1=new A,m1=new A;var g1=new A,x1=new A,_1=new A,y1=new A;var v1=new A,M1=new A,S1=new A;var Ao=class extends Tt{constructor(t){if(super({type:Tt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new A);let i=2*t*this.radius*this.radius/5;return e.x=i,e.y=i,e.z=i,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,i,n){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];i[l]=t[l]-r,n[l]=t[l]+r}}};var b1=new A,E1=new A;var T1=new A,w1=new A,A1=new A,R1=new A,C1=new A,P1=new A,I1=new A,Ro=class extends $l{constructor(t,e,i,n){if(t===void 0&&(t=1),e===void 0&&(e=1),i===void 0&&(i=1),n===void 0&&(n=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=n,o=[],a=[],l=[],c=[],h=[],u=Math.cos,d=Math.sin;o.push(new A(-e*d(0),-i*.5,e*u(0))),c.push(0),o.push(new A(-t*d(0),i*.5,t*u(0))),h.push(1);for(let m=0;m<r;m++){let y=2*Math.PI/r*(m+1),g=2*Math.PI/r*(m+.5);m<r-1?(o.push(new A(-e*d(y),-i*.5,e*u(y))),c.push(2*m+2),o.push(new A(-t*d(y),i*.5,t*u(y))),h.push(2*m+3),l.push([2*m,2*m+1,2*m+3,2*m+2])):l.push([2*m,2*m+1,1,0]),(r%2===1||m<r/2)&&a.push(new A(-d(g),0,u(g)))}l.push(c),a.push(new A(0,1,0));let f=[];for(let m=0;m<h.length;m++)f.push(h[h.length-m-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=Tt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=i,this.numSegments=n}};var ic=class extends Tt{constructor(){super({type:Tt.types.PLANE}),this.worldNormal=new A,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new A),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,i,n){kn.set(0,0,1),e.vmult(kn,kn);let r=Number.MAX_VALUE;i.set(-r,-r,-r),n.set(r,r,r),kn.x===1?n.x=t.x:kn.x===-1&&(i.x=t.x),kn.y===1?n.y=t.y:kn.y===-1&&(i.y=t.y),kn.z===1?n.z=t.z:kn.z===-1&&(i.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},kn=new A;var L1=new A,N1=new A,B1=new A,D1=new A,F1=new A,O1=new A,U1=new A,z1=new A,k1=new A;var H1=new A,G1=new Fi;var V1=new A,W1=new Fi,X1=new A,q1=new A,Y1=new A,Z1=new A,K1=new A,$1=new A,J1=new A,j1=new Fi,Q1=new A,tA=new fe,eA=new Fi,cd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,i=e.indexOf(t);i!==-1&&e.splice(i,1)}removeAllEquations(){this.equations.length=0}},hd=class extends cd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let i=0,n=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,u,d,f,m,y,g;if(a!==0)for(let v=0;v!==c;v++)l[v].updateSolveMassProperties();let x=Wv,p=Xv,S=Vv;x.length=a,p.length=a,S.length=a;for(let v=0;v!==a;v++){let E=o[v];S[v]=0,p[v]=E.computeB(h),x[v]=1/E.computeC()}if(a!==0){for(let b=0;b!==c;b++){let _=l[b],M=_.vlambda,C=_.wlambda;M.set(0,0,0),C.set(0,0,0)}for(i=0;i!==n;i++){m=0;for(let b=0;b!==a;b++){let _=o[b];u=p[b],d=x[b],g=S[b],y=_.computeGWlambda(),f=d*(u-y-_.eps*g),g+f<_.minForce?f=_.minForce-g:g+f>_.maxForce&&(f=_.maxForce-g),S[b]+=f,m+=f>0?f:-f,_.addToWlambda(f)}if(m*m<r)break}for(let b=0;b!==c;b++){let _=l[b],M=_.velocity,C=_.angularVelocity;_.vlambda.vmul(_.linearFactor,_.vlambda),M.vadd(_.vlambda,M),_.wlambda.vmul(_.angularFactor,_.wlambda),C.vadd(_.wlambda,C)}let v=o.length,E=1/h;for(;v--;)o[v].multiplier=S[v]*E}return i}},Vv=[],Wv=[],Xv=[];var iA=qt.STATIC;var dd=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},ud=class extends dd{constructor(){super(...arguments),this.type=A}constructObject(){return new A}},Re={sphereSphere:Tt.types.SPHERE,spherePlane:Tt.types.SPHERE|Tt.types.PLANE,boxBox:Tt.types.BOX|Tt.types.BOX,sphereBox:Tt.types.SPHERE|Tt.types.BOX,planeBox:Tt.types.PLANE|Tt.types.BOX,convexConvex:Tt.types.CONVEXPOLYHEDRON,sphereConvex:Tt.types.SPHERE|Tt.types.CONVEXPOLYHEDRON,planeConvex:Tt.types.PLANE|Tt.types.CONVEXPOLYHEDRON,boxConvex:Tt.types.BOX|Tt.types.CONVEXPOLYHEDRON,sphereHeightfield:Tt.types.SPHERE|Tt.types.HEIGHTFIELD,boxHeightfield:Tt.types.BOX|Tt.types.HEIGHTFIELD,convexHeightfield:Tt.types.CONVEXPOLYHEDRON|Tt.types.HEIGHTFIELD,sphereParticle:Tt.types.PARTICLE|Tt.types.SPHERE,planeParticle:Tt.types.PLANE|Tt.types.PARTICLE,boxParticle:Tt.types.BOX|Tt.types.PARTICLE,convexParticle:Tt.types.PARTICLE|Tt.types.CONVEXPOLYHEDRON,cylinderCylinder:Tt.types.CYLINDER,sphereCylinder:Tt.types.SPHERE|Tt.types.CYLINDER,planeCylinder:Tt.types.PLANE|Tt.types.CYLINDER,boxCylinder:Tt.types.BOX|Tt.types.CYLINDER,convexCylinder:Tt.types.CONVEXPOLYHEDRON|Tt.types.CYLINDER,heightfieldCylinder:Tt.types.HEIGHTFIELD|Tt.types.CYLINDER,particleCylinder:Tt.types.PARTICLE|Tt.types.CYLINDER,sphereTrimesh:Tt.types.SPHERE|Tt.types.TRIMESH,planeTrimesh:Tt.types.PLANE|Tt.types.TRIMESH},fd=class{get[Re.sphereSphere](){return this.sphereSphere}get[Re.spherePlane](){return this.spherePlane}get[Re.boxBox](){return this.boxBox}get[Re.sphereBox](){return this.sphereBox}get[Re.planeBox](){return this.planeBox}get[Re.convexConvex](){return this.convexConvex}get[Re.sphereConvex](){return this.sphereConvex}get[Re.planeConvex](){return this.planeConvex}get[Re.boxConvex](){return this.boxConvex}get[Re.sphereHeightfield](){return this.sphereHeightfield}get[Re.boxHeightfield](){return this.boxHeightfield}get[Re.convexHeightfield](){return this.convexHeightfield}get[Re.sphereParticle](){return this.sphereParticle}get[Re.planeParticle](){return this.planeParticle}get[Re.boxParticle](){return this.boxParticle}get[Re.convexParticle](){return this.convexParticle}get[Re.cylinderCylinder](){return this.convexConvex}get[Re.sphereCylinder](){return this.sphereConvex}get[Re.planeCylinder](){return this.planeConvex}get[Re.boxCylinder](){return this.boxConvex}get[Re.convexCylinder](){return this.convexConvex}get[Re.heightfieldCylinder](){return this.heightfieldCylinder}get[Re.particleCylinder](){return this.particleCylinder}get[Re.sphereTrimesh](){return this.sphereTrimesh}get[Re.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ud,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,i,n,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new ld(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&i.collisionResponse&&n.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=i.material||t.material,h=n.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||i,a.sj=o||n,a}createFrictionEquationsFromContact(t,e){let i=t.bi,n=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||i.material,u=o.material||n.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let d=c*(a.frictionGravity||a.gravity).length(),f=i.invMass+n.invMass;f>0&&(f=1/f);let m=this.frictionEquationPool,y=m.length?m.pop():new ec(i,n,d*f),g=m.length?m.pop():new ec(i,n,d*f);return y.bi=g.bi=i,y.bj=g.bj=n,y.minForce=g.minForce=-d*f,y.maxForce=g.maxForce=d*f,y.ri.copy(t.ri),y.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(y.t,g.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=g.enabled=t.enabled,e.push(y,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];Ls.setZero(),gr.setZero(),xr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Ls.vadd(e.ni,Ls),gr.vadd(e.ri,gr),xr.vadd(e.rj,xr)):(Ls.vsub(e.ni,Ls),gr.vadd(e.rj,gr),xr.vadd(e.ri,xr));let o=1/t;gr.scale(o,i.ri),xr.scale(o,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),Ls.normalize(),Ls.tangents(i.t,n.t)}getContacts(t,e,i,n,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=n,this.frictionResult=o;let l=Zv,c=Kv,h=qv,u=Yv;for(let d=0,f=t.length;d!==f;d++){let m=t[d],y=e[d],g=null;m.material&&y.material&&(g=i.getContactMaterial(m.material,y.material)||null);let x=m.type&qt.KINEMATIC&&y.type&qt.STATIC||m.type&qt.STATIC&&y.type&qt.KINEMATIC||m.type&qt.KINEMATIC&&y.type&qt.KINEMATIC;for(let p=0;p<m.shapes.length;p++){m.quaternion.mult(m.shapeOrientations[p],l),m.quaternion.vmult(m.shapeOffsets[p],h),h.vadd(m.position,h);let S=m.shapes[p];for(let v=0;v<y.shapes.length;v++){y.quaternion.mult(y.shapeOrientations[v],c),y.quaternion.vmult(y.shapeOffsets[v],u),u.vadd(y.position,u);let E=y.shapes[v];if(!(S.collisionFilterMask&E.collisionFilterGroup&&E.collisionFilterMask&S.collisionFilterGroup)||h.distanceTo(u)>S.boundingSphereRadius+E.boundingSphereRadius)continue;let b=null;S.material&&E.material&&(b=i.getContactMaterial(S.material,E.material)||null),this.currentContactMaterial=b||g||i.defaultContactMaterial;let _=S.type|E.type,M=this[_];if(M){let C=!1;S.type<E.type?C=M.call(this,S,E,h,u,l,c,m,y,S,E,x):C=M.call(this,E,S,u,h,c,l,y,m,S,E,x),C&&x&&(i.shapeOverlapKeeper.set(S.id,E.id),i.bodyOverlapKeeper.set(m.id,y.id))}}}}}sphereSphere(t,e,i,n,r,o,a,l,c,h,u){if(u)return i.distanceSquared(n)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,l,t,e,c,h);n.vsub(i,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(i,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(n,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,i,n,r,o,a,l,c,h,u){let d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),i.vsub(n,ql),d.ni.scale(d.ni.dot(ql),tp),ql.vsub(tp,d.rj),-ql.dot(d.ni)<=t.radius){if(u)return!0;let f=d.ri,m=d.rj;f.vadd(i,f),f.vsub(a.position,f),m.vadd(n,m),m.vsub(l.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,i,n,r,o,a,l,t,e,u)}sphereBox(t,e,i,n,r,o,a,l,c,h,u){let d=this.v3pool,f=MM;i.vsub(n,Yl),e.getSideNormals(f,o);let m=t.radius,y=!1,g=bM,x=EM,p=TM,S=null,v=0,E=0,b=0,_=null;for(let O=0,k=f.length;O!==k&&y===!1;O++){let X=_M;X.copy(f[O]);let W=X.length();X.normalize();let $=Yl.dot(X);if($<W+m&&$>0){let j=yM,nt=vM;j.copy(f[(O+1)%3]),nt.copy(f[(O+2)%3]);let Et=j.length(),Z=nt.length();j.normalize(),nt.normalize();let rt=Yl.dot(j),yt=Yl.dot(nt);if(rt<Et&&rt>-Et&&yt<Z&&yt>-Z){let Pt=Math.abs($-W-m);if((_===null||Pt<_)&&(_=Pt,E=rt,b=yt,S=W,g.copy(X),x.copy(j),p.copy(nt),v++,u))return!0}}}if(v){y=!0;let O=this.createContactEquation(a,l,t,e,c,h);g.scale(-m,O.ri),O.ni.copy(g),O.ni.negate(O.ni),g.scale(S,g),x.scale(E,x),g.vadd(x,g),p.scale(b,p),g.vadd(p,O.rj),O.ri.vadd(i,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(n,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let M=d.get(),C=SM;for(let O=0;O!==2&&!y;O++)for(let k=0;k!==2&&!y;k++)for(let X=0;X!==2&&!y;X++)if(M.set(0,0,0),O?M.vadd(f[0],M):M.vsub(f[0],M),k?M.vadd(f[1],M):M.vsub(f[1],M),X?M.vadd(f[2],M):M.vsub(f[2],M),n.vadd(M,C),C.vsub(i,C),C.lengthSquared()<m*m){if(u)return!0;y=!0;let W=this.createContactEquation(a,l,t,e,c,h);W.ri.copy(C),W.ri.normalize(),W.ni.copy(W.ri),W.ri.scale(m,W.ri),W.rj.copy(M),W.ri.vadd(i,W.ri),W.ri.vsub(a.position,W.ri),W.rj.vadd(n,W.rj),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}d.release(M),M=null;let R=d.get(),I=d.get(),D=d.get(),F=d.get(),P=d.get(),N=f.length;for(let O=0;O!==N&&!y;O++)for(let k=0;k!==N&&!y;k++)if(O%3!==k%3){f[k].cross(f[O],R),R.normalize(),f[O].vadd(f[k],I),D.copy(i),D.vsub(I,D),D.vsub(n,D);let X=D.dot(R);R.scale(X,F);let W=0;for(;W===O%3||W===k%3;)W++;P.copy(i),P.vsub(F,P),P.vsub(I,P),P.vsub(n,P);let $=Math.abs(X),j=P.length();if($<f[W].length()&&j<m){if(u)return!0;y=!0;let nt=this.createContactEquation(a,l,t,e,c,h);I.vadd(F,nt.rj),nt.rj.copy(nt.rj),P.negate(nt.ni),nt.ni.normalize(),nt.ri.copy(nt.rj),nt.ri.vadd(n,nt.ri),nt.ri.vsub(i,nt.ri),nt.ri.normalize(),nt.ri.scale(m,nt.ri),nt.ri.vadd(i,nt.ri),nt.ri.vsub(a.position,nt.ri),nt.rj.vadd(n,nt.rj),nt.rj.vsub(l.position,nt.rj),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult)}}d.release(R,I,D,F,P)}planeBox(t,e,i,n,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,i,n,r,o,a,l,t,e,u)}convexConvex(t,e,i,n,r,o,a,l,c,h,u,d,f){let m=kM;if(!(i.distanceTo(n)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,i,r,n,o,m,d,f)){let y=[],g=HM;t.clipAgainstHull(i,r,e,n,o,m,-100,100,y);let x=0;for(let p=0;p!==y.length;p++){if(u)return!0;let S=this.createContactEquation(a,l,t,e,c,h),v=S.ri,E=S.rj;m.negate(S.ni),y[p].normal.negate(g),g.scale(y[p].depth,g),y[p].point.vadd(g,v),E.copy(y[p].point),v.vsub(i,v),E.vsub(n,E),v.vadd(i,v),v.vsub(a.position,v),E.vadd(n,E),E.vsub(l.position,E),this.result.push(S),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,i,n,r,o,a,l,c,h,u){let d=this.v3pool;i.vsub(n,wM);let f=e.faceNormals,m=e.faces,y=e.vertices,g=t.radius,x=!1;for(let p=0;p!==y.length;p++){let S=y[p],v=PM;o.vmult(S,v),n.vadd(v,v);let E=CM;if(v.vsub(i,E),E.lengthSquared()<g*g){if(u)return!0;x=!0;let b=this.createContactEquation(a,l,t,e,c,h);b.ri.copy(E),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(g,b.ri),v.vsub(n,b.rj),b.ri.vadd(i,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(n,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let p=0,S=m.length;p!==S&&x===!1;p++){let v=f[p],E=m[p],b=IM;o.vmult(v,b);let _=LM;o.vmult(y[E[0]],_),_.vadd(n,_);let M=NM;b.scale(-g,M),i.vadd(M,M);let C=BM;M.vsub(_,C);let R=C.dot(b),I=DM;if(i.vsub(_,I),R<0&&I.dot(b)>0){let D=[];for(let F=0,P=E.length;F!==P;F++){let N=d.get();o.vmult(y[E[F]],N),n.vadd(N,N),D.push(N)}if(xM(D,b,i)){if(u)return!0;x=!0;let F=this.createContactEquation(a,l,t,e,c,h);b.scale(-g,F.ri),b.negate(F.ni);let P=d.get();b.scale(-R,P);let N=d.get();b.scale(-g,N),i.vsub(n,F.rj),F.rj.vadd(N,F.rj),F.rj.vadd(P,F.rj),F.rj.vadd(n,F.rj),F.rj.vsub(l.position,F.rj),F.ri.vadd(i,F.ri),F.ri.vsub(a.position,F.ri),d.release(P),d.release(N),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let O=0,k=D.length;O!==k;O++)d.release(D[O]);return}else for(let F=0;F!==E.length;F++){let P=d.get(),N=d.get();o.vmult(y[E[(F+1)%E.length]],P),o.vmult(y[E[(F+2)%E.length]],N),n.vadd(P,P),n.vadd(N,N);let O=AM;N.vsub(P,O);let k=RM;O.unit(k);let X=d.get(),W=d.get();i.vsub(P,W);let $=W.dot(k);k.scale($,X),X.vadd(P,X);let j=d.get();if(X.vsub(i,j),$>0&&$*$<O.lengthSquared()&&j.lengthSquared()<g*g){if(u)return!0;let nt=this.createContactEquation(a,l,t,e,c,h);X.vsub(n,nt.rj),X.vsub(i,nt.ni),nt.ni.normalize(),nt.ni.scale(g,nt.ri),nt.rj.vadd(n,nt.rj),nt.rj.vsub(l.position,nt.rj),nt.ri.vadd(i,nt.ri),nt.ri.vsub(a.position,nt.ri),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult);for(let Et=0,Z=D.length;Et!==Z;Et++)d.release(D[Et]);d.release(P),d.release(N),d.release(X),d.release(j),d.release(W);return}d.release(P),d.release(N),d.release(X),d.release(j),d.release(W)}for(let F=0,P=D.length;F!==P;F++)d.release(D[F])}}}planeConvex(t,e,i,n,r,o,a,l,c,h,u){let d=FM,f=OM;f.set(0,0,1),r.vmult(f,f);let m=0,y=UM;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),n.vadd(d,d),d.vsub(i,y),f.dot(y)<=0){if(u)return!0;let p=this.createContactEquation(a,l,t,e,c,h),S=zM;f.scale(f.dot(y),S),d.vsub(S,S),S.vsub(i,p.ri),p.ni.copy(f),d.vsub(n,p.rj),p.ri.vadd(i,p.ri),p.ri.vsub(a.position,p.ri),p.rj.vadd(n,p.rj),p.rj.vsub(l.position,p.rj),this.result.push(p),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(p,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,u)}sphereHeightfield(t,e,i,n,r,o,a,l,c,h,u){let d=e.data,f=t.radius,m=e.elementSize,y=QM,g=jM;fe.pointToLocalFrame(n,o,i,g);let x=Math.floor((g.x-f)/m)-1,p=Math.ceil((g.x+f)/m)+1,S=Math.floor((g.y-f)/m)-1,v=Math.ceil((g.y+f)/m)+1;if(p<0||v<0||x>d.length||S>d[0].length)return;x<0&&(x=0),p<0&&(p=0),S<0&&(S=0),v<0&&(v=0),x>=d.length&&(x=d.length-1),p>=d.length&&(p=d.length-1),v>=d[0].length&&(v=d[0].length-1),S>=d[0].length&&(S=d[0].length-1);let E=[];e.getRectMinMax(x,S,p,v,E);let b=E[0],_=E[1];if(g.z-f>_||g.z+f<b)return;let M=this.result;for(let C=x;C<p;C++)for(let R=S;R<v;R++){let I=M.length,D=!1;if(e.getConvexTrianglePillar(C,R,!1),fe.pointToWorldFrame(n,o,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,i,y,r,o,a,l,t,e,u)),u&&D||(e.getConvexTrianglePillar(C,R,!0),fe.pointToWorldFrame(n,o,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(D=this.sphereConvex(t,e.pillarConvex,i,y,r,o,a,l,t,e,u)),u&&D))return!0;if(M.length-I>2)return}}boxHeightfield(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,u)}convexHeightfield(t,e,i,n,r,o,a,l,c,h,u){let d=e.data,f=e.elementSize,m=t.boundingSphereRadius,y=$M,g=JM,x=KM;fe.pointToLocalFrame(n,o,i,x);let p=Math.floor((x.x-m)/f)-1,S=Math.ceil((x.x+m)/f)+1,v=Math.floor((x.y-m)/f)-1,E=Math.ceil((x.y+m)/f)+1;if(S<0||E<0||p>d.length||v>d[0].length)return;p<0&&(p=0),S<0&&(S=0),v<0&&(v=0),E<0&&(E=0),p>=d.length&&(p=d.length-1),S>=d.length&&(S=d.length-1),E>=d[0].length&&(E=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);let b=[];e.getRectMinMax(p,v,S,E,b);let _=b[0],M=b[1];if(!(x.z-m>M||x.z+m<_))for(let C=p;C<S;C++)for(let R=v;R<E;R++){let I=!1;if(e.getConvexTrianglePillar(C,R,!1),fe.pointToWorldFrame(n,o,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,i,y,r,o,a,l,null,null,u,g,null)),u&&I||(e.getConvexTrianglePillar(C,R,!0),fe.pointToWorldFrame(n,o,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,i,y,r,o,a,l,null,null,u,g,null)),u&&I))return!0}}sphereParticle(t,e,i,n,r,o,a,l,c,h,u){let d=XM;if(d.set(0,0,1),n.vsub(i,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;let m=this.createContactEquation(l,a,e,t,c,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,i,n,r,o,a,l,c,h,u){let d=GM;d.set(0,0,1),a.quaternion.vmult(d,d);let f=VM;if(n.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(d),y.ni.negate(y.ni),y.ri.set(0,0,0);let g=WM;d.scale(d.dot(n),g),n.vsub(g,g),y.rj.copy(g),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,i,n,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,i,n,r,o,a,l,t,e,u)}convexParticle(t,e,i,n,r,o,a,l,c,h,u){let d=-1,f=YM,m=ZM,y=null,g=qM;if(g.copy(n),g.vsub(i,g),r.conjugate(ep),ep.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(i,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let x=0,p=t.faces.length;x!==p;x++){let S=[t.worldVertices[t.faces[x][0]]],v=t.worldFaceNormals[x];n.vsub(S[0],ip);let E=-v.dot(ip);if(y===null||Math.abs(E)<Math.abs(y)){if(u)return!0;y=E,d=x,f.copy(v)}}if(d!==-1){let x=this.createContactEquation(l,a,e,t,c,h);f.scale(y,m),m.vadd(n,m),m.vsub(i,m),x.rj.copy(m),f.negate(x.ni),x.ri.set(0,0,0);let p=x.ri,S=x.rj;p.vadd(n,p),p.vsub(l.position,p),S.vadd(i,S),S.vsub(a.position,S),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,i,n,r,o,a,l,c,h,u){return this.convexHeightfield(e,t,n,i,o,r,l,a,c,h,u)}particleCylinder(t,e,i,n,r,o,a,l,c,h,u){return this.convexParticle(e,t,n,i,o,r,l,a,c,h,u)}sphereTrimesh(t,e,i,n,r,o,a,l,c,h,u){let d=nM,f=sM,m=rM,y=oM,g=aM,x=lM,p=uM,S=iM,v=tM,E=fM;fe.pointToLocalFrame(n,o,i,g);let b=t.radius;p.lowerBound.set(g.x-b,g.y-b,g.z-b),p.upperBound.set(g.x+b,g.y+b,g.z+b),e.getTrianglesInAABB(p,E);let _=eM,M=t.radius*t.radius;for(let F=0;F<E.length;F++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[E[F]*3+P],_),_.vsub(g,v),v.lengthSquared()<=M){if(S.copy(_),fe.pointToWorldFrame(n,o,S,_),_.vsub(i,v),u)return!0;let N=this.createContactEquation(a,l,t,e,c,h);N.ni.copy(v),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(t.radius,N.ri),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(_),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let F=0;F<E.length;F++)for(let P=0;P<3;P++){e.getVertex(e.indices[E[F]*3+P],d),e.getVertex(e.indices[E[F]*3+(P+1)%3],f),f.vsub(d,m),g.vsub(f,x);let N=x.dot(m);g.vsub(d,x);let O=x.dot(m);if(O>0&&N<0&&(g.vsub(d,x),y.copy(m),y.normalize(),O=x.dot(y),y.scale(O,x),x.vadd(d,x),x.distanceTo(g)<t.radius)){if(u)return!0;let X=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,X.ni),X.ni.normalize(),X.ni.scale(t.radius,X.ri),X.ri.vadd(i,X.ri),X.ri.vsub(a.position,X.ri),fe.pointToWorldFrame(n,o,x,x),x.vsub(l.position,X.rj),fe.vectorToWorldFrame(o,X.ni,X.ni),fe.vectorToWorldFrame(o,X.ri,X.ri),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}}let C=cM,R=hM,I=dM,D=Qv;for(let F=0,P=E.length;F!==P;F++){e.getTriangleVertices(E[F],C,R,I),e.getNormal(E[F],D),g.vsub(C,x);let N=x.dot(D);if(D.scale(N,x),g.vsub(x,x),N=x.distanceTo(g),Wi.pointInTriangle(x,C,R,I)&&N<t.radius){if(u)return!0;let O=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(i,O.ri),O.ri.vsub(a.position,O.ri),fe.pointToWorldFrame(n,o,x,x),x.vsub(l.position,O.rj),fe.vectorToWorldFrame(o,O.ni,O.ni),fe.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}E.length=0}planeTrimesh(t,e,i,n,r,o,a,l,c,h,u){let d=new A,f=$v;f.set(0,0,1),r.vmult(f,f);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let y=new A;y.copy(d),fe.pointToWorldFrame(n,o,y,d);let g=Jv;if(d.vsub(i,g),f.dot(g)<=0){if(u)return!0;let p=this.createContactEquation(a,l,t,e,c,h);p.ni.copy(f);let S=jv;f.scale(g.dot(f),S),d.vsub(S,S),p.ri.copy(S),p.ri.vsub(a.position,p.ri),p.rj.copy(d),p.rj.vsub(l.position,p.rj),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}}},Ls=new A,gr=new A,xr=new A,qv=new A,Yv=new A,Zv=new vi,Kv=new vi,$v=new A,Jv=new A,jv=new A,Qv=new A,tM=new A;new A;var eM=new A,iM=new A,nM=new A,sM=new A,rM=new A,oM=new A,aM=new A,lM=new A,cM=new A,hM=new A,dM=new A,uM=new Fi,fM=[],ql=new A,tp=new A,pM=new A,mM=new A,gM=new A;function xM(s,t,e){let i=null,n=s.length;for(let r=0;r!==n;r++){let o=s[r],a=pM;s[(r+1)%n].vsub(o,a);let l=mM;a.cross(t,l);let c=gM;e.vsub(o,c);let h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}var Yl=new A,_M=new A,yM=new A,vM=new A,MM=[new A,new A,new A,new A,new A,new A],SM=new A,bM=new A,EM=new A,TM=new A,wM=new A,AM=new A,RM=new A,CM=new A,PM=new A,IM=new A,LM=new A,NM=new A,BM=new A,DM=new A;new A;new A;var FM=new A,OM=new A,UM=new A,zM=new A,kM=new A,HM=new A,GM=new A,VM=new A,WM=new A,XM=new A,ep=new vi,qM=new A;new A;var YM=new A,ip=new A,ZM=new A,KM=new A,$M=new A,JM=[0],jM=new A,QM=new A,nc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let i=e;e=t,t=i}return t<<16|e}set(t,e){let i=this.getKey(t,e),n=this.current,r=0;for(;i>n[r];)r++;if(i!==n[r]){for(let o=n.length-1;o>=r;o--)n[o+1]=n[o];n[r]=i}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let i=this.current,n=this.previous,r=i.length,o=n.length,a=0;for(let l=0;l<r;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=h===n[a],c||np(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||np(e,h)}}};function np(s,t){s.push((t&4294901760)>>16,t&65535)}var sd=(s,t)=>s<t?`${s}-${t}`:`${t}-${s}`,pd=class{constructor(){this.data={keys:[]}}get(t,e){let i=sd(t,e);return this.data[i]}set(t,e,i){let n=sd(t,e);this.get(t,e)||this.data.keys.push(n),this.data[n]=i}delete(t,e){let i=sd(t,e),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let i=e.pop();delete t[i]}}},sc=class extends Kl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new A,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new A,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new od,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new hd,this.constraints=[],this.narrowphase=new fd(this),this.collisionMatrix=new Zl,this.collisionMatrixPrevious=new Zl,this.bodyOverlapKeeper=new nc,this.shapeOverlapKeeper=new nc,this.contactmaterials=[],this.contactMaterialTable=new pd,this.defaultMaterial=new an("default"),this.defaultContactMaterial=new Mn(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,i){i instanceof _r?this.raycastClosest(t,e,{skipBackfaces:!0},i):this.raycastAll(t,e,{skipBackfaces:!0},i)}raycastAll(t,e,i,n){return i===void 0&&(i={}),i.mode=Wi.ALL,i.from=t,i.to=e,i.callback=n,rd.intersectWorld(this,i)}raycastAny(t,e,i,n){return i===void 0&&(i={}),i.mode=Wi.ANY,i.from=t,i.to=e,i.result=n,rd.intersectWorld(this,i)}raycastClosest(t,e,i,n){return i===void 0&&(i={}),i.mode=Wi.CLOSEST,i.from=t,i.to=e,i.result=n,rd.intersectWorld(this,i)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof qt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,i=this.bodies,n=i.indexOf(t);if(n!==-1){i.splice(n,1);for(let r=0;r!==i.length;r++)i[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let i=0;i<e.length;i++){let n=e[i].shapes;for(let r=0;r<n.length;r++){let o=n[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let i=Ze.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let n=i-this.lastCallTime;this.step(t,n,e)}this.lastCallTime=i}step(t,e,i){if(i===void 0&&(i=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let n=Ze.now(),r=0;for(;this.accumulator>=t&&r<i&&(this.internalStep(t),this.accumulator-=t,r++,!(Ze.now()-n>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,i=sS,n=rS,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=qt.DYNAMIC,d=-1/0,f=this.constraints,m=nS;l.length();let y=l.x,g=l.y,x=l.z,p=0;for(c&&(d=Ze.now()),p=0;p!==r;p++){let F=o[p];if(F.type===u){let P=F.force,N=F.mass;P.x+=N*y,P.y+=N*g,P.z+=N*x}}for(let F=0,P=this.subsystems.length;F!==P;F++)this.subsystems[F].update();c&&(d=Ze.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=Ze.now()-d);let S=f.length;for(p=0;p!==S;p++){let F=f[p];if(!F.collideConnected)for(let P=i.length-1;P>=0;P-=1)(F.bodyA===i[P]&&F.bodyB===n[P]||F.bodyB===i[P]&&F.bodyA===n[P])&&(i.splice(P,1),n.splice(P,1))}this.collisionMatrixTick(),c&&(d=Ze.now());let v=iS,E=e.length;for(p=0;p!==E;p++)v.push(e[p]);e.length=0;let b=this.frictionEquations.length;for(p=0;p!==b;p++)m.push(this.frictionEquations[p]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,e,v,this.frictionEquations,m),c&&(h.narrowphase=Ze.now()-d),c&&(d=Ze.now()),p=0;p<this.frictionEquations.length;p++)a.addEquation(this.frictionEquations[p]);let _=e.length;for(let F=0;F!==_;F++){let P=e[F],N=P.bi,O=P.bj,k=P.si,X=P.sj,W;if(N.material&&O.material?W=this.getContactMaterial(N.material,O.material)||this.defaultContactMaterial:W=this.defaultContactMaterial,W.friction,N.material&&O.material&&(N.material.friction>=0&&O.material.friction>=0&&N.material.friction*O.material.friction,N.material.restitution>=0&&O.material.restitution>=0&&(P.restitution=N.material.restitution*O.material.restitution)),a.addEquation(P),N.allowSleep&&N.type===qt.DYNAMIC&&N.sleepState===qt.SLEEPING&&O.sleepState===qt.AWAKE&&O.type!==qt.STATIC){let $=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),j=O.sleepSpeedLimit**2;$>=j*2&&(N.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===qt.DYNAMIC&&O.sleepState===qt.SLEEPING&&N.sleepState===qt.AWAKE&&N.type!==qt.STATIC){let $=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),j=N.sleepSpeedLimit**2;$>=j*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,O,!0),this.collisionMatrixPrevious.get(N,O)||(bo.body=O,bo.contact=P,N.dispatchEvent(bo),bo.body=N,O.dispatchEvent(bo)),this.bodyOverlapKeeper.set(N.id,O.id),this.shapeOverlapKeeper.set(k.id,X.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ze.now()-d,d=Ze.now()),p=0;p!==r;p++){let F=o[p];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(S=f.length,p=0;p!==S;p++){let F=f[p];F.update();for(let P=0,N=F.equations.length;P!==N;P++){let O=F.equations[P];a.addEquation(O)}}a.solve(t,this),c&&(h.solve=Ze.now()-d),a.removeAllEquations();let M=Math.pow;for(p=0;p!==r;p++){let F=o[p];if(F.type&u){let P=M(1-F.linearDamping,t),N=F.velocity;N.scale(P,N);let O=F.angularVelocity;if(O){let k=M(1-F.angularDamping,t);O.scale(k,O)}}}this.dispatchEvent(eS),c&&(d=Ze.now());let R=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(p=0;p!==r;p++)o[p].integrate(t,R,I);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ze.now()-d),this.stepnumber+=1,this.dispatchEvent(tS);let D=!0;if(this.allowSleep)for(D=!1,p=0;p!==r;p++){let F=o[p];F.sleepTick(this.time),F.sleepState!==qt.SLEEPING&&(D=!0)}this.hasActiveBodies=D}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Hn,Gn),t){for(let r=0,o=Hn.length;r<o;r+=2)Eo.bodyA=this.getBodyById(Hn[r]),Eo.bodyB=this.getBodyById(Hn[r+1]),this.dispatchEvent(Eo);Eo.bodyA=Eo.bodyB=null}if(e){for(let r=0,o=Gn.length;r<o;r+=2)To.bodyA=this.getBodyById(Gn[r]),To.bodyB=this.getBodyById(Gn[r+1]),this.dispatchEvent(To);To.bodyA=To.bodyB=null}Hn.length=Gn.length=0;let i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(Hn,Gn),i){for(let r=0,o=Hn.length;r<o;r+=2){let a=this.getShapeById(Hn[r]),l=this.getShapeById(Hn[r+1]);Vn.shapeA=a,Vn.shapeB=l,a&&(Vn.bodyA=a.body),l&&(Vn.bodyB=l.body),this.dispatchEvent(Vn)}Vn.bodyA=Vn.bodyB=Vn.shapeA=Vn.shapeB=null}if(n){for(let r=0,o=Gn.length;r<o;r+=2){let a=this.getShapeById(Gn[r]),l=this.getShapeById(Gn[r+1]);Wn.shapeA=a,Wn.shapeB=l,a&&(Wn.bodyA=a.body),l&&(Wn.bodyB=l.body),this.dispatchEvent(Wn)}Wn.bodyA=Wn.bodyB=Wn.shapeA=Wn.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let i=0;i!==e;i++){let n=t[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}};new Fi;var rd=new Wi,Ze=globalThis.performance||{};if(!Ze.now){let s=Date.now();Ze.timing&&Ze.timing.navigationStart&&(s=Ze.timing.navigationStart),Ze.now=()=>Date.now()-s}new A;var tS={type:"postStep"},eS={type:"preStep"},bo={type:qt.COLLIDE_EVENT_NAME,body:null,contact:null},iS=[],nS=[],sS=[],rS=[],Hn=[],Gn=[],Eo={type:"beginContact",bodyA:null,bodyB:null},To={type:"endContact",bodyA:null,bodyB:null},Vn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Wn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var at={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},Sn=27.5,yr=5.6,dp=-12.5,aS=.08,lS=.23,vd=.27,cS=18,fs=1,ps=2,rc=4,_d=8,up=1/120,hS=4,fp=.45,dS=.1,uS=.18,fS=.15,pS=3.2,yd=-20,vr={turf:{friction:.38,restitution:.62},post:{friction:.1,restitution:.85},net:{friction:.8,restitution:.12},defender:{friction:.3,restitution:.55},gk:{friction:.35,restitution:.55}};function ms(s,t,e){return Math.max(t,Math.min(e,s))}var oc=class{constructor(){this.world=new sc,this.world.broadphase=new jl(this.world),this.world.gravity.set(0,dp,0),this.world.allowSleep=!1,this.world.solver.iterations=10,this.modifiers={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},this.materials={ball:new an("ball"),turf:new an("turf"),post:new an("post"),net:new an("net"),defender:new an("defender"),gk:new an("gk")},this.contactMaterials={turf:new Mn(this.materials.ball,this.materials.turf,{...vr.turf}),post:new Mn(this.materials.ball,this.materials.post,{...vr.post}),net:new Mn(this.materials.ball,this.materials.net,{...vr.net}),defender:new Mn(this.materials.ball,this.materials.defender,{...vr.defender}),gk:new Mn(this.materials.ball,this.materials.gk,{...vr.gk})};for(let t of Object.values(this.contactMaterials))this.world.addContactMaterial(t);this.world.defaultContactMaterial.friction=.35,this.world.defaultContactMaterial.restitution=.5,this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.shotContactGrade=null,this.shotSpeed=Sn,this.shotLoft=yr,this.shotImpact=null,this.feverBoost=!1,this.flightTime=0,this._simTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.defenderBodies=new Map,this.gkBody=null,this._gkDims={width:1.35,height:2,depth:.95},this._buildEnvironment(),this._buildBall(),this._buildGoalkeeper(),this._onPreStep=()=>this._applyMagnusForce(),this.world.addEventListener("preStep",this._onPreStep),this.resetRun([])}_buildEnvironment(){let t=new qt({mass:0,material:this.materials.turf,collisionFilterGroup:ps,collisionFilterMask:fs});t.addShape(new ic),t.quaternion.setFromEuler(-Math.PI/2,0,0),t.userData={role:"turf"},this.world.addBody(t);let e=new Ro(at.postRadius,at.postRadius,at.goalHeight,12),i=(u,d,f,m,y)=>{let g=new qt({mass:0,material:this.materials.post,collisionFilterGroup:ps,collisionFilterMask:fs});return g.addShape(m),g.position.set(u,d,f),y&&g.quaternion.setFromEuler(y[0],y[1],y[2]),g.userData={role:"post"},this.world.addBody(g),g};i(-at.halfGoalWidth,at.goalHeight/2,at.goalZ,e),i(at.halfGoalWidth,at.goalHeight/2,at.goalZ,e);let n=new Ro(at.postRadius,at.postRadius,at.halfGoalWidth*2,12);i(0,at.goalHeight,at.goalZ,n,[0,0,Math.PI/2]);let r=new Ao(at.postRadius);i(-at.halfGoalWidth,at.goalHeight,at.goalZ,r),i(at.halfGoalWidth,at.goalHeight,at.goalZ,r);let o=.125,a=(u,d,f,m,y,g)=>{let x=new qt({mass:0,material:this.materials.net,collisionFilterGroup:ps,collisionFilterMask:fs});x.addShape(new Xn(new A(u,d,f))),x.position.set(m,y,g),x.userData={role:"net"},this.world.addBody(x)};a(at.halfGoalWidth+o*2,at.goalHeight/2+o,o,0,at.goalHeight/2,at.goalZ-at.goalDepth-o),a(at.halfGoalWidth+o*2,o,at.goalDepth/2+o,0,at.goalHeight+o,at.goalZ-at.goalDepth/2),a(o,at.goalHeight/2+o,at.goalDepth/2+o,-at.halfGoalWidth-o,at.goalHeight/2,at.goalZ-at.goalDepth/2),a(o,at.goalHeight/2+o,at.goalDepth/2+o,at.halfGoalWidth+o,at.goalHeight/2,at.goalZ-at.goalDepth/2);let l=.4,c=(u,d,f,m,y,g)=>{let x=new qt({mass:0,material:this.materials.turf,collisionFilterGroup:ps,collisionFilterMask:fs});x.addShape(new Xn(new A(u,d,f))),x.position.set(m,y,g),x.userData={role:"board"},this.world.addBody(x)},h=Math.max(Math.abs(at.startZ),Math.abs(at.goalZ))+7;c(l,1.5,h,-at.halfWidth-l,1.5,0),c(l,1.5,h,at.halfWidth+l,1.5,0),c(at.halfWidth+l*2,4,l,0,4,at.goalZ-6-l),c(at.halfWidth+l*2,2,l,0,2,at.startZ+6+l)}_buildBall(){this.ballBody=new qt({mass:fp,material:this.materials.ball,linearDamping:dS,angularDamping:uS,collisionFilterGroup:fs,collisionFilterMask:ps}),this.ballBody.addShape(new Ao(at.ballRadius)),this.ballBody.userData={role:"ball"},this.world.addBody(this.ballBody),this.ballBody.addEventListener("collide",t=>this._handleBallCollide(t))}_buildGoalkeeper(){let{width:t,height:e,depth:i}=this._gkDims;this.gkBody=new qt({mass:0,type:qt.KINEMATIC,material:this.materials.gk,collisionFilterGroup:0,collisionFilterMask:0}),this.gkBody.addShape(new Xn(new A(t/2,e/2,i/2))),this.gkBody.position.set(0,yd,0),this.gkBody.userData={role:"gk"},this.world.addBody(this.gkBody)}_replaceBoxShape(t,e,i,n){for(;t.shapes.length>0;)t.removeShape(t.shapes[0]);t.addShape(new Xn(new A(e/2,i/2,n/2))),t.updateBoundingRadius()}_handleBallCollide(t){let e=t.body,i=e?.userData?.role;if(i){if(i==="post"){if(this._simTime-this._lastPostTime>=fS){this._lastPostTime=this._simTime,this.hitPost=!0;let n=t.contact?Math.abs(t.contact.getImpactVelocityAlongNormal()):0,r=Math.max(n,this.ballBody.velocity.length());this._pendingEvents.push({type:"post",speed:r})}return}!this.inFlight||this.resolved||(i==="defender"?(this.resolved=!0,this._pendingEvents.push({type:"blocked",defenderId:e.userData.defenderId})):i==="gk"&&(this.resolved=!0,this._pendingEvents.push({type:"saved"})))}}_applyMagnusForce(){if(!this.inFlight||this.resolved||this.ballBody.position.y<=at.ballRadius+.05||Math.abs(this.shotCurve)<=.01)return;let t=this.ballBody.velocity.x,e=this.ballBody.velocity.z,i=Math.hypot(t,e);if(i<.5)return;let n=-e/i,r=t/i,o=this.shotCurve*cS*(this.feverBoost?1.35:1)*Math.min(1.3,i/Sn)*fp*this.modifiers.curveScale;this.ballBody.force.x+=n*o,this.ballBody.force.z+=r*o}_computeMissCm(t,e){let i=Math.max(0,Math.abs(t)-at.halfGoalWidth),n=Math.max(0,e-at.goalHeight);return Math.max(1,Math.round(Math.hypot(i,n)*100))}setModifiers({gravityScale:t=1,frictionScale:e=1,restitutionScale:i=1,curveScale:n=1}={}){this.modifiers={gravityScale:t,frictionScale:e,restitutionScale:i,curveScale:n},this.world.gravity.set(0,dp*t,0);for(let[r,o]of Object.entries(this.contactMaterials)){let a=vr[r];o.friction=Math.max(0,a.friction*e),o.restitution=ms(a.restitution*i,0,.98)}}resetRun(t=[]){for(let e of this.defenderBodies.values())this.world.removeBody(e.body);this.defenderBodies.clear();for(let e of t)this.syncDefenderBody(e.id,e.x??0,e.z??0,e.radius??.62,e.height??1.85,e.active!==!1,e.baseY??0);this.gkBody.position.set(0,yd,0),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=0,this.gkBody.collisionFilterMask=0,this.gkBody.updateAABB(),this.ballBody.position.set(0,at.ballRadius,at.startZ-1.2),this.ballBody.velocity.set(0,0,0),this.ballBody.angularVelocity.set(0,0,0),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0),this.ballBody.quaternion.set(0,0,0,1),this.ballBody.collisionFilterMask=ps,this.ballBody.updateAABB(),this.ballBody.wakeUp(),this.inFlight=!1,this.hitPost=!1,this.resolved=!1,this.shotCurve=0,this.shotAimOffset=0,this.shotDistance=0,this.shotContactGrade=null,this.shotSpeed=Sn,this.shotLoft=yr,this.shotImpact=null,this.feverBoost=!1,this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[]}setBallDribbleTarget(t,e,i=1/60){if(this.inFlight)return;let n=Math.max(i,up),r=t-this.ballBody.position.x,o=e-this.ballBody.position.z,a=Math.max(n,.065),l=r/a,c=o/a,h=24,u=Math.hypot(l,c);if(u>h){let d=h/u;l*=d,c*=d}this.ballBody.velocity.x=l,this.ballBody.velocity.z=c,this.ballBody.position.y<at.ballRadius&&(this.ballBody.position.y=at.ballRadius,this.ballBody.velocity.y=Math.max(0,this.ballBody.velocity.y)),this.ballBody.angularVelocity.set(c/at.ballRadius,0,-l/at.ballRadius),this.ballBody.wakeUp()}shootFixedPower(t,e=0,i=!1,n=0,r=0){let o=Number.isFinite(n)?n:0,a=ms(Number.isFinite(e)?e:0,-1,1),l=ms(Number.isFinite(r)?r:0,-1,1),c=o-l*lS,h=-Math.sin(c),u=-Math.cos(c);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=a,this.shotAimOffset=l,this.shotContactGrade=null,this.shotSpeed=Sn,this.shotLoft=yr,this.shotImpact=null,this.feverBoost=!!i,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-at.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=ps|rc|_d,this.ballBody.position.set(t.x+h*.9,at.ballRadius+.06,t.z+u*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let d=c+a*aS,f=-Math.sin(d)*Sn,m=yr,y=-Math.cos(d)*Sn;this.ballBody.velocity.set(f,m,y),this.ballBody.angularVelocity.set(0,-a*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}shootWithImpact(t,e={}){let{speed:i=Sn,loft:n=yr,curve:r=0,aimYaw:o=0,aimOffset:a=0,contactGrade:l="CLEAN",feverBoost:c=!1,impact:h=null}=e,u=Number.isFinite(o)?o:0,d=ms(Number.isFinite(i)?i:Sn,5,36),f=ms(Number.isFinite(n)?n:yr,1,11.5),m=ms(Number.isFinite(r)?r:0,-1.25,1.25),y=ms(Number.isFinite(a)?a:0,-1.15,1.15),g=u-y*vd,x=-Math.sin(g),p=-Math.cos(g);this.inFlight=!0,this.resolved=!1,this.hitPost=!1,this.shotCurve=m,this.shotAimOffset=y,this.shotContactGrade=l,this.shotSpeed=d,this.shotLoft=f,this.shotImpact=h,this.feverBoost=!!c,this.shotDistance=Math.hypot(t.x,Math.max(0,t.z-at.goalZ)),this.flightTime=0,this._lastPostTime=-1,this._pendingEvents=[],this.ballBody.collisionFilterMask=ps|rc|_d,this.ballBody.position.set(t.x+x*.9,at.ballRadius+.06,t.z+p*.9),this.ballBody.force.set(0,0,0),this.ballBody.torque.set(0,0,0);let S=g+m*.068,v=-Math.sin(S)*d,E=f,b=-Math.cos(S)*d;this.ballBody.velocity.set(v,E,b),this.ballBody.angularVelocity.set((f-5.2)*2.4,-m*18,0),this.ballBody.updateAABB(),this.ballBody.wakeUp()}syncDefenderBody(t,e,i,n=.62,r=1.85,o=!0,a=0){let l=Number.isFinite(a)?a:0,c=n*2.05,h=.9,u=this.defenderBodies.get(t);if(u)(Math.abs(u.width-c)>.01||Math.abs(u.height-r)>.01)&&(this._replaceBoxShape(u.body,c,r,h),u.width=c,u.height=r,u.depth=h);else{let d=new qt({mass:0,type:qt.KINEMATIC,material:this.materials.defender,collisionFilterGroup:o?rc:0,collisionFilterMask:o?fs:0});d.addShape(new Xn(new A(c/2,r/2,h/2))),d.userData={role:"defender",defenderId:t},this.world.addBody(d),u={body:d,width:c,height:r,depth:h},this.defenderBodies.set(t,u)}o?(u.body.position.set(e,l+r/2,i),u.body.collisionFilterGroup=rc,u.body.collisionFilterMask=fs):(u.body.position.set(e,yd,i),u.body.collisionFilterGroup=0,u.body.collisionFilterMask=0),u.body.velocity.set(0,0,0),u.body.updateAABB()}syncGoalkeeperBody(t,e,i,n=1.35,r=2){(Math.abs(this._gkDims.width-n)>.01||Math.abs(this._gkDims.height-r)>.01)&&(this._replaceBoxShape(this.gkBody,n,r,.95),this._gkDims={width:n,height:r,depth:.95}),this.gkBody.position.set(t,e,i),this.gkBody.velocity.set(0,0,0),this.gkBody.collisionFilterGroup=_d,this.gkBody.collisionFilterMask=fs,this.gkBody.updateAABB()}step(t){let e=ms(Number.isFinite(t)?t:0,0,.1);this._pendingEvents=[],e>0&&(this.world.step(up,e,hS),this._simTime+=e,this.inFlight&&!this.resolved&&(this.flightTime+=e));let i=this._pendingEvents;if(this._pendingEvents=[],this.inFlight&&!this.resolved){let n=this.ballBody.position,r=this.ballBody.velocity,o=n.z<at.goalZ-at.ballRadius*.4,a=Math.abs(n.x)<at.halfGoalWidth-at.ballRadius*.1,l=n.y<at.goalHeight-at.ballRadius*.1;if(o&&a&&l){this.resolved=!0;let c=n.x,h=n.y,u=Math.abs(c)>at.halfGoalWidth-1.35&&h>at.goalHeight-1.15;i.push({type:"goal",meta:{distance:this.shotDistance,curve:this.shotCurve,aimOffset:this.shotAimOffset,contactGrade:this.shotContactGrade,speed:this.shotSpeed,loft:this.shotLoft,topCorner:u,postAndIn:this.hitPost,impactX:c,impactY:h}})}else n.z<at.goalZ-.55?(this.resolved=!0,i.push({type:this.hitPost?"post_miss":"wide",missCm:this._computeMissCm(n.x,n.y)})):this.hitPost&&r.z>.5&&n.z>at.goalZ+.2?(this.resolved=!0,i.push({type:"post_miss",missCm:this._computeMissCm(n.x,n.y)})):this.shotContactGrade==="WHIFF"&&this.flightTime>1.05?(this.resolved=!0,i.push({type:"whiff"})):this.flightTime>pS&&(this.resolved=!0,i.push({type:"wide",missCm:100}))}return i}getBallTransform(){let t=this.ballBody.position,e=this.ballBody.quaternion,i=this.ballBody.velocity;return{pos:{x:t.x,y:t.y,z:t.z},quat:{x:e.x,y:e.y,z:e.z,w:e.w},vel:{x:i.x,y:i.y,z:i.z},spinY:this.shotCurve,inFlight:this.inFlight}}};var Co={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,ballRadius:.34},ac={PRESSER:{color:"#ef4444"},MARKER:{color:"#f97316"},BLOCKER:{color:"#a855f7"},GK:{color:"#facc15"}};function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function mS(s,t,e,i,n,r){let o=n-e,a=r-i,l=o*o+a*a;if(l<1e-8)return Math.hypot(s-e,t-i);let c=Wt(((s-e)*o+(t-i)*a)/l,0,1);return Math.hypot(s-(e+o*c),t-(i+a*c))}var lc=class{constructor(t=Co){this.pitch={...Co,...t},this.wave=1,this.isSpecialWave=null,this.isShotLab=!1,this.isFreeKick=!1,this.labDefenderMode=null,this.labTime=0,this.defenders=[],this.gk=null,this.spawnWave(1)}_makeDefender(t,e,i,n,r,o=null){return{id:t,role:e,number:i,color:ac[e].color,x:n,y:0,z:r,vx:0,vz:0,facing:0,active:!1,warning:!1,beaten:!1,stunTimer:0,stunVelX:0,runCycle:0,wallOffsetX:o,sliding:!1,slideUsed:!1,slideTimer:0,slideVx:0,slideVz:0,jumping:!1,jumpTimer:0,wallRole:null}}_snapshotDefender(t){return{id:t.id,role:t.role,number:t.number,color:t.color,x:t.x,y:t.y??0,z:t.z,vx:t.vx,vz:t.vz,facing:t.facing,active:t.active,warning:t.warning,beaten:t.beaten,stunTimer:t.stunTimer,stunVelX:t.stunVelX,runCycle:t.runCycle,sliding:!!t.sliding,jumping:!!t.jumping,wallRole:t.wallRole??null}}spawnWave(t=1){if(this.wave=Math.max(1,Math.floor(t)),this.isShotLab=!1,this.isFreeKick=!1,this.labDefenderMode=null,this.labTime=0,this.wave%3===0?this.isSpecialWave=this.wave/3%2===1?"GOLDEN":"WALL":this.isSpecialWave=null,this.isSpecialWave==="WALL"){let e=[-2.2,-.75,.75,2.2],i=[3,4,5,6];this.defenders=e.map((n,r)=>this._makeDefender(`def-wall-${r+1}`,"BLOCKER",i[r],n,-13,n))}else this.wave===1?this.defenders=[this._makeDefender("def-1","PRESSER",4,.4,16),this._makeDefender("def-2","MARKER",5,-1.6,2),this._makeDefender("def-3","BLOCKER",6,.8,-11)]:this.wave===2?this.defenders=[this._makeDefender("def-1","PRESSER",4,.5,18),this._makeDefender("def-2","MARKER",5,-1.8,6),this._makeDefender("def-3","PRESSER",3,2,-4),this._makeDefender("def-4","BLOCKER",6,-.6,-15)]:this.wave<5?this.defenders=[this._makeDefender("def-1","PRESSER",4,-.6,20),this._makeDefender("def-2","MARKER",5,1.8,11),this._makeDefender("def-3","PRESSER",3,-2,2),this._makeDefender("def-4","MARKER",2,1.2,-7),this._makeDefender("def-5","BLOCKER",6,-.5,-16)]:this.defenders=[this._makeDefender("def-1","PRESSER",4,-.8,20),this._makeDefender("def-2","MARKER",5,2.1,13),this._makeDefender("def-3","PRESSER",3,-2.2,6),this._makeDefender("def-4","MARKER",2,1.6,-1),this._makeDefender("def-5","PRESSER",8,-1.5,-9),this._makeDefender("def-6","BLOCKER",6,.4,-16)];return this.gk={id:"gk-1",role:"GK",number:1,color:ac.GK.color,x:0,y:0,z:this.pitch.goalZ+1.8,vx:0,vz:0,facing:0,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:!1,blockWidth:1.24,diveSpeed:4.4,startDiveX:0,targetDiveX:0,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:this.isSpecialWave}}spawnShotLab({strikerX:t=0,distance:e=20,defenderMode:i="SWAY"}={}){this.isShotLab=!0,this.isFreeKick=!1,this.labDefenderMode=i,this.isSpecialWave=null,this.labTime=0,this.wave=2;let n=Wt(Number.isFinite(t)?t:0,-8.5,8.5),r=Wt(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ);if(i==="NONE"||i==="GK_RUSH")this.defenders=[];else{let h=Math.min(.65,5.8/Math.max(6,r-this.pitch.goalZ)),u=n*(1-h),d=r+(this.pitch.goalZ-r)*h,f=i==="STATIC",m=f?Wt(u+.65,-4.5,4.5):u,y=f?m:Wt(u,-5.5,5.5),g=this._makeDefender("lab-blocker-1","BLOCKER",6,y,d);g.labMode=f?"STATIC":"SWAY",g.labBaseX=m,g.labAmp=f?0:2.35,g.facing=Math.atan2(n-y,r-d),this.defenders=[g]}let o=i==="GK_RUSH",a=0,l=this.pitch.goalZ+1.8,c=0;if(o){l=Wt(r-4.5,-29,-18);let h=Math.max(.01,r-this.pitch.goalZ),u=Wt((l-this.pitch.goalZ)/h,0,1);a=Wt(n*u,-2.8,2.8),c=Math.atan2(n-a,r-l)}return this.gk={id:"gk-1",role:"GK",number:1,color:ac.GK.color,x:a,y:0,z:l,vx:0,vz:0,facing:c,diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:o,blockWidth:o?1.68:1.24,diveSpeed:4.5,startDiveX:a,targetDiveX:a,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:null}}spawnFreeKick({strikerX:t=-2.5,distance:e=21,wallCount:i=3}={}){this.isFreeKick=!0,this.isShotLab=!1,this.labDefenderMode=null,this.isSpecialWave=null,this.labTime=0;let n=Wt(Number.isFinite(t)?t:-2.5,-7,7),r=Wt(this.pitch.goalZ+(Number.isFinite(e)?e:21),this.pitch.goalZ+14,this.pitch.startZ),o=Math.round(Wt(Number.isFinite(i)?i:3,3,4)),l=(n>=0?1.85:-1.85)-n,c=this.pitch.goalZ-r,h=Math.hypot(l,c)||1,u=l/h,d=c/h,f=n+u*9.15,m=r+d*9.15,y=-d,g=u,x=-this.pitch.halfWidth+.8,p=this.pitch.halfWidth-.8,S=this.pitch.goalZ+2.5,v=this.pitch.startZ+4;this.defenders=[];for(let _=0;_<o;_+=1){let M=(_-(o-1)/2)*.95,C=Wt(f+y*M,x,p),R=Wt(m+g*M,S,v),I=this._makeDefender(`fk-wall-${_+1}`,"BLOCKER",3+_,C,R,M);I.wallRole="FK_WALL",I.active=!0,I.jumping=!1,I.jumpTimer=0,I.y=0,I.facing=Math.atan2(n-C,r-R),this.defenders.push(I)}let E=n>=0?-1.45:1.45,b=this.pitch.goalZ+1.8;return this.gk={id:"gk-1",role:"GK",number:1,color:ac.GK.color,x:E,y:0,z:b,vx:0,vz:0,facing:Math.atan2(n-E,r-b),diveDir:0,diveProgress:0,reactionTimer:0,reacting:!1,rushActive:!1,angleClosing:!1,blockWidth:1.24,diveSpeed:4.5,startDiveX:E,targetDiveX:E,beaten:!1,stunTimer:0,runCycle:0},{defenders:this.getDefenders(),goalkeeper:this.getGoalkeeper(),isSpecialWave:null}}applyPhantomStun(t,e,i=1){let n=this.defenders.filter(h=>h.beaten||h.z>=e?!1:Math.hypot(h.x-t,h.z-e)<=8.5);if(n.length===0)return[];let r=n.filter(h=>h.role==="BLOCKER"),o=r.length>0?r:n,a=o[0],l=Math.hypot(a.x-t,a.z-e);for(let h=1;h<o.length;h+=1){let u=Math.hypot(o[h].x-t,o[h].z-e);u<l&&(l=u,a=o[h])}let c=i<0?1:-1;return a.stunTimer=1.15,a.stunVelX=c*6.6,a.active=!1,a.warning=!1,a.sliding=!1,a.slideTimer=0,[a.id]}onShotFired(t,e,i=0,n=27.5,r=0,o=0){let a=Number.isFinite(r)?r:0,l=Wt(Number.isFinite(o)?o:0,-1,1),c=Number.isFinite(i)?i:0,h=Math.max(5,Number.isFinite(n)?n:27.5),d=a-l*.23+c*.068,f=-Math.sin(d)*h,m=-Math.cos(d)*h,y=this.pitch.goalZ+1.8,g=Math.max(.05,(y-e)/Math.min(-1,m)),x=Math.hypot(f,m),p=x>1e-6?-m/x:1,S=c*18,v=t+f*g+.5*S*.56*p*g*g,E=Math.abs(c)>=.35?.04:0;if(this.isFreeKick){for(let b of this.defenders)b.wallRole==="FK_WALL"&&(b.jumping=!0,b.jumpTimer=.55);this.gk.reactionTimer=.23+E,this.gk.diveSpeed=4.5}else this.gk.reactionTimer=this.isShotLab?.21+E:Math.max(.15,.22-(this.wave-1)*.014)+E,this.gk.diveSpeed=this.isShotLab?4.5:Math.min(6.2,4.4+(this.wave-1)*.34);this.gk.startDiveX=this.gk.x,this.gk.targetDiveX=Wt(v,-3.25,3.25),this.gk.diveDir=Math.sign(this.gk.targetDiveX-this.gk.x),this.gk.diveProgress=0,this.gk.reacting=!0,this.gk.rushActive=!1}update(t,e,i=!1,n=null){let r=[];if(t<=0)return r;let o=-this.pitch.halfWidth+.8,a=this.pitch.halfWidth-.8,l=this.pitch.goalZ+2.5,c=this.pitch.startZ+4,h=e.skill==="MARSEILLE"&&e.elapsed-e.lastSkillTime<=.25,u=e.skill==="MARSEILLE"&&e.elapsed-e.lastSkillTime<=.22,d=!!e.isCharging&&!this.isShotLab&&!this.isFreeKick,f=d?1.25:1,m=d?1.42:1.05,y=n?.x??n?.pos?.x??e.ballTarget?.x??e.x,g=n?.z??n?.pos?.z??e.ballTarget?.z??e.z-1.25;this.isShotLab&&(this.labTime+=t);for(let p of this.defenders){let S=!1;if(this.isFreeKick){if(p.wallRole==="FK_WALL"){if(p.jumping||p.jumpTimer>0){p.jumpTimer=Math.max(0,p.jumpTimer-t);let v=1-p.jumpTimer/.55;p.y=Math.sin(Wt(v,0,1)*Math.PI)*.56,p.jumpTimer===0&&(p.jumping=!1,p.y=0)}else p.y=0,p.jumping=!1;p.active=!0,p.vx=0,p.vz=0}continue}if(p.stunTimer>0)p.stunTimer=Math.max(0,p.stunTimer-t),p.active=!1,p.warning=!1,p.sliding=!1,p.x=Wt(p.x+p.stunVelX*t,o,a),p.vx=p.stunVelX,p.vz=0,p.stunVelX*=Math.exp(-2.6*t);else if(this.isShotLab)if(p.labMode==="SWAY"){let v=Wt(p.labBaseX+Math.sin(this.labTime*1.65)*p.labAmp,-5.5,5.5);p.vx=(v-p.x)/Math.max(t,1e-4),p.x=v,p.vz=0,p.facing=Math.atan2(e.x-p.x,e.z-p.z),p.runCycle+=Math.abs(p.vx)*t*.9}else p.labMode==="STATIC"&&(p.vx=0,p.vz=0,p.facing=Math.atan2(e.x-p.x,e.z-p.z));else if(p.beaten){p.active=!1,p.warning=!1,p.sliding=!1,p.vx*=Math.exp(-5*t),p.vz*=Math.exp(-5*t),p.x=Wt(p.x+p.vx*t,o,a),p.z=Wt(p.z+p.vz*t,l,c);continue}else if(!i&&!e.hasShot){let v=e.z-p.z,E=e.x-p.x,b=Math.hypot(E,v);if(p.role==="PRESSER")if(p.active=v<15&&v>-1,p.sliding){p.slideTimer=Math.max(0,p.slideTimer-t),p.vx=p.slideVx,p.vz=p.slideVz;let _=Math.exp(-1.6*t);p.slideVx*=_,p.slideVz*=_,p.facing=Math.atan2(p.slideVx,p.slideVz),p.warning=!0,p.active=!0,p.slideTimer===0&&(S=!0)}else if(p.warning=p.active&&b<6.5,p.active&&!p.slideUsed&&b<6.4&&v>1.8){let _=y-p.x,M=g-p.z,C=Math.hypot(_,M),R=C>1e-4?_/C:0,I=C>1e-4?M/C:1;p.sliding=!0,p.slideUsed=!0,p.slideTimer=.48,p.slideVx=R*9.2,p.slideVz=I*9.2,p.vx=p.slideVx,p.vz=p.slideVz,p.facing=Math.atan2(p.slideVx,p.slideVz),p.warning=!0}else if(p.active){let _=4+this.wave*.25;p.vx=Wt(E*3.5,-2.8,2.8),p.vz=v>0?Math.min(_,Math.max(1.5,v*2.5)):0,p.facing=Math.atan2(E,v),p.runCycle+=Math.hypot(p.vx,p.vz)*t*.95}else p.vx=0,p.vz=0;else if(p.role==="MARKER")p.active=v<16&&v>-1,p.warning=b<5,p.active?(p.vx=Wt(E*6,-5.4,5.4),p.vz=b<14&&v>0?2.4+this.wave*.18:0,p.facing=Math.atan2(E,v),p.runCycle+=Math.hypot(p.vx,p.vz)*t*.95):(p.vx=0,p.vz=0);else if(p.role==="BLOCKER"){p.active=v<22&&v>-1,p.warning=b<5.5;let _=p.wallOffsetX!==null,M=_?Wt(e.x*.35+p.wallOffsetX,-7.5,7.5):e.x*.72,C=_?3.2:4.2;p.vx=Wt((M-p.x)*4.5,-C,C),!_&&p.z>-18&&v<18?p.vz=-Math.min(2.3,(p.z+18)*1.4):p.vz=0,p.facing=Math.atan2(E,v),p.runCycle+=Math.hypot(p.vx,p.vz)*t*.9}p.active&&d&&!p.sliding&&(p.vx*=f,p.vz*=f),p.x=Wt(p.x+p.vx*t,o,a),p.z=Wt(p.z+p.vz*t,l,c)}else p.warning=!1,p.sliding=!1,p.vx*=Math.exp(-6*t),p.vz*=Math.exp(-6*t);if(!this.isShotLab&&!this.isFreeKick&&!e.hasShot&&!p.beaten){if(e.z<p.z-.85){p.beaten=!0,p.active=!1,p.warning=!1,p.sliding=!1;let v=e.elapsed-e.lastSkillTime<=.45&&e.lastSkillType!=="NONE",E=Math.abs(e.x-p.x)<1.35;r.push({type:"dodged",defender:this._snapshotDefender(p),perfectTiming:v,closeShave:E,slideDodged:!!p.slideUsed,skill:e.lastSkillType})}else if(p.stunTimer<=0){let v=Math.hypot(y-p.x,g-p.z),E=Math.hypot(e.x-p.x,e.z-p.z);p.sliding?!u&&(v<1.05||E<.88)&&r.push({type:"tackled",reason:"slide_tackle",defender:this._snapshotDefender(p)}):e.ballExposed&&p.active?v<1.22&&r.push({type:"tackled",reason:"heavy_touch",defender:this._snapshotDefender(p)}):!(p.role==="PRESSER"&&(e.skill==="CUT"||e.skill==="TAP_TOUCH"||e.skill==="MARSEILLE")||p.role==="MARKER"&&e.skill==="MARSEILLE"||p.role==="BLOCKER"&&h)&&E<m&&r.push({type:"tackled",reason:"tackle",defender:this._snapshotDefender(p)})}}S&&(p.sliding=!1,p.warning=!1)}let x=this.defenders.reduce((p,S)=>!S.beaten&&S.z<e.z?p+1:p,0);return this._updateGoalkeeper(t,e,i,n,r,x),r}_updateGoalkeeper(t,e,i,n,r,o=0){let a=this.gk,l=this.pitch.goalZ+1.8;if(!i){let u=e.x-a.x,d=e.z-a.z;if(a.facing=Math.atan2(u,d),this.isFreeKick){a.angleClosing=!1,a.rushActive=!1,a.vx=0,a.vz=0,a.z=l;return}if(this.isShotLab&&this.labDefenderMode==="GK_RUSH"){let f=Wt(e.z-4.2,-29,-17),m=Math.max(.01,e.z-this.pitch.goalZ),y=Wt((f-this.pitch.goalZ)/m,0,1),x=Wt(e.x*y,-2.8,2.8)-a.x,p=f-a.z,S=Math.hypot(x,p);if(S>.005){let v=Math.min(5.8,S*6.5),E=Math.min(S,v*t);a.vx=x/S*(E/t),a.vz=p/S*(E/t),a.x=Wt(a.x+a.vx*t,-2.8,2.8),a.z=Wt(a.z+a.vz*t,-29,-17),a.runCycle+=E*.85}else a.vx=0,a.vz=0;a.angleClosing=!0,a.blockWidth=1.68,a.rushActive=!1}else if(!this.isShotLab&&!e.hasShot&&o===0&&e.z<-16){a.angleClosing=!0,a.rushActive=!0,a.blockWidth=1.68;let f=e.z-this.pitch.goalZ;if(f<6.5){let m=Math.hypot(u,d);m>.01&&(a.vx=u/m*5.8,a.vz=d/m*5.8,a.x=Wt(a.x+a.vx*t,-3.6,3.6),a.z=Wt(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=5.8*t*.95),Math.hypot(e.x-a.x,e.z-a.z)<1.15&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{let m=Wt(Math.min(-25.5,e.z-3.2),l,this.pitch.goalZ+9),y=Math.max(.01,f),g=Wt((m-this.pitch.goalZ)/y,0,1),p=Wt(e.x*g,-2.8,2.8)-a.x,S=m-a.z,v=Math.hypot(p,S);if(v>.005){let E=Math.min(6.2,v*4.5),b=Math.min(v,E*t);a.vx=p/v*(b/t),a.vz=S/v*(b/t),a.x=Wt(a.x+a.vx*t,-2.8,2.8),a.z=Wt(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=b*.95}else a.vx=0,a.vz=0}}else if(!this.isShotLab&&!e.hasShot&&e.z-this.pitch.goalZ<8.5){a.angleClosing=!1,a.blockWidth=1.24,a.rushActive=!0;let f=Math.hypot(u,d);f>.01&&(a.vx=u/f*5.8,a.vz=d/f*5.8,a.x=Wt(a.x+a.vx*t,-3.6,3.6),a.z=Wt(a.z+a.vz*t,l,this.pitch.goalZ+9),a.runCycle+=5.8*t*.95),Math.hypot(e.x-a.x,e.z-a.z)<1.05&&r.push({type:"tackled",defender:this.getGoalkeeper()})}else{a.angleClosing=!1,a.blockWidth=1.24,a.rushActive=!1;let f=Wt(e.x*.45,-2.6,2.6),m=Wt((f-a.x)*5,-4.5,4.5);a.vx=m,a.vz=Wt((l-a.z)*4,-4,4),a.x=Wt(a.x+a.vx*t,-2.6,2.6),a.z=a.z+a.vz*t,a.runCycle+=Math.abs(a.vx)*t*.8}return}if(a.rushActive=!1,a.reactionTimer>0){a.reactionTimer=Math.max(0,a.reactionTimer-t),a.vx=0,a.vz=0,n&&(a.facing=Math.atan2(n.x-a.x,n.z-a.z));return}let c=a.targetDiveX-a.x;if(Math.abs(c)>.01){let u=Math.sign(c)*Math.min(Math.abs(c),a.diveSpeed*t);a.x=Wt(a.x+u,-3.5,3.5),a.vx=u/t,a.diveDir=Math.sign(c)}else a.vx=0;let h=Math.abs(a.targetDiveX-a.startDiveX);h>.15?a.diveProgress=Wt(Math.abs(a.x-a.startDiveX)/h,0,1):a.diveProgress=Wt(a.diveProgress+t*3,0,1)}getDefenders(){return this.defenders.map(t=>this._snapshotDefender(t))}getGoalkeeper(){let t=this.gk;return{id:t.id,role:"GK",number:1,color:t.color,x:t.x,y:t.y,z:t.z,facing:t.facing,diveDir:t.diveDir,diveProgress:t.diveProgress,reacting:!!t.reacting,rushActive:t.rushActive,angleClosing:!!t.angleClosing,blockWidth:t.blockWidth??1.24,beaten:!1,stunTimer:0,runCycle:t.runCycle}}getLaneTelemetry(t,e){let i=0,n=[];for(let o of this.defenders)!o.beaten&&o.z<e&&(i+=1,o.stunTimer<=0&&n.push(o));let r=o=>{for(let a of n)if(mS(a.x,a.z,t,e,o,this.pitch.goalZ)<=1.15)return!1;return!0};return{defendersAhead:i,distanceToGoal:Math.round(Math.hypot(t,Math.max(0,e-this.pitch.goalZ))*10)/10,openAngles:{left:r(-2.4),center:r(0),right:r(2.4)}}}};function Mi(s,t,e){return Math.max(t,Math.min(e,s))}function cc(s){return s<0?-1:1}var hc=class{constructor(t=Co){this.pitch={...Co,...t},this.reset(1)}reset(t=1){let e=Math.max(1,Math.floor(t));this.wave=e,this.x=0,this.z=this.pitch.startZ,this.baseSpeed=8.2+Math.min(1.4,(e-1)*.25),this.vx=0,this.vz=-this.baseSpeed,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.skillDir=1,this.targetX=0,this.hasShot=!1,this.runCycle=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0,this.facingYaw=0,this.shotLabStationary=!1,this.isCharging=!1,this.touchStrength=.65,this.isHeavyTouch=!1,this.ballExposedTimer=0,this.burstTimer=0,this.lastForwardTapTime=-99}setupShotLabSpot({x:t=0,distance:e=20,gkX:i=0}={}){this.shotLabStationary=!0,this.isCharging=!1,this.hasShot=!1,this.x=Mi(Number.isFinite(t)?t:0,-8.5,8.5),this.targetX=this.x,this.z=Mi(this.pitch.goalZ+(Number.isFinite(e)?e:20),this.pitch.goalZ+10,this.pitch.startZ),this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.lastSkillTime=-99,this.lastSkillType="NONE",this.elapsed=0,this.touchStrength=.65,this.isHeavyTouch=!1,this.ballExposedTimer=0,this.burstTimer=0,this.lastForwardTapTime=-99;let n=Mi((Number.isFinite(i)?i:0)*.3,-1.8,1.8);this.facingYaw=Math.atan2(this.x-n,Math.max(4.5,this.z-this.pitch.goalZ))}setupFreeKickSpot({x:t=-2.5,distance:e=21,gkX:i=1.45}={}){let n=Mi(Number.isFinite(t)?t:-2.5,-7,7),r=Mi(Number.isFinite(e)?e:21,14,this.pitch.startZ-this.pitch.goalZ),o=Number.isFinite(i)?i:1.45;this.setupShotLabSpot({x:n,distance:r,gkX:o})}triggerGesture(t,e=null){if(!t||this.hasShot)return{accepted:!1,skill:this.skill,stunnedIds:[]};switch(t.type){case"TAP_TOUCH":{let i=t.direction===0?0:cc(t.direction);if(i===0){let n=!!t.rapidForward||this.elapsed-this.lastForwardTapTime<=.45;return this.lastForwardTapTime=this.elapsed,this.targetX=this.x,this.skill="TAP_TOUCH",this.skillDuration=.22,this.skillTimer=.22,this.skillDir=0,this.burstTimer=.24,this.touchStrength=.45,this.isHeavyTouch=!1,this.ballExposedTimer=n?.24:0,this.lastSkillTime=this.elapsed,this.lastSkillType="TAP_TOUCH",{accepted:!0,skill:"TAP_TOUCH",direction:0,rapidForward:n,stunnedIds:[]}}return this.targetX=Mi(this.x+i*1.15,-8.5,8.5),this.skill="TAP_TOUCH",this.skillDuration=.19,this.skillTimer=.19,this.skillDir=i,this.touchStrength=.35,this.isHeavyTouch=!1,this.ballExposedTimer=0,this.lastSkillTime=this.elapsed,this.lastSkillType="TAP_TOUCH",{accepted:!0,skill:"TAP_TOUCH",direction:i,rapidSwitch:!!t.rapidSwitch,stunnedIds:[]}}case"CUT":{let i=cc(t.direction??1),n=Mi(Number.isFinite(t.touchStrength)?t.touchStrength:.65,.35,1.35),r=!!t.isHeavyTouch||n>=.92,o=1.45+n*2.35;return this.targetX=Mi(this.x+i*o,-8.5,8.5),this.skill="CUT",this.skillDuration=r?.38:.24,this.skillTimer=this.skillDuration,this.skillDir=i,this.touchStrength=n,this.isHeavyTouch=r,this.ballExposedTimer=r?.42:0,this.lastSkillTime=this.elapsed,this.lastSkillType="CUT",{accepted:!0,skill:"CUT",isHeavyTouch:r,touchStrength:n,stunnedIds:[]}}case"MARSEILLE_TURN":{let i=cc(t.spinDir??t.direction??1);return this.skill="MARSEILLE",this.skillDuration=.48,this.skillTimer=.48,this.skillDir=i,this.targetX=Mi(this.x+i*1.6,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="MARSEILLE",{accepted:!0,skill:"MARSEILLE",stunnedIds:[]}}case"PHANTOM_DRIBBLE":{let i=cc(t.firstDir??t.direction??1);return this.skill="PHANTOM",this.skillDuration=.46,this.skillTimer=.46,this.skillDir=i,this.targetX=Mi(this.x+i*1.4,-8.5,8.5),this.lastSkillTime=this.elapsed,this.lastSkillType="PHANTOM",{accepted:!0,skill:"PHANTOM",stunnedIds:e?.applyPhantomStun?e.applyPhantomStun(this.x,this.z,i):[]}}case"SHOOT":return this.hasShot=!0,this.isCharging=!1,this.burstTimer=0,this.vx=0,this.vz=0,this.skill="NONE",this.skillTimer=0,this.skillDuration=0,this.isHeavyTouch=!1,this.ballExposedTimer=0,{accepted:!0,skill:"SHOOT",stunnedIds:[],curve:t.curve??0,aimYaw:this.facingYaw,aimOffset:t.aimOffset??0,shotStyle:t.shotStyle??"ANGLE_CURL",speed:t.speed,loft:t.loft,contactGrade:t.contactGrade,impact:t.impact??null,originPos:{x:this.x,y:0,z:this.z}};default:return{accepted:!1,skill:this.skill,stunnedIds:[]}}}update(t,e=0,i=!1){if(t<=0)return;if(this.elapsed+=t,this.isCharging=!!i&&!this.hasShot,this.hasShot){this.vx=0,this.vz=0;return}let n=this.x,r=this.z;if(!this.shotLabStationary){let f=1;this.skill==="MARSEILLE"?f=.78:this.skill==="PHANTOM"&&(f=.8);let m=this.baseSpeed*f;this.burstTimer>0&&(m*=1.28),this.isCharging&&(m*=.55);let y=this.pitch.goalZ+2.2;this.z=Math.max(y,this.z-m*t),this.z<-14&&this.skill!=="CUT"&&(this.targetX*=Math.exp(-.28*t))}let o=this.skill==="TAP_TOUCH"?16.5:this.skill==="CUT"?14:9.5,a=1-Math.exp(-o*t),l=this.pitch.halfWidth-1;this.x=Mi(this.x+(this.targetX-this.x)*a,-l,l);let c=this.skillDuration>0?Mi(1-this.skillTimer/this.skillDuration,0,1):0,h=Mi((Number.isFinite(e)?e:0)*.3,-1.8,1.8),u=Math.atan2(this.x-h,Math.max(4.5,this.z-this.pitch.goalZ)),d=this.skill==="CUT"?u-this.skillDir*.14*Math.sin(c*Math.PI):this.skill==="TAP_TOUCH"&&this.skillDir!==0?u-this.skillDir*.08*Math.sin(c*Math.PI):u;this.facingYaw+=(d-this.facingYaw)*(1-Math.exp(-8.5*t)),this.vx=(this.x-n)/t,this.vz=this.shotLabStationary?0:(this.z-r)/t,this.runCycle+=this.shotLabStationary?Math.abs(this.vx)*t*.8:Math.abs(this.vz)*t*.9,this.skillTimer>0&&(this.skillTimer=Math.max(0,this.skillTimer-t),this.skillTimer===0&&(this.skill="NONE",this.skillDuration=0)),this.burstTimer>0&&(this.burstTimer=Math.max(0,this.burstTimer-t)),this.ballExposedTimer=Math.max(0,this.ballExposedTimer-t),this.ballExposedTimer===0&&(this.isHeavyTouch=!1)}getBallDribbleTarget(){let t=this.skillDuration>0?Mi(1-this.skillTimer/this.skillDuration,0,1):0,e=0,i=1.32;if(this.ballExposedTimer>0&&this.isHeavyTouch){let l=Math.sin((1-this.ballExposedTimer/.42)*Math.PI);i=1.32+1.55*l,e=this.skillDir*.85*l}else this.ballExposedTimer>0?(i=1.32+.85*Math.sin((1-this.ballExposedTimer/.24)*Math.PI),e=0):this.skill==="TAP_TOUCH"?this.skillDir===0?(i=1.32+.58*Math.sin(t*Math.PI),e=0):(i=1.18,e=this.skillDir*.18*Math.sin(t*Math.PI)):this.skill==="CUT"?(i=1.26,e=this.skillDir*.26*Math.sin(t*Math.PI)):this.skill==="PHANTOM"?e=this.skillDir*.34*Math.sin(t*Math.PI*2):this.skill==="MARSEILLE"&&(e=this.skillDir*.16*Math.sin(t*Math.PI*2),i=1.12);let n=-Math.sin(this.facingYaw),r=-Math.cos(this.facingYaw),o=Math.cos(this.facingYaw),a=-Math.sin(this.facingYaw);return{x:this.x+n*i+o*e,z:this.z+r*i+a*e}}getState(){return{x:this.x,z:this.z,vx:this.vx,vz:this.vz,facingYaw:this.facingYaw,skill:this.skill,skillProgress:this.skillDuration>0?Mi(1-this.skillTimer/this.skillDuration,0,1):0,skillDir:this.skillDir,hasShot:this.hasShot,isCharging:this.isCharging,runCycle:this.runCycle,lastSkillTime:this.lastSkillTime,lastSkillType:this.lastSkillType,elapsed:this.elapsed,touchStrength:this.touchStrength,isHeavyTouch:this.isHeavyTouch,ballExposed:this.ballExposedTimer>0,ballTarget:this.getBallDribbleTarget()}}};var fi={CUT:120,TAP_TOUCH:100,MARSEILLE:220,PHANTOM:280,PERFECT_TIMING:150,CLOSE_SHAVE:150,GOAL_BASE:500,DEFENDER_THREADED:180,CURVE_GOAL:250,TOP_CORNER:300,POST_AND_IN:400,FREE_KICK_BASE:1200},pp="striker_pov_leaderboard_v1",mp=10;function gS(s){if(s&&typeof s.getItem=="function")return s;try{if(typeof window<"u"&&window.localStorage)return window.localStorage}catch{return null}return null}function gp(s){return{name:((s?.name?String(s.name).trim():"")||"PLAYER").slice(0,20),score:Math.max(0,Math.round(Number(s?.score)||0)),wave:Math.max(1,Math.floor(Number(s?.wave)||1)),maxCombo:Math.max(0,Math.floor(Number(s?.maxCombo)||0)),longestGoal:Math.max(0,Math.round((Number(s?.longestGoal)||0)*10)/10),date:s?.date||new Date().toISOString()}}var Po=class{constructor(t=null){this._storage=gS(t),this._memoryEntries=[],this._entries=this._load()}_load(){if(!this._storage)return this._memoryEntries.map(t=>({...t}));try{let t=this._storage.getItem(pp);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?e.map(gp).sort((i,n)=>n.score-i.score||n.wave-i.wave).slice(0,mp):[]}catch{return[]}}_save(){if(!this._storage){this._memoryEntries=this._entries.map(t=>({...t}));return}try{this._storage.setItem(pp,JSON.stringify(this._entries))}catch{this._memoryEntries=this._entries.map(t=>({...t}))}}getEntries(){return this._entries.map(t=>({...t}))}addEntry(t){let e=this._entries.length>0?this._entries[0].score:0,i=this._entries.length>0,n=gp(t),o=[...this._entries,n].sort((h,u)=>u.score-h.score||u.wave-h.wave).slice(0,mp);this._entries=o,this._save();let a=o.indexOf(n),l=a>=0?a+1:null,c=l===1&&(i?n.score>e:n.score>0);return{rank:l,isNewBest:c,entries:this.getEntries()}}getTargetToBeat(t=0){if(this._entries.length===0)return null;let e=this._entries[0];if(t>e.score)return{targetName:e.name,targetScore:e.score,diff:t-e.score,isLeading:!0};let i=e;for(let n=this._entries.length-1;n>=0;n-=1)if(this._entries[n].score>=t){i=this._entries[n];break}return{targetName:i.name,targetScore:i.score,diff:Math.max(0,i.score-t),isLeading:!1}}},dc=class{constructor(t=null){this.leaderboard=t||new Po,this.maxHearts=3,this.startNewGame("STRIKER")}startNewGame(t="STRIKER"){let e=t?String(t).trim():"";this.playerName=e||"STRIKER",this.hearts=this.maxHearts,this.wave=1,this.score=0,this.comboCount=0,this.maxCombo=0,this.comboMultiplier=1,this.inZone=!1,this.longestGoal=0,this.goalsScored=0,this.skillsLanded=0,this.passedRecordMidRun=!1,this.lastMissReason=null;let i=this.leaderboard.getEntries();return this._initialRecordScore=i.length>0?i[0].score:0,this.getSnapshot()}startNextWave(){return this.getSnapshot()}_checkBeatRecordNow(){return!this.passedRecordMidRun&&this._initialRecordScore>0&&this.score>this._initialRecordScore?(this.passedRecordMidRun=!0,!0):!1}recordDodge({skill:t="NONE",perfectTiming:e=!1,closeShave:i=!1}={}){let n=[],r=0;if(t&&Object.prototype.hasOwnProperty.call(fi,t)){let u=fi[t];r+=u,n.push({label:t,points:u}),this.skillsLanded+=1}e&&(r+=fi.PERFECT_TIMING,n.push({label:"PERFECT_TIMING",points:fi.PERFECT_TIMING})),i&&(r+=fi.CLOSE_SHAVE,n.push({label:"CLOSE_SHAVE",points:fi.CLOSE_SHAVE}));let o=this.inZone?2:1,a=Math.round(r*this.comboMultiplier*o);this.score+=a,this.comboCount+=1,this.comboCount>this.maxCombo&&(this.maxCombo=this.comboCount),this.comboMultiplier=Math.min(4,1+Math.floor(this.comboCount)*.5);let l=this.inZone;this.comboCount>=3&&(this.inZone=!0);let c=!l&&this.inZone,h=this._checkBeatRecordNow();return{points:a,breakdown:n,comboCount:this.comboCount,comboMultiplier:this.comboMultiplier,inZone:this.inZone,enteredZone:c,beatRecordNow:h}}recordGoal({distance:t=0,defendersAheadAtShot:e=0,curve:i=0,topCorner:n=!1,postAndIn:r=!1,isSpecialWave:o=null}={}){let a=Math.max(0,Number(t)||0),l=[{label:"GOAL_BASE",points:fi.GOAL_BASE}],c=fi.GOAL_BASE,h=a>18?Math.round((a-18)*30):0;h>0&&(c+=h,l.push({label:"LONG_RANGE",points:h}));let u=Math.max(0,Math.floor(e))*fi.DEFENDER_THREADED;u>0&&(c+=u,l.push({label:"DEFENDER_THREADED",points:u}));let d=Math.abs(i)>.2?fi.CURVE_GOAL:0;d>0&&(c+=d,l.push({label:"CURVE_GOAL",points:d})),n&&(c+=fi.TOP_CORNER,l.push({label:"TOP_CORNER",points:fi.TOP_CORNER})),r&&(c+=fi.POST_AND_IN,l.push({label:"POST_AND_IN",points:fi.POST_AND_IN}));let f=o==="WALL"?2:1,m=this.inZone?2:1,y=this.comboMultiplier*m*f,g=Math.round(c*y);this.score+=g,this.goalsScored+=1,this.longestGoal=Math.max(this.longestGoal,Math.round(a*10)/10);let x=!1;o==="GOLDEN"&&this.hearts<this.maxHearts&&(this.hearts+=1,x=!0),this.wave+=1;let p=this._checkBeatRecordNow();return{points:g,basePoints:c,totalMultiplier:y,waveMult:f,zoneMult:m,breakdown:l,healedHeart:x,hearts:this.hearts,wave:this.wave,score:this.score,beatRecordNow:p}}recordFreeKickGoal({distance:t=21,curve:e=0,topCorner:i=!1,postAndIn:n=!1,contactGrade:r="CLEAN"}={}){let o=Math.max(0,Number(t)||0),a=[{label:"FREE_KICK_BASE",points:fi.FREE_KICK_BASE}],l=fi.FREE_KICK_BASE,c=Math.abs(e)>.2?300:0;c>0&&(l+=c,a.push({label:"CURVE_GOAL",points:c})),i&&(l+=350,a.push({label:"TOP_CORNER",points:350})),n&&(l+=400,a.push({label:"POST_AND_IN",points:400})),r==="PURE"&&(l+=300,a.push({label:"PURE_STRIKE",points:300}));let h=o>22?Math.round((o-22)*30):0;h>0&&(l+=h,a.push({label:"LONG_RANGE",points:h})),this.score+=l,this.goalsScored+=1,this.longestGoal=Math.max(this.longestGoal,Math.round(o*10)/10);let u=!1;this.hearts<this.maxHearts&&(this.hearts+=1,u=!0);let d=this._checkBeatRecordNow();return{points:l,breakdown:a,healedHeart:u,beatRecordNow:d}}recordMiss(t="MISS"){return this.hearts=Math.max(0,this.hearts-1),this.comboCount=0,this.comboMultiplier=1,this.inZone=!1,this.lastMissReason=t,{hearts:this.hearts,gameOver:this.hearts===0,reason:t}}finalizeGame(){let t={name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded},e=this.leaderboard.addEntry({name:this.playerName,score:this.score,wave:this.wave,maxCombo:this.maxCombo,longestGoal:this.longestGoal});return{rank:e.rank,isNewBest:e.isNewBest,entries:e.entries,summary:t}}getSnapshot(){return{playerName:this.playerName,hearts:this.hearts,maxHearts:this.maxHearts,wave:this.wave,score:this.score,comboCount:this.comboCount,maxCombo:this.maxCombo,comboMultiplier:this.comboMultiplier,inZone:this.inZone,longestGoal:this.longestGoal,goalsScored:this.goalsScored,skillsLanded:this.skillsLanded,passedRecordMidRun:this.passedRecordMidRun,targetToBeat:this.leaderboard.getTargetToBeat(this.score)}}};var xp={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},Io=Math.PI/180,xS=1.66,_S=68,yS=-11.2*Io,Md=.82,Sd=8*Io,uc=class{constructor(t,e,i=xp){this.camera=t,this.scene=e,this.pitch={...xp,...i},this.baseHeight=xS,this.baseFov=_S,this.basePitch=yS,this.camera.rotation.order="YXZ",this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.rigGroup=new xe,this.rigGroup.name="FirstPersonCleatsRig";let n=_p("left"),r=_p("right");this.leftFoot=n.group,this.rightFoot=r.group,this._leftAccentMats=n.accentMats,this._rightAccentMats=r.accentMats,this.leftFoot.position.set(-.32,0,-.6),this.rightFoot.position.set(.32,0,-.6),this.rigGroup.add(this.leftFoot,this.rightFoot),this.scene.add(this.rigGroup),this._leftShadow=yp(),this._rightShadow=yp(),this.rigGroup.add(this._leftShadow,this._rightShadow),this._time=0,this._runCycle=0,this._shake=0,this._fovPunch=0,this._currentFov=this.baseFov,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._currentCamPos=new H(0,this.baseHeight,this.pitch.startZ+Md),this._currentLook=new H(0,.72,this.pitch.startZ-14),this._desiredCamPos=new H,this._desiredLook=new H,this._tmpForward=new H,this._euler=new tn(0,0,0,"YXZ"),this._lookMatrix=new Se,this._lookQuat=new wi,this._up=new H(0,1,0),this._lastSkill=null,this._skillElapsed=0,this._skillDir=1,this._lastHasShot=!1,this._kickElapsed=-1,this._kickSide=1,this._lastMode="TITLE",this._zoneGlow=0,this._hasSnapped=!1}addShake(t=.25){let e=Number.isFinite(t)?Math.max(0,t):.25;this._shake=Math.min(1,Math.max(this._shake,e)+e*.25)}triggerFovPunch(t=8){let e=Number.isFinite(t)?t:8;this._fovPunch=Math.min(16,Math.max(-8,Math.max(this._fovPunch,e)))}reset(){this._shake=0,this._fovPunch=0,this._currentRoll=0,this._currentYaw=0,this._currentPitch=this.basePitch,this._lastSkill=null,this._skillElapsed=0,this._lastHasShot=!1,this._kickElapsed=-1,this._hasSnapped=!1}update(t,e={},i=null,n="DRIBBLE",r=!1){let o=Math.min(Math.max(t||0,0),.05);this._time+=o;let a=e.pos?.x??e.x??0,l=e.pos?.y??e.y??0,c=e.pos?.z??e.z??this.pitch.startZ,h=e.vel?.x??e.vx??0,u=e.vel?.z??e.vz??-7.5,d=e.speed??Math.hypot(h,u),f=se.clamp(d/9.5,0,1.35);Number.isFinite(e.runCycle)?this._runCycle=e.runCycle:n==="DRIBBLE"&&(this._runCycle+=o*Math.max(2.2,d*1.12));let m=e.activeSkill??e.skill??e.move??null,y=typeof m=="string"?m.toUpperCase():null;y!==this._lastSkill?(this._lastSkill=y,this._skillElapsed=0,y==="CUT_LEFT"||y==="LEFT"?this._skillDir=-1:y==="CUT_RIGHT"||y==="RIGHT"?this._skillDir=1:Number.isFinite(e.skillDir)&&e.skillDir!==0?this._skillDir=Math.sign(e.skillDir):Math.abs(h)>.4?this._skillDir=Math.sign(h):this._skillDir=-this._skillDir):y&&(this._skillElapsed+=o);let x=y==="TAP_TOUCH",p=x&&e.skillDir===0?0:Number.isFinite(e.skillDir)&&e.skillDir!==0?Math.sign(e.skillDir):Number.isFinite(e.cutDir)&&e.cutDir!==0?Math.sign(e.cutDir):this._skillDir,S=Number.isFinite(e.skillTimer)&&Number.isFinite(e.skillDuration)&&e.skillDuration>0,v=y!==null&&y.includes("MARSEILLE"),E=y!==null&&y.includes("PHANTOM"),b=!x&&(y!==null&&(y.includes("CUT")||y==="FEINT")||Number.isFinite(e.cutTimer)&&e.cutTimer>0),_=v?.56:E?.44:x?.2:.34,M=S?se.clamp(1-e.skillTimer/e.skillDuration,0,1):se.clamp(this._skillElapsed/_,0,1),C=!!e.hasShot;if(C&&!this._lastHasShot){this._kickElapsed=0;let j=i?.spin?.y??i?.angVel?.y??e.lastCurve??0;this._kickSide=j<-.5?-1:1}else!C&&n==="DRIBBLE"&&(this._kickElapsed=-1);this._lastHasShot=C,this._kickElapsed>=0&&(this._kickElapsed+=o),this._shake=Math.max(0,this._shake-o*2.9),this._fovPunch*=Math.exp(-o*7.5),Math.abs(this._fovPunch)<.05&&(this._fovPunch=0);let R=r?1:0;this._zoneGlow=se.lerp(this._zoneGlow,R,1-Math.exp(-o*6));let I=.5+.5*Math.sin(this._time*10),D=this._zoneGlow>.02?2282478:3718648,F=this._zoneGlow>.02?16436245:3718648;for(let j of this._leftAccentMats)j.emissive.setHex(D),j.emissiveIntensity=.25+this._zoneGlow*(.95+I*.45);for(let j of this._rightAccentMats)j.emissive.setHex(F),j.emissiveIntensity=.25+this._zoneGlow*(.95+I*.45);n!==this._lastMode&&(n==="TITLE"||n==="DRIBBLE"?this._hasSnapped=!1:n==="SHOT_CAM"&&(this._currentCamPos.copy(this.camera.position),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this._currentLook.copy(this.camera.position).addScaledVector(this._tmpForward,18),this._euler.setFromQuaternion(this.camera.quaternion,"YXZ"),this._currentRoll=this._euler.z),this._lastMode=n);let P=Number.isFinite(e.facingYaw)?e.facingYaw:Math.atan2(a,Math.max(4.5,c-this.pitch.goalZ)),N=this._shake*this._shake,O=Math.sin(this._time*67.3)*.16*N,k=Math.cos(this._time*83.1)*.14*N,X=Math.sin(this._time*54.7)*.045*N;n==="TITLE"?(this._updateTitleCamera(o,O,k,X),this.rigGroup.visible=!1):n==="DRIBBLE"?(this._updateDribbleCamera(o,a,l,c,h,P,f,v,E,b,x,p,M,e,r,O,k,X),this.rigGroup.visible=!0,this._updateCleats(a,l,c,P,i,f,v,E,b,x,p,M)):(this._updateShotCamera(o,a,l,c,P,i,r,O,k,X),this.rigGroup.visible=this._kickElapsed>=0&&this._kickElapsed<.7,this.rigGroup.visible&&this._updateCleats(a,l,c,P,i,.25,!1,!1,!1,!1,1,0));let W=r&&n!=="TITLE"?3.5:0,$=n==="TITLE"?58:n==="SHOT_CAM"?62+this._fovPunch*.6+W*.5:this.baseFov+this._fovPunch+W;this._currentFov=se.lerp(this._currentFov,$,1-Math.exp(-o*12)),Math.abs(this.camera.fov-this._currentFov)>.02&&(this.camera.fov=this._currentFov,this.camera.updateProjectionMatrix())}_updateTitleCamera(t,e,i,n){let r=this._time,o=Math.sin(r*.26)*.62,a=Math.sin(o)*12.5,l=2.4+Math.sin(r*.42)*.48,c=6.5+Math.cos(o)*10.5;if(this._desiredCamPos.set(a+e,l+i,c),this._desiredLook.set(Math.sin(r*.26)*1.4,1.35,this.pitch.goalZ+2.5),!this._hasSnapped)this._currentCamPos.copy(this._desiredCamPos),this._currentLook.copy(this._desiredLook),this._hasSnapped=!0;else{let h=1-Math.exp(-t*4.5);this._currentCamPos.lerp(this._desiredCamPos,h),this._currentLook.lerp(this._desiredLook,h)}this.camera.position.copy(this._currentCamPos),this.camera.lookAt(this._currentLook),this.camera.rotation.z+=n}_updateDribbleCamera(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,g,x,p){let S=a*(y?.052:.044),v=Math.abs(Math.sin(this._runCycle))*S,E=Math.cos(this._runCycle)*S*.55,b=0,_=0;if(c){let nt=Math.sin(f*Math.PI);b=Math.sin(f*Math.PI*2)*.22*d*nt,_=-Math.sin(f*Math.PI*2)*(5.5*Io)*d*nt}let M=l?(.5-.5*Math.cos(f*Math.PI))*Math.PI*2*d:0,C=l?o+M:o,R=0;if(h){let nt=Math.sin(f*Math.PI);R=-d*Sd*Math.max(.55,nt)}else u?R=d!==0?-d*(3.8*Io)*Math.sin(f*Math.PI):0:l?R=-d*(6.5*Io)*Math.sin(f*Math.PI):c?R=_:R=se.clamp(-r*.014,-Sd*.72,Sd*.72);let I=Math.sin(this._runCycle*2)*.008*a,D=this._kickElapsed>=0&&this._kickElapsed<.25?Math.sin(this._kickElapsed/.25*Math.PI)*.055:0,F=this.basePitch+I+D,N=(Number.isFinite(m.stunTimer)&&m.stunTimer>0?1:0)?Math.sin(this._time*24)*.08:0,O=-Math.sin(o),k=-Math.cos(o),X=Math.cos(o),W=-Math.sin(o),$=E+b+g;if(this._desiredCamPos.set(e-O*Md+X*$,i+this.baseHeight+v+x,n-k*Md+W*$),!this._hasSnapped||this._currentCamPos.distanceTo(this._desiredCamPos)>5)this._currentCamPos.copy(this._desiredCamPos),this._currentYaw=C,this._currentPitch=F,this._currentRoll=R,this._hasSnapped=!0;else{let nt=1-Math.exp(-t*18);this._currentCamPos.lerp(this._desiredCamPos,nt),l?this._currentYaw=C:this._currentYaw=vS(this._currentYaw,C,1-Math.exp(-t*12)),this._currentPitch=se.lerp(this._currentPitch,F,1-Math.exp(-t*12)),this._currentRoll=se.lerp(this._currentRoll,R,1-Math.exp(-t*14))}let j=l?C:this._currentYaw;this.camera.position.copy(this._currentCamPos),this._euler.set(this._currentPitch,j,this._currentRoll+N+p,"YXZ"),this.camera.quaternion.setFromEuler(this._euler)}_updateShotCamera(t,e,i,n,r,o,a,l,c,h){let u=o?.pos?.x??e,d=o?.pos?.y??.34,f=o?.pos?.z??n-4,m=Math.max(0,f-this.pitch.goalZ),y=se.clamp(1-m/Math.max(6,n-this.pitch.goalZ),0,1),g=-Math.sin(r),x=-Math.cos(r),p=se.clamp(-u*.28,-2.2,2.2),S=u*.44+p*.35,v=se.lerp(5.2,9.8,y),E=se.lerp(1.4,3.6,y),b=e-g*E,_=n-x*E,M=Math.max(this.pitch.goalZ+12.2,Math.min(n+3.4,f+v)),C=se.smoothstep(y,0,.62),R=se.lerp(b,S,C*.85),I=2+Math.min(1.45,Math.max(0,d*.32))+y*.45,D=se.lerp(_,M,C);this._desiredCamPos.set(R+l,Math.max(1.5,I+c),D);let F=se.lerp(u*.72,u*.36,y),P=se.clamp(se.lerp(Math.max(.85,d*.75+.5),1.4,y),.75,2.65),N=se.lerp(Math.min(f-5,this.pitch.goalZ+6),this.pitch.goalZ,.65);this._desiredLook.set(F,P,N);let O=1-Math.exp(-t*5.2),k=1-Math.exp(-t*8);this._currentCamPos.lerp(this._desiredCamPos,O),this._currentLook.lerp(this._desiredLook,k),this.camera.position.copy(this._currentCamPos),this._lookMatrix.lookAt(this._currentCamPos,this._currentLook,this._up),this._lookQuat.setFromRotationMatrix(this._lookMatrix),this._euler.setFromQuaternion(this._lookQuat,"YXZ");let X=a?se.clamp(-u*.008,-.04,.04):0;this._currentRoll=se.lerp(this._currentRoll,X,1-Math.exp(-t*7)),this._euler.z=this._currentRoll+h,this.camera.quaternion.setFromEuler(this._euler)}_updateCleats(t,e,i,n,r,o,a,l,c,h,u,d){this.rigGroup.position.set(t,e,i);let f=a?(.5-.5*Math.cos(d*Math.PI))*Math.PI*2*u:0;this.rigGroup.rotation.y=a?n+f:n;let m=-.6;if(r?.pos){let N=r.pos.x-t,O=r.pos.z-i,k=N*Math.sin(n)+O*Math.cos(n);m=se.clamp(Math.max(-.6,k+.56),-.6,-.2)}let y=this._runCycle,g=Math.sin(y)*.14*Math.min(1,o),x=Math.max(0,Math.cos(y))*.11*Math.min(1,o),p=Math.max(0,-Math.cos(y))*.11*Math.min(1,o),S=-.32,v=x,E=m+g,b=-Math.max(0,Math.cos(y))*.18*o,_=.08,M=0,C=.32,R=p,I=m-g,D=-Math.max(0,-Math.cos(y))*.18*o,F=-.08,P=0;if(c){let N=Math.sin(d*Math.PI),O=N*.22;u<0?(C-=O*.9,R+=N*.1,I-=N*.1,F=.42*N,P=.28*N,S-=N*.12):(S+=O*.9,v+=N*.1,E-=N*.1,_=-.42*N,M=-.28*N,C+=N*.12)}else if(h){let N=Math.sin(d*Math.PI);u<0?(C-=N*.16,R+=N*.06,I-=N*.09,F=.28*N):u>0?(S+=N*.16,v+=N*.06,E-=N*.09,_=-.28*N):(I-=N*.14,R+=N*.05,D=.22*N)}else if(a){let N=Math.sin(d*Math.PI),O=Math.sin(d*Math.PI*2);S=-.28+O*.2*u,C=.28+O*.2*u,v=Math.max(0,O)*.13,R=Math.max(0,-O)*.13,E=m-N*.1,I=m+N*.08,b=-.26*N,D=-.24*N,_=.35*u*N,F=-.35*u*N}else if(l){let N=Math.sin(d*Math.PI),O=Math.max(0,Math.sin(d*Math.PI*2)),k=Math.max(0,-Math.sin(d*Math.PI*2));S=-.3+O*.2*u,C=.3-k*.2*u,v=O*.12,R=k*.12,E=m-(O*.12+.04*N),I=m-(k*.12+.04*N),_=-.38*O*u,F=.38*k*u,M=-.22*O*u,P=.22*k*u}if(this._kickElapsed>=0&&this._kickElapsed<.65){let N=this._kickElapsed/.65,O=Math.sin(Math.min(1,N*1.65)*Math.PI),k=N<.2?-Math.sin(N/.2*Math.PI)*.38:0,X=N>=.15?Math.sin(Math.min(1,(N-.15)/.5)*Math.PI*.72):0;this._kickSide>=0?(C=.24-X*.24,R=.04+O*.34+X*.18,I=m+k-X*.78,D=.52*X-.38*Math.max(0,-k),F=.38*X,P=.22*X,S=-.36,v=0,E=m+.05,b=.04):(S=-.24+X*.24,v=.04+O*.34+X*.18,E=m+k-X*.78,b=.52*X-.38*Math.max(0,-k),_=-.38*X,M=-.22*X,C=.36,R=0,I=m+.05,D=.04)}this.leftFoot.position.set(S,v,E),this.leftFoot.rotation.set(b,_,M,"YXZ"),this.rightFoot.position.set(C,R,I),this.rightFoot.rotation.set(D,F,P,"YXZ"),this._leftShadow.position.set(S,.025,E),this._leftShadow.scale.setScalar(Math.max(.62,1-v*1.1)),this._leftShadow.material.opacity=Math.max(.12,.36-v*.65),this._rightShadow.position.set(C,.025,I),this._rightShadow.scale.setScalar(Math.max(.62,1-R*1.1)),this._rightShadow.material.opacity=Math.max(.12,.36-R*.65)}dispose(){this.rigGroup.parent?.remove(this.rigGroup),this.rigGroup.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}};function vS(s,t,e){let i=(t-s+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),s+i*e}function _p(s){let t=new xe;t.name=s==="left"?"LeftCleat":"RightCleat";let e=new ne({color:1920728,roughness:.3,metalness:.2}),i=new ne({color:16317180,roughness:.36,metalness:.06}),n=new ne({color:3718648,emissive:3718648,emissiveIntensity:.25,roughness:.25,metalness:.35}),r=new ne({color:988970,roughness:.55,metalness:.25}),o=new ne({color:14870768,roughness:.2,metalness:.85}),a=new ne({color:15857145,roughness:.78}),l=new ht(new ie(.145,.028,.35),r);l.position.set(0,.032,0),l.castShadow=!0,t.add(l);let c=new Ge(.011,.008,.024,6),h=[[-.046,.012,-.125],[.046,.012,-.125],[-.05,.012,-.02],[.05,.012,-.02],[-.042,.012,.115],[.042,.012,.115]];for(let[E,b,_]of h){let M=new ht(c,o);M.position.set(E,b,_),t.add(M)}let u=new ht(new ie(.14,.088,.28),e);u.position.set(0,.082,.025),u.castShadow=!0,t.add(u);let d=new di(.072,12,10);d.scale(.98,.62,1.38);let f=new ht(d,i);f.position.set(0,.07,-.115),f.castShadow=!0,t.add(f);let m=new ht(new ie(.148,.022,.17),i);m.position.set(0,.084,-.01),m.rotation.x=.09,t.add(m);let y=s==="left"?-1:1;for(let E of[-1,1]){let b=new ht(new ie(.012,.026,.21),n);b.position.set(E*.072,.095,.02),b.rotation.x=-.14,t.add(b)}let g=new ht(new ie(.146,.105,.075),i);g.position.set(0,.092,.135),t.add(g);let x=new ht(new ie(.068,.018,.135),n);x.position.set(0,.128,-.025),x.rotation.x=.28,t.add(x);let p=new ht(new Ge(.062,.072,.052,12),n);p.position.set(y*-.002,.132,.11),t.add(p);let S=new ht(new Ge(.062,.056,.14,12),a);S.position.set(0,.18,.15),S.rotation.x=.42,t.add(S);let v=new ht(new Ge(.064,.062,.028,12),e);return v.position.set(0,.228,.171),v.rotation.x=.42,t.add(v),{group:t,accentMats:[n]}}function yp(){let s=new Fn(.19,16);s.scale(.85,1.45,1);let t=new de({color:330260,transparent:!0,opacity:.34,depthWrite:!1}),e=new ht(s,t);return e.rotation.x=-Math.PI/2,e.position.y=.025,e}var vp={halfWidth:13,startZ:34,goalZ:-34,halfGoalWidth:3.85,goalHeight:2.95,goalDepth:2.6,postRadius:.14,ballRadius:.34},fc=32,Mp=-44,MS=44,pc=MS-Mp;function Sp(s,t=vp){let e={...vp,...t},i=new xe;i.name="StrikerStadium",i.add(SS());let n=new ei(160,180),r=new ne({color:726563,roughness:.96,metalness:0}),o=new ht(n,r);o.rotation.x=-Math.PI/2,o.position.y=-.04,o.receiveShadow=!0,i.add(o);let a=bS(1024,2048,e);a.anisotropy=8,a.colorSpace=Be;let l=new ei(fc,pc),c=new ne({map:a,roughness:.86,metalness:.02}),h=new ht(l,c);h.rotation.x=-Math.PI/2,h.position.y=0,h.receiveShadow=!0,i.add(h);let u=[];for(let Et of[-1,1]){let{group:Z,cloth:rt}=ES(Et*e.halfWidth,e.goalZ);i.add(Z),u.push({cloth:rt,phase:Et>0?1.4:0})}let d=TS(e);i.add(d.group);let f=AS(e);i.add(f.group);let m=CS(e);i.add(m.group);let y=[[-17.2,-39.5],[17.2,-39.5],[-17.2,16],[17.2,16]],g=[];for(let[Et,Z]of y){let{tower:rt,beamMat:yt}=IS(Et,Z,e.goalZ);i.add(rt),g.push(yt)}let x=new ws(2282478,1.4,26,1.5);x.position.set(-e.halfGoalWidth-2,5.2,e.goalZ+2.5);let p=new ws(1096065,1.4,26,1.5);p.position.set(e.halfGoalWidth+2,5.2,e.goalZ+2.5);let S=new ws(16498468,0,48,1.2);S.position.set(0,12,e.goalZ+12),i.add(x,p,S),s.add(i);let v=!1,E=null,b={left:0,center:0,right:0},_={left:0,center:0,right:0},M=0,C=0,R=new Dt(1096065),I=new Dt(2282478),D=new Dt(16436245),F=new Dt(16096779),P=new Dt(3462041),N=new Dt(16638023),O=new Dt(3718648),k=new Dt,X=new Dt;function W(Et={}){for(let Z of["left","center","right"]){let rt=Et[Z];typeof rt=="boolean"?b[Z]=rt?1:0:Number.isFinite(rt)?b[Z]=se.clamp(rt,0,1):b[Z]=0}}function $(Et){v=!!Et}function j(Et){E=typeof Et=="string"?Et.toUpperCase():null}function nt(Et=.016,Z=0){let rt=Math.min(Math.max(Et||0,0),.08),yt=1-Math.exp(-rt*6.5);M=se.lerp(M,v?1:0,yt),C=se.lerp(C,E==="GOLDEN"?1:0,yt);let Pt=1-Math.exp(-rt*8.5),gt=.5+.5*Math.sin(Z*5.2),kt=.5+.5*Math.sin(Z*9);for(let Ht of["left","center","right"]){_[Ht]=se.lerp(_[Ht],b[Ht],Pt);let Ut=_[Ht],ce=d.openStrips[Ht],ye=d.openCrossbars[Ht],Fe=d.openSheets[Ht];k.copy(P).lerp(N,Math.max(M,C*.8)),ce.material.color.copy(k),ce.material.opacity=Ut*(.58+gt*.24),ye.material.color.copy(k),ye.material.opacity=Ut*(.55+gt*.26),Fe.material.color.copy(k),Fe.material.opacity=Ut*(.1+gt*.06)}let me=Math.max(M,C*.72);for(let Ht=0;Ht<d.targetRings.length;Ht++){let Ut=d.targetRings[Ht],ce=Ht===0?k:X;M>.1?ce.copy(I).lerp(D,.5+.5*Math.sin(Z*7+Ht*Math.PI)):C>.1?ce.copy(O).lerp(D,C):ce.copy(O),Ut.outer.material.color.copy(ce),Ut.outer.material.emissive.copy(ce),Ut.outer.material.emissiveIntensity=.35+me*(1.55+kt*.9),Ut.outer.material.opacity=.36+me*.58,Ut.inner.material.color.copy(ce),Ut.inner.material.opacity=.14+me*(.34+kt*.16);let ye=1+me*(.04+kt*.08);Ut.group.scale.setScalar(ye)}let Lt=Math.max(C*.55,M*.32);d.postMat.emissive.copy(C>M?F:I),d.postMat.emissiveIntensity=Lt*(.65+gt*.35),f.scrollTex.offset.x=Z*(v?.18:.085)%1,k.copy(I).lerp(D,Math.max(M,C)),X.copy(R).lerp(M>C?I:F,Math.max(M,C)),f.boardMat.emissive.copy(k),f.boardMat.emissiveIntensity=.55+M*.45+C*.5,m.fasciaMat.color.copy(X),m.fasciaMat.emissive.copy(X),m.fasciaMat.emissiveIntensity=.85+M*.6+C*.7,x.color.copy(I).lerp(D,Math.max(M*.75,C)),p.color.copy(R).lerp(M>C?I:F,Math.max(M,C)),x.intensity=1.35+M*1.1+C*1,p.intensity=1.35+M*1.1+C*1,S.intensity=C*2.8+M*1.35,S.color.copy(F).lerp(D,.5+.5*gt);let oe=k.setHex(14742270).lerp(D,C*.45);for(let Ht of g)Ht.color.copy(oe),Ht.opacity=.055+M*.02+C*.028;for(let Ht of u)Ht.cloth.rotation.y=Math.sin(Z*4.2+Ht.phase)*.28+.15}return nt(0,0),{stadiumGroup:i,setOpenAngles:W,setZoneMode:$,setSpecialWave:j,update:nt}}function SS(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#040914"),e.addColorStop(.32,"#09152c"),e.addColorStop(.56,"#132a4f"),e.addColorStop(.72,"#1e3a5f"),e.addColorStop(1,"#0b1623"),t.fillStyle=e,t.fillRect(0,0,64,256);let i=new Bi(s);i.colorSpace=Be;let n=new ht(new di(125,24,16),new de({map:i,side:ii,fog:!1,depthWrite:!1}));return n.name="TwilightSkyDome",n}function bS(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d"),r=_=>(_+fc/2)/fc*s,o=_=>(_-Mp)/pc*t,a=18,l=t/a;for(let _=0;_<a;_++)n.fillStyle=_%2===0?"#1b7f46":"#156c3b",n.fillRect(0,_*l,s,l+1);let c=n.createLinearGradient(r(-e.halfGoalWidth-2),0,r(e.halfGoalWidth+2),0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(134,239,172,0.08)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,s,t),n.fillStyle="rgba(5, 22, 16, 0.36)",n.fillRect(0,0,r(-e.halfWidth),t),n.fillRect(r(e.halfWidth),0,s-r(e.halfWidth),t),n.fillRect(0,0,s,o(e.goalZ)),n.fillRect(0,o(e.startZ+6),s,t-o(e.startZ+6)),n.fillStyle="rgba(255,255,255,0.028)";for(let _=0;_<6500;_++){let M=Math.random()*s,C=Math.random()*t;n.fillRect(M,C,2,3)}n.strokeStyle="rgba(248, 252, 250, 0.92)",n.lineWidth=7;let h=r(-e.halfWidth),u=r(e.halfWidth),d=o(e.goalZ),f=o(e.startZ+6);n.strokeRect(h,d,u-h,f-d);let m=Math.min(e.halfWidth-2.2,10.2);n.strokeRect(r(-m),d,r(m)-r(-m),o(e.goalZ+16.5)-d);let g=e.halfGoalWidth+2.1;n.strokeRect(r(-g),d,r(g)-r(-g),o(e.goalZ+5.5)-d);let p=o(e.goalZ+11);n.fillStyle="rgba(248, 252, 250, 0.95)",n.beginPath(),n.arc(r(0),p,9,0,Math.PI*2),n.fill();let S=o(e.goalZ+19.6)-o(e.goalZ+11);n.beginPath(),n.arc(r(0),p,S,.56,Math.PI-.56),n.stroke();let v=o(6);n.beginPath(),n.moveTo(h,v),n.lineTo(u,v),n.stroke(),n.beginPath(),n.arc(r(0),v,128,0,Math.PI*2),n.stroke();let E=26;n.beginPath(),n.arc(h,d,E,0,Math.PI/2),n.stroke(),n.beginPath(),n.arc(u,d,E,Math.PI/2,Math.PI),n.stroke(),n.fillStyle="rgba(255, 255, 255, 0.7)",n.beginPath(),n.arc(r(0),o(e.startZ),12,0,Math.PI*2),n.fill();let b=[{dist:30,z:e.goalZ+30,tint:"rgba(226, 232, 240, 0.34)",label:"30M"},{dist:20,z:e.goalZ+20,tint:"rgba(125, 211, 252, 0.42)",label:"20M"},{dist:12,z:e.goalZ+12,tint:"rgba(253, 224, 71, 0.44)",label:"12M"}];for(let _ of b){let M=o(_.z);n.save(),n.strokeStyle=_.tint,n.lineWidth=_.dist===12?6:5,n.setLineDash([22,18]),n.beginPath(),n.moveTo(h+16,M),n.lineTo(u-16,M),n.stroke(),n.restore(),n.save(),n.fillStyle=_.tint,n.font="800 38px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="bottom",n.fillText(_.label,r(-9.2),M-10),n.fillText(_.label,r(9.2),M-10),n.restore()}return new Bi(i)}function ES(s,t){let e=new xe;e.position.set(s,0,t);let i=new ht(new Ge(.035,.04,1.55,8),new ne({color:16707722,roughness:.4}));i.position.y=.775,e.add(i);let n=new ei(.46,.3);n.translate(.23,0,0);let r=new ht(n,new de({color:16347926,side:Le}));return r.position.y=1.38,e.add(r),{group:e,cloth:r}}function TS(s){let t=new xe;t.name="TargetGoal";let e=s.postRadius,i=s.halfGoalWidth,n=s.goalHeight,r=s.goalDepth,o=s.goalZ,a=new ne({color:16317180,roughness:.22,metalness:.48,emissive:2282478,emissiveIntensity:0}),l=new Ge(e,e,n,16);for(let C of[-1,1]){let R=new ht(l,a);R.position.set(C*i,n/2,o),R.castShadow=!0,t.add(R);let I=new ht(new di(e*1.04,12,10),a);I.position.set(C*i,n,o),t.add(I)}let c=new Ge(e,e,i*2,16),h=new ht(c,a);h.rotation.z=Math.PI/2,h.position.set(0,n,o),h.castShadow=!0,t.add(h);let u=new ne({color:9741240,roughness:.35,metalness:.6}),d=o-r;for(let C of[-1,1]){let R=new ht(new Ge(.06,.06,n,10),u);R.position.set(C*i,n/2,d),t.add(R);let I=new ht(new Ge(.06,.06,r,10),u);I.rotation.x=Math.PI/2,I.position.set(C*i,n,o-r/2),t.add(I);let D=new ht(new Ge(.055,.055,r,8),u);D.rotation.x=Math.PI/2,D.position.set(C*i,.055,o-r/2),t.add(D)}let f=new ht(new Ge(.055,.055,i*2,10),u);f.rotation.z=Math.PI/2,f.position.set(0,.055,d),t.add(f);let m=wS();m.wrapS=dn,m.wrapT=dn,m.repeat.set(9,4);let y=new ne({map:m,transparent:!0,opacity:.72,side:Le,roughness:.9,depthWrite:!1}),g=new ht(new ei(i*2,n),y);g.position.set(0,n/2,d),t.add(g);let x=new ht(new ei(i*2,r),y);x.rotation.x=Math.PI/2,x.position.set(0,n,o-r/2),t.add(x);let p=new ei(r,n);for(let C of[-1,1]){let R=new ht(p,y);R.rotation.y=Math.PI/2,R.position.set(C*i,n/2,o-r/2),t.add(R)}let S=(i*2-e*2)/3,v={},E={},b={},_=[{key:"left",cx:-S},{key:"center",cx:0},{key:"right",cx:S}];for(let{key:C,cx:R}of _){let I=new ht(new ei(S-.16,.24),new de({color:3462041,transparent:!0,opacity:0,blending:yi,depthWrite:!1,side:Le}));I.rotation.x=-Math.PI/2,I.position.set(R,.032,o+.16),t.add(I),v[C]=I;let D=new ht(new ie(S-.14,.085,.12),new de({color:3462041,transparent:!0,opacity:0,blending:yi,depthWrite:!1}));D.position.set(R,n-e-.06,o+.06),t.add(D),E[C]=D;let F=new ht(new ei(S-.2,n-e*1.4),new de({color:3462041,transparent:!0,opacity:0,blending:yi,depthWrite:!1,side:Le}));F.position.set(R,(n-e)/2,o-.06),t.add(F),b[C]=F}let M=[];for(let C of[-1,1]){let R=new xe;R.position.set(C*(i-.78),n-.72,o+.05);let I=new ht(new Ts(.54,.052,12,28),new ne({color:3718648,emissive:3718648,emissiveIntensity:.35,transparent:!0,opacity:.36,roughness:.2}));R.add(I);let D=new ht(new fn(.18,.26,20),new de({color:3718648,transparent:!0,opacity:.14,side:Le,blending:yi,depthWrite:!1}));R.add(D),t.add(R),M.push({group:R,outer:I,inner:D})}return{group:t,postMat:a,openStrips:v,openCrossbars:E,openSheets:b,targetRings:M}}function wS(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="rgba(241, 245, 249, 0.88)",t.lineWidth=4;let e=32;for(let i=0;i<=128;i+=e)t.beginPath(),t.moveTo(i,0),t.lineTo(i,128),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(128,i),t.stroke();return new Bi(s)}function AS(s){let t=new xe;t.name="LEDBoards";let e=RS();e.wrapS=dn,e.wrapT=Hi,e.repeat.set(8,1),e.colorSpace=Be;let i=new ne({map:e,emissive:2282478,emissiveMap:e,emissiveIntensity:.55,roughness:.35,metalness:.25}),n=.88,r=.28,o=new ie(r,n,pc);for(let c of[-1,1]){let h=new ht(o,i);h.position.set(c*(s.halfWidth+1.45),n/2,0),h.receiveShadow=!0,t.add(h)}let a=s.halfWidth+1.45-(s.halfGoalWidth+.85),l=new ie(a,n,r);for(let c of[-1,1]){let h=new ht(l,i);h.position.set(c*(s.halfGoalWidth+.85+a/2),n/2,s.goalZ-3),t.add(h)}return{group:t,scrollTex:e,boardMat:i}}function RS(){let s=document.createElement("canvas");s.width=512,s.height=96;let t=s.getContext("2d");return t.fillStyle="#071324",t.fillRect(0,0,512,96),t.fillStyle="#0ea5e9",t.fillRect(0,0,512,10),t.fillStyle="#10b981",t.fillRect(0,86,512,10),t.fillStyle="#e0f2fe",t.font="800 34px system-ui, -apple-system, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STRIKER POV  \u2022  BEND IT",256,50),new Bi(s)}function CS(s){let t=new xe;t.name="Grandstands";let e=PS();e.wrapS=dn,e.wrapT=dn,e.repeat.set(4,1),e.colorSpace=Be;let i=new ne({map:e,roughness:.9,metalness:.05}),n=new ne({color:1976635,roughness:.88}),r=fc+10;for(let h=0;h<4;h++){let u=1.45*(h+1),d=new ht(new ie(r,u,1.9),h===0?n:i);d.position.set(0,u/2,-40.2-h*1.9),d.receiveShadow=!0,t.add(d)}let o=new ht(new ie(r+3,.5,9.6),new ne({color:988970,roughness:.55,metalness:.35}));o.position.set(0,9.4,-43.2),o.rotation.x=.09,t.add(o);let a=new ne({color:1096065,emissive:1096065,emissiveIntensity:.9,roughness:.25}),l=new ht(new ie(r+3.1,.28,.35),a);l.position.set(0,8.95,-38.4),t.add(l);let c=pc-6;for(let h of[-1,1]){for(let d=0;d<3;d++){let f=1.3*(d+1),m=new ht(new ie(1.75,f,c),d===0?n:i);m.position.set(h*(s.halfWidth+3.1+d*1.75),f/2,0),t.add(m)}let u=new ht(new ie(.24,.22,c),a);u.position.set(h*(s.halfWidth+2.3),1.48,0),t.add(u)}return{group:t,fasciaMat:a}}function PS(){let s=document.createElement("canvas");s.width=512,s.height=128;let t=s.getContext("2d");t.fillStyle="#0f172a",t.fillRect(0,0,512,128);let e=["#1d4ed8","#e11d48","#f8fafc","#0ea5e9","#f59e0b","#334155","#475569"];for(let i=0;i<12;i++){let n=i*10.5+4;for(let r=0;r<64;r++){let o=r*8+i%2*3;Math.random()>.12&&(t.fillStyle=e[(i*7+r*13+Math.floor(Math.random()*5))%e.length],t.fillRect(o,n,5.5,6.5))}}return new Bi(s)}function IS(s,t,e){let i=new xe;i.position.set(s,0,t);let n=new ne({color:3359061,roughness:.42,metalness:.72}),r=new ht(new Ge(.22,.42,18.5,10),n);r.position.y=9.25,i.add(r);let o=new ht(new ie(3.6,1.5,.45),new ne({color:16317180,emissive:14742270,emissiveIntensity:1.7,roughness:.2}));o.position.y=18.5,o.lookAt(0,1,e*.45),i.add(o);let a=new de({color:14742270,transparent:!0,opacity:.055,blending:yi,depthWrite:!1,side:Le}),l=new nr(8.2,26,14,1,!0);l.translate(0,-13,0);let c=new ht(l,a);c.position.y=18.3;let h=0-s,u=e*.35-t,d=-18.3,f=new H(h,d,u).normalize();return c.quaternion.setFromUnitVectors(new H(0,-1,0),f),i.add(c),{tower:i,beamMat:a}}var LS=.34,gs=22,mc=class{constructor(t,e=LS){this.scene=t,this.radius=e,this.group=new xe,this.group.name="SoccerBall";let i=NS();i.colorSpace=Be,i.anisotropy=4;let n=new di(this.radius,28,22),r=new ne({map:i,roughness:.28,metalness:.06});this.mesh=new ht(n,r),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.group.add(this.mesh),this.auraMesh=new ht(new di(this.radius*1.24,18,14),new de({color:2282478,transparent:!0,opacity:0,blending:yi,depthWrite:!1})),this.group.add(this.auraMesh);let o=new fn(.12,this.radius*1.18,24),a=new de({color:330518,transparent:!0,opacity:.42,side:Le,depthWrite:!1});this.groundRing=new ht(o,a),this.groundRing.rotation.x=-Math.PI/2,this.groundRing.position.y=.028;let l=new ht(new Fn(this.radius*.72,20),new de({color:132631,transparent:!0,opacity:.28,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.026,this._groundCore=l,t.add(this.group),t.add(this.groundRing),t.add(this._groundCore),this.trailGroup=new xe,this.trailGroup.name="BallFlightTrail",this._trailSegGeo=new Ge(1,.86,1,8,1,!1),this._trailSegments=[],this._trailPoints=[],this._trailSampleTimer=0;for(let c=0;c<gs;c++){let h=new de({color:3718648,transparent:!0,opacity:0,blending:yi,depthWrite:!1}),u=new ht(this._trailSegGeo,h);u.visible=!1,this.trailGroup.add(u),this._trailSegments.push(u),this._trailPoints.push(new H)}this._trailHead=0,this._trailLength=0,this._wasInFlight=!1,this._lastPos=new H(0,this.radius,32),this._hasLastPos=!1,t.add(this.trailGroup),this._showVectors=!1,this.velArrow=new ar(new H(0,0,-1),new H,1.5,2278750,.42,.22),this.magnusArrow=new ar(new H(1,0,0),new H,1,16096779,.36,.2),this.velArrow.visible=!1,this.magnusArrow.visible=!1,t.add(this.velArrow,this.magnusArrow),this._upAxis=new H(0,1,0),this._tmpA=new H,this._tmpB=new H,this._tmpDir=new H,this._tmpVel=new H,this._tmpSpin=new H,this._tmpMagnus=new H,this._rotAxis=new H,this._deltaQuat=new wi,this._colorA=new Dt,this._colorB=new Dt}setShowVectors(t){this._showVectors=!!t,this._showVectors||(this.velArrow.visible=!1,this.magnusArrow.visible=!1)}clearTrail(){this._trailHead=0,this._trailLength=0,this._trailSampleTimer=0;for(let t=0;t<gs;t++)this._trailSegments[t].visible=!1,this._trailSegments[t].material.opacity=0}sync(t,e=.016,{inZone:i=!1,isGoldenWave:n=!1}={}){if(!t?.pos)return;let r=Math.min(Math.max(e||0,0),.08),{pos:o,quat:a,vel:l}=t,c=t.radius??this.radius;if(this._hasLastPos&&Math.hypot(o.x-this._lastPos.x,o.y-this._lastPos.y,o.z-this._lastPos.z)>4.2&&this.clearTrail(),this._lastPos.set(o.x,o.y,o.z),this._hasLastPos=!0,this.group.position.set(o.x,o.y,o.z),a&&Number.isFinite(a.w))this.mesh.quaternion.set(a.x,a.y,a.z,a.w);else if(l&&r>0){let p=Math.hypot(l.x,l.z);p>.08&&(this._rotAxis.set(l.z,0,-l.x).normalize(),this._deltaQuat.setFromAxisAngle(this._rotAxis,p*r/c),this.mesh.quaternion.premultiply(this._deltaQuat))}this.groundRing.position.set(o.x,.028,o.z),this._groundCore.position.set(o.x,.026,o.z);let h=Math.max(0,o.y-c),u=Math.max(.42,1-h*.11);this.groundRing.scale.setScalar(u),this._groundCore.scale.setScalar(Math.max(.38,1-h*.13)),this.groundRing.material.opacity=Math.max(.1,.42-h*.045),this._groundCore.material.opacity=Math.max(.06,.28-h*.038),i?(this.auraMesh.material.color.setHex(2282478),this.auraMesh.material.opacity=t.inFlight?.34:.18,this.auraMesh.scale.setScalar(t.inFlight?1.12:1)):n?(this.auraMesh.material.color.setHex(16498468),this.auraMesh.material.opacity=t.inFlight?.28:.14,this.auraMesh.scale.setScalar(1.04)):this.auraMesh.material.opacity=0;let d=t.spin??t.angVel??t.omega,f=d?.x??0,m=d?.y??t.curve??0,y=d?.z??0,g=Math.abs(m)>1.2||Math.abs(t.curve??0)>.2,x=!!t.inFlight;if(x){this._wasInFlight||(this.clearTrail(),this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._trailSampleTimer+=r;let p=this._getTrailPoint(0),S=p?Math.hypot(o.x-p.x,o.y-p.y,o.z-p.z):1;(this._trailSampleTimer>=.016||S>=.42)&&(this._pushTrailPoint(o.x,o.y,o.z),this._trailSampleTimer=0),this._updateTrailMeshes(o,i,n,g)}else(this._wasInFlight||this._trailLength>0)&&this.clearTrail();if(this._wasInFlight=x,this._showVectors&&l){this._tmpVel.set(l.x,l.y,l.z);let p=this._tmpVel.length();if(p>.35){this.velArrow.visible=!0,this.velArrow.position.set(o.x,o.y,o.z),this._tmpDir.copy(this._tmpVel).divideScalar(p),this.velArrow.setDirection(this._tmpDir);let v=se.clamp(p*.14,.85,4.2);this.velArrow.setLength(v,Math.min(.45,v*.28),.22)}else this.velArrow.visible=!1;t.magnusForce?this._tmpMagnus.set(t.magnusForce.x,t.magnusForce.y,t.magnusForce.z):(this._tmpSpin.set(f,m,y),this._tmpMagnus.crossVectors(this._tmpSpin,this._tmpVel));let S=this._tmpMagnus.length();if(S>.6&&p>1.2){this.magnusArrow.visible=!0,this.magnusArrow.position.set(o.x,o.y,o.z),this._tmpMagnus.divideScalar(S),this.magnusArrow.setDirection(this._tmpMagnus);let v=se.clamp(Math.sqrt(S)*.18,.7,3);this.magnusArrow.setLength(v,Math.min(.38,v*.3),.2)}else this.magnusArrow.visible=!1}else this.velArrow.visible=!1,this.magnusArrow.visible=!1}_pushTrailPoint(t,e,i){this._trailHead=(this._trailHead+1)%gs,this._trailPoints[this._trailHead].set(t,e,i),this._trailLength<gs&&this._trailLength++}_getTrailPoint(t){if(t>=this._trailLength)return null;let e=(this._trailHead-t+gs*2)%gs;return this._trailPoints[e]}_updateTrailMeshes(t,e,i,n){e?(this._colorA.setHex(16638023),this._colorB.setHex(2282478)):i?(this._colorA.setHex(16707722),this._colorB.setHex(16096779)):n?(this._colorA.setHex(16486972),this._colorB.setHex(15680580)):(this._colorA.setHex(8246268),this._colorB.setHex(165063));for(let r=0;r<gs;r++){let o=this._trailSegments[r],a=r===0?this._tmpA.set(t.x,t.y,t.z):this._getTrailPoint(r-1),l=r===0?this._getTrailPoint(0):this._getTrailPoint(r);if(!a||!l){o.visible=!1;continue}this._tmpDir.subVectors(a,l);let c=this._tmpDir.length();if(c<.04){o.visible=!1;continue}let h=r/Math.max(1,gs-1),u=this.radius*se.lerp(e?.78:.62,.09,h);o.visible=!0,this._tmpB.addVectors(a,l).multiplyScalar(.5),o.position.copy(this._tmpB),this._tmpDir.divideScalar(c),o.quaternion.setFromUnitVectors(this._upAxis,this._tmpDir),o.scale.set(u,c*1.12,u),o.material.color.copy(this._colorA).lerp(this._colorB,h),o.material.opacity=(1-h)*(1-h)*(e?.78:n?.68:.56)}}dispose(){this.group.parent?.remove(this.group),this.groundRing.parent?.remove(this.groundRing),this._groundCore.parent?.remove(this._groundCore),this.trailGroup.parent?.remove(this.trailGroup),this.velArrow.parent?.remove(this.velArrow),this.magnusArrow.parent?.remove(this.magnusArrow),this.mesh.material.map&&this.mesh.material.map.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.auraMesh.geometry.dispose(),this.auraMesh.material.dispose(),this.groundRing.geometry.dispose(),this.groundRing.material.dispose(),this._groundCore.geometry.dispose(),this._groundCore.material.dispose(),this._trailSegGeo.dispose();for(let t of this._trailSegments)t.material.dispose();this.velArrow.line.geometry.dispose(),this.velArrow.line.material.dispose(),this.velArrow.cone.geometry.dispose(),this.velArrow.cone.material.dispose(),this.magnusArrow.line.geometry.dispose(),this.magnusArrow.line.material.dispose(),this.magnusArrow.cone.geometry.dispose(),this.magnusArrow.cone.material.dispose()}};function NS(){let s=document.createElement("canvas");s.width=512,s.height=256;let t=s.getContext("2d");t.fillStyle="#f8fafc",t.fillRect(0,0,512,256),t.strokeStyle="#94a3b8",t.lineWidth=3;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.stroke();t.beginPath(),t.moveTo(0,64),t.lineTo(512,64),t.moveTo(0,128),t.lineTo(512,128),t.moveTo(0,192),t.lineTo(512,192),t.stroke(),t.strokeStyle="#0ea5e9",t.lineWidth=6,t.beginPath(),t.moveTo(0,128);for(let i=0;i<=512;i+=16)t.lineTo(i,128+Math.sin(i/512*Math.PI*4)*34);t.stroke(),t.fillStyle="#0f172a";let e=[[64,52],[192,52],[320,52],[448,52],[0,128],[128,128],[256,128],[384,128],[512,128],[64,204],[192,204],[320,204],[448,204]];for(let[i,n]of e)BS(t,i,n,24,5);return t.fillRect(0,0,512,14),t.fillRect(0,242,512,14),new Bi(s)}function BS(s,t,e,i,n){s.beginPath();for(let r=0;r<n;r++){let o=r/n*Math.PI*2-Math.PI/2,a=t+Math.cos(o)*i,l=e+Math.sin(o)*i;r===0?s.moveTo(a,l):s.lineTo(a,l)}s.closePath(),s.fill()}var gc={PRESSER:{jersey:15680580,jerseyHex:"#ef4444",accent:16557477,accentHex:"#ffffff",shorts:1973038,socks:14427686,scale:1,shoulderScale:1},MARKER:{jersey:16347926,jerseyHex:"#f97316",accent:16701354,accentHex:"#0f172a",shorts:1579035,socks:15357964,scale:.99,shoulderScale:.98},BLOCKER:{jersey:11032055,jerseyHex:"#a855f7",accent:15324671,accentHex:"#ffffff",shorts:988970,socks:9647082,scale:1.07,shoulderScale:1.15},GK:{jersey:16436245,jerseyHex:"#facc15",accent:1120295,accentHex:"#0f172a",shorts:988970,socks:15381256,scale:1.05,shoulderScale:1.08}},bp=[15843995,14723456,13010524,9262372],Lo=class{constructor(t,e="PRESSER",i=4){this.scene=t,this.role=typeof e=="string"&&gc[e.toUpperCase()]?e.toUpperCase():"PRESSER",this.number=i;let n=gc[this.role];this.root=new xe,this.root.name=`Defender_${this.role}_${i}`,this.bodyPivot=new xe,this.bodyPivot.scale.setScalar(n.scale),this.root.add(this.bodyPivot);let r=bp[Math.abs(Math.floor(i))%bp.length],o=new ne({color:r,roughness:.72}),a=new ne({color:i%2===0?988970:4136203,roughness:.85}),l=new ne({color:n.jersey,roughness:.52,metalness:.08}),c=new ne({color:n.accent,roughness:.45}),h=new ne({color:n.shorts,roughness:.72}),u=new ne({color:n.socks,roughness:.7}),d=new ne({color:988970,roughness:.4,metalness:.2});this._jerseyMat=l,this._textures=[];let f=.56*n.shoulderScale,m=new ht(new ie(f,.74,.36),l);m.position.y=1.18,m.castShadow=!0,this.bodyPivot.add(m);let y=new ht(new ie(f+.03,.1,.38),c);y.position.y=1.48,this.bodyPivot.add(y);let g=DS(i,n.jerseyHex,n.accentHex);g.colorSpace=Be,this._textures.push(g);let x=new de({map:g}),p=new ht(new ei(.36,.42),x);p.position.set(0,1.16,.186),this.bodyPivot.add(p);let S=new ht(new ei(.36,.42),x);S.rotation.y=Math.PI,S.position.set(0,1.16,-.186),this.bodyPivot.add(S);let v=new ht(new ie(.52*n.shoulderScale*.96,.31,.35),h);v.position.y=.72,v.castShadow=!0,this.bodyPivot.add(v),this.headGroup=new xe,this.headGroup.position.set(0,1.78,0);let E=new ht(new di(.23,14,12),o);E.castShadow=!0,this.headGroup.add(E);let b=new ht(new di(.244,14,10,0,Math.PI*2,0,Math.PI*.56),a);b.position.set(0,.03,-.02),this.headGroup.add(b);let _=new de({color:16317180}),M=new de({color:988970}),C=new di(.038,8,8),R=new di(.022,8,8);for(let k of[-.078,.078]){let X=new ht(C,_);X.position.set(k,.02,.195),this.headGroup.add(X);let W=new ht(R,M);W.position.set(k,.018,.222),this.headGroup.add(W)}this.bodyPivot.add(this.headGroup);let I=this.role==="GK"?new ne({color:16777215,roughness:.35}):o,D=f/2+.095;this._armOffsetX=D,this.leftArmPivot=Ep(-D,l,I,this.role==="GK"),this.rightArmPivot=Ep(D,l,I,this.role==="GK"),this.bodyPivot.add(this.leftArmPivot,this.rightArmPivot),this.leftLegPivot=Tp(-.14,o,u,d,c),this.rightLegPivot=Tp(.14,o,u,d,c),this.bodyPivot.add(this.leftLegPivot,this.rightLegPivot),this._shadow=new ht(new Fn(.46,18),new de({color:264466,transparent:!0,opacity:.38,depthWrite:!1})),this._shadow.rotation.x=-Math.PI/2,this._shadow.position.y=.024,this.root.add(this._shadow);let F=this.role==="BLOCKER"?12616956:16707722;this._baseWarnColor=F,this.warningRing=new ht(new fn(.62,.86,28),new de({color:F,transparent:!0,opacity:0,side:Le,blending:yi,depthWrite:!1})),this.warningRing.rotation.x=-Math.PI/2,this.warningRing.position.y=.042,this.warningRing.visible=!1,this.root.add(this.warningRing),this._warningPulseRing=new ht(new fn(.84,.96,28),new de({color:n.jersey,transparent:!0,opacity:0,side:Le,blending:yi,depthWrite:!1})),this._warningPulseRing.rotation.x=-Math.PI/2,this._warningPulseRing.position.y=.038,this._warningPulseRing.visible=!1,this.root.add(this._warningPulseRing),this.dizzyHalo=new xe,this.dizzyHalo.position.set(0,2.26,0);let P=new ht(new Ts(.32,.022,8,22),new de({color:3718648,transparent:!0,opacity:.82}));P.rotation.x=Math.PI/2,this.dizzyHalo.add(P);let N=new de({color:16638023}),O=new to(.085,0);for(let k=0;k<3;k++){let X=k/3*Math.PI*2,W=new ht(O,N);W.position.set(Math.cos(X)*.34,.04,Math.sin(X)*.34),this.dizzyHalo.add(W)}this.dizzyHalo.visible=!1,this.root.add(this.dizzyHalo),this._runCycle=Math.random()*Math.PI*2,this._lastTime=0,t.add(this.root)}sync(t={},e=0){let i=t.pos?.x??t.x??0,n=t.pos?.z??t.z??0,r=!!t.jumping,o=!!t.sliding,a=t.pos?.y??t.y,l=r&&Number.isFinite(a)?a:0;this.root.position.set(i,l,n),Number.isFinite(t.facing)?this.root.rotation.y=t.facing:this.root.rotation.y=0;let c=this._lastTime>0?Math.min(.08,Math.max(0,e-this._lastTime)):.016;this._lastTime=e;let h=t.vel?.x??t.vx??0,u=t.vel?.z??t.vz??0,d=t.speed??Math.hypot(h,u),f=se.clamp(d/6.5,0,1.2);Number.isFinite(t.runCycle)?this._runCycle=t.runCycle:this._runCycle+=c*(2.5+f*9.5);let m=t.stunTimer??0,y=!!t.beaten,g=!!t.warning,x=!!t.angleClosing,p=typeof t.role=="string"&&t.role.length>0?t.role.toUpperCase():this.role,S=se.clamp(t.diveProgress??0,0,1),v=t.diveDir?Math.sign(t.diveDir):1,E=this.role==="GK"&&S>.01;if(this.bodyPivot.position.set(0,0,0),this.bodyPivot.rotation.set(0,0,0),this.headGroup.rotation.set(0,0,0),this.leftArmPivot.position.set(-this._armOffsetX,1.44,0),this.rightArmPivot.position.set(this._armOffsetX,1.44,0),this.leftArmPivot.rotation.set(0,0,0),this.rightArmPivot.rotation.set(0,0,0),this.leftLegPivot.position.set(-.14,.62,0),this.rightLegPivot.position.set(.14,.62,0),this.leftLegPivot.rotation.set(0,0,0),this.rightLegPivot.rotation.set(0,0,0),this._shadow.position.y=.024-l,this.warningRing.position.y=.042-l,this._warningPulseRing.position.y=.038-l,this.warningRing.material.color.setHex(this._baseWarnColor),this._warningPulseRing.material.color.setHex(gc[this.role].jersey),o&&m<=0&&!y?(this._jerseyMat.emissive.setHex(15680580),this._jerseyMat.emissiveIntensity=.3+.22*Math.sin(e*24)):(this._jerseyMat.emissive.setHex(g?gc[this.role].jersey:0),this._jerseyMat.emissiveIntensity=g?.25+.2*Math.sin(e*16):0),E){let _=Math.sin(S*Math.PI);this.bodyPivot.position.y=.28+_*.62,this.bodyPivot.rotation.z=-v*(1.28*Math.min(1,S*1.35)),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.x=-2.85,this.rightArmPivot.rotation.x=-2.85,this.leftArmPivot.rotation.z=.14,this.rightArmPivot.rotation.z=-.14,this.leftLegPivot.rotation.x=.22,this.rightLegPivot.rotation.x=-.12,this._shadow.scale.set(1.85,.72,1),this._shadow.material.opacity=Math.max(.14,.36-_*.16),this.dizzyHalo.visible=!1}else if(m>0){let _=Math.sin(e*13.5),M=Number.isFinite(t.stunDir)&&t.stunDir!==0?Math.sign(t.stunDir):1;this.bodyPivot.position.y=-.16+Math.abs(_)*.04,this.bodyPivot.rotation.z=M*.34+_*.14,this.bodyPivot.rotation.x=-.24,this.headGroup.rotation.z=-_*.22,this.leftArmPivot.rotation.z=-.95-_*.25,this.rightArmPivot.rotation.z=.95-_*.25,this.leftArmPivot.rotation.x=-.4,this.rightArmPivot.rotation.x=.35,this.leftLegPivot.rotation.x=.32,this.rightLegPivot.rotation.x=-.36,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.22,this.dizzyHalo.visible=!0,this.dizzyHalo.rotation.y=e*6.5,this.dizzyHalo.position.set(M*.24,2.08+_*.04,-.18),this._shadow.scale.setScalar(1),this._shadow.material.opacity=.34}else if(y)this.bodyPivot.position.y=-.26,this.bodyPivot.rotation.x=.42,this.headGroup.rotation.x=.38,this.leftArmPivot.rotation.x=-.58,this.rightArmPivot.rotation.x=-.58,this.leftArmPivot.rotation.z=-.18,this.rightArmPivot.rotation.z=.18,this.leftLegPivot.rotation.x=-.28,this.rightLegPivot.rotation.x=-.28,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(.95),this._shadow.material.opacity=.26;else if(o)this.bodyPivot.position.set(0,.24,.42),this.bodyPivot.rotation.x=-1.12,this.headGroup.rotation.x=.65,this.rightLegPivot.rotation.set(-.18,0,.06),this.leftLegPivot.rotation.set(.42,0,-.78),this.leftArmPivot.rotation.set(.45,0,-1.18),this.rightArmPivot.rotation.set(.35,0,1.18),this.dizzyHalo.visible=!1,this._shadow.scale.set(1.25,1.95,1),this._shadow.material.opacity=.42;else if(r){this.bodyPivot.position.y=-.05,this.bodyPivot.rotation.x=.04,this.headGroup.rotation.x=.14,this.leftArmPivot.position.set(-this._armOffsetX+.04,1.42,.08),this.rightArmPivot.position.set(this._armOffsetX-.04,1.42,.05),this.leftArmPivot.rotation.set(-.72,0,.66),this.rightArmPivot.rotation.set(-.66,0,-.66),this.leftLegPivot.position.set(-.12,.62,0),this.rightLegPivot.position.set(.12,.62,0),this.leftLegPivot.rotation.set(-.16,0,.03),this.rightLegPivot.rotation.set(-.16,0,-.03),this.dizzyHalo.visible=!1;let _=Math.max(.5,1-l*.35);this._shadow.scale.setScalar(_),this._shadow.material.opacity=Math.max(.14,.38-l*.18)}else if(p==="GK"&&x){this.bodyPivot.position.y=-.1,this.bodyPivot.rotation.x=.16,this.headGroup.rotation.x=-.14,this.leftArmPivot.rotation.z=-1.08,this.rightArmPivot.rotation.z=1.08,this.leftArmPivot.rotation.x=-.28+Math.sin(e*6)*.08,this.rightArmPivot.rotation.x=-.28-Math.sin(e*6)*.08;let _=Math.sin(this._runCycle)*.22*f;this.leftLegPivot.position.set(-.18,.62,0),this.rightLegPivot.position.set(.18,.62,0),this.leftLegPivot.rotation.x=_,this.rightLegPivot.rotation.x=-_,this.leftLegPivot.rotation.z=-.34,this.rightLegPivot.rotation.z=.34,this.dizzyHalo.visible=!1,this._shadow.scale.set(1.48,.96,1),this._shadow.material.opacity=.44}else if(this.role==="BLOCKER"){let _=Math.sin(this._runCycle*1.1)*.045;this.bodyPivot.position.y=-.06+Math.abs(_),this.bodyPivot.rotation.x=.14,this.leftArmPivot.rotation.z=-1.12,this.rightArmPivot.rotation.z=1.12,this.leftArmPivot.rotation.x=-.26+Math.sin(e*5)*.1,this.rightArmPivot.rotation.x=-.26-Math.sin(e*5)*.1;let M=Math.sin(this._runCycle)*.32*Math.max(.25,f);this.leftLegPivot.rotation.x=M,this.rightLegPivot.rotation.x=-M,this.leftLegPivot.rotation.z=-.18,this.rightLegPivot.rotation.z=.18,this.dizzyHalo.visible=!1,this._shadow.scale.set(1.18,.96,1),this._shadow.material.opacity=.4}else if(this.role==="GK"){let _=Math.abs(Math.sin(e*5.2))*.06;this.bodyPivot.position.y=-.08+_,this.bodyPivot.rotation.x=.18,this.leftArmPivot.rotation.z=-.68,this.rightArmPivot.rotation.z=.68,this.leftArmPivot.rotation.x=-.82,this.rightArmPivot.rotation.x=-.82;let M=Math.sin(this._runCycle)*.25*f;this.leftLegPivot.rotation.x=M,this.rightLegPivot.rotation.x=-M,this.leftLegPivot.rotation.z=-.16,this.rightLegPivot.rotation.z=.16,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1.08),this._shadow.material.opacity=.38}else{let _=Math.sin(this._runCycle)*.78*Math.max(.18,f);this.bodyPivot.position.y=Math.abs(Math.sin(this._runCycle))*.08*f,this.bodyPivot.rotation.x=.16*f+(g?.16:0),this.leftArmPivot.rotation.x=-_*.85,this.rightArmPivot.rotation.x=_*.85,this.leftArmPivot.rotation.z=g?-.35:-.1,this.rightArmPivot.rotation.z=g?.35:.1,this.leftLegPivot.rotation.x=_,this.rightLegPivot.rotation.x=-_,this.dizzyHalo.visible=!1,this._shadow.scale.setScalar(1),this._shadow.material.opacity=.38}let b=(g||o)&&m<=0&&!y;if(this.warningRing.visible=b,this._warningPulseRing.visible=b,b)if(o){this.warningRing.material.color.setHex(16720962),this._warningPulseRing.material.color.setHex(15680580);let _=.5+.5*Math.sin(e*26);this.warningRing.scale.setScalar(1+_*.3),this.warningRing.material.opacity=.72+_*.28;let M=e*4.2%1;this._warningPulseRing.scale.setScalar(.9+M*1.1),this._warningPulseRing.material.opacity=(1-M)*.85}else{let _=.5+.5*Math.sin(e*18);this.warningRing.scale.setScalar(.95+_*.18),this.warningRing.material.opacity=.55+_*.4;let M=e*2.6%1;this._warningPulseRing.scale.setScalar(.85+M*.85),this._warningPulseRing.material.opacity=(1-M)*.65}}dispose(){this.root.parent?.remove(this.root);let t=new Set,e=new Set;this.root.traverse(i=>{i.geometry&&t.add(i.geometry),i.material&&(Array.isArray(i.material)?i.material.forEach(n=>e.add(n)):e.add(i.material))});for(let i of t)i.dispose();for(let i of e)i.dispose();for(let i of this._textures)i.dispose();this._textures.length=0}};function Ep(s,t,e,i){let n=new xe;n.position.set(s,1.44,0);let r=new ht(new ie(.17,.28,.17),t);r.position.y=-.14,r.castShadow=!0,n.add(r);let o=new ht(new ie(.145,.3,.145),e);if(o.position.y=-.41,o.castShadow=!0,n.add(o),i){let a=new ht(new ie(.2,.19,.19),e);a.position.set(0,-.58,.02),n.add(a)}return n}function Tp(s,t,e,i,n){let r=new xe;r.position.set(s,.62,0);let o=new ht(new ie(.19,.26,.19),t);o.position.y=-.13,o.castShadow=!0,r.add(o);let a=new ht(new ie(.175,.28,.175),e);a.position.y=-.39,a.castShadow=!0,r.add(a);let l=new ht(new ie(.184,.05,.184),n);l.position.y=-.29,r.add(l);let c=new ht(new ie(.19,.12,.32),i);return c.position.set(0,-.56,.06),c.castShadow=!0,r.add(c),r}function DS(s,t,e){let i=document.createElement("canvas");i.width=128,i.height=128;let n=i.getContext("2d");return n.fillStyle=t,n.fillRect(0,0,128,128),n.fillStyle="rgba(255, 255, 255, 0.14)",n.fillRect(50,0,28,128),n.fillStyle=e,n.font="900 78px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s),64,68),new Bi(i)}var Ap="striker_pov_player_name_v1",Rp="striker_pov_shot_style_v2",Cp="striker_pov_fk_tutorial_v1",En={ANGLE_CURL:{shortLabel:"A \uBC29\uD5A5",hint:"\u2191 \uC9C1\uC120 \xB7 \u2197 \uC6B0\uCE21 \uAC10\uC544\uCC28\uAE30 \xB7 \u2196 \uC88C\uCE21 \uAC10\uC544\uCC28\uAE30",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191/\u2196/\u2197 \uC29B"},ARC_DRAW:{shortLabel:"B \uADA4\uC801",hint:"\u2197 \uB300\uAC01 \uC9C1\uC120\uAC15\uC29B \xB7 ( \uC6B0\uCE21 \uAC10\uAE30 \xB7 ) \uC88C\uCE21 \uAC10\uAE30",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2197/( ) \uC29B"},HOOK_FLICK:{shortLabel:"C \uB05D\uAEBE\uAE30",hint:"\uC704\uB85C \uAE0B\uB2E4 \uB05D\uC5D0\uC11C \u2192 \uC6B0\uCE21\uAC10\uAE30 \xB7 \u2190 \uC88C\uCE21\uAC10\uAE30",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \u2191\u2192/\u2190 \uC29B"},IMPACT_STRIKE:{shortLabel:"D \uC784\uD329\uD2B8",hint:"\uACF5 \uC704\uB97C \uAFB9(\uBC31\uC2A4\uC719) \u2192 \uD0C0\uC810\xB7\uC2A4\uC719\xB7\uD314\uB85C\uC2A4\uB8E8\uB85C \uC29B! (\uAC00\uC7A5\uC790\uB9AC=\uAC10\uAE30/\uCE69)",strip:"\uD0ED \uC794\uBC1C \xB7 \u2190\u2192 \uBCFC\uD130\uCE58 \xB7 \u21C4 \uD32C\uD140 \xB7 \uACF5 \uC704\uB85C \uC29B"}},FS=new H,OS=new H,US=new H,zS={gravityScale:1,frictionScale:1,restitutionScale:1,curveScale:1},kS=document.getElementById("canvas-container"),Fo=document.getElementById("gesture-canvas"),Ui=new qr;Ui.background=new Dt(396572);Ui.fog=new Xr(529190,.0082);var qn=new ci(68,window.innerWidth/Math.max(1,window.innerHeight),.2,180),HS=()=>window.innerWidth<768,Tn=new Ol({antialias:!0,powerPreference:"high-performance"});Tn.setSize(window.innerWidth,window.innerHeight);Tn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Tn.shadowMap.enabled=!0;Tn.shadowMap.type=Ya;Tn.toneMapping=ao;Tn.toneMappingExposure=1.12;kS.appendChild(Tn.domElement);var GS=new io(14412542,995100,.95);Ui.add(GS);var Yi=new rr(16317180,1.48);Yi.position.set(14,34,24);Yi.castShadow=!0;var Pp=HS()?1024:2048;Yi.shadow.mapSize.width=Pp;Yi.shadow.mapSize.height=Pp;Yi.shadow.camera.near=4;Yi.shadow.camera.far=110;Yi.shadow.camera.left=-22;Yi.shadow.camera.right=22;Yi.shadow.camera.top=42;Yi.shadow.camera.bottom=-42;Yi.shadow.bias=-5e-4;Ui.add(Yi);var Ip=new rr(3718648,.52);Ip.position.set(-18,16,-28);Ui.add(Ip);var ni=Sp(Ui,at),bt=new Gl,Ce=new oc,De=new hc(at),ze=new lc(at),Lp=new Po,pe=new dc(Lp),_e=new uc(qn,Ui,at),Fs=new mc(Ui,at.ballRadius),Mc=new Map,Ds=null;function VS(){for(let s of Mc.values())s.dispose();Mc.clear(),Ds&&(Ds.dispose(),Ds=null)}function Sc(s,t){VS();for(let e of s){let i=new Lo(Ui,e.role,e.number);i.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},No),Mc.set(e.id,i)}t&&(Ds=new Lo(Ui,"GK",t.number),Ds.sync(t,No))}function WS(s){let t=ze.getDefenders();for(let e of t){let i=Mc.get(e.id);i&&i.sync({...e,stunDir:e.stunVelX?Math.sign(e.stunVelX):1},s)}Ds&&Ds.sync(ze.getGoalkeeper(),s)}function Er(){let s=ze.getDefenders();for(let r of s)Ce.syncDefenderBody(r.id,r.x,r.z,.62,1.85,r.active&&!r.beaten&&r.stunTimer<=0,r.y??0);let t=ze.getGoalkeeper(),e=!!t.reacting&&(t.diveProgress??0)>=.25,i=e?1.5:1.82,n=e?.78:.91;Ce.syncGoalkeeperBody(t.x,n,t.z,t.blockWidth??1.24,i)}function XS(s){let t=s.spinY||0;return{...s,curve:t,spin:{x:0,y:-t*18,z:0}}}var _c=[],qS=new ie(.22,.22,.05);function xc(s=0,t=1.6,e=!1){let i=e?[16436245,16096779,2282478,16317180,16707722]:[2282478,3462041,16436245,16317180,3718648];for(let n=0;n<48;n++){let r=new de({color:i[n%i.length],side:Le}),o=new ht(qS,r);o.position.set(s+(Math.random()-.5)*4.2,Math.max(.8,t)+(Math.random()-.3)*1.6,at.goalZ+(Math.random()-.5)*1.8),Ui.add(o),_c.push({mesh:o,vx:(Math.random()-.5)*9.5,vy:4.5+Math.random()*8.5,vz:2+Math.random()*8.5,rx:(Math.random()-.5)*11,ry:(Math.random()-.5)*11,life:1.9+Math.random()*.6})}}function YS(s){for(let t=_c.length-1;t>=0;t--){let e=_c[t];if(e.life-=s,e.life<=0){Ui.remove(e.mesh),e.mesh.material.dispose(),_c.splice(t,1);continue}e.vy-=12.5*s,e.mesh.position.x+=e.vx*s,e.mesh.position.y+=e.vy*s,e.mesh.position.z+=e.vz*s,e.mesh.rotation.x+=e.rx*s,e.mesh.rotation.y+=e.ry*s}}var B={zoneVignette:document.getElementById("zone-vignette"),impactFlash:document.getElementById("impact-flash"),hudTop:document.getElementById("hud-top"),scoreValue:document.getElementById("score-value"),beatTarget:document.getElementById("beat-target"),comboPill:document.getElementById("combo-pill"),comboValue:document.getElementById("combo-value"),comboMult:document.getElementById("combo-mult"),waveBadge:document.getElementById("wave-badge"),btnWavePrev:document.getElementById("btn-wave-prev"),btnWaveNext:document.getElementById("btn-wave-next"),defAhead:document.getElementById("def-ahead"),defChip:document.querySelector(".tele-def"),goalDist:document.getElementById("goal-dist"),heartsRow:document.getElementById("hearts-row"),btnMute:document.getElementById("btn-mute"),btnLab:document.getElementById("btn-lab"),btnRestart:document.getElementById("btn-restart"),btnHudHome:document.getElementById("btn-hud-home"),shotLabTop:document.getElementById("shot-lab-top"),shotLabTelemetry:document.getElementById("shot-lab-telemetry"),btnLabMute:document.getElementById("btn-lab-mute"),btnLabPhysics:document.getElementById("btn-lab-physics"),btnShotLabHome:document.getElementById("btn-shot-lab-home"),btnFkGuide:document.getElementById("btn-fk-guide"),fkTutorialModal:document.getElementById("fk-tutorial-modal"),fkTutorialCanvas:document.getElementById("fk-tutorial-canvas"),btnFkStart:document.getElementById("btn-fk-start"),shotLabPanel:document.getElementById("shot-lab-panel"),shotStyleHint:document.getElementById("shot-style-hint"),shotStyleBtns:Array.from(document.querySelectorAll("[data-shot-style]")),labPosBtns:Array.from(document.querySelectorAll("[data-lab-pos]")),labDistBtns:Array.from(document.querySelectorAll("[data-lab-dist]")),labDefBtns:Array.from(document.querySelectorAll("[data-lab-def]")),btnLabVec:document.getElementById("btn-lab-vec"),physicsLab:document.getElementById("physics-lab"),btnLabClose:document.getElementById("btn-lab-close"),btnLabReset:document.getElementById("btn-lab-reset"),sliderGravity:document.getElementById("slider-gravity"),valGravity:document.getElementById("val-gravity"),sliderFriction:document.getElementById("slider-friction"),valFriction:document.getElementById("val-friction"),sliderRestitution:document.getElementById("slider-restitution"),valRestitution:document.getElementById("val-restitution"),sliderCurve:document.getElementById("slider-curve"),valCurve:document.getElementById("val-curve"),toggleVectors:document.getElementById("toggle-vectors"),waveBanner:document.getElementById("wave-banner"),waveBannerKicker:document.getElementById("wave-banner-kicker"),waveBannerTitle:document.getElementById("wave-banner-title"),calloutLayer:document.getElementById("callout-layer"),impactCard:document.getElementById("impact-card"),impactGrade:document.getElementById("impact-grade"),impactCanvas:document.getElementById("impact-analyzer-canvas"),impSpd:document.getElementById("imp-spd"),impSpin:document.getElementById("imp-spin"),impLoft:document.getElementById("imp-loft"),impTiming:document.getElementById("imp-timing"),skillToast:document.getElementById("skill-toast"),resolutionCard:document.getElementById("resolution-card"),resKicker:document.getElementById("res-kicker"),resTitle:document.getElementById("res-title"),resPoints:document.getElementById("res-points"),resSub:document.getElementById("res-sub"),resChips:document.getElementById("res-chips"),recordToast:document.getElementById("record-toast"),gestureStrip:document.getElementById("gesture-strip"),overlayTitle:document.getElementById("overlay-title"),profileChips:Array.from(document.querySelectorAll(".profile-chip")),playerNameInput:document.getElementById("player-name-input"),btnStart:document.getElementById("btn-start"),btnPractice:document.getElementById("btn-practice"),btnShotLab:document.getElementById("btn-shot-lab"),titleLeaderboard:document.getElementById("title-leaderboard"),overlayGameOver:document.getElementById("overlay-gameover"),goRecordBadge:document.getElementById("go-record-badge"),goScore:document.getElementById("go-score"),goRankPill:document.getElementById("go-rank-pill"),goName:document.getElementById("go-name"),goStatWave:document.getElementById("go-stat-wave"),goStatGoals:document.getElementById("go-stat-goals"),goStatCombo:document.getElementById("go-stat-combo"),goStatLongest:document.getElementById("go-stat-longest"),gameoverLeaderboard:document.getElementById("gameover-leaderboard"),btnRematch:document.getElementById("btn-rematch"),btnShare:document.getElementById("btn-share"),btnHome:document.getElementById("btn-home"),toast:document.getElementById("toast")},Ot="MATCH",Ft="TITLE",Si=0,No=0,Ci=1,bn=null,Pi=!1,Ad=2,Zn=!1,Ed=0,Tr=0,Ve=0,pi=null,qi=0,Xi=0,Bo=0,Do=0,yc=0,vc=0,Sr=0,Oi=!1,wr=3,Oo=null,Mr={...zS},bi=JS(),Ue={x:0,distance:20,defenderMode:"SWAY"},Ar=null;function bc(){return Pi||Ot==="FREE_KICK"||Ot==="SHOT_LAB"&&Ue.defenderMode==="FREE_KICK"}function ZS(){try{return window.localStorage?.getItem(Cp)==="1"}catch{return!1}}function KS(){try{window.localStorage?.setItem(Cp,"1")}catch{}}function Uo(){if(!B.btnFkGuide)return;let s=bc()&&Ft!=="TITLE"&&Ft!=="GAME_OVER";B.btnFkGuide.classList.toggle("hidden",!s),B.btnFkGuide.classList.toggle("shot-lab-pos",Ot==="SHOT_LAB")}function Np(){B.fkTutorialModal&&(Zn=!0,Ed=0,B.fkTutorialModal.classList.remove("hidden"),Pe.setEnabled(!1),Dp(0))}function $S(){KS(),Zn=!1,B.fkTutorialModal&&B.fkTutorialModal.classList.add("hidden"),Pe.setEnabled(!Oi&&Ft==="DRIBBLE")}function Rd(){ZS()||Np()}function JS(){try{let s=window.localStorage?.getItem(Rp);return mr.includes(s)?s:"IMPACT_STRIKE"}catch{return"IMPACT_STRIKE"}}function jS(s){try{window.localStorage?.setItem(Rp,s)}catch{}}function QS(){try{let s=window.localStorage?.getItem(Ap);return s?s.slice(0,12):"\uD615"}catch{return"\uD615"}}function Cd(s){try{window.localStorage?.setItem(Ap,s)}catch{}}function Pd(){return(B.playerNameInput.value.trim()||"\uD615").slice(0,12)}function Ec(s){for(let t of B.profileChips)t.classList.toggle("active",t.dataset.name===s)}function Tc(s,t){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}function Bs(s){B.impactFlash.className="",B.impactFlash.offsetWidth,B.impactFlash.className=`flash-${s}`}function Oe(s,t="cyan",e=.85){B.skillToast.textContent=s,B.skillToast.className=`skill-toast ${t}`,Tc(B.skillToast,t),Bo=e}function ln(){B.skillToast.classList.add("hidden"),Bo=0}function Td(s=1.6){B.recordToast.classList.remove("hidden"),Tc(B.recordToast,"record-banner"),yc=s}function Bp(s,t=2){B.toast.textContent=s,B.toast.classList.remove("hidden"),vc=t}function wc(){B.waveBanner.classList.add("hidden")}function tb(s,t,e){B.waveBanner.className="wave-banner";let i=Ot==="PRACTICE";t==="GOLDEN"?(B.waveBanner.classList.add("golden"),B.waveBannerKicker.textContent=i?"PRACTICE \xB7 \u2605 GOLDEN":"\u2605 GOLDEN WAVE",B.waveBannerTitle.textContent=i?`WAVE ${s} \xB7 ${e} DEF`:"\uACE8 \uB123\uC73C\uBA74 +1\u2665"):t==="WALL"?(B.waveBanner.classList.add("wall"),B.waveBannerKicker.textContent=i?"PRACTICE \xB7 \u{1F9F1} THE WALL":"\u{1F9F1} THE WALL",B.waveBannerTitle.textContent=`\uC810\uC218 x2 \xB7 WAVE ${s}`):(B.waveBannerKicker.textContent=i?`PRACTICE \xB7 WAVE ${s}`:`WAVE ${s}`,B.waveBannerTitle.textContent=`${e} DEF`)}function zo(){B.resolutionCard.classList.add("hidden")}function Zi(){Do=0,B.impactCard&&B.impactCard.classList.add("hidden"),B.calloutLayer&&B.calloutLayer.classList.remove("has-impact")}var eb={PURE:"#fde047",CLEAN:"#22d3ee",MISHIT:"#f59e0b",WHIFF:"#fb7185"};function ib(s=0,t=0){let e=Math.max(-1.25,Math.min(1.25,Number.isFinite(s)?s:0)),i=Math.max(-1.15,Math.min(1.15,Number.isFinite(t)?t:0)),n=Math.max(-.75,Math.min(.75,-e*.55)),r=0,o=[];for(let a=0;a<14;a+=1){let l=a/13,c=l-.5,h=n+i*c*.7+e*(c*.42+c*c*.65),u=1.1-l*2.2;o.push({x:h,y:u})}return{contactGrade:"PURE",impact:{u:n,v:r,radial:Math.abs(n),quality:94,holdMs:0,impactSpeedPxS:1100,midDwellMs:0,followThrough:.9,loftDeg:11,spinRpm:Math.round(e*1650),speedKmh:99,swingPoints:o,impactSampleIdx:6}}}function Dp(s=0){let t=B.fkTutorialCanvas;if(!t)return;let e=t.getContext("2d");if(!e)return;let i=t.width,n=t.height,r=i*.5,o=n*.49,a=45;e.clearRect(0,0,i,n);let l=e.createRadialGradient(r,o,a*.5,r,o,a*1.9);l.addColorStop(0,"rgba(34, 211, 238, 0.14)"),l.addColorStop(1,"rgba(4, 9, 20, 0)"),e.fillStyle=l,e.fillRect(0,0,i,n);let c=e.createRadialGradient(r-12,o-14,5,r,o,a);c.addColorStop(0,"#334155"),c.addColorStop(.62,"#1e293b"),c.addColorStop(1,"#090f1d"),e.save(),e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fillStyle=c,e.fill(),e.strokeStyle="rgba(226, 232, 240, 0.42)",e.lineWidth=1.5,e.stroke(),e.save(),e.beginPath(),e.arc(r,o,a-1,0,Math.PI*2),e.clip();let h=a*.36;e.strokeStyle="rgba(148, 163, 184, 0.24)",e.lineWidth=1,e.beginPath();for(let b=0;b<5;b++){let _=-Math.PI/2+b*Math.PI*2/5,M=r+Math.cos(_)*h,C=o+Math.sin(_)*h;b===0?e.moveTo(M,C):e.lineTo(M,C)}e.closePath(),e.fillStyle="rgba(148, 163, 184, 0.1)",e.fill(),e.stroke();for(let b=0;b<5;b++){let _=-Math.PI/2+b*Math.PI*2/5;e.beginPath(),e.moveTo(r+Math.cos(_)*h,o+Math.sin(_)*h),e.lineTo(r+Math.cos(_)*a,o+Math.sin(_)*a),e.stroke()}e.restore();let u=[{x:r,y:o,rad:12,color:"#fde047"},{x:r+a*.64,y:o,rad:10,color:"#22d3ee"},{x:r-a*.64,y:o,rad:10,color:"#fb923c"},{x:r,y:o+a*.66,rad:10,color:"#34d399"}];for(let b of u)e.save(),e.beginPath(),e.arc(b.x,b.y,b.rad,0,Math.PI*2),e.fillStyle=b.color,e.globalAlpha=.28,e.fill(),e.globalAlpha=.95,e.lineWidth=1.6,e.strokeStyle=b.color,e.shadowColor=b.color,e.shadowBlur=10,e.stroke(),e.beginPath(),e.arc(b.x,b.y,3.2,0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.restore();e.save(),e.font="800 10px Pretendard, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.strokeStyle="rgba(253, 224, 71, 0.72)",e.lineWidth=1.2,e.beginPath(),e.moveTo(r,o-12),e.lineTo(r,25),e.stroke(),e.fillStyle="#fde047",e.fillText("\uC911\uC559(\uB178\uB791) \uC815\uD0C0 \uB4DC\uB77C\uC774\uBE0C",r,14),e.strokeStyle="rgba(34, 211, 238, 0.72)",e.beginPath(),e.moveTo(r+a*.64+10,o),e.lineTo(r+a+14,o),e.stroke(),e.fillStyle="#22d3ee",e.fillText("\uC6B0\uCE21\uBA74(\uC2DC\uC548)",i-34,o-8),e.fillStyle="#cffafe",e.fillText("\u21BA \uC67C\uCABD \uAC10\uC544\uCC28\uAE30",i-36,o+7),e.strokeStyle="rgba(251, 146, 60, 0.72)",e.beginPath(),e.moveTo(r-a*.64-10,o),e.lineTo(r-a-14,o),e.stroke(),e.fillStyle="#fb923c",e.fillText("\uC88C\uCE21\uBA74(\uC8FC\uD669)",34,o-8),e.fillStyle="#ffedd5",e.fillText("\u21BB \uC624\uB978\uCABD \uAC10\uC544\uCC28\uAE30",36,o+7),e.strokeStyle="rgba(52, 211, 153, 0.72)",e.beginPath(),e.moveTo(r,o+a*.66+10),e.lineTo(r,n-22),e.stroke(),e.fillStyle="#34d399",e.fillText("\uC544\uB7AB\uBA74(\uC5D0\uBA54\uB784\uB4DC) \u2B06 \uCE69\uC29B",r,n-12),e.restore();let d=s*.75%1,f={x:r+38,y:o+54},m={x:r+34,y:o-2},y={x:r+4,y:o-58},g=b=>{let _=1-b;return{x:_*_*f.x+2*_*b*m.x+b*b*y.x,y:_*_*f.y+2*_*b*m.y+b*b*y.y}};e.save(),e.setLineDash([4,4]),e.strokeStyle="rgba(34, 211, 238, 0.38)",e.lineWidth=2,e.beginPath(),e.moveTo(f.x,f.y),e.quadraticCurveTo(m.x,m.y,y.x,y.y),e.stroke(),e.setLineDash([]);let x=Math.max(.08,d);e.strokeStyle="#22d3ee",e.shadowColor="#22d3ee",e.shadowBlur=10,e.lineWidth=3,e.lineCap="round",e.beginPath();let p=16;for(let b=0;b<=p;b++){let _=g(x*b/p);b===0?e.moveTo(_.x,_.y):e.lineTo(_.x,_.y)}e.stroke();let S=g(x),v=g(Math.max(0,x-.06)),E=Math.atan2(S.y-v.y,S.x-v.x);e.fillStyle="#ffffff",e.beginPath(),e.moveTo(S.x,S.y),e.lineTo(S.x-Math.cos(E-.52)*7,S.y-Math.sin(E-.52)*7),e.lineTo(S.x-Math.cos(E+.52)*7,S.y-Math.sin(E+.52)*7),e.closePath(),e.fill(),e.restore(),e.restore()}function wp(s){let t=s?.impact;if(!t||!B.impactCard||!B.impactCanvas)return;let e=(s.contactGrade||"CLEAN").toUpperCase(),i=e.toLowerCase(),n=eb[e]||"#22d3ee";B.impactGrade.className=`impact-grade ${i}`,B.impactGrade.textContent=e==="WHIFF"?"WHIFF 0%":`${e} ${t.quality}%`,B.impSpd.textContent=String(t.speedKmh??0);let r=t.spinRpm??0;B.impSpin.textContent=`${r>0?"+":""}${r}`,B.impLoft.textContent=`${t.loftDeg??0}\xB0`,B.impTiming.textContent=`${((t.holdMs??0)/1e3).toFixed(1)}s/${t.midDwellMs??0}ms`,B.impactCard.className=`impact-card grade-${i}${Ot==="SHOT_LAB"?" shot-lab-pos":""}`,Tc(B.impactCard,"impact-pop"),B.calloutLayer&&B.calloutLayer.classList.add("has-impact"),Do=Ot==="SHOT_LAB"?0:2.6;let o=B.impactCanvas.getContext("2d");if(!o)return;let a=B.impactCanvas.width,l=Math.abs(r)>=80,c=a*.5,h=l?a*.535:a*.5,u=l?34:37;o.clearRect(0,0,a,a);let d=o.createRadialGradient(c-10,h-12,4,c,h,u);d.addColorStop(0,"#273549"),d.addColorStop(.65,"#111c2e"),d.addColorStop(1,"#070d19"),o.save(),o.beginPath(),o.arc(c,h,u,0,Math.PI*2),o.fillStyle=d,o.fill(),o.strokeStyle="rgba(148, 163, 184, 0.36)",o.lineWidth=1.25,o.stroke(),o.save(),o.beginPath(),o.arc(c,h,u-1,0,Math.PI*2),o.clip();let f=u*.36;o.strokeStyle="rgba(148, 163, 184, 0.2)",o.lineWidth=1,o.beginPath();for(let x=0;x<5;x++){let p=-Math.PI/2+x*Math.PI*2/5,S=c+Math.cos(p)*f,v=h+Math.sin(p)*f;x===0?o.moveTo(S,v):o.lineTo(S,v)}o.closePath(),o.fillStyle="rgba(148, 163, 184, 0.08)",o.fill(),o.stroke();for(let x=0;x<5;x++){let p=-Math.PI/2+x*Math.PI*2/5;o.beginPath(),o.moveTo(c+Math.cos(p)*f,h+Math.sin(p)*f),o.lineTo(c+Math.cos(p)*u,h+Math.sin(p)*u),o.stroke()}o.setLineDash([2,3]),o.strokeStyle="rgba(148, 163, 184, 0.18)",o.beginPath(),o.moveTo(c-u,h),o.lineTo(c+u,h),o.moveTo(c,h-u),o.lineTo(c,h+u),o.stroke(),o.setLineDash([]),o.restore(),o.beginPath(),o.arc(c,h,u*.45,0,Math.PI*2),o.strokeStyle="rgba(34, 211, 238, 0.38)",o.lineWidth=1.2,o.stroke();let m=Array.isArray(t.swingPoints)?t.swingPoints:[];if(m.length>=2){let x=Math.max(0,Math.min(m.length-1,t.impactSampleIdx??Math.floor(m.length/2))),p=v=>Math.max(4,Math.min(a-4,c+v*u)),S=v=>Math.max(4,Math.min(a-4,h+v*u));if(x>=1){o.save(),o.lineCap="round",o.lineJoin="round",o.strokeStyle="#38bdf8",o.shadowColor="#38bdf8",o.shadowBlur=7,o.lineWidth=2.2,o.beginPath(),o.moveTo(p(m[0].x),S(m[0].y));for(let v=1;v<=x;v++)o.lineTo(p(m[v].x),S(m[v].y));o.stroke(),o.restore()}if(x<m.length-1){o.save(),o.lineCap="round",o.lineJoin="round",o.strokeStyle=n,o.shadowColor=n,o.shadowBlur=10,o.lineWidth=2.8,o.beginPath(),o.moveTo(p(m[x].x),S(m[x].y));for(let M=x+1;M<m.length;M++)o.lineTo(p(m[M].x),S(m[M].y));o.stroke();let v=m[m.length-2],E=m[m.length-1],b=p(E.x)-p(v.x),_=S(E.y)-S(v.y);if(Math.hypot(b,_)>1.5){let M=Math.atan2(_,b),C=p(E.x),R=S(E.y);o.fillStyle=n,o.beginPath(),o.moveTo(C,R),o.lineTo(C-Math.cos(M-.55)*5.5,R-Math.sin(M-.55)*5.5),o.lineTo(C-Math.cos(M+.55)*5.5,R-Math.sin(M+.55)*5.5),o.closePath(),o.fill()}o.restore()}}let y=Math.max(7,Math.min(a-7,c+(t.u??0)*u)),g=Math.max(7,Math.min(a-7,h-(t.v??0)*u));if(o.save(),o.beginPath(),o.arc(y,g,7.5,0,Math.PI*2),o.fillStyle=n,o.globalAlpha=.28,o.fill(),o.globalAlpha=1,o.beginPath(),o.arc(y,g,4.2,0,Math.PI*2),o.fillStyle=n,o.shadowColor=n,o.shadowBlur=12,o.fill(),o.beginPath(),o.arc(y,g,1.8,0,Math.PI*2),o.fillStyle="#ffffff",o.fill(),o.restore(),l){let x=r<0,p=x?"#22d3ee":"#fb923c",S=u+6,v=-Math.PI*.78,E=-Math.PI*.22;o.save(),o.strokeStyle=p,o.fillStyle=p,o.shadowColor=p,o.shadowBlur=8,o.lineWidth=2.1,o.lineCap="round",o.beginPath(),x?o.arc(c,h,S,E,v,!0):o.arc(c,h,S,v,E,!1),o.stroke();let b=x?v:E,_=b+(x?-Math.PI*.5:Math.PI*.5),M=c+Math.cos(b)*S,C=h+Math.sin(b)*S;o.beginPath(),o.moveTo(M,C),o.lineTo(M-Math.cos(_-.55)*5.8,C-Math.sin(_-.55)*5.8),o.lineTo(M-Math.cos(_+.55)*5.8,C-Math.sin(_+.55)*5.8),o.closePath(),o.fill(),o.shadowBlur=0,o.font="800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",o.textAlign="center",o.textBaseline="middle";let R=x?"\u21BA":"\u21BB";o.fillText(`${R} ${Math.abs(r)}rpm`,c,9.5),o.restore()}o.restore()}function Yn({variant:s,kicker:t,title:e,points:i=null,sub:n="",chips:r=[]}){B.resolutionCard.className=`resolution-card ${s}`,B.resKicker.textContent=t,B.resTitle.textContent=e,i!==null?(B.resPoints.textContent=`+${i.toLocaleString()}`,B.resPoints.classList.remove("hidden")):B.resPoints.classList.add("hidden"),n?(B.resSub.textContent=n,B.resSub.classList.remove("hidden")):B.resSub.classList.add("hidden"),B.resChips.replaceChildren();for(let o of r){let a=document.createElement("span");a.className=`bonus-chip ${o.tone||""}`.trim(),a.textContent=o.label,B.resChips.appendChild(a)}}function Fp(s,t,e=!1){let i=e?s-wr:0;B.heartsRow.replaceChildren();for(let n=0;n<t;n++){let r=document.createElement("span");r.className="heart-icon",n<s||r.classList.add("empty"),i>0&&n===s-1&&r.classList.add("heal"),i<0&&n===s&&r.classList.add("lost"),r.textContent="\u2764\uFE0F",B.heartsRow.appendChild(r)}wr=s}function Op(){B.heartsRow.replaceChildren();let s=document.createElement("span");s.className="infinity-badge",s.textContent="\u221E \uBB34\uD55C",B.heartsRow.appendChild(s)}function Up(s,t,e=null){if(s.replaceChildren(),!t||t.length===0){let n=document.createElement("li");n.className="board-empty",n.textContent="\uCCAB \uAE30\uB85D\uC744 \uC138\uC6CC\uBCF4\uC138\uC694!",s.appendChild(n);return}let i=["\u{1F947}","\u{1F948}","\u{1F949}"];t.forEach((n,r)=>{let o=r+1,a=document.createElement("li");a.className="board-row",o===1&&a.classList.add("top-one"),e!==null&&o===e&&a.classList.add("current-run");let l=document.createElement("span");l.className="board-rank",l.textContent=i[r]||String(o);let c=document.createElement("span");c.className="board-name",c.textContent=n.name;let h=document.createElement("span");h.className="board-meta",h.textContent=`W${n.wave}`;let u=document.createElement("span");u.className="board-score",u.textContent=n.score.toLocaleString(),a.append(l,c,h,u),s.appendChild(a)})}function Id(s){let t=pe.getSnapshot();if(B.scoreValue.textContent=t.score.toLocaleString(),Ot==="FREE_KICK")B.beatTarget.classList.add("hidden");else if(Ot==="PRACTICE")B.beatTarget.classList.remove("hidden","leading"),B.beatTarget.textContent="\u267E\uFE0F PRACTICE";else{let i=t.targetToBeat;i?(B.beatTarget.classList.remove("hidden"),i.isLeading?(B.beatTarget.classList.add("leading"),B.beatTarget.textContent=`\u{1F451} #1 +${i.diff.toLocaleString()}`):(B.beatTarget.classList.remove("leading"),B.beatTarget.textContent=i.diff===0?`TIED ${i.targetName}`:`Beat ${i.targetName} \xB7 ${i.diff.toLocaleString()}`)):B.beatTarget.classList.add("hidden")}Ot!=="FREE_KICK"&&(t.comboCount>0||t.inZone)?(B.comboPill.classList.remove("hidden"),B.comboValue.textContent=String(t.comboCount),B.comboMult.textContent=t.inZone?"ZONE x2":`x${t.comboMultiplier.toFixed(1)}`,B.comboPill.classList.toggle("zone",t.inZone)):(B.comboPill.classList.add("hidden"),B.comboPill.classList.remove("zone")),B.zoneVignette.classList.toggle("active",Ot!=="FREE_KICK"&&t.inZone&&Ft!=="TITLE"&&Ft!=="GAME_OVER"),Ot==="FREE_KICK"?(B.waveBadge.className="tele-chip tele-wave freekick",B.waveBadge.textContent="\u26BD FREE KICK"):Pi?(B.waveBadge.className="tele-chip tele-wave freekick",B.waveBadge.textContent="\u26BD FK BONUS"):bn==="GOLDEN"?(B.waveBadge.className="tele-chip tele-wave golden",B.waveBadge.textContent=`\u2605 GOLDEN W${Ci}`):bn==="WALL"?(B.waveBadge.className="tele-chip tele-wave wall",B.waveBadge.textContent=`WALL x2 W${Ci}`):(B.waveBadge.className="tele-chip tele-wave",B.waveBadge.textContent=`W${Ci}`);let e=s.defendersAhead;e===0?(B.defChip.classList.add("one-v-one"),B.defAhead.textContent="1v1!"):(B.defChip.classList.remove("one-v-one"),B.defAhead.textContent=String(e)),B.goalDist.textContent=`${Math.round(s.distanceToGoal)}m`,Ot==="FREE_KICK"?B.heartsRow.classList.add("hidden"):(B.heartsRow.classList.remove("hidden"),Ot==="PRACTICE"?B.heartsRow.querySelector(".infinity-badge")||Op():t.hearts!==wr&&Fp(t.hearts,t.maxHearts,!0))}function Rr(s){Pi=!1,qi=0,Xi=0,We.timeScale=1,pi=null,Tr=0,Ve=0,Sr=0,zo(),ln(),Pe.setShotStyle(bi),Pe.setAllowTap(!bc());let t=En[bi]||En.IMPACT_STRIKE;B.gestureStrip&&(B.gestureStrip.textContent=t.strip);let e=ze.spawnWave(s);Ci=s,bn=e.isSpecialWave,ni.setSpecialWave(bn),ni.setZoneMode(pe.inZone),Ce.resetRun(e.defenders),De.reset(s),Fs.clearTrail(),_e.reset(),Sc(e.defenders,e.goalkeeper),Er();let i=ze.getLaneTelemetry(De.x,De.z);ni.setOpenAngles(i.openAngles),Id(i),Ft="WAVE_INTRO",Si=.55,Pe.setEnabled(!1),B.hudTop.classList.remove("hidden"),B.gestureStrip.classList.remove("hidden"),Uo(),tb(s,bn,e.defenders.length),bt.playWhistle("kickoff")}function zp({strikerX:s=-2.5,distance:t=21,wallCount:e=3,bannerKicker:i="\u26A1 BONUS ROUND",bannerTitle:n="FREE KICK BONUS!",introDuration:r=.85}={}){qi=0,Xi=0,We.timeScale=1,pi=null,Tr=0,Ve=0,Sr=0,Ar=null,zo(),ln(),Zi(),bn=null,ni.setSpecialWave(null),ni.setZoneMode(Ot!=="FREE_KICK"&&pe.inZone);let o=ze.spawnFreeKick({strikerX:s,distance:t,wallCount:e});De.setupFreeKickSpot({x:s,distance:t,gkX:o.goalkeeper.x}),Ce.resetRun(o.defenders);let a=De.getBallDribbleTarget();Ce.ballBody.position.set(a.x,at.ballRadius,a.z),Ce.ballBody.velocity.set(0,0,0),Ce.ballBody.angularVelocity.set(0,0,0),Ce.ballBody.updateAABB(),Sc(o.defenders,o.goalkeeper),Er(),Fs.clearTrail(),_e.reset(),Pe.setShotStyle("IMPACT_STRIKE"),Pe.setAllowTap(!1),B.gestureStrip&&(B.gestureStrip.textContent="\uACF5 \uC704\uB97C \uAFB9(\uBC31\uC2A4\uC719) \u2192 \uD0C0\uC810\xB7\uC2A4\uC719\xB7\uD314\uB85C\uC2A4\uB8E8\uB85C \uD504\uB9AC\uD0A5!");let l=ze.getLaneTelemetry(De.x,De.z);ni.setOpenAngles(l.openAngles),Id(l),Ft="WAVE_INTRO",Si=r,Pe.setEnabled(!1),B.hudTop.classList.remove("hidden"),B.gestureStrip.classList.remove("hidden"),B.waveBanner.className="wave-banner freekick",B.waveBannerKicker.textContent=i,B.waveBannerTitle.textContent=n,Uo(),bt.playWhistle("kickoff"),Rd()}function nb(s){Pi=!0,Ad=s,zp({strikerX:-2.5,distance:21,wallCount:3,bannerKicker:"\u26A1 BONUS ROUND",bannerTitle:"FREE KICK BONUS!",introDuration:.9})}function kp(){Pi=!1;let s=Math.round((-6+Math.random()*12)*10)/10,t=Math.round((18+Math.random()*7)*10)/10,e=3;zp({strikerX:s,distance:t,wallCount:e,bannerKicker:"\u26BD FREE KICK PRACTICE",bannerTitle:`${Math.round(t)}M \xB7 WALL ${e}`,introDuration:.55})}function Ld(){bt.unlock(),Ot="FREE_KICK",Pi=!1,Kn(!1),Zi(),B.overlayTitle.classList.add("hidden"),B.overlayGameOver.classList.add("hidden"),B.shotLabTop.classList.add("hidden"),B.shotLabPanel.classList.add("hidden"),B.recordToast.classList.add("hidden"),B.hudTop.classList.remove("hidden"),B.gestureStrip.classList.remove("hidden"),B.btnHudHome.classList.remove("hidden"),B.btnWavePrev.classList.add("hidden"),B.btnWaveNext.classList.add("hidden"),pe.startNewGame(Pd()),wr=pe.maxHearts,Oo=null,kp()}function Cr(s,{announce:t=!1}={}){bi=mr.includes(s)?s:"IMPACT_STRIKE",jS(bi),typeof Pe<"u"&&Pe&&Pe.setShotStyle(bi);let e=En[bi]||En.IMPACT_STRIKE;for(let i of B.shotStyleBtns)i.classList.toggle("active",i.dataset.shotStyle===bi);B.shotStyleHint&&(B.shotStyleHint.textContent=e.hint),B.gestureStrip&&(B.gestureStrip.textContent=e.strip),Ot==="SHOT_LAB"&&Ft==="DRIBBLE"&&B.shotLabTelemetry&&(B.shotLabTelemetry.textContent=`${e.shortLabel} \xB7 SWIPE TO SHOOT`),t&&Oe(e.shortLabel,"cyan",.65)}function Ac(){for(let s of B.labPosBtns)s.classList.toggle("active",Number(s.dataset.labPos)===Ue.x);for(let s of B.labDistBtns)s.classList.toggle("active",Number(s.dataset.labDist)===Ue.distance);for(let s of B.labDefBtns)s.classList.toggle("active",s.dataset.labDef===Ue.defenderMode);B.btnLabVec&&B.btnLabVec.classList.toggle("active",!!B.toggleVectors?.checked)}function ko(){Pi=!1,qi=0,Xi=0,We.timeScale=1,pi=null,Tr=0,Ve=0,Sr=0,Ar=null,wc(),zo(),ln(),ni.setSpecialWave(null),ni.setZoneMode(!1);let s=Ue.defenderMode==="FREE_KICK",t=s?ze.spawnFreeKick({strikerX:Ue.x,distance:Ue.distance,wallCount:3}):ze.spawnShotLab({strikerX:Ue.x,distance:Ue.distance,defenderMode:Ue.defenderMode});s?De.setupFreeKickSpot({x:Ue.x,distance:Ue.distance,gkX:t.goalkeeper.x}):De.setupShotLabSpot({x:Ue.x,distance:Ue.distance,gkX:ze.getGoalkeeper().x}),Ce.resetRun(t.defenders);let e=De.getBallDribbleTarget();Ce.ballBody.position.set(e.x,at.ballRadius,e.z),Ce.ballBody.velocity.set(0,0,0),Ce.ballBody.angularVelocity.set(0,0,0),Ce.ballBody.updateAABB(),Sc(t.defenders,t.goalkeeper),Er(),Fs.clearTrail(),_e.reset();let i=ze.getLaneTelemetry(De.x,De.z);ni.setOpenAngles(i.openAngles),Ft="DRIBBLE",Pe.setAllowTap(!s),Pe.setEnabled(!Oi&&!Zn),Uo();let n=En[bi]||En.IMPACT_STRIKE;B.shotLabTelemetry.textContent=s?`${n.shortLabel} \xB7 \u26BD FREE KICK \xB7 SWIPE TO SHOOT`:`${n.shortLabel} \xB7 SWIPE TO SHOOT`}function Hp(){bt.unlock(),Ot="SHOT_LAB",Pi=!1,Kn(!1),Zi(),B.overlayTitle.classList.add("hidden"),B.overlayGameOver.classList.add("hidden"),B.hudTop.classList.add("hidden"),B.gestureStrip.classList.add("hidden"),B.recordToast.classList.add("hidden"),B.zoneVignette.classList.remove("active"),B.shotLabTop.classList.remove("hidden"),B.shotLabPanel.classList.remove("hidden"),Cr(bi),Ac(),ko(),Ue.defenderMode==="FREE_KICK"&&Rd()}function Rc(s=1){bt.unlock(),Ot="PRACTICE",Pi=!1,Kn(!1),Zi(),B.overlayTitle.classList.add("hidden"),B.overlayGameOver.classList.add("hidden"),B.shotLabTop.classList.add("hidden"),B.shotLabPanel.classList.add("hidden"),B.recordToast.classList.add("hidden"),B.hudTop.classList.remove("hidden"),B.gestureStrip.classList.remove("hidden"),B.btnHudHome.classList.remove("hidden"),B.btnWavePrev.classList.remove("hidden"),B.btnWaveNext.classList.remove("hidden"),B.heartsRow.classList.remove("hidden"),Cr(bi),pe.startNewGame(Pd()),wr=pe.maxHearts,Op(),Oo=null,Rr(s)}function br(){bt.unlock(),Ot="MATCH",Pi=!1,Kn(!1),Zi();let s=Pd();Cd(s),B.playerNameInput.value=s,Ec(s),B.shotLabTop.classList.add("hidden"),B.shotLabPanel.classList.add("hidden"),B.overlayTitle.classList.add("hidden"),B.overlayGameOver.classList.add("hidden"),B.recordToast.classList.add("hidden"),B.btnHudHome.classList.add("hidden"),B.btnWavePrev.classList.add("hidden"),B.btnWaveNext.classList.add("hidden"),B.heartsRow.classList.remove("hidden"),Cr(bi);let t=pe.startNewGame(s);wr=t.hearts,Fp(t.hearts,t.maxHearts,!1),Oo=null,Rr(1)}function Cc(){Ot="MATCH",Pi=!1,Ft="TITLE",Kn(!1),Zn=!1,B.fkTutorialModal?.classList.add("hidden"),Zi(),We.timeScale=1,qi=0,Xi=0,pi=null,Pe.setEnabled(!1),wc(),zo(),ln(),B.recordToast.classList.add("hidden"),B.zoneVignette.classList.remove("active"),B.hudTop.classList.add("hidden"),B.btnHudHome.classList.add("hidden"),B.btnWavePrev.classList.add("hidden"),B.btnWaveNext.classList.add("hidden"),B.heartsRow.classList.remove("hidden"),B.shotLabTop.classList.add("hidden"),B.shotLabPanel.classList.add("hidden"),B.gestureStrip.classList.add("hidden"),B.overlayGameOver.classList.add("hidden"),B.overlayTitle.classList.remove("hidden"),Uo();let s=ze.spawnWave(1);Ci=1,bn=null,ni.setSpecialWave(null),ni.setZoneMode(!1),Ce.resetRun(s.defenders),De.reset(1),Fs.clearTrail(),_e.reset(),Sc(s.defenders,s.goalkeeper),Er(),Up(B.titleLeaderboard,Lp.getEntries())}function sb(){let s=pe.finalizeGame();Oo=s,Pi=!1,Ft="GAME_OVER",We.timeScale=1,qi=0,Pe.setEnabled(!1),Zi(),wc(),zo(),ln(),Uo(),B.zoneVignette.classList.remove("active"),B.gestureStrip.classList.add("hidden"),B.overlayGameOver.classList.remove("hidden"),B.goRecordBadge.classList.toggle("hidden",!s.isNewBest),B.goScore.textContent=s.summary.score.toLocaleString(),B.goRankPill.textContent=s.rank?`#${s.rank}`:"TOP 10+",B.goName.textContent=s.summary.name,B.goStatWave.textContent=`W${s.summary.wave}`,B.goStatGoals.textContent=String(s.summary.goalsScored),B.goStatCombo.textContent=`${s.summary.maxCombo}x`,B.goStatLongest.textContent=`${s.summary.longestGoal.toFixed(1)}m`,Up(B.gameoverLeaderboard,s.entries,s.rank),bt.playWhistle("fulltime")}function rb(s){if(bt.unlock(),Ft!=="DRIBBLE"||Oi||Zn||bc()&&s.type!=="SHOOT")return;let t=De.triggerGesture(s,ze);if(t.accepted){if(s.type==="TAP_TOUCH")bt.playBallTap(t.direction===0),bt.haptic(10),_e.triggerFovPunch(t.direction===0?4.2:2),t.direction===0?Oe(t.rapidForward?"BURST! \uBCFC \uC8FC\uC758":"PUSH!","cyan",.45):Oe(t.rapidSwitch?"TOK-TOK!":"TOK!","emerald",.45);else if(s.type==="CUT")bt.playWhoosh("CUT"),bt.haptic(16),_e.triggerFovPunch(3.5),t.isHeavyTouch?Oe("HEAVY TOUCH! \uBCFC\uD130\uCE58\uAC00 \uAE38\uC5C8\uC5B4\uC694!","amber",.9):Oe("TOUCH!","emerald",.65);else if(s.type==="MARSEILLE_TURN")bt.playWhoosh("MARSEILLE"),bt.haptic([18,22,20]),_e.triggerFovPunch(6.5),Oe("MARSEILLE 360\xB0!","gold",.85);else if(s.type==="PHANTOM_DRIBBLE")bt.playWhoosh("PHANTOM"),bt.haptic([16,18,16]),_e.triggerFovPunch(7.5),t.stunnedIds&&t.stunnedIds.length>0?(_e.addShake(.2),Oe("ANKLE BREAKER!","magenta",.95)):Oe("PHANTOM!","magenta",.78);else if(s.type==="SHOOT"){Tr=ze.getLaneTelemetry(t.originPos.x,t.originPos.z).defendersAhead,Ve=Math.max(-1.25,Math.min(1.25,t.curve??0));let i=t.aimOffset??0,n=Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&pe.inZone,r=t.shotStyle||bi,o=(En[r]||En.IMPACT_STRIKE).shortLabel,l=Math.round(i*((r==="IMPACT_STRIKE"?vd:.23)*180/Math.PI)),c=Math.abs(Ve)<.05?"STRAIGHT":Ve>0?"RIGHT CURL":"LEFT CURL",h=`aim ${l>0?"+":""}${l}\xB0`,u=`curve ${Ve>=0?"+":""}${Ve.toFixed(2)}`;if(r==="IMPACT_STRIKE"&&t.impact){let d=t.impact,f=t.contactGrade||"CLEAN";Ce.shootWithImpact(t.originPos,{speed:t.speed,loft:t.loft,curve:Ve,aimYaw:t.aimYaw,aimOffset:i,contactGrade:f,feverBoost:n,impact:d}),ze.onShotFired(t.originPos.x,t.originPos.z,Ve,t.speed,t.aimYaw,i),wp(t);let m=`${d.spinRpm>0?"+":""}${d.spinRpm}rpm`;Ar={styleShort:o,curveText:c,aimDeg:l,aimStr:h,curveStr:u,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-at.goalZ)))},Ot==="SHOT_LAB"&&(B.shotLabTelemetry.textContent=`${o} \xB7 ${f} ${d.quality}% \xB7 ${d.speedKmh}km/h \xB7 ${m}`),Ft="SHOT_FLIGHT",Pe.setEnabled(!1),f==="PURE"?(bt.playPureStrike(),bt.haptic([34,14,28]),_e.addShake(n?.3:.22),_e.triggerFovPunch(n?10.5:7.5),Oe(`PURE STRIKE! ${d.quality}%`,"gold",.85)):f==="MISHIT"?(bt.playMishit(),bt.haptic([18,22,14]),_e.addShake(.11),_e.triggerFovPunch(3),Oe(`MISHIT ${d.quality}%`,"amber",.72)):f==="WHIFF"?(bt.playWhiff(),bt.haptic(14),_e.addShake(.06),Oe("WHIFF!","amber",.65)):(bt.playKick(n?1:.82),bt.haptic(n?[28,18,22]:26),_e.addShake(n?.24:.14),_e.triggerFovPunch(n?9.5:5.5),Math.abs(Ve)>=.12?Oe(Ve<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Oe(`CLEAN ${d.quality}%`,"cyan",.65))}else Ce.shootFixedPower(t.originPos,Ve,n,t.aimYaw,i),ze.onShotFired(t.originPos.x,t.originPos.z,Ve,Sn,t.aimYaw,i),wp(ib(Ve,i)),Ar={styleShort:o,curveText:c,aimDeg:l,aimStr:h,curveStr:u,distM:Math.round(Math.hypot(t.originPos.x,Math.max(0,t.originPos.z-at.goalZ)))},Ot==="SHOT_LAB"&&(B.shotLabTelemetry.textContent=`${o} \xB7 ${c} \xB7 ${h} \xB7 ${u}`),Ft="SHOT_FLIGHT",Pe.setEnabled(!1),bt.playKick(n?1:.78),bt.haptic(n?[28,18,22]:26),_e.addShake(n?.24:.14),_e.triggerFovPunch(n?9.5:5.5),Math.abs(Ve)>=.05?Oe(Ve<0?"\u2190 CURVE SHOT!":"CURVE SHOT! \u2192","amber",.75):Math.abs(l)>=3?Oe(`AIM ${l>0?"+":""}${l}\xB0!`,"cyan",.65):Ot==="SHOT_LAB"&&Oe("STRAIGHT SHOT!","cyan",.65)}}}function ob(s){let t=pe.recordDodge({skill:s.skill,perfectTiming:s.perfectTiming,closeShave:s.closeShave});bt.playComboChime(t.comboCount),Tc(B.comboPill,"pop"),t.enteredZone?(bt.playZoneStart(),ni.setZoneMode(!0),_e.triggerFovPunch(10),Bs("zone"),Oe("\u26A1 ZONE MODE x2!","gold",1.15)):s.slideDodged?(s.perfectTiming?(qi=.16,We.timeScale=.35,_e.triggerFovPunch(8),bt.haptic([20,18,28])):bt.haptic(20),Oe("SLIDE DODGED!","gold",.9)):s.perfectTiming?(qi=.16,We.timeScale=.35,_e.triggerFovPunch(8),bt.haptic([20,18,28]),Oe(s.closeShave?`PERFECT & CLOSE! +${t.points}`:`PERFECT! +${t.points}`,"cyan",.85)):s.closeShave&&(bt.haptic(20),Oe(`CLOSE SHAVE! +${t.points}`,"emerald",.78)),t.beatRecordNow&&Ot!=="PRACTICE"&&Ot!=="FREE_KICK"&&Td(1.65)}function Gp(s=null){if(Ar)return Ar;let t=s?.curve??Ve,e=s?.aimOffset??0,i=Math.round(e*(.23*180/Math.PI)),n=Math.abs(t)<.05?"STRAIGHT":t>0?"RIGHT CURL":"LEFT CURL";return{styleShort:(En[bi]||En.ANGLE_CURL).shortLabel,curveText:n,aimDeg:i,aimStr:`aim ${i>0?"+":""}${i}\xB0`,curveStr:`curve ${t>=0?"+":""}${t.toFixed(2)}`,distM:Math.round(s?.distance??Ue.distance)}}function wd(s,t={}){Pe.setEnabled(!1),qi=0,Xi=0,We.timeScale=1;let e="MISS",i="WIDE!",n="",r=.32,o="miss",a="WIDE";if(s==="blocked")bt.playBlock(),e="DEFLECTED",i="BLOCKED!",n="\uC218\uBE44\uC218\uC5D0\uAC8C \uB9C9\uD614\uC5B4\uC694",r=.35,a="BLOCKED";else if(s==="saved")bt.playSave(),e="KEEPER",i="SUPER SAVE!",n="\uACE8\uD0A4\uD37C \uC120\uBC29!",r=.35,a="SAVED";else if(s==="tackled")bt.playTackle(),t?.reason==="slide_tackle"?(e="SLIDE TACKLE",i="SLIDE TACKLED!",n="\uC2AC\uB77C\uC774\uB529 \uD0DC\uD074\uC5D0 \uAC78\uB838\uC5B4\uC694"):t?.reason==="heavy_touch"?(e="HEAVY TOUCH",i="\uBCFC\uC774 \uAE38\uC5C8\uC5B4\uC694! \uBE8F\uAE40",n="\uC9E7\uC740 \uBCFC\uD130\uCE58\uB85C \uB3CC\uD30C\uD558\uC138\uC694"):(e="DISPOSSESSED",i="TACKLED!",n="\uD0C0\uC774\uBC0D\uC744 \uB193\uCCE4\uC5B4\uC694"),r=.42,a="TACKLED";else if(s==="whiff")bt.playWhiff(),e="MISSED CONTACT",i="WHIFF! / \uD5DB\uBCFC!",n="\uACF5\uC744 \uBE57\uCCE4\uC5B4\uC694!",r=.14,a="WHIFF";else if(s==="post_miss")o="post",e="POST CLANG!!",i="SO CLOSE!",n=t.missCm?`${t.missCm}cm OFF!`:"\uACE8\uB300\uB97C \uB9DE\uACE0 \uD295\uACBC\uC5B4\uC694",r=.38,a="POST";else{let c=Math.max(1,Math.round(t.missCm||100));e=c<=90?"RAZOR CLOSE":"OFF TARGET",i=c<=90?"SO CLOSE!":"WIDE!",n=c<=90?`${c}cm OFF!`:`${(c/100).toFixed(1)}m OFF`,r=.28,a="WIDE"}if(_e.addShake(r),bt.haptic([50,28,50]),Bs(s==="post_miss"?"post":"miss"),ln(),Ot==="SHOT_LAB"){let c=Gp();B.shotLabTelemetry.textContent=`${c.styleShort} \xB7 ${c.curveText} \xB7 ${c.aimStr} \xB7 ${c.curveStr} \xB7 ${a}`,Yn({variant:o,kicker:`SHOT LAB \xB7 ${a}`,title:i,sub:`${c.curveText} \xB7 ${n}`,chips:[{label:c.aimStr,tone:"cyan"},{label:c.curveStr,tone:"amber"},{label:`${c.distM}m`,tone:"emerald"},{label:a,tone:o==="post"?"gold":"magenta"}]}),Ft="RESOLUTION",Si=1.15,pi={kind:"RESET_SHOT_LAB"};return}if(Ot==="FREE_KICK"){Yn({variant:o,kicker:`FREE KICK \xB7 ${a}`,title:i,sub:n,chips:[{label:"NEXT SPOT",tone:"cyan"}]}),Ft="RESOLUTION",Si=1.15,pi={kind:"NEXT_FREE_KICK"};return}if(Pi){Yn({variant:o,kicker:`FREE KICK BONUS \xB7 ${a}`,title:i,sub:n,chips:[{label:"NO \u2665 LOST \xB7 NEXT WAVE",tone:"cyan"}]}),Ft="RESOLUTION",Si=1.25,pi={kind:"NEXT_WAVE",wave:Ad};return}if(Ot==="PRACTICE"){pe.comboCount=0,pe.comboMultiplier=1,pe.inZone=!1,pe.hearts=pe.maxHearts,ni.setZoneMode(!1),Yn({variant:o,kicker:e,title:i,sub:n,chips:[{label:"\u221E RETRY",tone:"cyan"}]}),Ft="RESOLUTION",Si=1,pi={kind:"RETRY_WAVE",wave:Ci};return}let l=pe.recordMiss(s.toUpperCase());ni.setZoneMode(!1),Yn({variant:o,kicker:e,title:i,sub:n,chips:l.gameOver?[{label:"GAME OVER",tone:"magenta"}]:[]}),Ft="RESOLUTION",Si=1.25,pi=l.gameOver?{kind:"GAME_OVER"}:{kind:"RETRY_WAVE",wave:pe.wave}}function ab(s){if(Pe.setEnabled(!1),qi=0,Ot==="SHOT_LAB"){bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),Bs("goal"),xc(s.impactX,s.impactY,!1);let a=Gp(s),l=Math.round(s.distance??a.distM);B.shotLabTelemetry.textContent=`${a.styleShort} \xB7 ${a.curveText} \xB7 ${a.aimStr} \xB7 ${a.curveStr} \xB7 GOAL!`;let c=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"GOAL!!";ln(),Yn({variant:"goal",kicker:"SHOT LAB \xB7 GOAL",title:c,sub:`${a.curveText} \xB7 ${a.aimStr} \xB7 ${a.curveStr}`,chips:[{label:a.aimStr,tone:"cyan"},{label:a.curveStr,tone:"amber"},{label:`${l}m`,tone:"emerald"},{label:"GOAL!",tone:"gold"}]}),Ft="RESOLUTION",Si=1.15,Xi=.35,We.timeScale=.55,pi={kind:"RESET_SHOT_LAB"};return}if(Ot==="FREE_KICK"){let a=pe.recordFreeKickGoal({distance:s.distance,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,contactGrade:s.contactGrade||"CLEAN"});pe.hearts=pe.maxHearts,bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),Bs("goal"),xc(s.impactX,s.impactY,!0);let c=[{label:`${Math.round(s.distance)}M`,tone:"emerald"},...Math.abs(s.curve||0)>.2?[{label:"CURVE",tone:"amber"}]:[],...s.topCorner?[{label:"TOP CORNER!",tone:"gold"}]:[],...s.postAndIn?[{label:"POST & IN!",tone:"gold"}]:[],{label:"NEXT SPOT",tone:"cyan"}],h=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"FREE KICK GOAL!!";ln(),Yn({variant:"goal",kicker:"FREE KICK \xB7 GOAL",title:h,points:a.points,chips:c}),Ft="RESOLUTION",Si=1.45,Xi=.4,We.timeScale=.5,pi={kind:"NEXT_FREE_KICK"};return}if(Pi){let a=Ot==="PRACTICE",l=a?null:pe.recordFreeKickGoal({distance:s.distance,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,contactGrade:s.contactGrade||"CLEAN"});bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),Bs("goal"),xc(s.impactX,s.impactY,!0);let c=Math.round(s.distance),h=[];if(l){for(let d of l.breakdown)d.label==="FREE_KICK_BASE"?h.push({label:`FK +${d.points}`,tone:"emerald"}):d.label==="CURVE_GOAL"?h.push({label:`CURVE +${d.points}`,tone:"amber"}):d.label==="TOP_CORNER"?h.push({label:`TOP CORNER! +${d.points}`,tone:"gold"}):d.label==="POST_AND_IN"?h.push({label:`POST & IN! +${d.points}`,tone:"gold"}):d.label==="PURE_STRIKE"?h.push({label:`PURE +${d.points}`,tone:"gold"}):d.label==="LONG_RANGE"&&h.push({label:`${c}M SNIPE! +${d.points}`,tone:"gold"});l.healedHeart&&h.push({label:"+1 HEART!",tone:"gold"}),l.beatRecordNow&&(h.push({label:"NEW #1 RECORD!",tone:"gold"}),Td(1.8))}else h.push({label:`${c}M FREE KICK`,tone:"emerald"}),Math.abs(s.curve||0)>.2&&h.push({label:"CURVE!",tone:"amber"}),s.topCorner&&h.push({label:"TOP CORNER!",tone:"gold"});let u=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":"FREE KICK GOAL!!";ln(),Yn({variant:"goal",kicker:a?"PRACTICE \xB7 FREE KICK CLEAR":"FREE KICK BONUS CLEAR",title:u,points:l?l.points:null,chips:h}),Ft="RESOLUTION",Si=1.65,Xi=.45,We.timeScale=.48,pi={kind:"NEXT_WAVE",wave:Ad};return}let t=pe.recordGoal({distance:s.distance,defendersAheadAtShot:Tr,curve:s.curve,topCorner:s.topCorner,postAndIn:s.postAndIn,isSpecialWave:bn}),e=Ot==="PRACTICE";e&&(pe.hearts=pe.maxHearts),bt.playGoalCheer(),bt.haptic([40,20,50,20,85]),_e.addShake(.42),Bs("goal"),xc(s.impactX,s.impactY,bn==="GOLDEN"||pe.inZone);let i=Math.round(s.distance),n=[];for(let a of t.breakdown)a.label==="GOAL_BASE"?n.push({label:`GOAL +${a.points}`,tone:"emerald"}):a.label==="DEFENDER_THREADED"?n.push({label:`${Tr} THREADED +${a.points}`,tone:"cyan"}):a.label==="LONG_RANGE"?n.push({label:`${i}M SNIPE! +${a.points}`,tone:"gold"}):a.label==="CURVE_GOAL"?n.push({label:`CURVE +${a.points}`,tone:"amber"}):a.label==="TOP_CORNER"?n.push({label:`TOP CORNER! +${a.points}`,tone:"gold"}):a.label==="POST_AND_IN"&&n.push({label:`POST & IN! +${a.points}`,tone:"gold"});t.zoneMult===2&&n.push({label:"ZONE x2!",tone:"cyan"}),t.waveMult===2&&n.push({label:"WALL x2!",tone:"magenta"}),!e&&t.healedHeart&&n.push({label:"+1 HEART!",tone:"gold"}),!e&&t.beatRecordNow&&(n.push({label:"NEW #1 RECORD!",tone:"gold"}),Td(1.8));let r=s.postAndIn?"POST & IN!":s.topCorner?"TOP BINS!":i>=24?`${i}M ROCKET!`:"GOAL!!";ln(),Yn({variant:"goal",kicker:e?`PRACTICE \xB7 W${Ci} CLEAR`:`WAVE ${Ci} CLEAR`,title:r,points:t.points,sub:t.totalMultiplier>1?`MULTIPLIER x${t.totalMultiplier.toFixed(1)}`:"",chips:n}),Ft="RESOLUTION",Si=1.65,Xi=.45,We.timeScale=.48;let o=e?Ci+1:t.wave;pi=Ci%2===0?{kind:"FREE_KICK_BONUS",nextWave:o}:{kind:"NEXT_WAVE",wave:o}}function lb(s){for(let t of s)t.type==="post"?(bt.playPostHit(),_e.addShake(.45),bt.haptic([45,25,45]),Bs("post"),Oe("POST CLANG!!","gold",.9)):Ft==="SHOT_FLIGHT"&&(t.type==="goal"?ab(t.meta):(t.type==="blocked"||t.type==="saved"||t.type==="wide"||t.type==="post_miss"||t.type==="whiff")&&wd(t.type,t))}var We=new kl({fixedDt:1/60,onFixedUpdate:s=>{if(!(Oi||Zn))if(Ft==="DRIBBLE"){let t=ze.getGoalkeeper().x,e=Pe.getChargeState(performance.now());De.update(s,t,e.isCharging);let i=De.getState(),n=De.getBallDribbleTarget();Ce.setBallDribbleTarget(n.x,n.z,s);let r=Ce.getBallTransform(),o=ze.update(s,i,!1,r.pos);for(let a of o)if(a.type==="dodged")ob(a);else if(a.type==="tackled"&&Ft==="DRIBBLE"){wd("tackled",a);break}Er(),Ce.step(s),!bc()&&Ot!=="SHOT_LAB"&&Ft==="DRIBBLE"&&De.z<=at.goalZ+2.45?(Sr+=s,Sr>.55&&wd("tackled")):Sr=0}else if(Ft==="SHOT_FLIGHT"){let t=De.getState(),e=Ce.getBallTransform();ze.update(s,t,!0,e.pos),Er();let i=Ce.step(s);lb(i)}else Ft==="RESOLUTION"&&Ce.step(s)},onRender:s=>{let t=Oi||Zn,e=t?0:s;if(Zn&&(Ed+=s,Dp(Ed)),!t){if(No+=s,Ft==="WAVE_INTRO")Si-=s,Si<=0&&(wc(),Ft="DRIBBLE",Pe.setEnabled(!0));else if(Ft==="RESOLUTION"&&(Si-=s,Si<=0&&pi)){let h=pi;pi=null,h.kind==="FREE_KICK_BONUS"?nb(h.nextWave):h.kind==="NEXT_FREE_KICK"?kp():h.kind==="NEXT_WAVE"?(pe.startNextWave(),Rr(h.wave)):h.kind==="RETRY_WAVE"?Rr(h.wave):h.kind==="GAME_OVER"?sb():h.kind==="RESET_SHOT_LAB"&&ko()}if(qi>0)qi=Math.max(0,qi-s),We.timeScale=.35;else if(Ft==="SHOT_FLIGHT"){let h=Ce.getBallTransform(),u=h.pos.z<at.goalZ+10&&h.pos.z>at.goalZ-1.5,d=Math.abs(Ve)>.15||Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&pe.inZone,f=u&&d?.42:1;We.timeScale+=(f-We.timeScale)*Math.min(1,s*9)}else Ft==="RESOLUTION"&&Xi>0?(Xi=Math.max(0,Xi-s),We.timeScale+=(1-We.timeScale)*Math.min(1,s*5)):We.timeScale=1;Bo>0&&(Bo-=s,Bo<=0&&ln()),Do>0&&(Do-=s,Do<=0&&Zi()),yc>0&&(yc-=s,yc<=0&&B.recordToast.classList.add("hidden"))}vc>0&&(vc-=s,vc<=0&&B.toast.classList.add("hidden"));let i=Ce.getBallTransform(),n=XS(i),r=De.getState(),o={...r,skillDuration:1,skillTimer:1-(r.skillProgress??0),lastCurve:Ve},a=Ft==="TITLE"||Ft==="GAME_OVER"?"TITLE":Ft==="SHOT_FLIGHT"||Ft==="RESOLUTION"&&r.hasShot?"SHOT_CAM":"DRIBBLE",l=Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&pe.inZone&&a!=="TITLE";if(_e.update(e,o,n,a,l),Ft==="DRIBBLE"||Ft==="WAVE_INTRO"){qn.updateMatrixWorld();let h=i.pos,u=FS.set(h.x,h.y,h.z).project(qn),d=OS.copy(qn.position).set(1,0,0).applyQuaternion(qn.quaternion).multiplyScalar(at.ballRadius),f=US.set(h.x+d.x,h.y+d.y,h.z+d.z).project(qn),m=Fo.clientWidth||window.innerWidth,y=Fo.clientHeight||window.innerHeight;if(u.z>=-1&&u.z<=1){let g=(u.x*.5+.5)*m,x=(-u.y*.5+.5)*y,p=(f.x*.5+.5)*m,S=(-f.y*.5+.5)*y,v=Math.max(28,Math.min(115,Math.hypot(p-g,S-x)));Pe.setBallScreenBounds({cx:g,cy:x,r:v})}}Fs.sync(n,e*We.timeScale,{inZone:l,isGoldenWave:Ot!=="SHOT_LAB"&&Ot!=="FREE_KICK"&&bn==="GOLDEN"}),WS(No);let c=ze.getLaneTelemetry(De.x,De.z);Ft==="DRIBBLE"||Ft==="WAVE_INTRO"?ni.setOpenAngles(c.openAngles):Ft==="TITLE"&&ni.setOpenAngles({left:.4,center:.7,right:.4}),ni.update(e,No),t||YS(s),(Ot==="MATCH"||Ot==="PRACTICE"||Ot==="FREE_KICK")&&Ft!=="TITLE"&&Ft!=="GAME_OVER"&&Id(c),Pe.renderTrail(e),Tn.render(Ui,qn)}}),Pe=new Hl(Fo,rb,{shotStyle:bi}),Vp=s=>{s.preventDefault()};Fo.addEventListener("touchstart",Vp,{passive:!1});Fo.addEventListener("touchmove",Vp,{passive:!1});var Wp=QS();B.playerNameInput.value=Wp;Ec(Wp);for(let s of B.profileChips)s.addEventListener("click",()=>{let t=s.dataset.name||"\uD615";B.playerNameInput.value=t,Cd(t),Ec(t),bt.unlock(),bt.haptic(12)});B.playerNameInput.addEventListener("input",()=>{let s=B.playerNameInput.value.trim();Ec(s),s&&Cd(s)});B.btnStart.addEventListener("click",br);B.btnPractice.addEventListener("click",()=>Rc(1));B.btnShotLab.addEventListener("click",Hp);B.btnShotLabHome.addEventListener("click",Cc);B.btnHudHome.addEventListener("click",Cc);B.btnWavePrev.addEventListener("click",()=>{Ot==="PRACTICE"&&(bt.unlock(),bt.haptic(12),Rr(Math.max(1,Ci-1)))});B.btnWaveNext.addEventListener("click",()=>{Ot==="PRACTICE"&&(bt.unlock(),bt.haptic(12),Rr(Math.min(12,Ci+1)))});B.btnRematch.addEventListener("click",br);B.btnHome.addEventListener("click",Cc);B.btnRestart.addEventListener("click",()=>{Ot==="FREE_KICK"?Ld():Ot==="PRACTICE"?Rc(Ci):br()});B.btnFkGuide&&B.btnFkGuide.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),Np()});B.btnFkStart&&B.btnFkStart.addEventListener("click",()=>{bt.unlock(),bt.haptic(14),$S()});if(B.fkTutorialModal){let s=t=>{t.stopPropagation()};B.fkTutorialModal.addEventListener("pointerdown",s),B.fkTutorialModal.addEventListener("pointermove",s),B.fkTutorialModal.addEventListener("pointerup",s),B.fkTutorialModal.addEventListener("touchstart",s,{passive:!0}),B.fkTutorialModal.addEventListener("touchmove",s,{passive:!0})}function cb(s){let t=s?"\u{1F507}":"\u{1F50A}";B.btnMute.textContent=t,B.btnMute.classList.toggle("active",s),B.btnLabMute&&(B.btnLabMute.textContent=t,B.btnLabMute.classList.toggle("active",s))}function Nd(){let s=bt.toggleMute();cb(s)}B.btnMute.addEventListener("click",Nd);B.btnLabMute.addEventListener("click",Nd);function Kn(s){Oi=!!s,B.physicsLab.classList.toggle("hidden",!Oi),B.btnLab.classList.toggle("active",Oi),B.btnLabPhysics&&B.btnLabPhysics.classList.toggle("active",Oi),Pe.setEnabled(!Oi&&!Zn&&Ft==="DRIBBLE")}B.btnLab.addEventListener("click",()=>Kn(!Oi));B.btnLabPhysics.addEventListener("click",()=>Kn(!Oi));B.btnLabClose.addEventListener("click",()=>Kn(!1));function Ho(){Mr={gravityScale:parseFloat(B.sliderGravity.value),frictionScale:parseFloat(B.sliderFriction.value),restitutionScale:parseFloat(B.sliderRestitution.value),curveScale:parseFloat(B.sliderCurve.value)},B.valGravity.textContent=`${Mr.gravityScale.toFixed(2)}x`,B.valFriction.textContent=`${Mr.frictionScale.toFixed(2)}x`,B.valRestitution.textContent=`${Mr.restitutionScale.toFixed(2)}x`,B.valCurve.textContent=`${Mr.curveScale.toFixed(2)}x`,Ce.setModifiers(Mr)}B.sliderGravity.addEventListener("input",Ho);B.sliderFriction.addEventListener("input",Ho);B.sliderRestitution.addEventListener("input",Ho);B.sliderCurve.addEventListener("input",Ho);B.toggleVectors.addEventListener("change",()=>{let s=!!B.toggleVectors.checked;Fs.setShowVectors(s),B.btnLabVec&&B.btnLabVec.classList.toggle("active",s)});B.btnLabVec.addEventListener("click",()=>{bt.unlock(),bt.haptic(12);let s=!B.toggleVectors.checked;B.toggleVectors.checked=s,Fs.setShowVectors(s),B.btnLabVec.classList.toggle("active",s)});for(let s of B.shotStyleBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),Zi(),Cr(s.dataset.shotStyle,{announce:!0})});for(let s of B.labPosBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),Zi(),Ue.x=Number(s.dataset.labPos)||0,Ac(),ko()});for(let s of B.labDistBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),Zi(),Ue.distance=Number(s.dataset.labDist)||20,Ac(),ko()});for(let s of B.labDefBtns)s.addEventListener("click",()=>{bt.unlock(),bt.haptic(12),Zi(),Ue.defenderMode=s.dataset.labDef||"SWAY",Ue.defenderMode==="FREE_KICK"&&Cr("IMPACT_STRIKE"),Ac(),ko(),Ue.defenderMode==="FREE_KICK"&&Rd()});B.btnLabReset.addEventListener("click",()=>{B.sliderGravity.value="1",B.sliderFriction.value="1",B.sliderRestitution.value="1",B.sliderCurve.value="1",Ho(),Bp("\uBB3C\uB9AC \uC124\uC815 \uCD08\uAE30\uD654 \uC644\uB8CC",1.4)});async function hb(){let s=Oo?.summary||pe.getSnapshot(),e=`\u26BD STRIKER POV
${s.name||s.playerName||"STRIKER"} \xB7 ${s.score.toLocaleString()} PTS
Wave ${s.wave} \xB7 ${s.goalsScored}\uACE8 \xB7 Best ${s.maxCombo}x \xB7 ${Number(s.longestGoal||0).toFixed(1)}m`;try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")await navigator.clipboard.writeText(e);else throw new Error("Clipboard unavailable")}catch{let i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();try{document.execCommand("copy")}catch{}document.body.removeChild(i)}Bp("\u{1F4CB} \uC810\uC218\uAC00 \uBCF5\uC0AC\uB410\uC5B4\uC694!",2)}B.btnShare.addEventListener("click",hb);window.addEventListener("keydown",s=>{let t=s.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){s.key==="Enter"&&Ft==="TITLE"&&(s.preventDefault(),br());return}s.code==="KeyL"?Kn(!Oi):s.code==="KeyM"?Nd():s.code==="KeyR"&&Ot==="FREE_KICK"&&Ft!=="TITLE"?Ld():s.code==="KeyR"&&Ot==="PRACTICE"&&Ft!=="TITLE"?Rc(Ci):(s.code==="KeyR"&&Ot==="MATCH"&&Ft==="GAME_OVER"||s.code==="Enter"&&Ot==="MATCH"&&(Ft==="TITLE"||Ft==="GAME_OVER"))&&br()});function Xp(){let s=window.innerWidth,t=Math.max(1,window.innerHeight);qn.aspect=s/t,qn.updateProjectionMatrix(),Tn.setSize(s,t),Tn.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Pe.resize()}window.addEventListener("resize",Xp);Xp();Cr(bi);var bd=new URLSearchParams(window.location.search).get("mode");bd==="shotlab"?Hp():bd==="practice"?Rc(1):bd==="freekick"?Ld():Cc();We.start();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
