/*! Clockwork cat. Contains three.js and meshoptimizer (both MIT licence). */var rp=0,Vc=1,ip=2,Ns=1,np=2,Rn=3,Lr=0,Pa=1,ha=2,Ji=0,Ln=1,Hc=2,Wc=3,jc=4,fi=5,ji=100,sp=101,op=102,lp=103,mh=104,gh=200,mi=201,cp=202,up=203,vh=204,bh=205,_h=206,hp=207,dp=208,pp=209,fp=210,mp=211,gp=212,Dn=213,hl=214,dl=0,pl=1,fl=2,Un=3,ml=4,gl=5,vl=6,bl=7,xh=0,vp=1,bp=2,pr=0,Mh=1,yh=2,Sh=3,Eh=4,wh=5,Th=6,Ah=7,Rh=300,Jr=301,vi=302,Ds=303,Us=304,Qi=1e3,Qa=1001,_l=1002,Zt=1003,Do=1004,qc=1005,ia=1006,_p=1007,fr=1008,Da=1009,Ch=1010,Ph=1011,Fn=1012,ec=1013,mr=1014,Za=1015,Ua=1016,tc=1017,ac=1018,$i=1020,Lh=35902,Nh=35899,Dh=1021,Uh=1022,Ea=1023,Nr=1026,Ar=1027,Fh=1028,rc=1029,bi=1030,ic=1031,nc=1033,Fs=33776,Is=33777,Os=33778,zs=33779,xl=35840,Ml=35841,yl=35842,Sl=35843,El=36196,wl=37492,Tl=37496,Al=37488,Rl=37489,Gs=37490,Cl=37491,Pl=37808,Ll=37809,Nl=37810,Dl=37811,Ul=37812,Fl=37813,Il=37814,Ol=37815,zl=37816,Bl=37817,kl=37818,Gl=37819,Vl=37820,Hl=37821,Wl=36492,jl=36494,ql=36495,Xl=36283,Kl=36284,Vs=36285,Yl=36286,Hs=2300,Jl=2301,Uo=2302,Xc=2303,Kc=2400,Yc=2401,Jc=2402,xp=3200,Zc=0,Mp=1,Yr="",Ha="srgb",In="srgb-linear",Ws="linear",Gt="srgb",Fo=7680,yp=519,Sp=512,Ep=513,wp=514,Ih=515,Tp=516,Ap=517,Oh=518,zh=519,Bh=35044,Rp=35048,gi="300 es",$a=2e3,js=2001;function Cp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pp.Float16Array=Float16Array);function Lp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Np(){let e=qs("canvas");return e.style.display="block",e}var Qc={},en=null;function Xs(...e){let t="THREE."+e.shift();en?en("log",t,...e):console.log(t,...e)}function kh(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let a=e[1];a&&a.isStackTrace?e[0]+=" "+a.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ut(...e){e=kh(e);let t="THREE."+e.shift();if(en)en("warn",t,...e);else{let a=e[0];a&&a.isStackTrace?console.warn(a.getError(t)):console.warn(t,...e)}}function ct(...e){e=kh(e);let t="THREE."+e.shift();if(en)en("error",t,...e);else{let a=e[0];a&&a.isStackTrace?console.error(a.getError(t)):console.error(t,...e)}}function Cr(...e){let t=e.join(" ");t in Qc||(Qc[t]=!0,ut(...e))}function Dp(e,t,a){return new Promise(function(r,i){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(n,a);break;default:r()}}setTimeout(n,a)})}var Up={[dl]:dl,[fl]:vl,[ml]:ml,[Un]:gl,[pl]:pl,[vl]:fl,[bl]:bl,[gl]:Un},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let r=a[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let r=a.slice(0);for(let i=0,n=r.length;i<n;i++)r[i].call(this,e);e.target=null}}},ya=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Io=Math.PI/180,Zl=180/Math.PI;function Mi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ya[e&255]+ya[e>>8&255]+ya[e>>16&255]+ya[e>>24&255]+"-"+ya[t&255]+ya[t>>8&255]+"-"+ya[t>>16&15|64]+ya[t>>24&255]+"-"+ya[a&63|128]+ya[a>>8&255]+"-"+ya[a>>16&255]+ya[a>>24&255]+ya[r&255]+ya[r>>8&255]+ya[r>>16&255]+ya[r>>24&255]).toLowerCase()}function At(e,t,a){return Math.max(t,Math.min(a,e))}function Fp(e,t){return(e%t+t)%t}function Oo(e,t,a){return(1-a)*e+a*t}function Ql(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Zs(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let a=Zs(t);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/a,-1)}function Vh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let a=Zs(t);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*a)}var bt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6],this.y=r[1]*t+r[4]*a+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(At(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(At(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),r=Math.sin(t),i=this.x-e.x,n=this.y-e.y;return this.x=i*a-n*r+e.x,this.y=i*r+n*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},er=class{constructor(e=0,t=0,a=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=r}static slerpFlat(e,t,a,r,i,n,s){let l=a[r+0],o=a[r+1],c=a[r+2],u=a[r+3],d=i[n+0],p=i[n+1],m=i[n+2],_=i[n+3];if(u!==_||l!==d||o!==p||c!==m){let A=l*d+o*p+c*m+u*_;A<0&&(d=-d,p=-p,m=-m,_=-_,A=-A);let g=1-s;if(A<.9995){let f=Math.acos(A),b=Math.sin(f);g=Math.sin(g*f)/b,s=Math.sin(s*f)/b,l=l*g+d*s,o=o*g+p*s,c=c*g+m*s,u=u*g+_*s}else{l=l*g+d*s,o=o*g+p*s,c=c*g+m*s,u=u*g+_*s;let f=1/Math.sqrt(l*l+o*o+c*c+u*u);l*=f,o*=f,c*=f,u*=f}}e[t]=l,e[t+1]=o,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,a,r,i,n){let s=a[r],l=a[r+1],o=a[r+2],c=a[r+3],u=i[n],d=i[n+1],p=i[n+2],m=i[n+3];return e[t]=s*m+c*u+l*p-o*d,e[t+1]=l*m+c*d+o*u-s*p,e[t+2]=o*m+c*p+s*d-l*u,e[t+3]=c*m-s*u-l*d-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,r){return this._x=e,this._y=t,this._z=a,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,r=e._y,i=e._z,n=e._order,s=Math.cos,l=Math.sin,o=s(a/2),c=s(r/2),u=s(i/2),d=l(a/2),p=l(r/2),m=l(i/2);switch(n){case"XYZ":this._x=d*c*u+o*p*m,this._y=o*p*u-d*c*m,this._z=o*c*m+d*p*u,this._w=o*c*u-d*p*m;break;case"YXZ":this._x=d*c*u+o*p*m,this._y=o*p*u-d*c*m,this._z=o*c*m-d*p*u,this._w=o*c*u+d*p*m;break;case"ZXY":this._x=d*c*u-o*p*m,this._y=o*p*u+d*c*m,this._z=o*c*m+d*p*u,this._w=o*c*u-d*p*m;break;case"ZYX":this._x=d*c*u-o*p*m,this._y=o*p*u+d*c*m,this._z=o*c*m-d*p*u,this._w=o*c*u+d*p*m;break;case"YZX":this._x=d*c*u+o*p*m,this._y=o*p*u+d*c*m,this._z=o*c*m-d*p*u,this._w=o*c*u-d*p*m;break;case"XZY":this._x=d*c*u-o*p*m,this._y=o*p*u-d*c*m,this._z=o*c*m+d*p*u,this._w=o*c*u+d*p*m;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,r=Math.sin(a);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],r=t[4],i=t[8],n=t[1],s=t[5],l=t[9],o=t[2],c=t[6],u=t[10],d=a+s+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(i-o)*p,this._z=(n-r)*p}else if(a>s&&a>u){let p=2*Math.sqrt(1+a-s-u);this._w=(c-l)/p,this._x=.25*p,this._y=(r+n)/p,this._z=(i+o)/p}else if(s>u){let p=2*Math.sqrt(1+s-a-u);this._w=(i-o)/p,this._x=(r+n)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-a-s);this._w=(n-r)/p,this._x=(i+o)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let r=Math.min(1,t/a);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,r=e._y,i=e._z,n=e._w,s=t._x,l=t._y,o=t._z,c=t._w;return this._x=a*c+n*s+r*o-i*l,this._y=r*c+n*l+i*s-a*o,this._z=i*c+n*o+a*l-r*s,this._w=n*c-a*s-r*l-i*o,this._onChangeCallback(),this}slerp(e,t){let a=e._x,r=e._y,i=e._z,n=e._w,s=this.dot(e);s<0&&(a=-a,r=-r,i=-i,n=-n,s=-s);let l=1-t;if(s<.9995){let o=Math.acos(s),c=Math.sin(o);l=Math.sin(l*o)/c,t=Math.sin(t*o)/c,this._x=this._x*l+a*t,this._y=this._y*l+r*t,this._z=this._z*l+i*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+a*t,this._y=this._y*l+r*t,this._z=this._z*l+i*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),r=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*a+i[6]*r,this.y=i[1]*t+i[4]*a+i[7]*r,this.z=i[2]*t+i[5]*a+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,r=this.z,i=e.elements,n=1/(i[3]*t+i[7]*a+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*a+i[8]*r+i[12])*n,this.y=(i[1]*t+i[5]*a+i[9]*r+i[13])*n,this.z=(i[2]*t+i[6]*a+i[10]*r+i[14])*n,this}applyQuaternion(e){let t=this.x,a=this.y,r=this.z,i=e.x,n=e.y,s=e.z,l=e.w,o=2*(n*r-s*a),c=2*(s*t-i*r),u=2*(i*a-n*t);return this.x=t+l*o+n*u-s*c,this.y=a+l*c+s*o-i*u,this.z=r+l*u+i*c-n*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*a+i[8]*r,this.y=i[1]*t+i[5]*a+i[9]*r,this.z=i[2]*t+i[6]*a+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(At(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,r=e.y,i=e.z,n=t.x,s=t.y,l=t.z;return this.x=r*l-i*s,this.y=i*n-a*l,this.z=a*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return zo.copy(this).projectOnVector(e),this.sub(zo)}reflect(e){return this.sub(zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(At(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,r=this.z-e.z;return t*t+a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let r=Math.sin(t)*e;return this.x=r*Math.sin(a),this.y=Math.cos(t)*e,this.z=r*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zo=new q,$c=new er,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,a,r,i,n,s,l,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,r,i,n,s,l,o)}set(e,t,a,r,i,n,s,l,o){let c=this.elements;return c[0]=e,c[1]=r,c[2]=s,c[3]=t,c[4]=i,c[5]=l,c[6]=a,c[7]=n,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,r=t.elements,i=this.elements,n=a[0],s=a[3],l=a[6],o=a[1],c=a[4],u=a[7],d=a[2],p=a[5],m=a[8],_=r[0],A=r[3],g=r[6],f=r[1],b=r[4],y=r[7],E=r[2],S=r[5],x=r[8];return i[0]=n*_+s*f+l*E,i[3]=n*A+s*b+l*S,i[6]=n*g+s*y+l*x,i[1]=o*_+c*f+u*E,i[4]=o*A+c*b+u*S,i[7]=o*g+c*y+u*x,i[2]=d*_+p*f+m*E,i[5]=d*A+p*b+m*S,i[8]=d*g+p*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],r=e[2],i=e[3],n=e[4],s=e[5],l=e[6],o=e[7],c=e[8];return t*n*c-t*s*o-a*i*c+a*s*l+r*i*o-r*n*l}invert(){let e=this.elements,t=e[0],a=e[1],r=e[2],i=e[3],n=e[4],s=e[5],l=e[6],o=e[7],c=e[8],u=c*n-s*o,d=s*l-c*i,p=o*i-n*l,m=t*u+a*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(r*o-c*a)*_,e[2]=(s*a-r*n)*_,e[3]=d*_,e[4]=(c*t-r*l)*_,e[5]=(r*i-s*t)*_,e[6]=p*_,e[7]=(a*l-o*t)*_,e[8]=(n*t-a*i)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,r,i,n,s){let l=Math.cos(i),o=Math.sin(i);return this.set(a*l,a*o,-a*(l*n+o*s)+n+e,-r*o,r*l,-r*(-o*n+l*s)+s+t,0,0,1),this}scale(e,t){return Cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(e,t)),this}rotate(e){return Cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-e)),this}translate(e,t){return Cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let r=0;r<9;r++)if(t[r]!==a[r])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new gt,eu=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let e={enabled:!0,workingColorSpace:In,spaces:{},convert:function(i,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Gt&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[n].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Gt&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},workingToColorSpace:function(i,n){return this.convert(i,this.workingColorSpace,n)},colorSpaceToWorking:function(i,n){return this.convert(i,n,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yr?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,n=this.workingColorSpace){return i.fromArray(this.spaces[n].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,n,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[In]:{primaries:t,whitePoint:r,transfer:Ws,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ha},outputColorSpaceConfig:{drawingBufferColorSpace:Ha}},[Ha]:{primaries:t,whitePoint:r,transfer:Gt,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ha}}}),e}var Lt=Ip();function Pr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Zi(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Li,Op=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Li===void 0&&(Li=qs("canvas")),Li.width=e.width,Li.height=e.height;let r=Li.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),a=Li}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let r=a.getImageData(0,0,e.width,e.height),i=r.data;for(let n=0;n<i.length;n++)i[n]=Pr(i[n]/255)*255;return a.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(Pr(t[a]/255)*255):t[a]=Pr(t[a]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zp=0,sc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},r=this.data;if(r!==null){let i;if(Array.isArray(r)){i=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?i.push(ko(r[n].image)):i.push(ko(r[n]))}else i=ko(r);a.url=i}return t||(e.images[this.uuid]=a),a}};function ko(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Op.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Bp=0,Go=new q,tr=class Bs extends xi{constructor(t=Bs.DEFAULT_IMAGE,a=Bs.DEFAULT_MAPPING,r=Qa,i=Qa,n=ia,s=fr,l=Ea,o=Da,c=Bs.DEFAULT_ANISOTROPY,u=Yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Mi(),this.name="",this.source=new sc(t),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,a){this.updateRanges.push({start:t,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let a in t){let r=t[a];if(r===void 0){ut(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){ut(`Texture.setValues(): property '${a}' does not exist.`);continue}i&&r&&i.isVector2&&r.isVector2||i&&r&&i.isVector3&&r.isVector3||i&&r&&i.isMatrix3&&r.isMatrix3?i.copy(r):this[a]=r}}toJSON(t){let a=t===void 0||typeof t=="string";if(!a&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),a||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Qa:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Qa:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null;tr.DEFAULT_MAPPING=Rh;tr.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,a=0,r=1){this.x=e,this.y=t,this.z=a,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,r){return this.x=e,this.y=t,this.z=a,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,r=this.z,i=this.w,n=e.elements;return this.x=n[0]*t+n[4]*a+n[8]*r+n[12]*i,this.y=n[1]*t+n[5]*a+n[9]*r+n[13]*i,this.z=n[2]*t+n[6]*a+n[10]*r+n[14]*i,this.w=n[3]*t+n[7]*a+n[11]*r+n[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=At(e.w,-1,1);this.w=2*Math.acos(t);let a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,r,i,n=e.elements,s=n[0],l=n[4],o=n[8],c=n[1],u=n[5],d=n[9],p=n[2],m=n[6],_=n[10];if(Math.abs(l-c)<.01&&Math.abs(o-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+c)<.1&&Math.abs(o+p)<.1&&Math.abs(d+m)<.1&&Math.abs(s+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(s+1)/2,f=(u+1)/2,b=(_+1)/2,y=(l+c)/4,E=(o+p)/4,S=(d+m)/4;return g>f&&g>b?g<.01?(a=0,r=.707106781,i=.707106781):(a=Math.sqrt(g),r=y/a,i=E/a):f>b?f<.01?(a=.707106781,r=0,i=.707106781):(r=Math.sqrt(f),a=y/r,i=S/r):b<.01?(a=.707106781,r=.707106781,i=0):(i=Math.sqrt(b),a=E/i,r=S/i),this.set(a,r,i,t),this}let A=Math.sqrt((m-d)*(m-d)+(o-p)*(o-p)+(c-l)*(c-l));return Math.abs(A)<.001&&(A=1),this.x=(m-d)/A,this.y=(o-p)/A,this.z=(c-l)/A,this.w=Math.acos((s+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(At(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kp=class extends xi{constructor(e=1,t=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ia,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=a.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let r=a.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:a.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ia,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let i=0,n=this.textures.length;i<n;i++){let s=this.textures[i],l=s.images?s.images[0]:s.image;l.width=e,l.height=t,l.depth=a,s.isData3DTexture!==!0&&(s.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=a),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,a=e.textures.length;t<a;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new sc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ka=class extends kp{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}},Hh=class extends tr{constructor(e=null,t=1,a=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wh=class extends tr{constructor(e=null,t=1,a=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Dt=class jh{static{this.prototype.isMatrix4=!0}constructor(t,a,r,i,n,s,l,o,c,u,d,p,m,_,A,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,a,r,i,n,s,l,o,c,u,d,p,m,_,A,g)}set(t,a,r,i,n,s,l,o,c,u,d,p,m,_,A,g){let f=this.elements;return f[0]=t,f[4]=a,f[8]=r,f[12]=i,f[1]=n,f[5]=s,f[9]=l,f[13]=o,f[2]=c,f[6]=u,f[10]=d,f[14]=p,f[3]=m,f[7]=_,f[11]=A,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jh().fromArray(this.elements)}copy(t){let a=this.elements,r=t.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],a[9]=r[9],a[10]=r[10],a[11]=r[11],a[12]=r[12],a[13]=r[13],a[14]=r[14],a[15]=r[15],this}copyPosition(t){let a=this.elements,r=t.elements;return a[12]=r[12],a[13]=r[13],a[14]=r[14],this}setFromMatrix3(t){let a=t.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(t,a,r){return this.determinantAffine()===0?(t.set(1,0,0),a.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,a,r){return this.set(t.x,a.x,r.x,0,t.y,a.y,r.y,0,t.z,a.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let a=this.elements,r=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),n=1/Ni.setFromMatrixColumn(t,1).length(),s=1/Ni.setFromMatrixColumn(t,2).length();return a[0]=r[0]*i,a[1]=r[1]*i,a[2]=r[2]*i,a[3]=0,a[4]=r[4]*n,a[5]=r[5]*n,a[6]=r[6]*n,a[7]=0,a[8]=r[8]*s,a[9]=r[9]*s,a[10]=r[10]*s,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(t){let a=this.elements,r=t.x,i=t.y,n=t.z,s=Math.cos(r),l=Math.sin(r),o=Math.cos(i),c=Math.sin(i),u=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let p=s*u,m=s*d,_=l*u,A=l*d;a[0]=o*u,a[4]=-o*d,a[8]=c,a[1]=m+_*c,a[5]=p-A*c,a[9]=-l*o,a[2]=A-p*c,a[6]=_+m*c,a[10]=s*o}else if(t.order==="YXZ"){let p=o*u,m=o*d,_=c*u,A=c*d;a[0]=p+A*l,a[4]=_*l-m,a[8]=s*c,a[1]=s*d,a[5]=s*u,a[9]=-l,a[2]=m*l-_,a[6]=A+p*l,a[10]=s*o}else if(t.order==="ZXY"){let p=o*u,m=o*d,_=c*u,A=c*d;a[0]=p-A*l,a[4]=-s*d,a[8]=_+m*l,a[1]=m+_*l,a[5]=s*u,a[9]=A-p*l,a[2]=-s*c,a[6]=l,a[10]=s*o}else if(t.order==="ZYX"){let p=s*u,m=s*d,_=l*u,A=l*d;a[0]=o*u,a[4]=_*c-m,a[8]=p*c+A,a[1]=o*d,a[5]=A*c+p,a[9]=m*c-_,a[2]=-c,a[6]=l*o,a[10]=s*o}else if(t.order==="YZX"){let p=s*o,m=s*c,_=l*o,A=l*c;a[0]=o*u,a[4]=A-p*d,a[8]=_*d+m,a[1]=d,a[5]=s*u,a[9]=-l*u,a[2]=-c*u,a[6]=m*d+_,a[10]=p-A*d}else if(t.order==="XZY"){let p=s*o,m=s*c,_=l*o,A=l*c;a[0]=o*u,a[4]=-d,a[8]=c*u,a[1]=p*d+A,a[5]=s*u,a[9]=m*d-_,a[2]=_*d-m,a[6]=l*u,a[10]=A*d+p}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,a,r){let i=this.elements;return Oa.subVectors(t,a),Oa.lengthSq()===0&&(Oa.z=1),Oa.normalize(),Wr.crossVectors(r,Oa),Wr.lengthSq()===0&&(Math.abs(r.z)===1?Oa.x+=1e-4:Oa.z+=1e-4,Oa.normalize(),Wr.crossVectors(r,Oa)),Wr.normalize(),rs.crossVectors(Oa,Wr),i[0]=Wr.x,i[4]=rs.x,i[8]=Oa.x,i[1]=Wr.y,i[5]=rs.y,i[9]=Oa.y,i[2]=Wr.z,i[6]=rs.z,i[10]=Oa.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){let r=t.elements,i=a.elements,n=this.elements,s=r[0],l=r[4],o=r[8],c=r[12],u=r[1],d=r[5],p=r[9],m=r[13],_=r[2],A=r[6],g=r[10],f=r[14],b=r[3],y=r[7],E=r[11],S=r[15],x=i[0],h=i[4],v=i[8],w=i[12],L=i[1],P=i[5],O=i[9],U=i[13],G=i[2],X=i[6],ne=i[10],K=i[14],le=i[3],z=i[7],J=i[11],be=i[15];return n[0]=s*x+l*L+o*G+c*le,n[4]=s*h+l*P+o*X+c*z,n[8]=s*v+l*O+o*ne+c*J,n[12]=s*w+l*U+o*K+c*be,n[1]=u*x+d*L+p*G+m*le,n[5]=u*h+d*P+p*X+m*z,n[9]=u*v+d*O+p*ne+m*J,n[13]=u*w+d*U+p*K+m*be,n[2]=_*x+A*L+g*G+f*le,n[6]=_*h+A*P+g*X+f*z,n[10]=_*v+A*O+g*ne+f*J,n[14]=_*w+A*U+g*K+f*be,n[3]=b*x+y*L+E*G+S*le,n[7]=b*h+y*P+E*X+S*z,n[11]=b*v+y*O+E*ne+S*J,n[15]=b*w+y*U+E*K+S*be,this}multiplyScalar(t){let a=this.elements;return a[0]*=t,a[4]*=t,a[8]*=t,a[12]*=t,a[1]*=t,a[5]*=t,a[9]*=t,a[13]*=t,a[2]*=t,a[6]*=t,a[10]*=t,a[14]*=t,a[3]*=t,a[7]*=t,a[11]*=t,a[15]*=t,this}determinant(){let t=this.elements,a=t[0],r=t[4],i=t[8],n=t[12],s=t[1],l=t[5],o=t[9],c=t[13],u=t[2],d=t[6],p=t[10],m=t[14],_=t[3],A=t[7],g=t[11],f=t[15],b=o*m-c*p,y=l*m-c*d,E=l*p-o*d,S=s*m-c*u,x=s*p-o*u,h=s*d-l*u;return a*(A*b-g*y+f*E)-r*(_*b-g*S+f*x)+i*(_*y-A*S+f*h)-n*(_*E-A*x+g*h)}determinantAffine(){let t=this.elements,a=t[0],r=t[4],i=t[8],n=t[1],s=t[5],l=t[9],o=t[2],c=t[6],u=t[10];return a*(s*u-l*c)-r*(n*u-l*o)+i*(n*c-s*o)}transpose(){let t=this.elements,a;return a=t[1],t[1]=t[4],t[4]=a,a=t[2],t[2]=t[8],t[8]=a,a=t[6],t[6]=t[9],t[9]=a,a=t[3],t[3]=t[12],t[12]=a,a=t[7],t[7]=t[13],t[13]=a,a=t[11],t[11]=t[14],t[14]=a,this}setPosition(t,a,r){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=a,i[14]=r),this}invert(){let t=this.elements,a=t[0],r=t[1],i=t[2],n=t[3],s=t[4],l=t[5],o=t[6],c=t[7],u=t[8],d=t[9],p=t[10],m=t[11],_=t[12],A=t[13],g=t[14],f=t[15],b=a*l-r*s,y=a*o-i*s,E=a*c-n*s,S=r*o-i*l,x=r*c-n*l,h=i*c-n*o,v=u*A-d*_,w=u*g-p*_,L=u*f-m*_,P=d*g-p*A,O=d*f-m*A,U=p*f-m*g,G=b*U-y*O+E*P+S*L-x*w+h*v;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return t[0]=(l*U-o*O+c*P)*X,t[1]=(i*O-r*U-n*P)*X,t[2]=(A*h-g*x+f*S)*X,t[3]=(p*x-d*h-m*S)*X,t[4]=(o*L-s*U-c*w)*X,t[5]=(a*U-i*L+n*w)*X,t[6]=(g*E-_*h-f*y)*X,t[7]=(u*h-p*E+m*y)*X,t[8]=(s*O-l*L+c*v)*X,t[9]=(r*L-a*O-n*v)*X,t[10]=(_*x-A*E+f*b)*X,t[11]=(d*E-u*x-m*b)*X,t[12]=(l*w-s*P-o*v)*X,t[13]=(a*P-r*w+i*v)*X,t[14]=(A*y-_*S-g*b)*X,t[15]=(u*S-d*y+p*b)*X,this}scale(t){let a=this.elements,r=t.x,i=t.y,n=t.z;return a[0]*=r,a[4]*=i,a[8]*=n,a[1]*=r,a[5]*=i,a[9]*=n,a[2]*=r,a[6]*=i,a[10]*=n,a[3]*=r,a[7]*=i,a[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(a,r,i))}makeTranslation(t,a,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,a,0,0,1,r,0,0,0,1),this}makeRotationX(t){let a=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,a,-r,0,0,r,a,0,0,0,0,1),this}makeRotationY(t){let a=Math.cos(t),r=Math.sin(t);return this.set(a,0,r,0,0,1,0,0,-r,0,a,0,0,0,0,1),this}makeRotationZ(t){let a=Math.cos(t),r=Math.sin(t);return this.set(a,-r,0,0,r,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,a){let r=Math.cos(a),i=Math.sin(a),n=1-r,s=t.x,l=t.y,o=t.z,c=n*s,u=n*l;return this.set(c*s+r,c*l-i*o,c*o+i*l,0,c*l+i*o,u*l+r,u*o-i*s,0,c*o-i*l,u*o+i*s,n*o*o+r,0,0,0,0,1),this}makeScale(t,a,r){return this.set(t,0,0,0,0,a,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,a,r,i,n,s){return this.set(1,r,n,0,t,1,s,0,a,i,1,0,0,0,0,1),this}compose(t,a,r){let i=this.elements,n=a._x,s=a._y,l=a._z,o=a._w,c=n+n,u=s+s,d=l+l,p=n*c,m=n*u,_=n*d,A=s*u,g=s*d,f=l*d,b=o*c,y=o*u,E=o*d,S=r.x,x=r.y,h=r.z;return i[0]=(1-(A+f))*S,i[1]=(m+E)*S,i[2]=(_-y)*S,i[3]=0,i[4]=(m-E)*x,i[5]=(1-(p+f))*x,i[6]=(g+b)*x,i[7]=0,i[8]=(_+y)*h,i[9]=(g-b)*h,i[10]=(1-(p+A))*h,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,a,r){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),a.identity(),this;let s=Ni.set(i[0],i[1],i[2]).length(),l=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();n<0&&(s=-s),Xa.copy(this);let c=1/s,u=1/l,d=1/o;return Xa.elements[0]*=c,Xa.elements[1]*=c,Xa.elements[2]*=c,Xa.elements[4]*=u,Xa.elements[5]*=u,Xa.elements[6]*=u,Xa.elements[8]*=d,Xa.elements[9]*=d,Xa.elements[10]*=d,a.setFromRotationMatrix(Xa),r.x=s,r.y=l,r.z=o,this}makePerspective(t,a,r,i,n,s,l=$a,o=!1){let c=this.elements,u=2*n/(a-t),d=2*n/(r-i),p=(a+t)/(a-t),m=(r+i)/(r-i),_,A;if(o)_=n/(s-n),A=s*n/(s-n);else if(l===$a)_=-(s+n)/(s-n),A=-2*s*n/(s-n);else if(l===js)_=-s/(s-n),A=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,a,r,i,n,s,l=$a,o=!1){let c=this.elements,u=2/(a-t),d=2/(r-i),p=-(a+t)/(a-t),m=-(r+i)/(r-i),_,A;if(o)_=1/(s-n),A=s/(s-n);else if(l===$a)_=-2/(s-n),A=-(s+n)/(s-n);else if(l===js)_=-1/(s-n),A=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let a=this.elements,r=t.elements;for(let i=0;i<16;i++)if(a[i]!==r[i])return!1;return!0}fromArray(t,a=0){for(let r=0;r<16;r++)this.elements[r]=t[r+a];return this}toArray(t=[],a=0){let r=this.elements;return t[a]=r[0],t[a+1]=r[1],t[a+2]=r[2],t[a+3]=r[3],t[a+4]=r[4],t[a+5]=r[5],t[a+6]=r[6],t[a+7]=r[7],t[a+8]=r[8],t[a+9]=r[9],t[a+10]=r[10],t[a+11]=r[11],t[a+12]=r[12],t[a+13]=r[13],t[a+14]=r[14],t[a+15]=r[15],t}},Ni=new q,Xa=new Dt,Gp=new q(0,0,0),Vp=new q(1,1,1),Wr=new q,rs=new q,Oa=new q,au=new Dt,ru=new er,On=class qh{constructor(t=0,a=0,r=0,i=qh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=a,this._z=r,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,a,r,i=this._order){return this._x=t,this._y=a,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,a=this._order,r=!0){let i=t.elements,n=i[0],s=i[4],l=i[8],o=i[1],c=i[5],u=i[9],d=i[2],p=i[6],m=i[10];switch(a){case"XYZ":this._y=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(At(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-At(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,a,r){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,a,r)}setFromVector3(t,a=this._order){return this.set(t.x,t.y,t.z,a)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Xh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hp=0,iu=new q,Di=new er,Mr=new Dt,is=new q,Mn=new q,Wp=new q,jp=new er,nu=new q(1,0,0),su=new q(0,1,0),ou=new q(0,0,1),lu={type:"added"},qp={type:"removed"},Ui={type:"childadded",child:null},Vo={type:"childremoved",child:null},Ho=!0,Wo=!0,yi=class Kh extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kh.DEFAULT_UP.clone();let t=new q,a=new On,r=new er,i=new q(1,1,1);function n(){r.setFromEuler(a,!1)}function s(){a.setFromQuaternion(r,void 0,!1)}a._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new gt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Ho,this.matrixWorldAutoUpdate=Wo,this.matrixWorldNeedsUpdate=!1,this.layers=new Xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,a){this.quaternion.setFromAxisAngle(t,a)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,a){return Di.setFromAxisAngle(t,a),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,a){return Di.setFromAxisAngle(t,a),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,a){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(a)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(t,a,r){t.isVector3?is.copy(t):is.set(t,a,r);let i=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Mn,is,this.up):Mr.lookAt(is,Mn,this.up),this.quaternion.setFromRotationMatrix(Mr),i&&(Mr.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Mr),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return t===this?(ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let a=this.children.indexOf(t);return a!==-1&&(t.parent=null,this.children.splice(a,1),t.dispatchEvent(qp),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,a){if(this[t]===a)return this;for(let r=0,i=this.children.length;r<i;r++){let n=this.children[r].getObjectByProperty(t,a);if(n!==void 0)return n}}getObjectsByProperty(t,a,r=[]){this[t]===a&&r.push(this);let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].getObjectsByProperty(t,a,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return t.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let a=this.children;for(let r=0,i=a.length;r<i;r++)a[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let a=this.children;for(let r=0,i=a.length;r<i;r++)a[r].traverseVisible(t)}traverseAncestors(t){let a=this.parent;a!==null&&(t(a),a.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let a=t.x,r=t.y,i=t.z,n=this.matrix.elements;n[12]+=a-n[0]*a-n[4]*r-n[8]*i,n[13]+=r-n[1]*a-n[5]*r-n[9]*i,n[14]+=i-n[2]*a-n[6]*r-n[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let a=this.children;for(let r=0,i=a.length;r<i;r++)a[r].updateMatrixWorld(t)}updateWorldMatrix(t,a,r=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),a===!0){let n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let a=t===void 0||typeof t=="string",r={};a&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function n(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=n(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let d=o[c];n(t.shapes,d)}else n(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(n(t.materials,this.material[o]));i.material=l}else i.material=n(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(n(t.animations,o))}}if(a){let l=s(t.geometries),o=s(t.materials),c=s(t.textures),u=s(t.images),d=s(t.shapes),p=s(t.skeletons),m=s(t.animations),_=s(t.nodes);l.length>0&&(r.geometries=l),o.length>0&&(r.materials=o),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),p.length>0&&(r.skeletons=p),m.length>0&&(r.animations=m),_.length>0&&(r.nodes=_)}return r.object=i,r;function s(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,a=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),a===!0)for(let r=0;r<t.children.length;r++){let i=t.children[r];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo=t}};yi.DEFAULT_UP=new q(0,1,0);var Cn=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let r=null,i=null,n=null,s=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){n=!0;for(let _ of e.hand.values()){let A=t.getJointPose(_,a),g=this._getHandJoint(o,_);A!==null&&(g.matrix.fromArray(A.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=A.radius),g.visible=A!==null}let c=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,m=.005;o.inputState.pinching&&d>p+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=p-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,a),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,a),r===null&&i!==null&&(r=i),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=i!==null),o!==null&&(o.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let a=new Cn;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ka={h:0,s:0,l:0},si={h:0,s:0,l:0};function qo(e,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?e+(t-e)*6*a:a<1/2?t:a<2/3?e+(t-e)*6*(2/3-a):e}var Bt=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ha){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,a,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=a,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,a,r=Lt.workingColorSpace){if(e=Fp(e,1),t=At(t,0,1),a=At(a,0,1),t===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+t):a+t-a*t,n=2*a-i;this.r=qo(n,i,e+1/3),this.g=qo(n,i,e),this.b=qo(n,i,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ha){function a(i){i!==void 0&&parseFloat(i)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return a(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=r[1],n=i.length;if(n===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(i,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ha){let a=Yh[e.toLowerCase()];return a!==void 0?this.setHex(a,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ha){return Lt.workingToColorSpace(Sa.copy(this),e),Math.round(At(Sa.r*255,0,255))*65536+Math.round(At(Sa.g*255,0,255))*256+Math.round(At(Sa.b*255,0,255))}getHexString(e=Ha){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Sa.copy(this),t);let a=Sa.r,r=Sa.g,i=Sa.b,n=Math.max(a,r,i),s=Math.min(a,r,i),l,o,c=(s+n)/2;if(s===n)l=0,o=0;else{let u=n-s;switch(o=c<=.5?u/(n+s):u/(2-n-s),n){case a:l=(r-i)/u+(r<i?6:0);break;case r:l=(i-a)/u+2;break;case i:l=(a-r)/u+4;break}l/=6}return e.h=l,e.s=o,e.l=c,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Sa.copy(this),t),e.r=Sa.r,e.g=Sa.g,e.b=Sa.b,e}getStyle(e=Ha){Lt.workingToColorSpace(Sa.copy(this),e);let t=Sa.r,a=Sa.g,r=Sa.b;return e!==Ha?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(r*255)})`}offsetHSL(e,t,a){return this.getHSL(Ka),this.setHSL(Ka.h+e,Ka.s+t,Ka.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(Ka),e.getHSL(si),Ka.s===0&&(Ka.h=si.h),si.s===0&&(si.h=Ka.h);let a=Oo(Ka.h,si.h,t),r=Oo(Ka.s,si.s,t),i=Oo(Ka.l,si.l,t);return this.setHSL(a,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*a+i[6]*r,this.g=i[1]*t+i[4]*a+i[7]*r,this.b=i[2]*t+i[5]*a+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sa=new Bt;Bt.NAMES=Yh;var di=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ya=new q,yr=new q,Xo=new q,Sr=new q,Fi=new q,Ii=new q,cu=new q,Ko=new q,Yo=new q,Jo=new q,Zo=new Nt,Qo=new Nt,$o=new Nt,uu=class qi{constructor(t=new q,a=new q,r=new q){this.a=t,this.b=a,this.c=r}static getNormal(t,a,r,i){i.subVectors(r,a),Ya.subVectors(t,a),i.cross(Ya);let n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(t,a,r,i,n){Ya.subVectors(i,a),yr.subVectors(r,a),Xo.subVectors(t,a);let s=Ya.dot(Ya),l=Ya.dot(yr),o=Ya.dot(Xo),c=yr.dot(yr),u=yr.dot(Xo),d=s*c-l*l;if(d===0)return n.set(0,0,0),null;let p=1/d,m=(c*o-l*u)*p,_=(s*u-l*o)*p;return n.set(1-m-_,_,m)}static containsPoint(t,a,r,i){return this.getBarycoord(t,a,r,i,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(t,a,r,i,n,s,l,o){return this.getBarycoord(t,a,r,i,Sr)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,Sr.x),o.addScaledVector(s,Sr.y),o.addScaledVector(l,Sr.z),o)}static getInterpolatedAttribute(t,a,r,i,n,s){return Zo.setScalar(0),Qo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(t,a),Qo.fromBufferAttribute(t,r),$o.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(Zo,n.x),s.addScaledVector(Qo,n.y),s.addScaledVector($o,n.z),s}static isFrontFacing(t,a,r,i){return Ya.subVectors(r,a),yr.subVectors(t,a),Ya.cross(yr).dot(i)<0}set(t,a,r){return this.a.copy(t),this.b.copy(a),this.c.copy(r),this}setFromPointsAndIndices(t,a,r,i){return this.a.copy(t[a]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,a,r,i){return this.a.fromBufferAttribute(t,a),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ya.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),Ya.cross(yr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,a){return qi.getBarycoord(t,this.a,this.b,this.c,a)}getInterpolation(t,a,r,i,n){return qi.getInterpolation(t,this.a,this.b,this.c,a,r,i,n)}containsPoint(t){return qi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,a){let r=this.a,i=this.b,n=this.c,s,l;Fi.subVectors(i,r),Ii.subVectors(n,r),Ko.subVectors(t,r);let o=Fi.dot(Ko),c=Ii.dot(Ko);if(o<=0&&c<=0)return a.copy(r);Yo.subVectors(t,i);let u=Fi.dot(Yo),d=Ii.dot(Yo);if(u>=0&&d<=u)return a.copy(i);let p=o*d-u*c;if(p<=0&&o>=0&&u<=0&&o-u>0)return s=o/(o-u),a.copy(r).addScaledVector(Fi,s);Jo.subVectors(t,n);let m=Fi.dot(Jo),_=Ii.dot(Jo);if(_>=0&&m<=_)return a.copy(n);let A=m*c-o*_;if(A<=0&&c>=0&&_<=0)return l=c/(c-_),a.copy(r).addScaledVector(Ii,l);let g=u*_-m*d;if(g<=0&&d-u>=0&&m-_>=0)return cu.subVectors(n,i),l=(d-u)/(d-u+(m-_)),a.copy(i).addScaledVector(cu,l);let f=1/(g+A+p);return s=A*f,l=p*f,a.copy(r).addScaledVector(Fi,s).addScaledVector(Ii,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(Ja.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(Ja.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=Ja.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let i=a.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=i.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ja):Ja.fromBufferAttribute(i,n),Ja.applyMatrix4(e.matrixWorld),this.expandByPoint(Ja);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ns.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),ns.copy(a.boundingBox)),ns.applyMatrix4(e.matrixWorld),this.union(ns)}let r=e.children;for(let i=0,n=r.length;i<n;i++)this.expandByObject(r[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ja),Ja.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yn),ss.subVectors(this.max,yn),Oi.subVectors(e.a,yn),zi.subVectors(e.b,yn),Bi.subVectors(e.c,yn),!el(Kp,Oi,zi,Bi,ss)))return!1;jr.subVectors(zi,Oi),qr.subVectors(Bi,zi),oi.subVectors(Oi,Bi);let t=[0,-jr.z,jr.y,0,-qr.z,qr.y,0,-oi.z,oi.y,jr.z,0,-jr.x,qr.z,0,-qr.x,oi.z,0,-oi.x,-jr.y,jr.x,0,-qr.y,qr.x,0,-oi.y,oi.x,0];return el(t,Oi,zi,Bi,ss)?(os.crossVectors(jr,qr),t=[os.x,os.y,os.z],el(t,Oi,zi,Bi,ss)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ja).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ja).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Er=[new q,new q,new q,new q,new q,new q,new q,new q],Ja=new q,ns=new Bn,Oi=new q,zi=new q,Bi=new q,jr=new q,qr=new q,oi=new q,yn=new q,ss=new q,os=new q,li=new q,Kp=[1,0,0,0,1,0,0,0,1];function el(e,t,a,r,i){for(let n=0,s=e.length-3;n<=s;n+=3){li.fromArray(e,n);let l=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),o=t.dot(li),c=a.dot(li),u=r.dot(li);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var ua=new q,ls=new bt,Yp=0,Xt=class extends xi{constructor(e,t,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=Bh,this.updateRanges=[],this.gpuType=Za,this.version=0,this._normalizationScale=e!==void 0?Zs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[a+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXY(t,ls.x,ls.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXYZ(t,ua.x,ua.y,ua.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix4(e),this.setXYZ(t,ua.x,ua.y,ua.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)ua.fromBufferAttribute(this,t),ua.applyNormalMatrix(e),this.setXYZ(t,ua.x,ua.y,ua.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)ua.fromBufferAttribute(this,t),ua.transformDirection(e),this.setXYZ(t,ua.x,ua.y,ua.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,t,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this}setXYZW(e,t,a,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}},Jh=class extends Xt{constructor(e,t,a){super(new Uint16Array(e),t,a)}},Zh=class extends Xt{constructor(e,t,a){super(new Uint32Array(e),t,a)}},ja=class extends Xt{constructor(e,t,a){super(new Float32Array(e),t,a)}},Jp=new Bn,Sn=new q,tl=new q,oc=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):Jp.setFromPoints(e).getCenter(a);let r=0;for(let i=0,n=e.length;i<n;i++)r=Math.max(r,a.distanceToSquared(e[i]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sn.subVectors(e,this.center);let t=Sn.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),r=(a-this.radius)*.5;this.center.addScaledVector(Sn,r/a),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sn.copy(e.center).add(tl)),this.expandByPoint(Sn.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zp=0,Va=new Dt,al=new yi,ki=new q,za=new Bn,En=new Bn,or=new q,cs=new q,us=new q,Ca=class Qh extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cp(t)?Zh:Jh)(t,1):this.index=t,this}setIndirect(t,a=0){return this.indirect=t,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,a){return this.attributes[t]=a,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,a,r=0){this.groups.push({start:t,count:a,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,a){this.drawRange.start=t,this.drawRange.count=a}applyMatrix4(t){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(t),a.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new gt().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Va.makeRotationFromQuaternion(t),this.applyMatrix4(Va),this}rotateX(t){return Va.makeRotationX(t),this.applyMatrix4(Va),this}rotateY(t){return Va.makeRotationY(t),this.applyMatrix4(Va),this}rotateZ(t){return Va.makeRotationZ(t),this.applyMatrix4(Va),this}translate(t,a,r){return Va.makeTranslation(t,a,r),this.applyMatrix4(Va),this}scale(t,a,r){return Va.makeScale(t,a,r),this.applyMatrix4(Va),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let a=this.getAttribute("position");if(a===void 0){let r=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ja(r,3))}else{let r=Math.min(t.length,a.count);for(let i=0;i<r;i++){let n=t[i];a.setXYZ(i,n.x,n.y,n.z||0)}t.length>a.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),a)for(let r=0,i=a.length;r<i;r++){let n=a[r];za.setFromBufferAttribute(n),this.morphTargetsRelative?(cs.addVectors(this.boundingBox.min,za.min),us.addVectors(this.boundingBox.max,za.max),this.boundingBox.expandByPoint(cs),this.boundingBox.expandByPoint(us)):(this.boundingBox.expandByPoint(za.min),this.boundingBox.expandByPoint(za.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);let t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let r=this.boundingSphere.center;if(za.setFromBufferAttribute(t),a)for(let n=0,s=a.length;n<s;n++){let l=a[n];En.setFromBufferAttribute(l),this.morphTargetsRelative?(cs.addVectors(za.min,En.min),us.addVectors(za.max,En.max),za.expandByPoint(cs),za.expandByPoint(us)):(za.expandByPoint(En.min),za.expandByPoint(En.max))}za.getCenter(r);let i=0;for(let n=0,s=t.count;n<s;n++)or.fromBufferAttribute(t,n),i=Math.max(i,r.distanceToSquared(or));if(a)for(let n=0,s=a.length;n<s;n++){let l=a[n],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)or.fromBufferAttribute(l,c),o&&(ki.fromBufferAttribute(t,c),or.add(ki)),i=Math.max(i,r.distanceToSquared(or))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,a=this.attributes;if(t===null||a.position===void 0||a.normal===void 0||a.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=a.position,i=a.normal,n=a.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Xt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(r.count);for(let w=0;w<r.count;w++)l[w]=new q,o[w]=new q;let u=new q,d=new q,p=new q,m=new bt,_=new bt,A=new bt,g=new q,f=new q;function b(w,L,P){c[w]=c[L]=c[P]=1,u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),m.fromBufferAttribute(n,w),_.fromBufferAttribute(n,L),A.fromBufferAttribute(n,P),d.sub(u),p.sub(u),_.sub(m),A.sub(m);let O=1/(_.x*A.y-A.x*_.y);isFinite(O)&&(g.copy(d).multiplyScalar(A.y).addScaledVector(p,-_.y).multiplyScalar(O),f.copy(p).multiplyScalar(_.x).addScaledVector(d,-A.x).multiplyScalar(O),l[w].add(g),l[L].add(g),l[P].add(g),o[w].add(f),o[L].add(f),o[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,L=y.length;w<L;++w){let P=y[w],O=P.start,U=P.count;for(let G=O,X=Math.min(t.count,O+U);G<X;G+=3)b(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let E=new q,S=new q,x=new q,h=new q;function v(w){x.fromBufferAttribute(i,w),h.copy(x);let L=l[w];E.copy(L),E.sub(x.multiplyScalar(x.dot(L))).normalize(),E.lengthSq()===0&&(Math.abs(h.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(h,E).normalize()),S.crossVectors(h,L);let P=S.dot(o[w])<0?-1:1;s.setXYZW(w,E.x,E.y,E.z,P)}for(let w=0,L=r.count;w<L;++w)c[w]&&v(w);this._transformed=!0}computeVertexNormals(){let t=this.index,a=this.getAttribute("position");if(a!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==a.count)r=new Xt(new Float32Array(a.count*3),3),this.setAttribute("normal",r);else for(let p=0,m=r.count;p<m;p++)r.setXYZ(p,0,0,0);let i=new q,n=new q,s=new q,l=new q,o=new q,c=new q,u=new q,d=new q;if(t)for(let p=0,m=t.count;p<m;p+=3){let _=t.getX(p+0),A=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(a,_),n.fromBufferAttribute(a,A),s.fromBufferAttribute(a,g),u.subVectors(s,n),d.subVectors(i,n),u.cross(d),l.fromBufferAttribute(r,_),o.fromBufferAttribute(r,A),c.fromBufferAttribute(r,g),l.add(u),o.add(u),c.add(u),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(A,o.x,o.y,o.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=a.count;p<m;p+=3)i.fromBufferAttribute(a,p+0),n.fromBufferAttribute(a,p+1),s.fromBufferAttribute(a,p+2),u.subVectors(s,n),d.subVectors(i,n),u.cross(d),r.setXYZ(p+0,u.x,u.y,u.z),r.setXYZ(p+1,u.x,u.y,u.z),r.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let a=0,r=t.count;a<r;a++)or.fromBufferAttribute(t,a),or.normalize(),t.setXYZ(a,or.x,or.y,or.z)}toNonIndexed(){function t(l,o){let c=l.array,u=l.itemSize,d=l.normalized,p=new c.constructor(o.length*u),m=0,_=0;for(let A=0,g=o.length;A<g;A++){l.isInterleavedBufferAttribute?m=o[A]*l.data.stride+l.offset:m=o[A]*u;for(let f=0;f<u;f++)p[_++]=c[m++]}return new Xt(p,u,d)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new Qh,r=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=t(o,r);a.setAttribute(l,c)}let n=this.morphAttributes;for(let l in n){let o=[],c=n[l];for(let u=0,d=c.length;u<d;u++){let p=c[u],m=t(p,r);o.push(m)}a.morphAttributes[l]=o}a.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];a.addGroup(c.start,c.count,c.materialIndex)}return a}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let a=this.index;a!==null&&(t.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let r=this.attributes;for(let o in r){let c=r[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},n=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(i[o]=u,n=!0)}n&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(a))}let n=t.morphAttributes;for(let c in n){let u=[],d=n[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(a));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qp=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[a+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let a=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(a,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let a={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}};function hu(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Mi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Ta=new q,rl=class $h{constructor(t,a,r,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=a,this.offset=r,this.normalized=i,this._normalizationScale=t!==void 0?Zs(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let a=0,r=this.data.count;a<r;a++)Ta.fromBufferAttribute(this,a),Ta.applyMatrix4(t),this.setXYZ(a,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(t){for(let a=0,r=this.count;a<r;a++)Ta.fromBufferAttribute(this,a),Ta.applyNormalMatrix(t),this.setXYZ(a,Ta.x,Ta.y,Ta.z);return this}transformDirection(t){for(let a=0,r=this.count;a<r;a++)Ta.fromBufferAttribute(this,a),Ta.transformDirection(t),this.setXYZ(a,Ta.x,Ta.y,Ta.z);return this}getComponent(t,a){let r=this.array[t*this.data.stride+this.offset+a];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,a,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+a]=r,this}setX(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset]=a,this}setY(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+1]=a,this}setZ(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+2]=a,this}setW(t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+3]=a,this}getX(t){let a=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(a=this._denormalize(a)),a}getY(t){let a=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(a=this._denormalize(a)),a}getZ(t){let a=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(a=this._denormalize(a)),a}getW(t){let a=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(a=this._denormalize(a)),a}setXY(t,a,r){return t=t*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),r=this._normalize(r)),this.data.array[t+0]=a,this.data.array[t+1]=r,this}setXYZ(t,a,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),r=this._normalize(r),i=this._normalize(i)),this.data.array[t+0]=a,this.data.array[t+1]=r,this.data.array[t+2]=i,this}setXYZW(t,a,r,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(a=this._normalize(a),r=this._normalize(r),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=a,this.data.array[t+1]=r,this.data.array[t+2]=i,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Xs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)a.push(this.data.array[i+n])}return new Xt(new this.array.constructor(a),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $h(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let r=0;r<this.count;r++){let i=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)a.push(this.data.array[i+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let a=this._normalizationScale;return a!==void 0?Math.max(t/a,-1):Gh(t,this.data.array)}_normalize(t){let a=this._normalizationScale;return a!==void 0?Math.round(t*a):Vh(t,this.data.array)}},il=new q,$p=new q,ef=new gt,Kr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,r){return this.normal.set(e,t,a),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let r=il.subVectors(a,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let r=e.delta(il),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return a===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||ef.getNormalMatrix(e),r=this.coplanarPoint(il).applyMatrix4(e),i=this.normal.applyMatrix3(a).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tf=0,Qs=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Ln,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=bh,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Un,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let a=e[t];if(a===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(a):r&&r.isVector2&&a&&a.isVector2||r&&r.isEuler&&a&&a.isEuler||r&&r.isVector3&&a&&a.isVector3?r.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function r(i){let n=[];for(let s in i){let l=i[s];delete l.metadata,n.push(l)}return n}if(t){let i=r(e.textures),n=r(e.images);i.length>0&&(a.textures=i),n.length>0&&(a.images=n)}return a}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new Kr().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new bt().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,a=null;if(t!==null){let r=t.length;a=new Array(r);for(let i=0;i!==r;++i)a[i]=t[i].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wr=new q,nl=new q,hs=new q,ds=new q,af=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e))}distanceSqToSegment(e,t,a,r){nl.copy(e).add(t).multiplyScalar(.5),hs.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(nl);let i=e.distanceTo(t)*.5,n=-this.direction.dot(hs),s=ds.dot(this.direction),l=-ds.dot(hs),o=ds.lengthSq(),c=Math.abs(1-n*n),u,d,p,m;if(c>0)if(u=n*l-s,d=n*s-l,m=i*c,u>=0)if(d>=-m)if(d<=m){let _=1/c;u*=_,d*=_,p=u*(u+n*d+2*s)+d*(n*u+d+2*l)+o}else d=i,u=Math.max(0,-(n*d+s)),p=-u*u+d*(d+2*l)+o;else d=-i,u=Math.max(0,-(n*d+s)),p=-u*u+d*(d+2*l)+o;else d<=-m?(u=Math.max(0,-(-n*i+s)),d=u>0?-i:Math.min(Math.max(-i,-l),i),p=-u*u+d*(d+2*l)+o):d<=m?(u=0,d=Math.min(Math.max(-i,-l),i),p=d*(d+2*l)+o):(u=Math.max(0,-(n*i+s)),d=u>0?i:Math.min(Math.max(-i,-l),i),p=-u*u+d*(d+2*l)+o);else d=n>0?-i:i,u=Math.max(0,-(n*d+s)),p=-u*u+d*(d+2*l)+o;return a&&a.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nl).addScaledVector(hs,d),p}intersectSphere(e,t){if(e.radius<0)return null;wr.subVectors(e.center,this.origin);let a=wr.dot(this.direction),r=wr.dot(wr)-a*a,i=e.radius*e.radius;if(r>i)return null;let n=Math.sqrt(i-r),s=a-n,l=a+n;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){let a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,r,i,n,s,l,o=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(a=(e.min.x-d.x)*o,r=(e.max.x-d.x)*o):(a=(e.max.x-d.x)*o,r=(e.min.x-d.x)*o),c>=0?(i=(e.min.y-d.y)*c,n=(e.max.y-d.y)*c):(i=(e.max.y-d.y)*c,n=(e.min.y-d.y)*c),a>n||i>r||((i>a||isNaN(a))&&(a=i),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(s=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),a>l||s>r)||((s>a||a!==a)&&(a=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(a>=0?a:r,t)}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,a,r,i){let n=this.origin,s=this.direction,l=s.x,o=s.y,c=s.z,u=e.x-n.x,d=e.y-n.y,p=e.z-n.z,m=t.x-n.x,_=t.y-n.y,A=t.z-n.z,g=a.x-n.x,f=a.y-n.y,b=a.z-n.z,y=Math.abs(l),E=Math.abs(o),S=Math.abs(c),x,h,v,w,L,P,O,U,G,X,ne,K;if(y>=E&&y>=S?(v=l,P=u,G=m,K=g,l>=0?(x=o,h=c,w=d,L=p,O=_,U=A,X=f,ne=b):(x=c,h=o,w=p,L=d,O=A,U=_,X=b,ne=f)):E>=S?(v=o,P=d,G=_,K=f,o>=0?(x=c,h=l,w=p,L=u,O=A,U=m,X=b,ne=g):(x=l,h=c,w=u,L=p,O=m,U=A,X=g,ne=b)):(v=c,P=p,G=A,K=b,c>=0?(x=l,h=o,w=u,L=d,O=m,U=_,X=g,ne=f):(x=o,h=l,w=d,L=u,O=_,U=m,X=f,ne=g)),v===0)return null;let le=x/v,z=h/v,J=1/v,be=w-le*P,Ae=L-z*P,ae=O-le*G,$=U-z*G,Ee=X-le*K,_e=ne-z*K,ze=Ee*$-_e*ae,xe=be*_e-Ae*Ee,ke=ae*Ae-$*be;if(r){if(ze<0||xe<0||ke<0)return null}else if((ze<0||xe<0||ke<0)&&(ze>0||xe>0||ke>0))return null;let Xe=ze+xe+ke;if(Xe===0)return null;let Be=J*(ze*P+xe*G+ke*K);return(Xe>0?Be<0:Be>0)?null:this.at(Be/Xe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rf=class extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},du=new Dt,ci=new af,ps=new oc,pu=new q,fs=new q,ms=new q,gs=new q,fu=new q,mu=new q,gu=new q,vs=new bt,bs=new bt,_s=new bt,sl=new Nt,xs=new Nt,vu=new q,Ms=new q,ma=class extends yi{constructor(e=new Ca,t=new rf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let a=e[t[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=a.length;r<i;r++){let n=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,a){let r=this.geometry,i=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;a.fromBufferAttribute(i,t);let l=this.morphTargetInfluences;if(n&&l){xs.setScalar(0);for(let o=0,c=n.length;o<c;o++){let u=l[o];u!==0&&(sl.fromBufferAttribute(n[o],t),s?xs.addScaledVector(sl,u):xs.addScaledVector(sl.sub(a),u))}a.add(xs)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let a=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),ps.copy(a.boundingSphere),ps.applyMatrix4(i),ci.copy(e.ray).recast(e.near),!(ps.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ps,pu)===null||ci.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(du.copy(i).invert(),ci.copy(e.ray).applyMatrix4(du),!(a.boundingBox!==null&&ci.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,a){let r,i=this.geometry,n=this.material,s=i.index,l=i.attributes.position,o=i.attributes.uv,c=i.attributes.uv1,u=i.attributes.normal,d=i.groups,p=i.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,_=d.length;m<_;m++){let A=d[m],g=n[A.materialIndex],f=Math.max(A.start,p.start),b=Math.min(s.count,Math.min(A.start+A.count,p.start+p.count));for(let y=f,E=b;y<E;y+=3){let S=s.getX(y),x=s.getX(y+1),h=s.getX(y+2);r=ys(this,g,e,a,o,c,u,S,x,h),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=A.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),_=Math.min(s.count,p.start+p.count);for(let A=m,g=_;A<g;A+=3){let f=s.getX(A),b=s.getX(A+1),y=s.getX(A+2);r=ys(this,n,e,a,o,c,u,f,b,y),r&&(r.faceIndex=Math.floor(A/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(n))for(let m=0,_=d.length;m<_;m++){let A=d[m],g=n[A.materialIndex],f=Math.max(A.start,p.start),b=Math.min(l.count,Math.min(A.start+A.count,p.start+p.count));for(let y=f,E=b;y<E;y+=3){let S=y,x=y+1,h=y+2;r=ys(this,g,e,a,o,c,u,S,x,h),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=A.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let A=m,g=_;A<g;A+=3){let f=A,b=A+1,y=A+2;r=ys(this,n,e,a,o,c,u,f,b,y),r&&(r.faceIndex=Math.floor(A/3),t.push(r))}}}};function nf(e,t,a,r,i,n,s,l){let o;if(t.side===Pa?o=r.intersectTriangle(s,n,i,!0,l):o=r.intersectTriangle(i,n,s,t.side===Lr,l),o===null)return null;Ms.copy(l),Ms.applyMatrix4(e.matrixWorld);let c=a.ray.origin.distanceTo(Ms);return c<a.near||c>a.far?null:{distance:c,point:Ms.clone(),object:e}}function ys(e,t,a,r,i,n,s,l,o,c){e.getVertexAttribute("position",l,fs),e.getVertexAttribute("position",o,ms),e.getVertexAttribute("position",c,gs);let u=nf(e,t,a,r,fs,ms,gs,vu);if(u){let d=new q;uu.getBarycoord(vu,fs,ms,gs,d),i&&(e.getVertexAttribute("uv",l,vs),e.getVertexAttribute("uv",o,bs),e.getVertexAttribute("uv",c,_s),u.uv=new bt().addScaledVector(vs,d.x).addScaledVector(bs,d.y).addScaledVector(_s,d.z)),n&&(e.getVertexAttribute("uv1",l,vs),e.getVertexAttribute("uv1",o,bs),e.getVertexAttribute("uv1",c,_s),u.uv1=new bt().addScaledVector(vs,d.x).addScaledVector(bs,d.y).addScaledVector(_s,d.z)),s&&(e.getVertexAttribute("normal",l,fu),e.getVertexAttribute("normal",o,mu),e.getVertexAttribute("normal",c,gu),u.normal=new q().addScaledVector(fu,d.x).addScaledVector(mu,d.y).addScaledVector(gu,d.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let p={a:l,b:o,c,normal:new q,materialIndex:0};uu.getNormal(fs,ms,gs,p.normal),u.face=p,u.barycoord=d}return u}var kn=class extends tr{constructor(e=null,t=1,a=1,r,i,n,s,l,o=Zt,c=Zt,u,d){super(null,n,s,l,o,c,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ui=new oc,sf=new bt(.5,.5),Ss=new q,Ks=class{constructor(e=new Kr,t=new Kr,a=new Kr,r=new Kr,i=new Kr,n=new Kr){this.planes=[e,t,a,r,i,n]}set(e,t,a,r,i,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(a),s[3].copy(r),s[4].copy(i),s[5].copy(n),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=$a,a=!1){let r=this.planes,i=e.elements,n=i[0],s=i[1],l=i[2],o=i[3],c=i[4],u=i[5],d=i[6],p=i[7],m=i[8],_=i[9],A=i[10],g=i[11],f=i[12],b=i[13],y=i[14],E=i[15];if(r[0].setComponents(o-n,p-c,g-m,E-f).normalize(),r[1].setComponents(o+n,p+c,g+m,E+f).normalize(),r[2].setComponents(o+s,p+u,g+_,E+b).normalize(),r[3].setComponents(o-s,p-u,g-_,E-b).normalize(),a)r[4].setComponents(l,d,A,y).normalize(),r[5].setComponents(o-l,p-d,g-A,E-y).normalize();else if(r[4].setComponents(o-l,p-d,g-A,E-y).normalize(),t===$a)r[5].setComponents(o+l,p+d,g+A,E+y).normalize();else if(t===js)r[5].setComponents(l,d,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=sf.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,a=e.center,r=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(a)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let r=t[a];if(Ss.x=r.normal.x>0?e.max.x:e.min.x,Ss.y=r.normal.y>0?e.max.y:e.min.y,Ss.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Dt,of=class ed{constructor(){this.coordinateSystem=$a,this._frustums=[],this._count=0}setFromArrayCamera(t){let a=t.cameras,r=this._frustums;for(let i=0;i<a.length;i++){let n=a[i];bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[i]===void 0&&(r[i]=new Ks),r[i].setFromProjectionMatrix(bu,n.coordinateSystem,n.reversedDepth)}return this._count=a.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let a=this._frustums;for(let r=0;r<this._count;r++)if(a[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let a=this._frustums;for(let r=0;r<this._count;r++)if(a[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let a=this._frustums;for(let r=0;r<this._count;r++)if(a[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let a=this._frustums;for(let r=0;r<this._count;r++)if(a[r].intersectsBox(t))return!0;return!1}containsPoint(t){let a=this._frustums;for(let r=0;r<this._count;r++)if(a[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let a=this._frustums,r=t._frustums;for(let i=0;i<t._count;i++)a[i]===void 0&&(a[i]=new Ks),a[i].copy(r[i]);return this._count=t._count,this}clone(){return new ed().copy(this)}},td=class extends tr{constructor(e=[],t=Jr,a,r,i,n,s,l,o,c){super(e,t,a,r,i,n,s,l,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tn=class extends tr{constructor(e,t,a=mr,r,i,n,s=Zt,l=Zt,o,c=Nr,u=1){if(c!==Nr&&c!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,i,n,s,l,c,a,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ad=class extends tn{constructor(e,t=mr,a=Jr,r,i,n=Zt,s=Zt,l,o=Nr){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,a,r,i,n,s,l,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rd=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lc=class id extends Ca{constructor(t=1,a=1,r=1,i=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:a,depth:r,widthSegments:i,heightSegments:n,depthSegments:s};let l=this;i=Math.floor(i),n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],d=[],p=0,m=0;_("z","y","x",-1,-1,r,a,t,s,n,0),_("z","y","x",1,-1,r,a,-t,s,n,1),_("x","z","y",1,1,t,r,a,i,s,2),_("x","z","y",1,-1,t,r,-a,i,s,3),_("x","y","z",1,-1,t,a,r,i,n,4),_("x","y","z",-1,-1,t,a,-r,i,n,5),this.setIndex(o),this.setAttribute("position",new ja(c,3)),this.setAttribute("normal",new ja(u,3)),this.setAttribute("uv",new ja(d,2));function _(A,g,f,b,y,E,S,x,h,v,w){let L=E/h,P=S/v,O=E/2,U=S/2,G=x/2,X=h+1,ne=v+1,K=0,le=0,z=new q;for(let J=0;J<ne;J++){let be=J*P-U;for(let Ae=0;Ae<X;Ae++){let ae=Ae*L-O;z[A]=ae*b,z[g]=be*y,z[f]=G,c.push(z.x,z.y,z.z),z[A]=0,z[g]=0,z[f]=x>0?1:-1,u.push(z.x,z.y,z.z),d.push(Ae/h),d.push(1-J/v),K+=1}}for(let J=0;J<v;J++)for(let be=0;be<h;be++){let Ae=p+be+X*J,ae=p+be+X*(J+1),$=p+(be+1)+X*(J+1),Ee=p+(be+1)+X*J;o.push(Ae,ae,Ee),o.push(ae,$,Ee),le+=6}l.addGroup(m,le,w),m+=le,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new id(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cc=class nd extends Ca{constructor(t=1,a=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:a,widthSegments:r,heightSegments:i};let n=t/2,s=a/2,l=Math.floor(r),o=Math.floor(i),c=l+1,u=o+1,d=t/l,p=a/o,m=[],_=[],A=[],g=[];for(let f=0;f<u;f++){let b=f*p-s;for(let y=0;y<c;y++){let E=y*d-n;_.push(E,-b,0),A.push(0,0,1),g.push(y/l),g.push(1-f/o)}}for(let f=0;f<o;f++)for(let b=0;b<l;b++){let y=b+c*f,E=b+c*(f+1),S=b+1+c*(f+1),x=b+1+c*f;m.push(y,E,x),m.push(E,S,x)}this.setIndex(m),this.setAttribute("position",new ja(_,3)),this.setAttribute("normal",new ja(A,3)),this.setAttribute("uv",new ja(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nd(t.width,t.height,t.widthSegments,t.heightSegments)}},_u=class sd extends Ca{constructor(t=1,a=32,r=16,i=0,n=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:a,heightSegments:r,phiStart:i,phiLength:n,thetaStart:s,thetaLength:l},a=Math.max(3,Math.floor(a)),r=Math.max(2,Math.floor(r));let o=Math.min(s+l,Math.PI),c=0,u=[],d=new q,p=new q,m=[],_=[],A=[],g=[];for(let f=0;f<=r;f++){let b=[],y=f/r,E=s+y*l,S=t*Math.cos(E),x=Math.sqrt(t*t-S*S),h=0;f===0&&s===0?h=.5/a:f===r&&o===Math.PI&&(h=-.5/a);for(let v=0;v<=a;v++){let w=v/a,L=i+w*n;d.x=-x*Math.cos(L),d.y=S,d.z=x*Math.sin(L),_.push(d.x,d.y,d.z),p.copy(d).normalize(),A.push(p.x,p.y,p.z),g.push(w+h,1-y),b.push(c++)}u.push(b)}for(let f=0;f<r;f++)for(let b=0;b<a;b++){let y=u[f][b+1],E=u[f][b],S=u[f+1][b],x=u[f+1][b+1];(f!==0||s>0)&&m.push(y,E,x),(f!==r-1||o<Math.PI)&&m.push(E,S,x)}this.setIndex(m),this.setAttribute("position",new ja(_,3)),this.setAttribute("normal",new ja(A,3)),this.setAttribute("uv",new ja(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function an(e){let t={};for(let a in e){t[a]={};for(let r in e[a]){let i=e[a][r];if(xu(i))i.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[a][r]=null):t[a][r]=i.clone();else if(Array.isArray(i))if(xu(i[0])){let n=[];for(let s=0,l=i.length;s<l;s++)n[s]=i[s].clone();t[a][r]=n}else t[a][r]=i.slice();else t[a][r]=i}}return t}function Aa(e){let t={};for(let a=0;a<e.length;a++){let r=an(e[a]);for(let i in r)t[i]=r[i]}return t}function xu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lf(e){let t=[];for(let a=0;a<e.length;a++)t.push(e[a].clone());return t}function od(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var cf={clone:an,merge:Aa},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=an(e.uniforms),this.uniformsGroups=lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let i=this.uniforms[r].value;i&&i.isTexture?t.uniforms[r]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[r]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[r]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[r]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[r]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[r]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[r]={type:"m4",value:i.toArray()}:t.uniforms[r]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let a={};for(let r in this.extensions)this.extensions[r]===!0&&(a[r]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let a in e.uniforms){let r=e.uniforms[a];switch(this.uniforms[a]={},r.type){case"t":this.uniforms[a].value=t[r.value]||null;break;case"c":this.uniforms[a].value=new Bt().setHex(r.value);break;case"v2":this.uniforms[a].value=new bt().fromArray(r.value);break;case"v3":this.uniforms[a].value=new q().fromArray(r.value);break;case"v4":this.uniforms[a].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[a].value=new gt().fromArray(r.value);break;case"m4":this.uniforms[a].value=new Dt().fromArray(r.value);break;default:this.uniforms[a].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ki=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},df=class extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pf=class extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Es(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Gn=class{constructor(e,t,a,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,r=t[a],i=t[a-1];a:{e:{let n;t:{r:if(!(e<r)){for(let s=a+2;;){if(r===void 0){if(e<i)break r;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===s)break;if(i=r,r=t[++a],e<r)break e}n=t.length;break t}if(!(e>=i)){let s=t[1];e<s&&(a=2,i=s);for(let l=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===l)break;if(r=i,i=t[--a-1],e>=i)break e}n=a,a=0;break t}break a}for(;a<n;){let s=a+n>>>1;e<t[s]?n=s:a=s+1}if(r=t[a],i=t[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,r)}return this.interpolate_(a,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,r=this.valueSize,i=e*r;for(let n=0;n!==r;++n)t[n]=a[i+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ff=class extends Gn{constructor(e,t,a,r){super(e,t,a,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,a){let r=this.parameterPositions,i=e-2,n=e+1,s=r[i],l=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Yc:i=e,s=2*t-a;break;case Jc:i=r.length-2,s=t+r[i]-r[i+1];break;default:i=e,s=a}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:n=e,l=2*a-t;break;case Jc:n=1,l=a+r[1]-r[0];break;default:n=e-1,l=t}let o=(a-t)*.5,c=this.valueSize;this._weightPrev=o/(t-s),this._weightNext=o/(l-a),this._offsetPrev=i*c,this._offsetNext=n*c}interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(a-t)/(r-t),_=m*m,A=_*m,g=-d*A+2*d*_-d*m,f=(1+d)*A+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-p)*A+(1.5+p)*_+.5*m,y=p*A-p*_;for(let E=0;E!==s;++E)i[E]=g*n[c+E]+f*n[o+E]+b*n[l+E]+y*n[u+E];return i}},mf=class extends Gn{constructor(e,t,a,r){super(e,t,a,r)}interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,c=(a-t)/(r-t),u=1-c;for(let d=0;d!==s;++d)i[d]=n[o+d]*u+n[l+d]*c;return i}},gf=class extends Gn{constructor(e,t,a,r){super(e,t,a,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vf=class extends Gn{interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(a-t)/(r-t),_=1-m;for(let A=0;A!==s;++A)i[A]=n[o+A]*_+n[l+A]*m;return i}let d=s*2,p=e-1;for(let m=0;m!==s;++m){let _=n[o+m],A=n[l+m],g=p*d+m*2,f=u[g],b=u[g+1],y=e*d+m*2,E=c[y],S=c[y+1],x=_f(a,t,f,E,r);i[m]=ld(x,_,b,S,A)}return i}};function ld(e,t,a,r,i){let n=1-e;return n*n*n*t+3*n*n*e*a+3*n*e*e*r+e*e*e*i}function bf(e,t,a,r,i){let n=1-e;return 3*n*n*(a-t)+6*n*e*(r-a)+3*e*e*(i-r)}function _f(e,t,a,r,i){let n=(e-t)/(i-t);for(let s=0;s<8;s++){let l=ld(n,t,a,r,i)-e;if(Math.abs(l)<1e-10)break;let o=bf(n,t,a,r,i);if(Math.abs(o)<1e-10)break;n=Math.max(0,Math.min(1,n-l/o))}return n}var gr=class{constructor(e,t,a,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(a,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(a.interpolation=r),Es(e.settings)&&(a.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Jl:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return ut("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,r=t.length;a!==r;++a)t[a]+=e;Es(this.settings)&&(Mu(this.settings.inTangents,e),Mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,r=t.length;a!==r;++a)t[a]*=e;Es(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,r=a.length,i=0,n=r-1;for(;i!==r&&a[i]<e;)++i;for(;n!==-1&&a[n]>t;)--n;if(++n,i!==0||n!==r){i>=n&&(n=Math.max(n,1),i=n-1);let s=this.getValueSize();this.times=a.slice(i,n),this.values=this.values.slice(i*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,r=this.values,i=a.length;i===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==i;s++){let l=a[s];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(n!==null&&n>l){ct("KeyframeTrack: Out of order keys.",this,s,l,n),e=!1;break}n=l}if(r!==void 0&&Lp(r))for(let s=0,l=r.length;s!==l;++s){let o=r[s];if(isNaN(o)){ct("KeyframeTrack: Value is not a valid number.",this,s,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),r=this.getInterpolation()===Uo,i=e.length-1,n=1;for(let s=1;s<i;++s){let l=!1,o=e[s],c=e[s+1];if(o!==c&&(s!==1||o!==e[0]))if(r)l=!0;else{let u=s*a,d=u-a,p=u+a;for(let m=0;m!==a;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[p+m]){l=!0;break}}}if(l){if(s!==n){e[n]=e[s];let u=s*a,d=n*a;for(let p=0;p!==a;++p)t[d+p]=t[u+p]}++n}}if(i>0){e[n]=e[i];for(let s=i*a,l=n*a,o=0;o!==a;++o)t[l+o]=t[s+o];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,r=new a(this.name,e,t);return r.createInterpolant=this.createInterpolant,Es(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Mu(e,t){for(let a=0,r=e.length;a!==r;a+=2)e[a]+=t}function yu(e,t){for(let a=0,r=e.length;a!==r;a+=2)e[a]*=t}gr.prototype.ValueTypeName="";gr.prototype.TimeBufferType=Float32Array;gr.prototype.ValueBufferType=Float32Array;gr.prototype.DefaultInterpolation=Jl;var Vn=class extends gr{constructor(e,t,a){super(e,t,a)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Hs;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var xf=class extends gr{constructor(e,t,a,r){super(e,t,a,r)}};xf.prototype.ValueTypeName="color";var Mf=class extends gr{constructor(e,t,a,r){super(e,t,a,r)}};Mf.prototype.ValueTypeName="number";var yf=class extends Gn{constructor(e,t,a,r){super(e,t,a,r)}interpolate_(e,t,a,r){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=(a-t)/(r-t),o=e*s;for(let c=o+s;o!==c;o+=4)er.slerpFlat(i,0,n,o-s,n,o,l);return i}},cd=class extends gr{constructor(e,t,a,r){super(e,t,a,r)}InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}};cd.prototype.ValueTypeName="quaternion";cd.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends gr{constructor(e,t,a){super(e,t,a)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Hs;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends gr{constructor(e,t,a,r){super(e,t,a,r)}};Sf.prototype.ValueTypeName="vector";var Ef=class{constructor(e,t,a){let r=this,i=!1,n=0,s=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(c){s++,i===!1&&r.onStart!==void 0&&r.onStart(c,n,s),i=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return o.push(c,u),this},this.removeHandler=function(c){let u=o.indexOf(c);return u!==-1&&o.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=o.length;u<d;u+=2){let p=o[u],m=o[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wf=new Ef,Tf=class{constructor(e){this.manager=e!==void 0?e:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(r,i){a.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tf.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws=new q,Ts=new er,lr=new q,uc=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=$a,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ws,Ts,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ws,Ts,lr.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let r=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(ws,Ts,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ws,Ts,lr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Xr=new q,Su=new bt,Eu=new bt,Wa=class extends uc{constructor(e=50,t=1,a=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Eu),t.subVectors(Eu,Su)}setViewOffset(e,t,a,r,i,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,a=2*t,r=this.aspect*a,i=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,o=n.fullHeight;i+=n.offsetX*r/l,t-=n.offsetY*a/o,r*=n.width/l,a*=n.height/o}let s=this.filmOffset;s!==0&&(i+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Af=class extends uc{constructor(e=-1,t=1,a=1,r=-1,i=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=r,this.near=i,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,r,i,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=r,this.view.width=i,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=a-e,n=a+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=o*this.view.offsetX,n=i+o*this.view.width,s-=c*this.view.offsetY,l=s-c*this.view.height}this.projectionMatrix.makeOrthographic(i,n,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vi=-90,Hi=1,hc=class extends yi{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wa(Vi,Hi,e,t);r.layers=this.layers,this.add(r);let i=new Wa(Vi,Hi,e,t);i.layers=this.layers,this.add(i);let n=new Wa(Vi,Hi,e,t);n.layers=this.layers,this.add(n);let s=new Wa(Vi,Hi,e,t);s.layers=this.layers,this.add(s);let l=new Wa(Vi,Hi,e,t);l.layers=this.layers,this.add(l);let o=new Wa(Vi,Hi,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[a,r,i,n,s,l]=t;for(let o of t)this.remove(o);if(e===$a)a.up.set(0,1,0),a.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===js)a.up.set(0,-1,0),a.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,n,s,l,o,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(a,0,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(a,1,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(a,2,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(a,3,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(a,4,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),a.texture.mipmapsAutoUpdate=_,e.setRenderTarget(a,5,r),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=m,a.texture.needsPMREMUpdate=!0}},Rf=class extends Wa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dc="\\[\\]\\.:\\/",Cf=new RegExp("["+dc+"]","g"),pc="[^"+dc+"]",Pf="[^"+dc.replace("\\.","")+"]",Lf=/((?:WC+[\/:])*)/.source.replace("WC",pc),Nf=/(WCOD+)?/.source.replace("WCOD",Pf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Ff=new RegExp("^"+Lf+Nf+Df+Uf+"$"),If=["material","materials","bones","map"],As=["__proto__","constructor","prototype"],Of=class{constructor(e,t,a){let r=a||aa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,r=this._bindings[a];r!==void 0&&r.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=a.length;r!==i;++r)a[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},aa=class Xi{constructor(t,a,r){this.path=a,this.parsedPath=r||Xi.parseTrackName(a),this.node=Xi.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,a,r){return t&&t.isAnimationObjectGroup?new Xi.Composite(t,a,r):new Xi(t,a,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(t){let a=Ff.exec(t);if(a===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let n=r.nodeName.substring(i+1);If.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,a){if(a===void 0||a===""||a==="."||a===-1||a===t.name||a===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(a);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let l=n[s];if(l.name===a||l.uuid===a)return l;let o=r(l.children);if(o)return o}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,a){t[a]=this.targetObject[this.propertyName]}_getValue_array(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)t[a++]=r[i]}_getValue_arrayElement(t,a){t[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,a){this.resolvedProperty.toArray(t,a)}_setValue_direct(t,a){this.targetObject[this.propertyName]=t[a]}_setValue_direct_setNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,a){this.targetObject[this.propertyName]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=t[a++]}_setValue_array_setNeedsUpdate(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=t[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,a){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=t[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,a){this.resolvedProperty[this.propertyIndex]=t[a]}_setValue_arrayElement_setNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty[this.propertyIndex]=t[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,a){this.resolvedProperty.fromArray(t,a)}_setValue_fromArray_setNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,a){this.resolvedProperty.fromArray(t,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,a){this.bind(),this.getValue(t,a)}_setValue_unbound(t,a){this.bind(),this.setValue(t,a)}bind(){let t=this.node,a=this.parsedPath,r=a.objectName,i=a.propertyName,n=a.propertyIndex;if(t||(t=Xi.findNode(this.rootNode,a.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(As.includes(r)||As.includes(a.objectIndex)||As.includes(i)||As.includes(n)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let c=a.objectIndex;switch(r){case"materials":if(!t.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[i];if(s===void 0){let c=a.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};aa.Composite=Of;aa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};aa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};aa.prototype.GetterByBindingType=[aa.prototype._getValue_direct,aa.prototype._getValue_array,aa.prototype._getValue_arrayElement,aa.prototype._getValue_toArray];aa.prototype.SetterByBindingTypeAndVersioning=[[aa.prototype._setValue_direct,aa.prototype._setValue_direct_setNeedsUpdate,aa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[aa.prototype._setValue_array,aa.prototype._setValue_array_setNeedsUpdate,aa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[aa.prototype._setValue_arrayElement,aa.prototype._setValue_arrayElement_setNeedsUpdate,aa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[aa.prototype._setValue_fromArray,aa.prototype._setValue_fromArray_setNeedsUpdate,aa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1),C_=class{static{this.prototype.isMatrix2=!0}constructor(e,t,a,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=a,i[3]=r,this}},Rr=zf();function zf(){let e=new ArrayBuffer(4),t=new Float32Array(e),a=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(r[o]=0,r[o|256]=32768,i[o]=24,i[o|256]=24):c<-14?(r[o]=1024>>-c-14,r[o|256]=1024>>-c-14|32768,i[o]=-c-1,i[o|256]=-c-1):c<=15?(r[o]=c+15<<10,r[o|256]=c+15<<10|32768,i[o]=13,i[o|256]=13):c<128?(r[o]=31744,r[o|256]=64512,i[o]=24,i[o|256]=24):(r[o]=31744,r[o|256]=64512,i[o]=13,i[o|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,n[o]=c|u}for(let o=1024;o<2048;++o)n[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:a,baseTable:r,shiftTable:i,mantissaTable:n,exponentTable:s,offsetTable:l}}function Bf(e){Math.abs(e)>65504&&ut("DataUtils.toHalfFloat(): Value out of range."),e=At(e,-65504,65504),Rr.floatView[0]=e;let t=Rr.uint32View[0],a=t>>23&511;return Rr.baseTable[a]+((t&8388607)>>Rr.shiftTable[a])}function kf(e){let t=e>>10;return Rr.uint32View[0]=Rr.mantissaTable[Rr.offsetTable[t]+(e&1023)]+Rr.exponentTable[t],Rr.floatView[0]}var Gf=class{static toHalfFloat(e){return Bf(e)}static fromHalfFloat(e){return kf(e)}};function wu(e,t,a,r){let i=Vf(r);switch(a){case Dh:return e*t;case Fh:return e*t/i.components*i.byteLength;case rc:return e*t/i.components*i.byteLength;case bi:return e*t*2/i.components*i.byteLength;case ic:return e*t*2/i.components*i.byteLength;case Uh:return e*t*3/i.components*i.byteLength;case Ea:return e*t*4/i.components*i.byteLength;case nc:return e*t*4/i.components*i.byteLength;case Fs:case Is:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Os:case zs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ml:case Sl:return Math.max(e,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(e,8)*Math.max(t,8)/2;case El:case wl:case Al:case Rl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Gs:case Cl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Wl:case jl:case ql:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Xl:case Kl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Vs:case Yl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function Vf(e){switch(e){case Da:case Ch:return{byteLength:1,components:1};case Fn:case Ph:case Ua:return{byteLength:2,components:1};case tc:case ac:return{byteLength:2,components:4};case mr:case ec:case Za:return{byteLength:4,components:1};case Lh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ud(){let e=null,t=!1,a=null,r=null;function i(n,s){r=e.requestAnimationFrame(i),a(n,s)}return{start:function(){t!==!0&&a!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){a=n},setContext:function(n){e=n}}}function Hf(e){let t=new WeakMap;function a(o,c){let u=o.array,d=o.usage,p=u.byteLength,m=e.createBuffer();e.bindBuffer(c,m),e.bufferData(c,u,d),o.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function r(o,c,u){let d=c.array,p=c.updateRanges;if(e.bindBuffer(u,o),p.length===0)e.bufferSubData(u,0,d);else{p.sort(i);let m=0;for(let _=1;_<p.length;_++){let A=p[m],g=p[_];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++m,p[m]=g)}p.length=m+1;for(let _=0,A=p.length;_<A;_++){let g=p[_];e.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,a(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,o,c),u.version=o.version}}return{get:n,remove:s,update:l}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:Wf,alphahash_pars_fragment:jf,alphamap_fragment:qf,alphamap_pars_fragment:Xf,alphatest_fragment:Kf,alphatest_pars_fragment:Yf,aomap_fragment:Jf,aomap_pars_fragment:Zf,batching_pars_vertex:Qf,batching_vertex:$f,begin_vertex:em,beginnormal_vertex:tm,bsdfs:am,iridescence_fragment:rm,bumpmap_pars_fragment:im,clipping_planes_fragment:nm,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:um,color_pars_vertex:hm,color_vertex:dm,common:pm,defaultnormal_vertex:fm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:bm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:Mm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Sm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Fm,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Um,lights_toon_fragment:Im,lights_toon_pars_fragment:Om,lights_phong_fragment:zm,lights_phong_pars_fragment:Bm,lights_physical_fragment:km,lights_physical_pars_fragment:Gm,lights_fragment_begin:Vm,lights_fragment_maps:Hm,lights_fragment_end:Wm,lightprobes_pars_fragment:jm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:Ym,map_fragment:Jm,map_pars_fragment:Zm,map_particle_fragment:Qm,map_particle_pars_fragment:$m,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ag,morphcolor_vertex:rg,morphnormal_vertex:ig,morphtarget_pars_vertex:ng,morphtarget_vertex:sg,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:ug,normal_vertex:hg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:vg,packing:bg,premultiplied_alpha_fragment:_g,project_vertex:xg,dithering_fragment:Mg,dithering_pars_fragment:yg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Ng,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Ig,transmission_fragment:Og,transmission_pars_fragment:zg,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Hg,background_frag:Wg,backgroundCube_vert:jg,backgroundCube_frag:qg,cube_vert:Xg,cube_frag:Kg,depth_vert:Yg,depth_frag:Jg,distance_vert:Zg,distance_frag:Qg,equirect_vert:$g,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:a0,meshbasic_vert:r0,meshbasic_frag:i0,meshlambert_vert:n0,meshlambert_frag:s0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:u0,meshphong_vert:h0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:f0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:v0,points_frag:b0,shadow_vert:_0,shadow_frag:x0,sprite_vert:M0,sprite_frag:y0},zn=class extends ka{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},r=[a,a,a,a,a,a];this.texture=new td(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lc(5,5,5),i=new _i({name:"CubemapFromEquirect",uniforms:an(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Pa,blending:Ji});i.uniforms.tEquirect.value=t;let n=new ma(r,i),s=t.minFilter;return t.minFilter===fr&&(t.minFilter=ia),new hc(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,a=!0,r=!0){let i=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,a,r);e.setRenderTarget(i)}},hd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hc(1,10,null),this._boxMesh=new ma(new lc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let a;return e.mapping===Jr||e.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=e,this.render(t,0,a),t}render(e,t,a){let r=this._boxMesh,i=this._cubeCamera;r.material=a,i.renderTarget=e,i.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ys(e,t,a){return new zn(e,{minFilter:fr,generateMipmaps:t,type:Ua,colorSpace:In,depthBuffer:a})}function rn(e,t,a){return new _i({name:e,uniforms:t,vertexShader:yt.cube_vert,fragmentShader:a,side:Pa,blending:Ji,depthTest:!1,depthWrite:!1})}function Tu(e){return rn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(e){return rn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S0=256,Ru=256,E0=512,w0=class{constructor(e){this._cubeMapGenerator=new hd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,a=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(Ql(6/i),16),S0),s=Math.min(2*n,Ru),l=2/s,o=2/n,c=Math.max(Math.sqrt(Math.max(i*i-o*o/3-l*l/6,0)),.25*o);a!==null&&a.width!==n&&(a.dispose(),a=null),a===null&&(a=Ys(n,!1,!1),a.texture.minFilter=ia);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=T0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===Jr||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ql(a),Ru),E0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ys(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function T0(){return rn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var He={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},hr={basic:{uniforms:Aa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Aa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Aa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Aa([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Aa([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Bt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Aa([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Aa([He.points,He.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Aa([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Aa([He.common,He.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Aa([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Aa([He.sprite,He.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Aa([He.common,He.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Aa([He.lights,He.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};hr.physical={uniforms:Aa([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Rs={r:0,b:0,g:0},A0=new Dt,dd=new gt;dd.set(-1,0,0,0,1,0,0,0,1);function R0(e,t,a,r,i,n){let s=new Bt(0),l=i===!0?0:1,o,c,u=null,d=0,p=null,m=new WeakMap,_=null;function A(S){let x=S.isScene===!0?S.background:null;if(x&&x.isTexture){let h=x.mapping;(h===Jr||h===vi||h===Ds||h===Us)&&S.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(S):x=t.get(x)}return x}function g(S){let x=S.background,h=m.get(S);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},m.set(S,h));let v=S.backgroundBlurriness;if(h.texture!==x||h.version!==x.pmremVersion||h.blurriness!==v){let w=x.image;if(!(w&&(x.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;_===null&&(_=new w0(e)),h.renderTarget=_.fromTexture(x,v,h.renderTarget),h.texture!==x&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),x.addEventListener("dispose",h.onTextureDispose),h.texture=x),h.version=x.pmremVersion,h.blurriness=v}return h.renderTarget.texture}function f(S){let x=!1,h=A(S);h===null?y(s,l):h&&h.isColor&&(y(h,1),x=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?a.buffers.color.setClear(0,0,0,1,n):v==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,n),(e.autoClear||x)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(S,x){let h=A(x);h&&h.isCubeTexture?(c===void 0&&(c=new ma(new lc(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:an(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:Pa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(x.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dd),c.material.toneMapped=Lt.getTransfer(h.colorSpace)!==Gt,(u!==h||d!==h.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=h,d=h.version,p=e.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(o===void 0&&(o=new ma(new cc(2,2),new _i({name:"BackgroundMaterial",uniforms:an(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(o)),o.material.uniforms.t2D.value=h,o.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,o.material.toneMapped=Lt.getTransfer(h.colorSpace)!==Gt,h.matrixAutoUpdate===!0&&h.updateMatrix(),o.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||d!==h.version||p!==e.toneMapping)&&(o.material.needsUpdate=!0,u=h,d=h.version,p=e.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function y(S,x){S.getRGB(Rs,od(e)),a.buffers.color.setClear(Rs.r,Rs.g,Rs.b,x,n)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return s},setClearColor:function(S,x=1){s.set(S),l=x,y(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,y(s,l)},render:f,addToRenderList:b,dispose:E}}function C0(e,t){let a=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=p(null),n=i,s=!1;function l(P,O,U,G,X){let ne=!1,K=d(P,G,U,O);n!==K&&(n=K,c(n.object)),ne=m(P,G,U,X),ne&&_(P,G,U,X),X!==null&&t.update(X,e.ELEMENT_ARRAY_BUFFER),(ne||s)&&(s=!1,E(P,O,U,G),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function o(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function d(P,O,U,G){let X=G.wireframe===!0,ne=r[O.id];ne===void 0&&(ne={},r[O.id]=ne);let K=P.isInstancedMesh===!0?P.id:0,le=ne[K];le===void 0&&(le={},ne[K]=le);let z=le[U.id];z===void 0&&(z={},le[U.id]=z);let J=z[X];return J===void 0&&(J=p(o()),z[X]=J),J}function p(P){let O=[],U=[],G=[];for(let X=0;X<a;X++)O[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:G,object:P,attributes:{},index:null}}function m(P,O,U,G){let X=n.attributes,ne=O.attributes,K=0,le=U.getAttributes();for(let z in le)if(le[z].location>=0){let J=X[z],be=ne[z];if(be===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),J===void 0||J.attribute!==be||be&&J.data!==be.data)return!0;K++}return n.attributesNum!==K||n.index!==G}function _(P,O,U,G){let X={},ne=O.attributes,K=0,le=U.getAttributes();for(let z in le)if(le[z].location>=0){let J=ne[z];J===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let be={};be.attribute=J,J&&J.data&&(be.data=J.data),X[z]=be,K++}n.attributes=X,n.attributesNum=K,n.index=G}function A(){let P=n.newAttributes;for(let O=0,U=P.length;O<U;O++)P[O]=0}function g(P){f(P,0)}function f(P,O){let U=n.newAttributes,G=n.enabledAttributes,X=n.attributeDivisors;U[P]=1,G[P]===0&&(e.enableVertexAttribArray(P),G[P]=1),X[P]!==O&&(e.vertexAttribDivisor(P,O),X[P]=O)}function b(){let P=n.newAttributes,O=n.enabledAttributes;for(let U=0,G=O.length;U<G;U++)O[U]!==P[U]&&(e.disableVertexAttribArray(U),O[U]=0)}function y(P,O,U,G,X,ne,K){K===!0?e.vertexAttribIPointer(P,O,U,X,ne):e.vertexAttribPointer(P,O,U,G,X,ne)}function E(P,O,U,G){A();let X=G.attributes,ne=U.getAttributes(),K=O.defaultAttributeValues;for(let le in ne){let z=ne[le];if(z.location>=0){let J=X[le];if(J===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let be=J.normalized,Ae=J.itemSize,ae=t.get(J);if(ae===void 0)continue;let $=ae.buffer,Ee=ae.type,_e=ae.bytesPerElement,ze=Ee===e.INT||Ee===e.UNSIGNED_INT||J.gpuType===ec;if(J.isInterleavedBufferAttribute){let xe=J.data,ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Xe=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Be=0;Be<z.locationSize;Be++)f(z.location+Be,xe.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Be=0;Be<z.locationSize;Be++)g(z.location+Be);e.bindBuffer(e.ARRAY_BUFFER,$);for(let Be=0;Be<z.locationSize;Be++)y(z.location+Be,Ae/z.locationSize,Ee,be,ke*_e,(Xe+Ae/z.locationSize*Be)*_e,ze)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<z.locationSize;xe++)f(z.location+xe,J.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<z.locationSize;xe++)g(z.location+xe);e.bindBuffer(e.ARRAY_BUFFER,$);for(let xe=0;xe<z.locationSize;xe++)y(z.location+xe,Ae/z.locationSize,Ee,be,Ae*_e,Ae/z.locationSize*xe*_e,ze)}}else if(K!==void 0){let be=K[le];if(be!==void 0)switch(be.length){case 2:e.vertexAttrib2fv(z.location,be);break;case 3:e.vertexAttrib3fv(z.location,be);break;case 4:e.vertexAttrib4fv(z.location,be);break;default:e.vertexAttrib1fv(z.location,be)}}}}b()}function S(){w();for(let P in r){let O=r[P];for(let U in O){let G=O[U];for(let X in G){let ne=G[X];for(let K in ne)u(ne[K].object),delete ne[K];delete G[X]}}delete r[P]}}function x(P){if(r[P.id]===void 0)return;let O=r[P.id];for(let U in O){let G=O[U];for(let X in G){let ne=G[X];for(let K in ne)u(ne[K].object),delete ne[K];delete G[X]}}delete r[P.id]}function h(P){for(let O in r){let U=r[O];for(let G in U){let X=U[G];if(X[P.id]===void 0)continue;let ne=X[P.id];for(let K in ne)u(ne[K].object),delete ne[K];delete X[P.id]}}}function v(P){for(let O in r){let U=r[O],G=P.isInstancedMesh===!0?P.id:0,X=U[G];if(X!==void 0){for(let ne in X){let K=X[ne];for(let le in K)u(K[le].object),delete K[le];delete X[ne]}delete U[G],Object.keys(U).length===0&&delete r[O]}}}function w(){L(),s=!0,n!==i&&(n=i,c(n.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:w,resetDefaultState:L,dispose:S,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:h,initAttributes:A,enableAttribute:g,disableUnusedAttributes:b}}function P0(e,t,a){let r;function i(o){r=o}function n(o,c){e.drawArrays(r,o,c),a.update(c,r,1)}function s(o,c,u){u!==0&&(e.drawArraysInstanced(r,o,c,u),a.update(c,r,u))}function l(o,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,o,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];a.update(d,r,1)}this.setMode=i,this.render=n,this.renderInstances=s,this.renderMultiDraw=l}function L0(e,t,a,r){let i;function n(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(h){return!(h!==Ea&&r.convert(h)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let v=h===Ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Da&&h!==Za&&!v&&r.convert(h)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function o(h){if(h==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=a.precision!==void 0?a.precision:"highp",u=o(c);u!==c&&(ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=a.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=a.logarithmicDepthBuffer===!0&&d===!1;a.reversedDepthBuffer===!0&&d===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&d===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),x=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:A,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:E,maxSamples:S,samples:x}}function N0(e){let t=this,a=null,r=0,i=!1,n=!1,s=new Kr,l=new gt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||r!==0||i;return i=p,r=d.length,m},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,p){a=u(d,p,0)},this.setState=function(d,p,m){let _=d.clippingPlanes,A=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!i||_===null||_.length===0||n&&!g)n?u(null):c();else{let b=n?0:r,y=b*4,E=f.clippingState||null;o.value=E,E=u(_,p,y,m);for(let S=0;S!==y;++S)E[S]=a[S];f.clippingState=E,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==a&&(o.value=a,o.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(d,p,m,_){let A=d!==null?d.length:0,g=null;if(A!==0){if(g=o.value,_!==!0||g===null){let f=m+A*4,b=p.matrixWorldInverse;l.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,E=m;y!==A;++y,E+=4)s.copy(d[y]).applyMatrix4(b,l),s.normal.toArray(g,E),g[E+3]=s.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}var Cu=256,D0=3,U0=20,pd=256,fd=16,F0=3,I0=new q,O0=new Bt,Pu=class md{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,a=0,r=.1,i=100,n={}){let{size:s=256,position:l=I0}=n,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);a>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,p=o.autoClearColor,m=o.autoClearDepth,_=o.autoClearStencil,A=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,A===null&&(t.background=o.getClearColor(O0));let g=new hc(r,i,u);return g.position.copy(l),g.update(o,t),o.autoClear=d,o.autoClearColor=p,o.autoClearDepth=m,o.autoClearStencil=_,t.background=A,a>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,a)),this._applyPMREM(c),c}fromEquirectangular(t,a=null){return this._fromTexture(t,a)}fromCubemap(t,a=null){return this._fromTexture(t,a)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,a){return a>0?1-Math.sqrt(1-t/a):0}_setSize(t){this._cubeSize=Math.max(Cu,Ql(t))}_fromTexture(t,a){t.mapping===Jr||t.mapping===vi?this._setSize(t.image.length===0?Cu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=a||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,a=Ys(t,!1,!1),r=Math.log2(t)-D0;for(let i=0;i<=r;i++)a.texture.mipmaps.push({width:t>>i,height:t>>i});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(t=!1){let a=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==a||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Ys(a,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z0(),this._integrationMaterial=B0());let a=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(a/fd);for(let s=0;s<=r;s++){let l=md.lodToRoughness(s,r);if(s>r-F0)n.roughness.value=l,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let o=l>0?Math.log2(a)+.5*Math.log2(6/(pd*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,a){this._blurMaterial===null&&(this._blurMaterial=k0());let r=this._blurMaterial,i=r.uniforms,n=this._sourceTarget;i.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,i.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),i.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function z0(){return rn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function B0(){return rn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function k0(){return rn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function G0(e){let t=new WeakMap,a=new WeakMap,r=null;function i(p,m=!1){return p==null?null:m?s(p):n(p)}function n(p){if(p&&p.isTexture){let m=p.mapping;if(m===Ds||m===Us)if(t.has(p)){let _=t.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let A=new zn(_.height);return A.fromEquirectangularTexture(e,p),t.set(p,A),p.addEventListener("dispose",c),l(A.texture,p.mapping)}else return null}}return p}function s(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,_=m===Ds||m===Us,A=m===Jr||m===vi;if(_||A){let g=a.get(p),f=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return r===null&&(r=new Pu(e)),g=_?r.fromEquirectangular(p,g):r.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,a.set(p,g),g.texture;if(g!==void 0)return g.texture;{let b=p.image;return _&&b&&b.height>0||A&&b&&o(b)?(r===null&&(r=new Pu(e)),g=_?r.fromEquirectangular(p):r.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,a.set(p,g),p.addEventListener("dispose",u),g.texture):null}}}return p}function l(p,m){return m===Ds?p.mapping=Jr:m===Us&&(p.mapping=vi),p}function o(p){let m=0,_=6;for(let A=0;A<_;A++)p[A]!==void 0&&m++;return m===_}function c(p){let m=p.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(p){let m=p.target;m.removeEventListener("dispose",u);let _=a.get(m);_!==void 0&&(a.delete(m),_.dispose())}function d(){t=new WeakMap,a=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function V0(e){let t={};function a(r){if(t[r]!==void 0)return t[r];let i=e.getExtension(r);return t[r]=i,i}return{has:function(r){return a(r)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(r){let i=a(r);return i===null&&Cr("WebGLRenderer: "+r+" extension not supported."),i}}}function H0(e,t,a,r){let i={},n=new WeakMap,s=new FinalizationRegistry(_=>delete i[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",l),delete i[_.id],s.unregister(_);let A=n.get(_);A&&(t.remove(A),n.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,a.memory.geometries--}function c(_,A){return i[A.id]!==void 0||(A.addEventListener("dispose",l),i[A.id]=new WeakRef(A),s.register(A,A.id,A),a.memory.geometries++),A}function u(_){let A=_.attributes;for(let g in A)t.update(A[g],e.ARRAY_BUFFER)}function d(_){let A=_.index,g=_.attributes.position,f=0;if(g===void 0)return;let b=A!==null?A.count:g.count-1,y=g.count>=65535?Zh:Jh,E=new y(Math.ceil(b/3)*6,1),S=E.array;if(A!==null){let h=A.array;f=A.version;for(let v=0,w=0;v<b;v+=3){let L=h[v+0],P=h[v+1],O=h[v+2];S[w++]=L,S[w++]=P,S[w++]=P,S[w++]=O,S[w++]=O,S[w++]=L}}else{f=g.version;for(let h=0,v=0;h<b;h+=3){let w=h+0,L=h+1,P=h+2;S[v++]=w,S[v++]=L,S[v++]=L,S[v++]=P,S[v++]=P,S[v++]=w}}E.version=f;let x=n.get(_);x&&t.remove(x),n.set(_,E)}function p(_){let A=n.get(_);if(A){let g=_.index;g!==null&&A.version<g.version&&d(_)}else d(_);return n.get(_)}function m(){for(let _ in i){let A=i[_].deref();A!==void 0&&o(A)}}return{get:c,update:u,getWireframeAttribute:p,dispose:m}}function W0(e,t,a){let r;function i(d){r=d}let n,s;function l(d){n=d.type,s=d.bytesPerElement}function o(d,p){e.drawElements(r,p,n,d*s),a.update(p,r,1)}function c(d,p,m){m!==0&&(e.drawElementsInstanced(r,p,n,d*s,m),a.update(p,r,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,m);let _=0;for(let A=0;A<m;A++)_+=p[A];a.update(_,r,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function j0(e){let t={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,l){switch(a.calls++,s){case e.TRIANGLES:a.triangles+=l*(n/3);break;case e.LINES:a.lines+=l*(n/2);break;case e.LINE_STRIP:a.lines+=l*(n-1);break;case e.LINE_LOOP:a.lines+=l*n;break;case e.POINTS:a.points+=l*n;break;default:ct("WebGLInfo: Unknown draw mode:",s);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:t,render:a,programs:null,autoReset:!0,reset:i,update:r}}function q0(e,t,a){let r=new WeakMap,i=new Nt;function n(s,l,o){let c=s.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,p=r.get(l);if(p===void 0||p.count!==d){let m=function(){v.dispose(),r.delete(l),l.removeEventListener("dispose",m)};p!==void 0&&p.texture.dispose();let _=l.morphAttributes.position!==void 0,A=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],b=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],E=0;_===!0&&(E=1),A===!0&&(E=2),g===!0&&(E=3);let S=l.attributes.position.count*E,x=1;S>t.maxTextureSize&&(x=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let h=new Float32Array(S*x*4*d),v=new Hh(h,S,x,d);v.type=Za,v.needsUpdate=!0;let w=E*4;for(let L=0;L<d;L++){let P=f[L],O=b[L],U=y[L],G=S*x*4*L;for(let X=0;X<P.count;X++){let ne=X*w;_===!0&&(i.fromBufferAttribute(P,X),h[G+ne+0]=i.x,h[G+ne+1]=i.y,h[G+ne+2]=i.z,h[G+ne+3]=0),A===!0&&(i.fromBufferAttribute(O,X),h[G+ne+4]=i.x,h[G+ne+5]=i.y,h[G+ne+6]=i.z,h[G+ne+7]=0),g===!0&&(i.fromBufferAttribute(U,X),h[G+ne+8]=i.x,h[G+ne+9]=i.y,h[G+ne+10]=i.z,h[G+ne+11]=U.itemSize===4?i.w:1)}}p={count:d,texture:v,size:new bt(S,x)},r.set(l,p),l.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,a);else{let m=0;for(let A=0;A<c.length;A++)m+=c[A];let _=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(e,"morphTargetBaseInfluence",_),o.getUniforms().setValue(e,"morphTargetInfluences",c)}o.getUniforms().setValue(e,"morphTargetsTexture",p.texture,a),o.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:n}}function X0(e,t,a,r,i){let n=new WeakMap;function s(c){let u=i.render.frame,d=c.geometry,p=t.get(c,d);if(n.get(p)!==u&&(t.update(p),n.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==u&&(a.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&a.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;n.get(m)!==u&&(m.update(),n.set(m,u))}return p}function l(){n=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),r.releaseStatesOfObject(u),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:l}}var K0={[Mh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function Y0(e,t,a,r,i,n){let s=new ka(t,a,{type:e,depthBuffer:i,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new Ca;u.setAttribute("position",new ja([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ja([0,2,0,0,2,0],2));let d=new Ki({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ma(u,d),m=new Af(-1,1,1,-1,0,1),_=null,A=null,g=!1,f,b=null,y=[],E=!1,S=performance.now();this.setSize=function(x,h){s.setSize(x,h),l!==null&&l.setSize(x,h),o!==null&&o.setSize(x,h);for(let v=0;v<y.length;v++){let w=y[v];w.setSize&&w.setSize(x,h)}},this.setEffects=function(x){y=x,E=y.length>0&&y[0].isRenderPass===!0;let h=s.width,v=s.height;y.length>0&&l===null&&(l=new ka(h,v,{type:Ua,depthBuffer:!1,stencilBuffer:!1}),o=new ka(h,v,{type:Ua,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&y.some(L=>L.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&c===null&&(c=new tn(h,v),n===!0&&(c.format=Ar,c.type=$i)),s.dispose(),s.depthTexture=w?c:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let L=0;L<y.length;L++){let P=y[L];P.setSize&&P.setSize(h,v),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(x,h){if(g||x.toneMapping===pr&&y.length===0)return!1;if(b=h,h!==null){let v=h.width,w=h.height;(s.width!==v||s.height!==w)&&this.setSize(v,w)}return E===!1&&x.setRenderTarget(s),f=x.toneMapping,x.toneMapping=pr,!0},this.hasRenderPass=function(){return E},this.end=function(x){x.toneMapping=f,g=!0;let h=performance.now(),v=(h-S)/1e3;S=h;let w=s,L=l;for(let P=0;P<y.length;P++){let O=y[P];O.enabled!==!1&&(O.render(x,L,w,v),O.needsSwap!==!1&&(w=L,L=L===l?o:l))}if(_!==x.outputColorSpace||A!==x.toneMapping){_=x.outputColorSpace,A=x.toneMapping,d.defines={},Lt.getTransfer(_)===Gt&&(d.defines.SRGB_TRANSFER="");let P=K0[A];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(b),x.render(p,m),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var gd=new tr,vd=new tn(1,1),bd=new ad(1),_d=new Hh,xd=new Wh,Md=new td,Lu=[],Nu=[],Du=new Float32Array(16),Uu=new Float32Array(9),Fu=new Float32Array(4);function nn(e,t,a){let r=e[0];if(r<=0||r>0)return e;let i=t*a,n=Lu[i];if(n===void 0&&(n=new Float32Array(i),Lu[i]=n),t!==0){r.toArray(n,0);for(let s=1,l=0;s!==t;++s)l+=a,e[s].toArray(n,l)}return n}function ga(e,t){if(e.length!==t.length)return!1;for(let a=0,r=e.length;a<r;a++)if(e[a]!==t[a])return!1;return!0}function va(e,t){for(let a=0,r=t.length;a<r;a++)e[a]=t[a]}function $s(e,t){let a=Nu[t];a===void 0&&(a=new Int32Array(t),Nu[t]=a);for(let r=0;r!==t;++r)a[r]=e.allocateTextureUnit();return a}function J0(e,t){let a=this.cache;a[0]!==t&&(e.uniform1f(this.addr,t),a[0]=t)}function Z0(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(ga(a,t))return;e.uniform2fv(this.addr,t),va(a,t)}}function Q0(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else if(t.r!==void 0)(a[0]!==t.r||a[1]!==t.g||a[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),a[0]=t.r,a[1]=t.g,a[2]=t.b);else{if(ga(a,t))return;e.uniform3fv(this.addr,t),va(a,t)}}function $0(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(ga(a,t))return;e.uniform4fv(this.addr,t),va(a,t)}}function ev(e,t){let a=this.cache,r=t.elements;if(r===void 0){if(ga(a,t))return;e.uniformMatrix2fv(this.addr,!1,t),va(a,t)}else{if(ga(a,r))return;Fu.set(r),e.uniformMatrix2fv(this.addr,!1,Fu),va(a,r)}}function tv(e,t){let a=this.cache,r=t.elements;if(r===void 0){if(ga(a,t))return;e.uniformMatrix3fv(this.addr,!1,t),va(a,t)}else{if(ga(a,r))return;Uu.set(r),e.uniformMatrix3fv(this.addr,!1,Uu),va(a,r)}}function av(e,t){let a=this.cache,r=t.elements;if(r===void 0){if(ga(a,t))return;e.uniformMatrix4fv(this.addr,!1,t),va(a,t)}else{if(ga(a,r))return;Du.set(r),e.uniformMatrix4fv(this.addr,!1,Du),va(a,r)}}function rv(e,t){let a=this.cache;t=Number(t),a[0]!==t&&(e.uniform1i(this.addr,t),a[0]=t)}function iv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(ga(a,t))return;e.uniform2iv(this.addr,t),va(a,t)}}function nv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(ga(a,t))return;e.uniform3iv(this.addr,t),va(a,t)}}function sv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(ga(a,t))return;e.uniform4iv(this.addr,t),va(a,t)}}function ov(e,t){let a=this.cache;a[0]!==t&&(e.uniform1ui(this.addr,t),a[0]=t)}function lv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(ga(a,t))return;e.uniform2uiv(this.addr,t),va(a,t)}}function cv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(ga(a,t))return;e.uniform3uiv(this.addr,t),va(a,t)}}function uv(e,t){let a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(ga(a,t))return;e.uniform4uiv(this.addr,t),va(a,t)}}function eo(e){return e.version===0&&(e.compareFunction=zh,e.needsUpdate=!0),e}function hv(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let n;this.type===e.SAMPLER_2D_SHADOW?n=eo(vd):n=gd,a.setTexture2D(t||n,i)}function dv(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a.setTexture3D(t||xd,i)}function pv(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=eo(bd):n=Md,a.setTextureCube(t||n,i)}function fv(e,t,a){let r=this.cache,i=a.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a.setTexture2DArray(t||_d,i)}function mv(e){switch(e){case 5126:return J0;case 35664:return Z0;case 35665:return Q0;case 35666:return $0;case 35674:return ev;case 35675:return tv;case 35676:return av;case 5124:case 35670:return rv;case 35667:case 35671:return iv;case 35668:case 35672:return nv;case 35669:case 35673:return sv;case 5125:return ov;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return fv}}function gv(e,t){e.uniform1fv(this.addr,t)}function vv(e,t){let a=nn(t,this.size,2);e.uniform2fv(this.addr,a)}function bv(e,t){let a=nn(t,this.size,3);e.uniform3fv(this.addr,a)}function _v(e,t){let a=nn(t,this.size,4);e.uniform4fv(this.addr,a)}function xv(e,t){let a=nn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,a)}function Mv(e,t){let a=nn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,a)}function yv(e,t){let a=nn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,a)}function Sv(e,t){e.uniform1iv(this.addr,t)}function Ev(e,t){e.uniform2iv(this.addr,t)}function wv(e,t){e.uniform3iv(this.addr,t)}function Tv(e,t){e.uniform4iv(this.addr,t)}function Av(e,t){e.uniform1uiv(this.addr,t)}function Rv(e,t){e.uniform2uiv(this.addr,t)}function Cv(e,t){e.uniform3uiv(this.addr,t)}function Pv(e,t){e.uniform4uiv(this.addr,t)}function Lv(e,t,a){let r=this.cache,i=t.length,n=$s(a,i);ga(r,n)||(e.uniform1iv(this.addr,n),va(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=eo(vd):s=gd;for(let l=0;l!==i;++l)a.setTexture2D(t[l]||s,n[l])}function Nv(e,t,a){let r=this.cache,i=t.length,n=$s(a,i);ga(r,n)||(e.uniform1iv(this.addr,n),va(r,n));for(let s=0;s!==i;++s)a.setTexture3D(t[s]||xd,n[s])}function Dv(e,t,a){let r=this.cache,i=t.length,n=$s(a,i);ga(r,n)||(e.uniform1iv(this.addr,n),va(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=eo(bd):s=Md;for(let l=0;l!==i;++l)a.setTextureCube(t[l]||s,n[l])}function Uv(e,t,a){let r=this.cache,i=t.length,n=$s(a,i);ga(r,n)||(e.uniform1iv(this.addr,n),va(r,n));for(let s=0;s!==i;++s)a.setTexture2DArray(t[s]||_d,n[s])}function Fv(e){switch(e){case 5126:return gv;case 35664:return vv;case 35665:return bv;case 35666:return _v;case 35674:return xv;case 35675:return Mv;case 35676:return yv;case 5124:case 35670:return Sv;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Uv}}var Iv=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},Ov=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fv(t.type)}},zv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){let r=this.seq;for(let i=0,n=r.length;i!==n;++i){let s=r[i];s.setValue(e,t[s.id],a)}}},ol=/(\w+)(\])?(\[|\.)?/g;function Iu(e,t){e.seq.push(t),e.map[t.id]=t}function Bv(e,t,a){let r=e.name,i=r.length;for(ol.lastIndex=0;;){let n=ol.exec(r),s=ol.lastIndex,l=n[1],o=n[2]==="]",c=n[3];if(o&&(l=l|0),c===void 0||c==="["&&s+2===i){Iu(a,c===void 0?new Iv(l,e,t):new Ov(l,e,t));break}else{let u=a.map[l];u===void 0&&(u=new zv(l),Iu(a,u)),a=u}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<a;++n){let s=e.getActiveUniform(t,n),l=e.getUniformLocation(t,s.name);Bv(s,l,this)}let r=[],i=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):i.push(n);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,a,r){let i=this.map[t];i!==void 0&&i.setValue(e,a,r)}setOptional(e,t,a){let r=t[a];r!==void 0&&this.setValue(e,a,r)}static upload(e,t,a,r){for(let i=0,n=t.length;i!==n;++i){let s=t[i],l=a[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let a=[];for(let r=0,i=e.length;r!==i;++r){let n=e[r];n.id in t&&a.push(n)}return a}};function Ou(e,t,a){let r=e.createShader(t);return e.shaderSource(r,a),e.compileShader(r),r}var kv=37297,Gv=0;function Vv(e,t){let a=e.split(`
`),r=[],i=Math.max(t-6,0),n=Math.min(t+6,a.length);for(let s=i;s<n;s++){let l=s+1;r.push(`${l===t?">":" "} ${l}: ${a[s]}`)}return r.join(`
`)}var zu=new gt;function Hv(e){Lt._getMatrix(zu,Lt.workingColorSpace,e);let t=`mat3( ${zu.elements.map(a=>a.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Ws:return[t,"LinearTransferOETF"];case Gt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Bu(e,t,a){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||"").trim();if(r&&i==="")return"";let n=/ERROR: 0:(\d+)/.exec(i);if(n){let s=parseInt(n[1]);return a.toUpperCase()+`

`+i+`

`+Vv(e.getShaderSource(t),s)}else return i}function Wv(e,t){let a=Hv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jv={[Mh]:"Linear",[yh]:"Reinhard",[Sh]:"Cineon",[Eh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[wh]:"Custom"};function qv(e,t){let a=jv[t];return a===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Cs=new q;function Xv(){Lt.getLuminanceCoefficients(Cs);let e=Cs.x.toFixed(4),t=Cs.y.toFixed(4),a=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pn).join(`
`)}function Yv(e){let t=[];for(let a in e){let r=e[a];r!==!1&&t.push("#define "+a+" "+r)}return t.join(`
`)}function Jv(e,t){let a={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let n=e.getActiveAttrib(t,i),s=n.name,l=1;n.type===e.FLOAT_MAT2&&(l=2),n.type===e.FLOAT_MAT3&&(l=3),n.type===e.FLOAT_MAT4&&(l=4),a[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:l}}return a}function Pn(e){return e!==""}function ku(e,t){let a=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(e){return e.replace(Zv,Qv)}function Qv(e,t){let a=yt[t];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $l(a)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(e){return e.replace($v,eb)}function eb(e,t,a,r){let i="";for(let n=parseInt(t);n<parseInt(a);n++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return i}function Hu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tb={[Ns]:"SHADOWMAP_TYPE_PCF",[Rn]:"SHADOWMAP_TYPE_VSM"};function ab(e){return tb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rb={[vi]:"ENVMAP_MODE_REFRACTION"};function ib(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":rb[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nb={[xh]:"ENVMAP_BLENDING_MULTIPLY",[vp]:"ENVMAP_BLENDING_MIX",[bp]:"ENVMAP_BLENDING_ADD"};function sb(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":nb[e.combine]||"ENVMAP_BLENDING_NONE"}function ob(e,t,a,r){let i=e.getContext(),n=a.defines,s=a.vertexShader,l=a.fragmentShader,o=ab(a),c=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ib(a),d=sb(a),p=Kv(a),m=Yv(n),_=i.createProgram(),A,g,f=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(A=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m].filter(Pn).join(`
`),A.length>0&&(A+=`
`),g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m].filter(Pn).join(`
`),g.length>0&&(g+=`
`)):(A=[Hu(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+o:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),g=[Hu(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,m,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+c:"",a.envMap?"#define "+u:"",a.envMap?"#define "+d:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+o:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==pr?"#define TONE_MAPPING":"",a.toneMapping!==pr?yt.tonemapping_pars_fragment:"",a.toneMapping!==pr?qv("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Wv("linearToOutputTexel",a.outputColorSpace),Xv(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Pn).join(`
`)),s=$l(s),s=ku(s,a),s=Gu(s,a),l=$l(l),l=ku(l,a),l=Gu(l,a),s=Vu(s),l=Vu(l),a.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,A=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,g=["#define varying in",a.glslVersion===gi?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===gi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=f+A+s,y=f+g+l,E=Ou(i,i.VERTEX_SHADER,b),S=Ou(i,i.FRAGMENT_SHADER,y);i.attachShader(_,E),i.attachShader(_,S),a.index0AttributeName!==void 0?i.bindAttribLocation(_,0,a.index0AttributeName):a.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function x(L){if(e.debug.checkShaderErrors){let P=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(E)||"",U=i.getShaderInfoLog(S)||"",G=P.trim(),X=O.trim(),ne=U.trim(),K=!0,le=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,_,E,S);else{let z=Bu(i,E,"vertex"),J=Bu(i,S,"fragment");ct("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+z+`
`+J)}else G!==""?ut("WebGLProgram: Program Info Log:",G):(X===""||ne==="")&&(le=!1);le&&(L.diagnostics={runnable:K,programLog:G,vertexShader:{log:X,prefix:A},fragmentShader:{log:ne,prefix:g}})}i.deleteShader(E),i.deleteShader(S),h=new ks(i,_),v=Jv(i,_)}let h;this.getUniforms=function(){return h===void 0&&x(this),h};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let w=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,kv)),w},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=Gv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}var lb=0,cb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,a){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){let t=this.shaderCache,a=t.get(e);return a===void 0&&(a=new ub(e),t.set(e,a)),a}},ub=class{constructor(e){this.id=lb++,this.code=e,this.usedTimes=0}};function hb(e){return e===bi||e===Gs||e===Vs}function db(e,t,a,r,i,n){let s=new Xh,l=new cb,o=new Set,c=[],u=new Map,d=r.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(h){return o.add(h),h===0?"uv":`uv${h}`}function _(h,v,w,L,P,O){let U=L.fog,G=P.geometry,X=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?L.environment:null,ne=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,K=t.get(h.envMap||X,ne),le=p[h.type],z=r.precision;h.precision!==null&&(z=r.getMaxPrecision(h.precision),z!==h.precision&&ut("WebGLProgram.getParameters:",h.precision,"not supported, using",z,"instead."));let J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=J!==void 0?J.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let ae,$,Ee,_e;if(le){let fe=hr[le];ae=fe.vertexShader,$=fe.fragmentShader}else{ae=h.vertexShader,$=h.fragmentShader;let fe=l.getVertexShaderStage(h),Ye=l.getFragmentShaderStage(h);l.update(h,fe,Ye),Ee=fe.id,_e=Ye.id}let ze=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Xe=P.isBatchedMesh===!0,Be=!!h.map,Rt=!!h.matcap,Ut=!!K,kt=Ut&&K.isPMREMTexture===!0,Ft=!!h.aoMap,ue=!!h.lightMap,de=!!h.bumpMap&&h.wireframe===!1,Le=!!h.normalMap,De=!!h.displacementMap,qe=!!h.emissiveMap,Je=!!h.metalnessMap,ft=!!h.roughnessMap,I=h.anisotropy>0,ht=h.clearcoat>0,rt=h.diffuseRoughness>0,wt=h.dispersion>0,we=h.retroreflectivity>0,xt=h.iridescence>0,Ne=h.sheen>0,Ge=h.transmission>0,Ct=I&&!!h.anisotropyMap,N=ht&&!!h.clearcoatMap,T=ht&&!!h.clearcoatNormalMap,W=ht&&!!h.clearcoatRoughnessMap,he=rt&&!!h.diffuseRoughnessMap,ie=xt&&!!h.iridescenceMap,Me=xt&&!!h.iridescenceThicknessMap,ye=Ne&&!!h.sheenColorMap,B=Ne&&!!h.sheenRoughnessMap,ce=!!h.specularMap,Se=!!h.specularColorMap,Ve=!!h.specularIntensityMap,C=Ge&&!!h.transmissionMap,H=Ge&&!!h.thicknessMap,V=!!h.gradientMap,Y=!!h.alphaMap,se=h.alphaTest>0,oe=!!h.alphaHash,ee=!!h.extensions,pe=pr;h.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(pe=e.toneMapping);let We=kt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ce={shaderID:le,shaderType:h.type,shaderName:h.name,vertexShader:ae,fragmentShader:$,defines:h.defines,customVertexShaderID:Ee,customFragmentShaderID:_e,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:z,batching:Xe,batchingColor:Xe&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:ze===null?e.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Be,matcap:Rt,envMap:Ut,envMapMode:Ut&&K.mapping,envMapPMREM:kt,envMapMaxLod:kt?We.length-1:null,envMapSize:kt?We[0].width:null,aoMap:Ft,lightMap:ue,bumpMap:de,normalMap:Le,displacementMap:De,emissiveMap:qe,normalMapObjectSpace:Le&&h.normalMapType===Mp,normalMapTangentSpace:Le&&h.normalMapType===Zc,packedNormalMap:Le&&h.normalMapType===Zc&&hb(h.normalMap.format),metalnessMap:Je,roughnessMap:ft,anisotropy:I,anisotropyMap:Ct,clearcoat:ht,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:rt,diffuseRoughnessMap:he,dispersion:wt,retroreflection:we,iridescence:xt,iridescenceMap:ie,iridescenceThicknessMap:Me,sheen:Ne,sheenColorMap:ye,sheenRoughnessMap:B,specularMap:ce,specularColorMap:Se,specularIntensityMap:Ve,transmission:Ge,transmissionMap:C,thicknessMap:H,gradientMap:V,opaque:h.transparent===!1&&h.blending===Ln&&h.alphaToCoverage===!1,alphaMap:Y,alphaTest:se,alphaHash:oe,combine:h.combine,mapUv:Be&&m(h.map.channel),aoMapUv:Ft&&m(h.aoMap.channel),lightMapUv:ue&&m(h.lightMap.channel),bumpMapUv:de&&m(h.bumpMap.channel),normalMapUv:Le&&m(h.normalMap.channel),displacementMapUv:De&&m(h.displacementMap.channel),emissiveMapUv:qe&&m(h.emissiveMap.channel),metalnessMapUv:Je&&m(h.metalnessMap.channel),roughnessMapUv:ft&&m(h.roughnessMap.channel),anisotropyMapUv:Ct&&m(h.anisotropyMap.channel),clearcoatMapUv:N&&m(h.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(h.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(h.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&m(h.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(h.sheenColorMap.channel),sheenRoughnessMapUv:B&&m(h.sheenRoughnessMap.channel),specularMapUv:ce&&m(h.specularMap.channel),specularColorMapUv:Se&&m(h.specularColorMap.channel),specularIntensityMapUv:Ve&&m(h.specularIntensityMap.channel),transmissionMapUv:C&&m(h.transmissionMap.channel),thicknessMapUv:H&&m(h.thicknessMap.channel),alphaMapUv:Y&&m(h.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Le||I),vertexNormals:!!G.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(Be||Y),fog:!!U,useFog:h.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||G.attributes.normal===void 0&&Le===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(fe=>fe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&w.length>0,shadowMapType:e.shadowMap.type,toneMapping:pe,decodeVideoTexture:Be&&h.map.isVideoTexture===!0&&Lt.getTransfer(h.map.colorSpace)===Gt,decodeVideoTextureEmissive:qe&&h.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(h.emissiveMap.colorSpace)===Gt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ha,flipSided:h.side===Pa,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ee&&h.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&h.extensions.multiDraw===!0||Xe)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ce.vertexUv1s=o.has(1),Ce.vertexUv2s=o.has(2),Ce.vertexUv3s=o.has(3),o.clear(),Ce}function A(h){let v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(let w in h.defines)v.push(w),v.push(h.defines[w]);return h.isRawShaderMaterial===!1&&(g(v,h),f(v,h)),v.push(h.customProgramCacheKey),v.join()}function g(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapPMREM),h.push(v.envMapMaxLod),h.push(v.envMapSize),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.diffuseRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.numSunLights),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numSunLightShadows),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbeGrids),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function f(h,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),h.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),h.push(s.mask)}function b(h){let v=p[h.type],w;if(v){let L=hr[v];w=cf.clone(L.uniforms)}else w=h.uniforms;return w}function y(h,v){let w=u.get(v);return w!==void 0?++w.usedTimes:(w=new ob(e,v,h,i),c.push(w),u.set(v,w)),w}function E(h){if(--h.usedTimes===0){let v=c.indexOf(h);c[v]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function S(h){l.remove(h)}function x(){l.dispose()}return{getParameters:_,getProgramCacheKey:A,getUniforms:b,acquireProgram:y,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:x}}function pb(){let e=new WeakMap;function t(s){return e.has(s)}function a(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function r(s){e.delete(s)}function i(s,l,o){e.get(s)[l]=o}function n(){e=new WeakMap}return{has:t,get:a,remove:r,update:i,dispose:n}}function fb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Wu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ju(){let e=[],t=0,a=[],r=[],i=[];function n(){t=0,a.length=0,r.length=0,i.length=0}function s(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,_,A,g,f){let b=e[t];return b===void 0?(b={id:p.id,object:p,geometry:m,material:_,materialVariant:s(p),groupOrder:A,renderOrder:p.renderOrder,z:g,group:f},e[t]=b):(b.id=p.id,b.object=p,b.geometry=m,b.material=_,b.materialVariant=s(p),b.groupOrder=A,b.renderOrder=p.renderOrder,b.z=g,b.group=f),t++,b}function o(p,m,_,A,g,f,b){b.reversedDepth===!0&&(g=-g);let y=l(p,m,_,A,g,f);_.transmission>0?r.push(y):_.transparent===!0?i.push(y):a.push(y)}function c(p,m,_,A,g,f){let b=l(p,m,_,A,g,f);_.transmission>0?r.unshift(b):_.transparent===!0?i.unshift(b):a.unshift(b)}function u(p,m){a.length>1&&a.sort(p||fb),r.length>1&&r.sort(m||Wu),i.length>1&&i.sort(m||Wu)}function d(){for(let p=t,m=e.length;p<m;p++){let _=e[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:a,transmissive:r,transparent:i,init:n,push:o,unshift:c,finish:d,sort:u}}function mb(){let e=new WeakMap;function t(r,i){let n=e.get(r),s;return n===void 0?(s=new ju,e.set(r,[s])):i>=n.length?(s=new ju,n.push(s)):s=n[i],s}function a(){e=new WeakMap}return{get:t,dispose:a}}function gb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"SunLight":case"DirectionalLight":a={direction:new q,color:new Bt};break;case"SpotLight":a={position:new q,direction:new q,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new q,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new q,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":a={color:new Bt,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=a,a}}}function vb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let a;switch(t.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=a,a}}}var bb=0;function _b(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function xb(e){let t=new gb,a=vb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,n=new Dt,s=new Dt;function l(c){let u=0,d=0,p=0,m=0,_=0,A=0,g=0,f=0,b=0,y=0,E=0,S=0,x=0,h=0,v=0,w=0;c.sort(_b);for(let P=0,O=c.length;P<O;P++){let U=c[P],G=U.color,X=U.intensity,ne=U.distance,K=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===bi?K=U.shadow.map.texture:K=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*X,d+=G.g*X,p+=G.b*X;else if(U.isSunLight){let le=t.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,J=a.get(U);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),r.sunShadow[_]=J,r.sunShadowMap[_]=K;let be=z.getViewportCount();for(let Ae=0;Ae<be;Ae++)r.sunShadowMatrix[A+Ae]=z.getMatrix(Ae),r.sunShadowCascade[A+Ae]=z._cascadeData[Ae];A+=be,_++}r.sun[m]=le,m++}else if(U.isDirectionalLight){let le=t.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,J=a.get(U);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,r.directionalShadow[g]=J,r.directionalShadowMap[g]=K,r.directionalShadowMatrix[g]=U.shadow.matrix,S++}r.directional[g]=le,g++}else if(U.isSpotLight){let le=t.get(U);le.position.setFromMatrixPosition(U.matrixWorld),le.color.copy(G).multiplyScalar(X),le.distance=ne,le.coneCos=Math.cos(U.angle),le.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),le.decay=U.decay,r.spot[b]=le;let z=U.shadow;if(U.map&&(r.spotLightMap[v]=U.map,v++,z.updateMatrices(U),U.castShadow&&w++),r.spotLightMatrix[b]=z.matrix,U.castShadow){let J=a.get(U);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,r.spotShadow[b]=J,r.spotShadowMap[b]=K,h++}b++}else if(U.isRectAreaLight){let le=t.get(U);le.color.copy(G).multiplyScalar(X),le.halfWidth.set(U.width*.5,0,0),le.halfHeight.set(0,U.height*.5,0),r.rectArea[y]=le,y++}else if(U.isPointLight){let le=t.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),le.distance=U.distance,le.decay=U.decay,U.castShadow){let z=U.shadow,J=a.get(U);J.shadowIntensity=z.intensity,J.shadowBias=z.bias,J.shadowNormalBias=z.normalBias,J.shadowRadius=z.radius,J.shadowMapSize=z.mapSize,J.shadowCameraNear=z.camera.near,J.shadowCameraFar=z.camera.far,r.pointShadow[f]=J,r.pointShadowMap[f]=K,r.pointShadowMatrix[f]=U.shadow.matrix,x++}r.point[f]=le,f++}else if(U.isHemisphereLight){let le=t.get(U);le.skyColor.copy(U.color).multiplyScalar(X),le.groundColor.copy(U.groundColor).multiplyScalar(X),r.hemi[E]=le,E++}}y>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=He.LTC_FLOAT_1,r.rectAreaLTC2=He.LTC_FLOAT_2):(r.rectAreaLTC1=He.LTC_HALF_1,r.rectAreaLTC2=He.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=p;let L=r.hash;(L.sunLength!==m||L.directionalLength!==g||L.pointLength!==f||L.spotLength!==b||L.rectAreaLength!==y||L.hemiLength!==E||L.numSunShadows!==_||L.numDirectionalShadows!==S||L.numPointShadows!==x||L.numSpotShadows!==h||L.numSpotMaps!==v)&&(r.sun.length=m,r.directional.length=g,r.spot.length=b,r.rectArea.length=y,r.point.length=f,r.hemi.length=E,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=A,r.sunShadowCascade.length=A,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.directionalShadowMatrix.length=S,r.pointShadow.length=x,r.pointShadowMap.length=x,r.pointShadowMatrix.length=x,r.spotShadow.length=h,r.spotShadowMap.length=h,r.spotLightMatrix.length=h+v-w,r.spotLightMap.length=v,r.numSpotLightShadowsWithMaps=w,L.sunLength=m,L.directionalLength=g,L.pointLength=f,L.spotLength=b,L.rectAreaLength=y,L.hemiLength=E,L.numSunShadows=_,L.numDirectionalShadows=S,L.numPointShadows=x,L.numSpotShadows=h,L.numSpotMaps=v,r.version=bb++)}function o(c,u){let d=0,p=0,m=0,_=0,A=0,g=0,f=u.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let E=c[b];if(E.isSunLight){let S=r.sun[d];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(f),d++}else if(E.isDirectionalLight){let S=r.directional[p];S.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(f),p++}else if(E.isSpotLight){let S=r.spot[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(f),_++}else if(E.isRectAreaLight){let S=r.rectArea[A];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),s.identity(),n.copy(E.matrixWorld),n.premultiply(f),s.extractRotation(n),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),A++}else if(E.isPointLight){let S=r.point[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),m++}else if(E.isHemisphereLight){let S=r.hemi[g];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(f),g++}}}return{setup:l,setupView:o,state:r}}function qu(e){let t=new xb(e),a=[],r=[],i=[];function n(d){u.camera=d,a.length=0,r.length=0,i.length=0}function s(d){d.isLightProbeGrid?i.push(d):a.push(d)}function l(d){r.push(d)}function o(){t.setup(a),i.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(a,d)}let u={lightsArray:a,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:l}}function Mb(e){let t=new WeakMap;function a(i,n=0){let s=t.get(i),l;return s===void 0?(l=new qu(e),t.set(i,[l])):n>=s.length?(l=new qu(e),s.push(l)):l=s[n],l}function r(){t=new WeakMap}return{get:a,dispose:r}}var yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Eb=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],wb=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Xu=new Dt,wn=new q,ll=new q;function Tb(e,t,a){let r=new Ks,i=new bt,n=new bt,s=new Nt,l=new df,o=new pf,c={},u=a.maxTextureSize,d={[Lr]:Pa,[Pa]:Lr,[ha]:ha},p=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:yb,fragmentShader:Sb}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ca;_.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ma(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let f=this.type;this.render=function(x,h,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===np&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let w=e.getRenderTarget(),L=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Ji),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=f!==this.type;U&&h.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=x.length;G<X;G++){let ne=x[G],K=ne.shadow;if(K===void 0){ut("WebGLShadowMap:",ne,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);let le=K.getFrameExtents();i.multiply(le),n.copy(K.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(n.x=Math.floor(u/le.x),i.x=n.x*le.x,K.mapSize.x=n.x),i.y>u&&(n.y=Math.floor(u/le.y),i.y=n.y*le.y,K.mapSize.y=n.y));let z=e.state.buffers.depth.getReversed();if(K.camera._reversedDepth=z,K.map===null||U===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Rn){if(ne.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new ka(i.x,i.y,{format:bi,type:Ua,minFilter:ia,magFilter:ia,generateMipmaps:!1}),K.map.texture.name=ne.name+".shadowMap",K.map.depthTexture=new tn(i.x,i.y,Za),K.map.depthTexture.name=ne.name+".shadowMapDepth",K.map.depthTexture.format=Nr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Zt,K.map.depthTexture.magFilter=Zt}else ne.isPointLight?(K.map=new zn(i.x),K.map.depthTexture=new ad(i.x,mr)):(K.map=new ka(i.x,i.y),K.map.depthTexture=new tn(i.x,i.y,mr)),K.map.depthTexture.name=ne.name+".shadowMap",K.map.depthTexture.format=Nr,this.type===Ns?(K.map.depthTexture.compareFunction=z?Oh:Ih,K.map.depthTexture.minFilter=ia,K.map.depthTexture.magFilter=ia):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Zt,K.map.depthTexture.magFilter=Zt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==i.x||K.map.height!==i.y)&&K.map.setSize(i.x,i.y);let J=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ne.isPointLight!==!0&&K.updateMatrices(ne,v);let be=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:v.layers;for(let Ae=0;Ae<J;Ae++){let ae=K.getCamera(Ae);if(ne.isPointLight){let $=K.camera,Ee=K.matrix,_e=ne.distance||$.far;_e!==$.far&&($.far=_e,$.updateProjectionMatrix()),wn.setFromMatrixPosition(ne.matrixWorld),$.position.copy(wn),ll.copy($.position),ll.add(Eb[Ae]),$.up.copy(wb[Ae]),$.lookAt(ll),$.updateMatrixWorld(),Ee.makeTranslation(-wn.x,-wn.y,-wn.z),Xu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Xu,$.coordinateSystem,$.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)e.setRenderTarget(K.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(K.map),e.clear());let $=K.getViewport(Ae);s.set(n.x*$.x,n.y*$.y,n.x*$.z,n.y*$.w),O.viewport(s)}r=K.getFrustum(Ae),E(h,v,ae,ne,be,this.type)}K.isPointLightShadow!==!0&&this.type===Rn&&b(K,v),K.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(w,L,P)};function b(x,h){let v=t.update(A);p.defines.VSM_SAMPLES!==x.blurSamples&&(p.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null?x.mapPass=new ka(i.x,i.y,{format:bi,type:Ua}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),p.uniforms.shadow_pass.value=x.map.depthTexture,p.uniforms.resolution.value.set(x.map.width,x.map.height),p.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(h,null,v,p,A,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value.set(x.map.width,x.map.height),m.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(h,null,v,m,A,null)}function y(x,h,v,w){let L=null,P=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)L=P;else if(L=v.isPointLight===!0?o:l,e.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let O=L.uuid,U=h.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let X=G[U];X===void 0&&(X=L.clone(),G[U]=X,h.addEventListener("dispose",S)),L=X}if(L.visible=h.visible,L.wireframe=h.wireframe,w===Rn?L.side=h.shadowSide!==null?h.shadowSide:h.side:L.side=h.shadowSide!==null?h.shadowSide:d[h.side],L.alphaMap=h.alphaMap,L.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,L.map=h.map,L.clipShadows=h.clipShadows,L.clippingPlanes=h.clippingPlanes,L.clipIntersection=h.clipIntersection,L.displacementMap=h.displacementMap,L.displacementScale=h.displacementScale,L.displacementBias=h.displacementBias,L.wireframeLinewidth=h.wireframeLinewidth,L.linewidth=h.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=e.properties.get(L);O.light=v}return L}function E(x,h,v,w,L,P){if(x.visible===!1)return;if(x.layers.test(L)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&P===Rn)&&(!x.frustumCulled||x.intersectsFrustum(r))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let U=t.update(x),G=x.material;if(Array.isArray(G)){let X=U.groups;for(let ne=0,K=X.length;ne<K;ne++){let le=X[ne],z=G[le.materialIndex];if(z&&z.visible){let J=y(x,z,w,P);x.onBeforeShadow(e,x,h,v,U,J,le),e.renderBufferDirect(v,null,U,J,x,le),x.onAfterShadow(e,x,h,v,U,J,le)}}}else if(G.visible){let X=y(x,G,w,P);x.onBeforeShadow(e,x,h,v,U,X,null),e.renderBufferDirect(v,null,U,X,x,null),x.onAfterShadow(e,x,h,v,U,X,null)}}let O=x.children;for(let U=0,G=O.length;U<G;U++)E(O[U],h,v,w,L,P)}function S(x){x.target.removeEventListener("dispose",S);for(let h in c){let v=c[h],w=x.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}function Ab(e,t){function a(){let C=!1,H=new Nt,V=null,Y=new Nt(0,0,0,0);return{setMask:function(se){V!==se&&!C&&(e.colorMask(se,se,se,se),V=se)},setLocked:function(se){C=se},setClear:function(se,oe,ee,pe,We){We===!0&&(se*=pe,oe*=pe,ee*=pe),H.set(se,oe,ee,pe),Y.equals(H)===!1&&(e.clearColor(se,oe,ee,pe),Y.copy(H))},reset:function(){C=!1,V=null,Y.set(-1,0,0,0)}}}function r(){let C=!1,H=!1,V=null,Y=null,se=null;return{setReversed:function(oe){if(H!==oe){let ee=t.get("EXT_clip_control");oe?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),H=oe;let pe=se;se=null,this.setClear(pe)}},getReversed:function(){return H},setTest:function(oe){oe?xe(e.DEPTH_TEST):ke(e.DEPTH_TEST)},setMask:function(oe){V!==oe&&!C&&(e.depthMask(oe),V=oe)},setFunc:function(oe){if(H&&(oe=Up[oe]),Y!==oe){switch(oe){case dl:e.depthFunc(e.NEVER);break;case pl:e.depthFunc(e.ALWAYS);break;case fl:e.depthFunc(e.LESS);break;case Un:e.depthFunc(e.LEQUAL);break;case ml:e.depthFunc(e.EQUAL);break;case gl:e.depthFunc(e.GEQUAL);break;case vl:e.depthFunc(e.GREATER);break;case bl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Y=oe}},setLocked:function(oe){C=oe},setClear:function(oe){se!==oe&&(se=oe,H&&(oe=1-oe),e.clearDepth(oe))},reset:function(){C=!1,V=null,Y=null,se=null,H=!1}}}function i(){let C=!1,H=null,V=null,Y=null,se=null,oe=null,ee=null,pe=null,We=null;return{setTest:function(Ce){C||(Ce?xe(e.STENCIL_TEST):ke(e.STENCIL_TEST))},setMask:function(Ce){H!==Ce&&!C&&(e.stencilMask(Ce),H=Ce)},setFunc:function(Ce,fe,Ye){(V!==Ce||Y!==fe||se!==Ye)&&(e.stencilFunc(Ce,fe,Ye),V=Ce,Y=fe,se=Ye)},setOp:function(Ce,fe,Ye){(oe!==Ce||ee!==fe||pe!==Ye)&&(e.stencilOp(Ce,fe,Ye),oe=Ce,ee=fe,pe=Ye)},setLocked:function(Ce){C=Ce},setClear:function(Ce){We!==Ce&&(e.clearStencil(Ce),We=Ce)},reset:function(){C=!1,H=null,V=null,Y=null,se=null,oe=null,ee=null,pe=null,We=null}}}let n=new a,s=new r,l=new i,o={},c=new WeakMap,u={},d={},p={},m=new WeakMap,_=[],A=null,g=!1,f=null,b=null,y=null,E=null,S=null,x=null,h=null,v=new Bt(0,0,0),w=0,L=!1,P=null,O=null,U=null,G=null,X=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,le=0,z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(z)[1]),K=le>=1):z.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),K=le>=2);let J=null,be={},Ae=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),$=new Nt().fromArray(Ae),Ee=new Nt().fromArray(ae);function _e(C,H,V,Y){let se=new Uint8Array(4),oe=e.createTexture();e.bindTexture(C,oe),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ee=0;ee<V;ee++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(H,0,e.RGBA,1,1,Y,0,e.RGBA,e.UNSIGNED_BYTE,se):e.texImage2D(H+ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return oe}let ze={};ze[e.TEXTURE_2D]=_e(e.TEXTURE_2D,e.TEXTURE_2D,1),ze[e.TEXTURE_CUBE_MAP]=_e(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[e.TEXTURE_2D_ARRAY]=_e(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ze[e.TEXTURE_3D]=_e(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),l.setClear(0),xe(e.DEPTH_TEST),s.setFunc(Un),Le(!1),De(Vc),xe(e.CULL_FACE),ue(Ji);function xe(C){u[C]!==!0&&(e.enable(C),u[C]=!0)}function ke(C){u[C]!==!1&&(e.disable(C),u[C]=!1)}function Xe(C,H){return C===e.FRAMEBUFFER?p[e.DRAW_FRAMEBUFFER]===H&&p[e.READ_FRAMEBUFFER]===H?!1:(e.bindFramebuffer(e.FRAMEBUFFER,H),p[e.DRAW_FRAMEBUFFER]=H,p[e.READ_FRAMEBUFFER]=H,!0):p[C]===H?!1:(e.bindFramebuffer(C,H),p[C]=H,!0)}function Be(C){return C===e.FRAMEBUFFER&&(C=e.DRAW_FRAMEBUFFER),p[C]||null}function Rt(C,H){let V=_,Y=!1;if(C){V=m.get(H),V===void 0&&(V=[],m.set(H,V));let se=C.textures;if(V.length!==se.length||V[0]!==e.COLOR_ATTACHMENT0){for(let oe=0,ee=se.length;oe<ee;oe++)V[oe]=e.COLOR_ATTACHMENT0+oe;V.length=se.length,Y=!0}}else V[0]!==e.BACK&&(V[0]=e.BACK,Y=!0);Y&&e.drawBuffers(V)}function Ut(C){return A!==C?(e.useProgram(C),A=C,!0):!1}let kt={[ji]:e.FUNC_ADD,[sp]:e.FUNC_SUBTRACT,[op]:e.FUNC_REVERSE_SUBTRACT};kt[lp]=e.MIN,kt[mh]=e.MAX;let Ft={[gh]:e.ZERO,[mi]:e.ONE,[cp]:e.SRC_COLOR,[vh]:e.SRC_ALPHA,[fp]:e.SRC_ALPHA_SATURATE,[dp]:e.DST_COLOR,[_h]:e.DST_ALPHA,[up]:e.ONE_MINUS_SRC_COLOR,[bh]:e.ONE_MINUS_SRC_ALPHA,[pp]:e.ONE_MINUS_DST_COLOR,[hp]:e.ONE_MINUS_DST_ALPHA,[mp]:e.CONSTANT_COLOR,[gp]:e.ONE_MINUS_CONSTANT_COLOR,[Dn]:e.CONSTANT_ALPHA,[hl]:e.ONE_MINUS_CONSTANT_ALPHA};function ue(C,H,V,Y,se,oe,ee,pe,We,Ce){if(C===Ji){g===!0&&(ke(e.BLEND),g=!1);return}if(g===!1&&(xe(e.BLEND),g=!0),C!==fi){if(C!==f||Ce!==L){if((b!==ji||S!==ji)&&(e.blendEquation(e.FUNC_ADD),b=ji,S=ji),Ce)switch(C){case Ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hc:e.blendFunc(e.ONE,e.ONE);break;case Wc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ct("WebGLState: Invalid blending: ",C);break}else switch(C){case Ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wc:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",C);break}y=null,E=null,x=null,h=null,v.set(0,0,0),w=0,f=C,L=Ce}return}se=se||H,oe=oe||V,ee=ee||Y,(H!==b||se!==S)&&(e.blendEquationSeparate(kt[H],kt[se]),b=H,S=se),(V!==y||Y!==E||oe!==x||ee!==h)&&(e.blendFuncSeparate(Ft[V],Ft[Y],Ft[oe],Ft[ee]),y=V,E=Y,x=oe,h=ee),(pe.equals(v)===!1||We!==w)&&(e.blendColor(pe.r,pe.g,pe.b,We),v.copy(pe),w=We),f=C,L=!1}function de(C,H){C.side===ha?ke(e.CULL_FACE):xe(e.CULL_FACE);let V=C.side===Pa;H&&(V=!V),Le(V),C.blending===Ln&&C.transparent===!1?ue(Ji):ue(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),s.setFunc(C.depthFunc),s.setTest(C.depthTest),s.setMask(C.depthWrite),n.setMask(C.colorWrite);let Y=C.stencilWrite;l.setTest(Y),Y&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Je(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(e.SAMPLE_ALPHA_TO_COVERAGE):ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function Le(C){P!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),P=C)}function De(C){C!==rp?(xe(e.CULL_FACE),C!==O&&(C===Vc?e.cullFace(e.BACK):C===ip?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ke(e.CULL_FACE),O=C}function qe(C){C!==U&&(K&&e.lineWidth(C),U=C)}function Je(C,H,V){C?(xe(e.POLYGON_OFFSET_FILL),(G!==H||X!==V)&&(G=H,X=V,s.getReversed()&&(H=-H,V=-V),e.polygonOffset(H,V))):ke(e.POLYGON_OFFSET_FILL)}function ft(C){C?xe(e.SCISSOR_TEST):ke(e.SCISSOR_TEST)}function I(C){C===void 0&&(C=e.TEXTURE0+ne-1),J!==C&&(e.activeTexture(C),J=C)}function ht(C,H,V){V===void 0&&(J===null?V=e.TEXTURE0+ne-1:V=J);let Y=be[V];Y===void 0&&(Y={type:void 0,texture:void 0},be[V]=Y),(Y.type!==C||Y.texture!==H)&&(J!==V&&(e.activeTexture(V),J=V),e.bindTexture(C,H||ze[C]),Y.type=C,Y.texture=H)}function rt(){let C=be[J];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function wt(){try{e.compressedTexImage2D(...arguments)}catch(C){ct("WebGLState:",C)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(C){ct("WebGLState:",C)}}function xt(){try{e.texSubImage2D(...arguments)}catch(C){ct("WebGLState:",C)}}function Ne(){try{e.texSubImage3D(...arguments)}catch(C){ct("WebGLState:",C)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(C){ct("WebGLState:",C)}}function Ct(){try{e.compressedTexSubImage3D(...arguments)}catch(C){ct("WebGLState:",C)}}function N(){try{e.texStorage2D(...arguments)}catch(C){ct("WebGLState:",C)}}function T(){try{e.texStorage3D(...arguments)}catch(C){ct("WebGLState:",C)}}function W(){try{e.texImage2D(...arguments)}catch(C){ct("WebGLState:",C)}}function he(){try{e.texImage3D(...arguments)}catch(C){ct("WebGLState:",C)}}function ie(C){return d[C]!==void 0?d[C]:e.getParameter(C)}function Me(C,H){d[C]!==H&&(e.pixelStorei(C,H),d[C]=H)}function ye(C){$.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function B(C){Ee.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),Ee.copy(C))}function ce(C,H){let V=c.get(H);V===void 0&&(V=new WeakMap,c.set(H,V));let Y=V.get(C);Y===void 0&&(Y=e.getUniformBlockIndex(H,C.name),e.uniformBlockBinding(H,Y,Y),V.set(C,Y))}function Se(C,H,V){let Y=c.get(H).get(C);o[Y]!==V&&(e.bindBufferBase(e.UNIFORM_BUFFER,Y,V),o[Y]=V)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,be={},p={},o={},m=new WeakMap,_=[],A=null,g=!1,f=null,b=null,y=null,E=null,S=null,x=null,h=null,v=new Bt(0,0,0),w=0,L=!1,P=null,O=null,U=null,G=null,X=null,$.set(0,0,e.canvas.width,e.canvas.height),Ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),l.reset()}return{buffers:{color:n,depth:s,stencil:l},enable:xe,disable:ke,bindFramebuffer:Xe,getBoundFramebuffer:Be,drawBuffers:Rt,useProgram:Ut,setBlending:ue,setMaterial:de,setFlipSided:Le,setCullFace:De,setLineWidth:qe,setPolygonOffset:Je,setScissorTest:ft,activeTexture:I,bindTexture:ht,unbindTexture:rt,compressedTexImage2D:wt,compressedTexImage3D:we,texImage2D:W,texImage3D:he,pixelStorei:Me,getParameter:ie,updateUBOMapping:ce,uniformBlockBinding:Se,texStorage2D:N,texStorage3D:T,texSubImage2D:xt,texSubImage3D:Ne,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ct,scissor:ye,viewport:B,reset:Ve}}function Rb(e,t,a,r,i,n,s){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,d=new Set,p,m=new WeakMap,_=new Set,A=new FinalizationRegistry(N=>_.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,T){return g?new OffscreenCanvas(N,T):qs("canvas")}function b(N,T,W){let he=1,ie=Ct(N);if((ie.width>W||ie.height>W)&&(he=W/Math.max(ie.width,ie.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Me=Math.floor(he*ie.width),ye=Math.floor(he*ie.height);p===void 0&&(p=f(Me,ye));let B=T?f(Me,ye):p;return B.width=Me,B.height=ye,B.getContext("2d").drawImage(N,0,0,Me,ye),ut("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Me+"x"+ye+")."),B}else return"data"in N&&ut("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),N;return N}function y(N){return N.type===Za&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function E(N){e.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(N,T,W,he,ie,Me=!1){if(N!==null){if(e[N]!==void 0)return e[N];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ye;he&&(ye=t.get("EXT_texture_norm16"),ye||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=T;if(T===e.RED&&(W===e.FLOAT&&(B=e.R32F),W===e.HALF_FLOAT&&(B=e.R16F),W===e.UNSIGNED_BYTE&&(B=e.R8),W===e.UNSIGNED_SHORT&&ye&&(B=ye.R16_EXT),W===e.SHORT&&ye&&(B=ye.R16_SNORM_EXT)),T===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(B=e.R8UI),W===e.UNSIGNED_SHORT&&(B=e.R16UI),W===e.UNSIGNED_INT&&(B=e.R32UI),W===e.BYTE&&(B=e.R8I),W===e.SHORT&&(B=e.R16I),W===e.INT&&(B=e.R32I)),T===e.RG&&(W===e.FLOAT&&(B=e.RG32F),W===e.HALF_FLOAT&&(B=e.RG16F),W===e.UNSIGNED_BYTE&&(B=e.RG8),W===e.UNSIGNED_SHORT&&ye&&(B=ye.RG16_EXT),W===e.SHORT&&ye&&(B=ye.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(B=e.RG8UI),W===e.UNSIGNED_SHORT&&(B=e.RG16UI),W===e.UNSIGNED_INT&&(B=e.RG32UI),W===e.BYTE&&(B=e.RG8I),W===e.SHORT&&(B=e.RG16I),W===e.INT&&(B=e.RG32I)),T===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(B=e.RGB8UI),W===e.UNSIGNED_SHORT&&(B=e.RGB16UI),W===e.UNSIGNED_INT&&(B=e.RGB32UI),W===e.BYTE&&(B=e.RGB8I),W===e.SHORT&&(B=e.RGB16I),W===e.INT&&(B=e.RGB32I)),T===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),W===e.UNSIGNED_INT&&(B=e.RGBA32UI),W===e.BYTE&&(B=e.RGBA8I),W===e.SHORT&&(B=e.RGBA16I),W===e.INT&&(B=e.RGBA32I)),T===e.RGB&&(W===e.UNSIGNED_SHORT&&ye&&(B=ye.RGB16_EXT),W===e.SHORT&&ye&&(B=ye.RGB16_SNORM_EXT),W===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),T===e.RGBA){let ce=Me?Ws:Lt.getTransfer(ie);W===e.FLOAT&&(B=e.RGBA32F),W===e.HALF_FLOAT&&(B=e.RGBA16F),W===e.UNSIGNED_BYTE&&(B=ce===Gt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT&&ye&&(B=ye.RGBA16_EXT),W===e.SHORT&&ye&&(B=ye.RGBA16_SNORM_EXT),W===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function h(N,T){let W;return N?T===null||T===mr||T===$i?W=e.DEPTH24_STENCIL8:T===Za?W=e.DEPTH32F_STENCIL8:T===Fn&&(W=e.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mr||T===$i?W=e.DEPTH_COMPONENT24:T===Za?W=e.DEPTH_COMPONENT32F:T===Fn&&(W=e.DEPTH_COMPONENT16),W}function v(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Zt&&N.minFilter!==ia?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function w(N){let T=new WeakRef(N);r.get(N).__ref=T,_.add(T),A.register(N,T,T)}function L(N){let T=r.get(N).__ref;T!==void 0&&(_.delete(T),A.unregister(T))}function P(N){U(N.target)}function O(N){G(N.target)}function U(N){N.removeEventListener("dispose",P),L(N),ne(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function G(N){N.removeEventListener("dispose",O),L(N),le(N)}function X(){for(let N of _){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):U(T))}_.clear(),d.clear()}function ne(N){let T=r.get(N);if(T.__webglInit===void 0)return;let W=N.source,he=m.get(W);if(he){let ie=he[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&K(N),Object.keys(he).length===0&&m.delete(W)}r.remove(N)}function K(N){let T=r.get(N);e.deleteTexture(T.__webglTexture);let W=N.source,he=m.get(W);delete he[T.__cacheKey],s.memory.textures--}function le(N){let T=r.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&U(W),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let Me=0;Me<T.__webglFramebuffer[ie].length;Me++)e.deleteFramebuffer(T.__webglFramebuffer[ie][Me]);else e.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)e.deleteFramebuffer(T.__webglFramebuffer[ie]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let he=N.textures;for(let ie=0,Me=he.length;ie<Me;ie++){let ye=r.get(he[ie]);ye.__webglTexture&&(e.deleteTexture(ye.__webglTexture),s.memory.textures--),r.remove(he[ie])}r.remove(N)}let z=0;function J(){z=0}function be(){return z}function Ae(N){z=N}function ae(){let N=z;return N>=i.maxTextures&&ut("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,N}function $(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Ee(N,T){let W=r.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let he=N.image;if(he===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(W,N,T);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+T)}function _e(N,T){let W=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){ue(W,N,T);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+T)}function ze(N,T){let W=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){ue(W,N,T);return}a.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+T)}function xe(N,T){let W=r.get(N);if(N.version>0&&W.__version!==N.version){de(W,N,T);return}a.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+T)}let ke={[Qi]:e.REPEAT,[Qa]:e.CLAMP_TO_EDGE,[_l]:e.MIRRORED_REPEAT},Xe={[Zt]:e.NEAREST,[Do]:e.NEAREST_MIPMAP_NEAREST,[qc]:e.NEAREST_MIPMAP_LINEAR,[ia]:e.LINEAR,[_p]:e.LINEAR_MIPMAP_NEAREST,[fr]:e.LINEAR_MIPMAP_LINEAR},Be={[Sp]:e.NEVER,[zh]:e.ALWAYS,[Ep]:e.LESS,[Ih]:e.LEQUAL,[wp]:e.EQUAL,[Oh]:e.GEQUAL,[Tp]:e.GREATER,[Ap]:e.NOTEQUAL};function Rt(N,T){let W=T.magFilter,he=T.minFilter;if(T.type===Za&&T.format!==Nr&&T.format!==Ar&&t.has("OES_texture_float_linear")===!1&&((W!==Zt||he!==Zt&&he!==Do)&&Cr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Zt,he=he!==Zt&&he!==ia&&T.mipmaps.length>0?Do:Zt),e.texParameteri(N,e.TEXTURE_WRAP_S,ke[T.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,ke[T.wrapT]),(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)&&e.texParameteri(N,e.TEXTURE_WRAP_R,ke[T.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,Xe[W]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,Xe[he]),T.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Zt||T.minFilter!==qc&&T.minFilter!==fr||T.type===Za&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(N,T){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",P),w(T));let he=T.source,ie=m.get(he);ie===void 0&&(ie={},m.set(he,ie));let Me=$(T);if(Me!==N.__cacheKey){ie[Me]===void 0&&(ie[Me]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,W=!0),ie[Me].usedTimes++;let ye=ie[N.__cacheKey];ye!==void 0&&(ie[N.__cacheKey].usedTimes--,ye.usedTimes===0&&K(T)),N.__cacheKey=Me,N.__webglTexture=ie[Me].texture}return W}function kt(N,T,W){return Math.floor(Math.floor(N/W)/T)}function Ft(N,T,W,he){let ie=N.updateRanges;if(ie.length===0)a.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,W,he,T.data);else{ie.sort((Se,Ve)=>Se.start-Ve.start);let Me=0;for(let Se=1;Se<ie.length;Se++){let Ve=ie[Me],C=ie[Se],H=Ve.start+Ve.count,V=kt(C.start,T.width,4),Y=kt(Ve.start,T.width,4);C.start<=H+1&&V===Y&&kt(C.start+C.count-1,T.width,4)===V?Ve.count=Math.max(Ve.count,C.start+C.count-Ve.start):(++Me,ie[Me]=C)}ie.length=Me+1;let ye=a.getParameter(e.UNPACK_ROW_LENGTH),B=a.getParameter(e.UNPACK_SKIP_PIXELS),ce=a.getParameter(e.UNPACK_SKIP_ROWS);a.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let Se=0,Ve=ie.length;Se<Ve;Se++){let C=ie[Se],H=Math.floor(C.start/4),V=Math.ceil(C.count/4),Y=H%T.width,se=Math.floor(H/T.width),oe=V;a.pixelStorei(e.UNPACK_SKIP_PIXELS,Y),a.pixelStorei(e.UNPACK_SKIP_ROWS,se),a.texSubImage2D(e.TEXTURE_2D,0,Y,se,oe,1,W,he,T.data)}N.clearUpdateRanges(),a.pixelStorei(e.UNPACK_ROW_LENGTH,ye),a.pixelStorei(e.UNPACK_SKIP_PIXELS,B),a.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function ue(N,T,W){let he=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=e.TEXTURE_3D);let ie=Ut(N,T),Me=T.source;a.bindTexture(he,N.__webglTexture,e.TEXTURE0+W);let ye=r.get(Me);if(Me.version!==ye.__version||ie===!0){if(a.activeTexture(e.TEXTURE0+W),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let ee=Lt.getPrimaries(Lt.workingColorSpace),pe=T.colorSpace===Yr?null:Lt.getPrimaries(T.colorSpace),We=T.colorSpace===Yr||ee===pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}a.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let B=b(T.image,!1,i.maxTextureSize);B=Ge(T,B);let ce=n.convert(T.format,T.colorSpace),Se=n.convert(T.type),Ve=x(T.internalFormat,ce,Se,T.normalized,T.colorSpace,T.isVideoTexture);Rt(he,T);let C,H=T.mipmaps,V=T.isVideoTexture!==!0,Y=ye.__version===void 0||ie===!0,se=Me.dataReady,oe=v(T,B);if(T.isDepthTexture)Ve=h(T.format===Ar,T.type),Y&&(V?a.texStorage2D(e.TEXTURE_2D,1,Ve,B.width,B.height):a.texImage2D(e.TEXTURE_2D,0,Ve,B.width,B.height,0,ce,Se,null));else if(T.isDataTexture)if(H.length>0){V&&Y&&a.texStorage2D(e.TEXTURE_2D,oe,Ve,H[0].width,H[0].height);for(let ee=0,pe=H.length;ee<pe;ee++)C=H[ee],V?se&&a.texSubImage2D(e.TEXTURE_2D,ee,0,0,C.width,C.height,ce,Se,C.data):a.texImage2D(e.TEXTURE_2D,ee,Ve,C.width,C.height,0,ce,Se,C.data);T.generateMipmaps=!1}else V?(Y&&a.texStorage2D(e.TEXTURE_2D,oe,Ve,B.width,B.height),se&&Ft(T,B,ce,Se)):a.texImage2D(e.TEXTURE_2D,0,Ve,B.width,B.height,0,ce,Se,B.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&Y&&a.texStorage3D(e.TEXTURE_2D_ARRAY,oe,Ve,H[0].width,H[0].height,B.depth);for(let ee=0,pe=H.length;ee<pe;ee++)if(C=H[ee],T.format!==Ea)if(ce!==null)if(V){if(se)if(T.layerUpdates.size>0){let We=wu(C.width,C.height,T.format,T.type);for(let Ce of T.layerUpdates){let fe=C.data.subarray(Ce*We/C.data.BYTES_PER_ELEMENT,(Ce+1)*We/C.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,Ce,C.width,C.height,1,ce,fe)}}else a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,C.width,C.height,B.depth,ce,C.data)}else a.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,Ve,C.width,C.height,B.depth,0,C.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?se&&a.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,C.width,C.height,B.depth,ce,Se,C.data):a.texImage3D(e.TEXTURE_2D_ARRAY,ee,Ve,C.width,C.height,B.depth,0,ce,Se,C.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{V&&Y&&a.texStorage2D(e.TEXTURE_2D,oe,Ve,H[0].width,H[0].height);for(let ee=0,pe=H.length;ee<pe;ee++)C=H[ee],T.format!==Ea?ce!==null?V?se&&a.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,C.width,C.height,ce,C.data):a.compressedTexImage2D(e.TEXTURE_2D,ee,Ve,C.width,C.height,0,C.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?se&&a.texSubImage2D(e.TEXTURE_2D,ee,0,0,C.width,C.height,ce,Se,C.data):a.texImage2D(e.TEXTURE_2D,ee,Ve,C.width,C.height,0,ce,Se,C.data)}else if(T.isDataArrayTexture)if(V){if(Y&&a.texStorage3D(e.TEXTURE_2D_ARRAY,oe,Ve,B.width,B.height,B.depth),se)if(T.layerUpdates.size>0){let ee=wu(B.width,B.height,T.format,T.type);for(let pe of T.layerUpdates){let We=B.data.subarray(pe*ee/B.data.BYTES_PER_ELEMENT,(pe+1)*ee/B.data.BYTES_PER_ELEMENT);a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pe,B.width,B.height,1,ce,Se,We)}T.clearLayerUpdates()}else a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,ce,Se,B.data)}else a.texImage3D(e.TEXTURE_2D_ARRAY,0,Ve,B.width,B.height,B.depth,0,ce,Se,B.data);else if(T.isData3DTexture)V?(Y&&a.texStorage3D(e.TEXTURE_3D,oe,Ve,B.width,B.height,B.depth),se&&a.texSubImage3D(e.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,ce,Se,B.data)):a.texImage3D(e.TEXTURE_3D,0,Ve,B.width,B.height,B.depth,0,ce,Se,B.data);else if(T.isFramebufferTexture){if(Y)if(V)a.texStorage2D(e.TEXTURE_2D,oe,Ve,B.width,B.height);else{let ee=B.width,pe=B.height;for(let We=0;We<oe;We++)a.texImage2D(e.TEXTURE_2D,We,Ve,ee,pe,0,ce,Se,null),ee>>=1,pe>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ee=e.canvas;if(ee.getAttribute("content")!=="drawable"&&ee.setAttribute("content","drawable"),B.hasAttribute("drawable")||B.setAttribute("drawable",""),B.parentNode!==ee){ee.appendChild(B),d.add(T),ee.onpaint=fe=>{let Ye=fe.changedElements;for(let $e of d)Ye.includes($e.image)&&($e.needsUpdate=!0)},ee.requestPaint();return}let pe;try{pe=ee.getElementImageDefaultSize(B)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ee.requestPaint();return}let We=Math.ceil(pe.width),Ce=Math.ceil(pe.height);if(We===0||Ce===0)return;(Y||N.__width!==We||N.__height!==Ce)&&(a.texImage2D(e.TEXTURE_2D,0,e.RGBA8,We,Ce,0,e.RGBA,e.UNSIGNED_BYTE,null),N.__width=We,N.__height=Ce),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,B,{width:We,height:Ce}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(H.length>0){if(V&&Y){let ee=Ct(H[0]);a.texStorage2D(e.TEXTURE_2D,oe,Ve,ee.width,ee.height)}for(let ee=0,pe=H.length;ee<pe;ee++)C=H[ee],V?se&&a.texSubImage2D(e.TEXTURE_2D,ee,0,0,ce,Se,C):a.texImage2D(e.TEXTURE_2D,ee,Ve,ce,Se,C);T.generateMipmaps=!1}else if(V){if(Y){let ee=Ct(B);a.texStorage2D(e.TEXTURE_2D,oe,Ve,ee.width,ee.height)}se&&a.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Se,B)}else a.texImage2D(e.TEXTURE_2D,0,Ve,ce,Se,B);y(T)&&T.mipmapsAutoUpdate===!0&&E(he),ye.__version=Me.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function de(N,T,W){if(T.image.length!==6)return;let he=Ut(N,T),ie=T.source;a.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+W);let Me=r.get(ie);if(ie.version!==Me.__version||he===!0){a.activeTexture(e.TEXTURE0+W);let ye=Lt.getPrimaries(Lt.workingColorSpace),B=T.colorSpace===Yr?null:Lt.getPrimaries(T.colorSpace),ce=T.colorSpace===Yr||ye===B?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Se=T.isCompressedTexture||T.image[0].isCompressedTexture,Ve=T.image[0]&&T.image[0].isDataTexture,C=[];for(let fe=0;fe<6;fe++)!Se&&!Ve?C[fe]=b(T.image[fe],!0,i.maxCubemapSize):C[fe]=Ve?T.image[fe].image:T.image[fe],C[fe]=Ge(T,C[fe]);let H=C[0],V=n.convert(T.format,T.colorSpace),Y=n.convert(T.type),se=x(T.internalFormat,V,Y,T.normalized,T.colorSpace),oe=T.isVideoTexture!==!0,ee=Me.__version===void 0||he===!0,pe=ie.dataReady,We=v(T,H);Rt(e.TEXTURE_CUBE_MAP,T);let Ce;if(T.isDepthTexture){if(se=h(T.format===Ar,T.type),ee)if(oe)a.texStorage2D(e.TEXTURE_CUBE_MAP,1,se,H.width,H.height);else for(let fe=0;fe<6;fe++)a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,se,H.width,H.height,0,V,Y,null)}else if(Se){oe&&ee&&a.texStorage2D(e.TEXTURE_CUBE_MAP,We,se,H.width,H.height);for(let fe=0;fe<6;fe++){Ce=C[fe].mipmaps;for(let Ye=0;Ye<Ce.length;Ye++){let $e=Ce[Ye];T.format!==Ea?V!==null?oe?pe&&a.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,0,0,$e.width,$e.height,V,$e.data):a.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,se,$e.width,$e.height,0,$e.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?pe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,0,0,$e.width,$e.height,V,Y,$e.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,se,$e.width,$e.height,0,V,Y,$e.data)}}}else{if(Ce=T.mipmaps,oe&&ee){Ce.length>0&&We++;let fe=Ct(C[0]);a.texStorage2D(e.TEXTURE_CUBE_MAP,We,se,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Ve){oe?pe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,C[fe].width,C[fe].height,V,Y,C[fe].data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,se,C[fe].width,C[fe].height,0,V,Y,C[fe].data);for(let Ye=0;Ye<Ce.length;Ye++){let $e=Ce[Ye].image[fe].image;oe?pe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,0,0,$e.width,$e.height,V,Y,$e.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,se,$e.width,$e.height,0,V,Y,$e.data)}}else{oe?pe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,V,Y,C[fe]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,se,V,Y,C[fe]);for(let Ye=0;Ye<Ce.length;Ye++){let $e=Ce[Ye];oe?pe&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,0,0,V,Y,$e.image[fe]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,se,V,Y,$e.image[fe])}}}y(T)&&T.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),Me.__version=ie.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Le(N,T,W,he,ie,Me){let ye=n.convert(W.format,W.colorSpace),B=n.convert(W.type),ce=x(W.internalFormat,ye,B,W.normalized,W.colorSpace),Se=r.get(T),Ve=r.get(W);if(Ve.__renderTarget=T,!Se.__hasExternalTextures){let C=Math.max(1,T.width>>Me),H=Math.max(1,T.height>>Me);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?a.texImage3D(ie,Me,ce,C,H,T.depth,0,ye,B,null):a.texImage2D(ie,Me,ce,C,H,0,ye,B,null)}a.bindFramebuffer(e.FRAMEBUFFER,N),xt(T)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,ie,Ve.__webglTexture,0,we(T)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,he,ie,Ve.__webglTexture,Me),a.bindFramebuffer(e.FRAMEBUFFER,null)}function De(N,T,W){if(e.bindRenderbuffer(e.RENDERBUFFER,N),T.depthBuffer){let he=T.depthTexture,ie=he&&he.isDepthTexture?he.type:null,Me=h(T.stencilBuffer,ie),ye=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xt(T)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(T),Me,T.width,T.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(T),Me,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,Me,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,N)}else{let he=T.textures;for(let ie=0;ie<he.length;ie++){let Me=he[ie],ye=n.convert(Me.format,Me.colorSpace),B=n.convert(Me.type),ce=x(Me.internalFormat,ye,B,Me.normalized,Me.colorSpace);xt(T)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(T),ce,T.width,T.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(T),ce,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,ce,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qe(N,T,W){let he=T.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(e.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=r.get(T.depthTexture);ie.__renderTarget=T;let Me=he?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),he?xe(T.depthTexture,0):Ee(T.depthTexture,0);let ye=ie.__webglTexture,B=we(T),ce=he?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Se=T.depthTexture.format===Ar?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===Nr)xt(T)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ce,ye,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,Se,ce,ye,0);else if(T.depthTexture.format===Ar)xt(T)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Se,ce,ye,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,Se,ce,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(N){let T=r.get(N),W=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let he=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ie)};he.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=he}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)qe(T.__webglFramebuffer[he],N,he);else N.texture.mipmaps.length>0?qe(T.__webglFramebuffer[0],N,0):qe(T.__webglFramebuffer,N,0);else if(W){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(a.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=e.createRenderbuffer(),De(T.__webglDepthbuffer[he],N,!1);else{let ie=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[he];e.bindRenderbuffer(e.RENDERBUFFER,Me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Me)}}else if(N.texture.mipmaps.length>0?a.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),De(T.__webglDepthbuffer,N,!1);else{let he=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,ie)}a.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(N,T,W){let he=r.get(N);T!==void 0&&Le(he.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&Je(N)}function I(N){let T=N.texture,W=r.get(N),he=r.get(T);N.addEventListener("dispose",O),w(N);let ie=N.textures,Me=N.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(he.__webglTexture===void 0&&(he.__webglTexture=e.createTexture()),he.__version=T.version,s.memory.textures++),Me){W.__webglFramebuffer=[];for(let B=0;B<6;B++)if(T.mipmaps.length>0){W.__webglFramebuffer[B]=[];for(let ce=0;ce<T.mipmaps.length;ce++)W.__webglFramebuffer[B][ce]=e.createFramebuffer()}else W.__webglFramebuffer[B]=e.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let B=0;B<T.mipmaps.length;B++)W.__webglFramebuffer[B]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(ye)for(let B=0,ce=ie.length;B<ce;B++){let Se=r.get(ie[B]);Se.__webglTexture===void 0&&(Se.__webglTexture=e.createTexture(),s.memory.textures++)}if(N.samples>0&&xt(N)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],a.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let B=0;B<ie.length;B++){let ce=ie[B];W.__webglColorRenderbuffer[B]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[B]);let Se=n.convert(ce.format,ce.colorSpace),Ve=n.convert(ce.type),C=x(ce.internalFormat,Se,Ve,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),H=we(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,H,C,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.RENDERBUFFER,W.__webglColorRenderbuffer[B])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),De(W.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Me){a.bindTexture(e.TEXTURE_CUBE_MAP,he.__webglTexture),Rt(e.TEXTURE_CUBE_MAP,T);for(let B=0;B<6;B++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Le(W.__webglFramebuffer[B][ce],N,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+B,ce);else Le(W.__webglFramebuffer[B],N,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);y(T)?E(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),a.unbindTexture()}else if(ye){for(let B=0,ce=ie.length;B<ce;B++){let Se=ie[B],Ve=r.get(Se),C=e.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(C=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(C,Ve.__webglTexture),Rt(C,Se),Le(W.__webglFramebuffer,N,Se,e.COLOR_ATTACHMENT0+B,C,0),y(Se)&&E(C)}a.unbindTexture()}else{let B=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(B,he.__webglTexture),Rt(B,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Le(W.__webglFramebuffer[ce],N,T,e.COLOR_ATTACHMENT0,B,ce);else Le(W.__webglFramebuffer,N,T,e.COLOR_ATTACHMENT0,B,0);y(T)?E(B):T.mipmaps.length>0&&e.texParameteri(B,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),a.unbindTexture()}N.depthBuffer&&Je(N)}function ht(N){let T=N.textures;for(let W=0,he=T.length;W<he;W++){let ie=T[W];if(y(ie)&&ie.mipmapsAutoUpdate===!0){let Me=S(N),ye=r.get(ie).__webglTexture;a.bindTexture(Me,ye),E(Me),a.unbindTexture()}}}let rt=[];function wt(N){if(N.samples>0){if(xt(N)===!1){let T=N.textures,W=N.width,he=N.height,ie=e.COLOR_BUFFER_BIT,Me=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=r.get(N),B=T.length>1;if(B)for(let ce=0;ce<T.length;ce++)a.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),a.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);a.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?a.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):a.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),B){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ce]);let Se=r.get(T[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Se,0)}e.blitFramebuffer(0,0,W,he,0,0,W,he,ie,e.NEAREST),o===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+ce),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&rt.push(Me),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(a.bindFramebuffer(e.READ_FRAMEBUFFER,null),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),B)for(let ce=0;ce<T.length;ce++){a.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ce]);let Se=r.get(T[ce]).__webglTexture;a.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,Se,0)}a.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&o){let T=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function we(N){return Math.min(i.maxSamples,N.samples)}function xt(N){let T=r.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(N){let T=s.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function Ge(N,T){let W=N.colorSpace,he=N.format,ie=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==In&&W!==Yr&&(Lt.getTransfer(W)===Gt?(he!==Ea||ie!==Da)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",W)),T}function Ct(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=J,this.getTextureUnits=be,this.setTextureUnits=Ae,this.setTexture2D=Ee,this.setTexture2DArray=_e,this.setTexture3D=ze,this.setTextureCube=xe,this.rebindTextures=ft,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=xt,this.dispose=X}function Cb(e,t){function a(r,i=Yr){let n,s=Lt.getTransfer(i);if(r===Da)return e.UNSIGNED_BYTE;if(r===tc)return e.UNSIGNED_SHORT_4_4_4_4;if(r===ac)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Lh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Nh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ch)return e.BYTE;if(r===Ph)return e.SHORT;if(r===Fn)return e.UNSIGNED_SHORT;if(r===ec)return e.INT;if(r===mr)return e.UNSIGNED_INT;if(r===Za)return e.FLOAT;if(r===Ua)return e.HALF_FLOAT;if(r===Dh)return e.ALPHA;if(r===Uh)return e.RGB;if(r===Ea)return e.RGBA;if(r===Nr)return e.DEPTH_COMPONENT;if(r===Ar)return e.DEPTH_STENCIL;if(r===Fh)return e.RED;if(r===rc)return e.RED_INTEGER;if(r===bi)return e.RG;if(r===ic)return e.RG_INTEGER;if(r===nc)return e.RGBA_INTEGER;if(r===Fs||r===Is||r===Os||r===zs)if(s===Gt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Fs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Is)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Os)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Fs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Is)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Os)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xl||r===Ml||r===yl||r===Sl)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===xl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ml)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===El||r===wl||r===Tl||r===Al||r===Rl||r===Gs||r===Cl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===El||r===wl)return s===Gt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Tl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Al)return n.COMPRESSED_R11_EAC;if(r===Rl)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Gs)return n.COMPRESSED_RG11_EAC;if(r===Cl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Pl||r===Ll||r===Nl||r===Dl||r===Ul||r===Fl||r===Il||r===Ol||r===zl||r===Bl||r===kl||r===Gl||r===Vl||r===Hl)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Pl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ll)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ul)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Il)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ol)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hl)return s===Gt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wl||r===jl||r===ql)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Wl)return s===Gt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ql)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xl||r===Kl||r===Vs||r===Yl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Xl)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Kl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vs)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$i?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:a}}var Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,Nb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let a=new rd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,a=new _i({vertexShader:Pb,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ma(new cc(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Db=class extends xi{constructor(e,t){super();let a=this,r=null,i=1,n=null,s="local-floor",l=1,o=null,c=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",A=new Nb,g={},f=t.getContextAttributes(),b=null,y=null,E=[],S=[],x=new bt,h=null,v=null,w=new Wa;w.viewport=new Nt;let L=new Wa;L.viewport=new Nt;let P=[w,L],O=new Rf,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let $=E[ae];return $===void 0&&($=new jo,E[ae]=$),$.getTargetRaySpace()},this.getControllerGrip=function(ae){let $=E[ae];return $===void 0&&($=new jo,E[ae]=$),$.getGripSpace()},this.getHand=function(ae){let $=E[ae];return $===void 0&&($=new jo,E[ae]=$),$.getHandSpace()};function X(ae){let $=S.indexOf(ae.inputSource);if($===-1)return;let Ee=E[$];Ee!==void 0&&(Ee.update(ae.inputSource,ae.frame,o||n),Ee.dispatchEvent({type:ae.type,data:ae.inputSource}))}function ne(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",ne),r.removeEventListener("inputsourceschange",K);for(let ae=0;ae<E.length;ae++){let $=S[ae];$!==null&&(S[ae]=null,E[ae].disconnect($))}U=null,G=null,A.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,y=null,Ae.stop(),a.isPresenting=!1,e.setPixelRatio(h),e.setSize(x.width,x.height,!1),v!==null){let ae=v.camera;ae.fov=v.fov,ae.zoom=v.zoom,ae.updateProjectionMatrix(),v=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){i=ae,a.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){s=ae,a.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||n},this.setReferenceSpace=function(ae){o=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",ne),r.addEventListener("inputsourceschange",K),f.xrCompatible!==!0&&await t.makeXRCompatible(),h=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Ee=null,_e=null;f.depth&&(_e=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=f.stencil?Ar:Nr,Ee=f.stencil?$i:mr);let ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ka(d.textureWidth,d.textureHeight,{format:Ea,type:Da,depthTexture:new tn(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ka(p.framebufferWidth,p.framebufferHeight,{format:Ea,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),o=null,n=await r.requestReferenceSpace(s),Ae.setContext(r),Ae.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function K(ae){for(let $=0;$<ae.removed.length;$++){let Ee=ae.removed[$],_e=S.indexOf(Ee);_e>=0&&(S[_e]=null,E[_e].disconnect(Ee))}for(let $=0;$<ae.added.length;$++){let Ee=ae.added[$],_e=S.indexOf(Ee);if(_e===-1){for(let xe=0;xe<E.length;xe++)if(xe>=S.length){S.push(Ee),_e=xe;break}else if(S[xe]===null){S[xe]=Ee,_e=xe;break}if(_e===-1)break}let ze=E[_e];ze&&ze.connect(Ee)}}function le(ae,$){$===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices($.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let $=ae.near,Ee=ae.far;A.texture!==null&&(A.depthNear>0&&($=A.depthNear),A.depthFar>0&&(Ee=A.depthFar)),O.near=L.near=w.near=$,O.far=L.far=w.far=Ee,(U!==O.near||G!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,G=O.far),O.layers.mask=ae.layers.mask|6,w.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let _e=ae.parent,ze=O.cameras;le(O,_e);for(let xe=0;xe<ze.length;xe++)le(ze[xe],_e);O.projectionMatrix.copy(w.projectionMatrix),O.projectionMatrixInverse.copy(w.projectionMatrixInverse),v===null&&ae.isPerspectiveCamera&&(v={camera:ae,fov:ae.fov,zoom:ae.zoom}),z(ae,O,_e)};function z(ae,$,Ee){Ee===null?ae.matrix.copy($.matrixWorld):(ae.matrix.copy(Ee.matrixWorld),ae.matrix.invert(),ae.matrix.multiply($.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy($.projectionMatrix),ae.projectionMatrixInverse.copy($.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Zl*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(O)},this.getCameraTexture=function(ae){return g[ae]};let J=null;function be(ae,$){if(c=$.getViewerPose(o||n),m=$,c!==null){let Ee=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let _e=!1;Ee.length!==O.cameras.length&&(O.cameras.length=0,_e=!0);for(let xe=0;xe<Ee.length;xe++){let ke=Ee[xe],Xe=null;if(p!==null)Xe=p.getViewport(ke);else{let Rt=u.getViewSubImage(d,ke);Xe=Rt.viewport,xe===0&&(e.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(y))}let Be=P[xe];Be===void 0&&(Be=new Wa,Be.layers.enable(xe),Be.viewport=new Nt,P[xe]=Be),Be.matrix.fromArray(ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),xe===0&&(O.matrix.copy(Be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_e===!0&&O.cameras.push(Be)}let ze=r.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=a.getBinding();let xe=u.getDepthInformation(Ee[0]);xe&&xe.isValid&&xe.texture&&A.init(xe,r.renderState)}if(ze&&ze.includes("camera-access")&&_){e.state.unbindTexture(),u=a.getBinding();for(let xe=0;xe<Ee.length;xe++){let ke=Ee[xe].camera;if(ke){let Xe=g[ke];Xe||(Xe=new rd,g[ke]=Xe);let Be=u.getCameraImage(ke);Xe.sourceTexture=Be}}}}for(let Ee=0;Ee<E.length;Ee++){let _e=S[Ee],ze=E[Ee];_e!==null&&ze!==void 0&&ze.update(_e,$,o||n)}J&&J(ae,$),$.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:$}),m=null}let Ae=new ud;Ae.setAnimationLoop(be),this.setAnimationLoop=function(ae){J=ae},this.dispose=function(){}}},Ub=new Dt,yd=new gt;yd.set(-1,0,0,0,1,0,0,0,1);function Fb(e,t){function a(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function r(g,f){f.color.getRGB(g.fogColor.value,od(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,b,y,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(g,f):f.isMeshLambertMaterial?(n(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(g,f),d(g,f)):f.isMeshPhongMaterial?(n(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,E)):f.isMeshMatcapMaterial?(n(g,f),_(g,f)):f.isMeshDepthMaterial?n(g,f):f.isMeshDistanceMaterial?(n(g,f),A(g,f)):f.isMeshNormalMaterial?n(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&l(g,f)):f.isPointsMaterial?o(g,f,b,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,a(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pa&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,a(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pa&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,a(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,a(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,a(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),y=b.envMap,E=b.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(E)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(yd),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,a(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,a(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform))}function l(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function o(g,f,b,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=y*.5,f.map&&(g.map.value=f.map,a(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,a(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,a(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,a(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,a(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,b){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,a(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,a(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,a(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,a(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,a(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,a(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pa&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,a(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,a(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,a(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,a(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,a(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,a(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,a(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function A(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ib(e,t,a,r){let i={},n={};function s(b,y){let E=y.program;r.uniformBlockBinding(b,E,i[b.id])}function l(b,y){let E=i[b.id];E===void 0&&(_(b),E=o(b),i[b.id]=E,b.addEventListener("dispose",g));let S=y.program;r.updateUBOMapping(b,S);let x=t.render.frame;n[b.id]!==x&&(c(b),n[b.id]=x)}function o(b){let y=e.createBuffer(),E=b.__size,S=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,E,S),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(b){let y=i[b.id],E=b.uniforms,S=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let x=0,h=E.length;x<h;x++){let v=E[x];if(Array.isArray(v))for(let w=0,L=v.length;w<L;w++)u(v[w],x,w,S);else u(v,x,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(b,y,E,S){if(p(b,y,E,S)===!0){let x=b.__offset,h=b.value;if(Array.isArray(h)){let v=0;for(let w=0;w<h.length;w++){let L=h[w],P=A(L,!0);d(L,b.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(h,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,x,b.__data)}}function d(b,y,E){typeof b=="number"||typeof b=="boolean"?y[E]=b:b.isMatrix3?(y[E]=b.elements[0],y[E+1]=b.elements[1],y[E+2]=b.elements[2],y[E+3]=0,y[E+4]=b.elements[3],y[E+5]=b.elements[4],y[E+6]=b.elements[5],y[E+7]=0,y[E+8]=b.elements[6],y[E+9]=b.elements[7],y[E+10]=b.elements[8],y[E+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-E),E):b.toArray(y,E)}function p(b,y,E,S){let x=b.value,h=y+"_"+E;if(Array.isArray(x)){S[h]===void 0&&(S[h]=[]);let v=S[h],w=!1;for(let L=0;L<x.length;L++)m(x[L],v,L)===!0&&(w=!0);return w}return m(x,S,h)}function m(b,y,E){if(y[E]===void 0)return typeof b=="number"||typeof b=="boolean"?y[E]=b:ArrayBuffer.isView(b)?y[E]=b.slice():y[E]=b.clone(),!0;{let S=y[E];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return y[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function _(b){let y=b.uniforms,E=0,S=16;for(let h=0,v=y.length;h<v;h++){let w=Array.isArray(y[h])?y[h]:[y[h]];for(let L=0,P=w.length;L<P;L++){let O=w[L],U=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(y[h])||Array.isArray(O.value),X=E;for(let K=0,le=U.length;K<le;K++){let z=U[K],J=A(z,G),be=E%S,Ae=be%J.boundary,ae=be+Ae;E+=Ae,ae!==0&&S-ae<J.storage&&(E+=S-ae),K===0&&(X=E),E+=J.storage}let ne=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ne((E-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let x=E%S;return x>0&&(E+=S-x),b.__size=E,b.__cache={},this}function A(b,y){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(b){let y=b.target;y.removeEventListener("dispose",g),e.deleteBuffer(i[y.id]),delete i[y.id],delete n[y.id]}function f(){for(let b in i)e.deleteBuffer(i[b]);i={},n={}}return{bind:s,update:l,dispose:f}}var Ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;function zb(){return cr===null&&(cr=new kn(Ob,16,16,bi,Ua),cr.name="DFG_LUT",cr.minFilter=ia,cr.magFilter=ia,cr.wrapS=Qa,cr.wrapT=Qa,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var Bb=class{constructor(e={}){let{canvas:t=Np(),context:a=null,depth:r=!0,stencil:i=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Da}=e;this.isWebGLRenderer=!0;let m;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=a.getContextAttributes().alpha}else m=n;let _=p,A=new Set([nc,ic,rc]),g=new Set([Da,mr,Fn,$i,tc,ac]),f=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],h=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,P=null,O=null,U=null,G=null;this._outputColorSpace=Ha;let X=0,ne=0,K=null,le=-1,z=null,J=new Nt,be=new Nt,Ae=null,ae=new Bt(0),$=0,Ee=t.width,_e=t.height,ze=1,xe=null,ke=null,Xe=new Nt(0,0,Ee,_e),Be=new Nt(0,0,Ee,_e),Rt=!1,Ut=new Ks,kt=new of,Ft=!1,ue=!1,de=new Dt,Le=new q,De=new Nt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function ft(){return K===null?ze:1}let I=a;function ht(R,k){return t.getContext(R,k)}let rt,wt,we,xt,Ne,Ge,Ct,N,T,W,he,ie,Me,ye,B,ce,Se,Ve,C,H,V,Y,se;try{let R={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),I===null){let k="webgl2";if(I=ht(k,R),I===null)throw ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(R){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ct("WebGLRenderer: "+R.message),R}function oe(){rt=new V0(I),rt.init(),V=new Cb(I,rt),wt=new L0(I,rt,e,V),we=new Ab(I,rt),wt.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),O=I.createFramebuffer(),U=I.createFramebuffer(),G=I.createFramebuffer(),xt=new j0(I),Ne=new pb,Ge=new Rb(I,rt,we,Ne,wt,V,xt),Ct=new G0(w),N=new Hf(I),Y=new C0(I,N),T=new H0(I,N,xt,Y),W=new X0(I,T,N,Y,xt),Ve=new q0(I,wt,Ge),B=new N0(Ne),he=new db(w,Ct,rt,wt,Y,B),ie=new Fb(w,Ne),Me=new mb,ye=new Mb(rt),Se=new R0(w,Ct,we,W,m,l),ce=new Tb(w,W,wt),se=new Ib(I,xt,wt,we),C=new P0(I,rt,xt),H=new W0(I,rt,xt),xt.programs=he.programs,w.capabilities=wt,w.extensions=rt,w.properties=Ne,w.renderLists=Me,w.shadowMap=ce,w.state=we,w.info=xt}_!==Da&&(v=new Y0(_,t.width,t.height,s,r,i));let ee=new Db(w,I);this.xr=ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ze},this.setPixelRatio=function(R){R===void 0||R===ze||(ze=R,this.setSize(Ee,_e,!1))},this.getSize=function(R){return R.set(Ee,_e)},this.setSize=function(R,k,re=!0){if(ee.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=R,_e=k,t.width=Math.floor(R*ze),t.height=Math.floor(k*ze),re===!0&&(t.style.width=R+"px",t.style.height=k+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(Ee*ze,_e*ze).floor()},this.setDrawingBufferSize=function(R,k,re){Ee=R,_e=k,ze=re,t.width=Math.floor(R*re),t.height=Math.floor(k*re),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(_===Da){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(Xe)},this.setViewport=function(R,k,re,Z){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,k,re,Z),we.viewport(J.copy(Xe).multiplyScalar(ft()).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,k,re,Z){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,k,re,Z),we.scissor(be.copy(Be).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(R){we.setScissorTest(Rt=R)},this.setOpaqueSort=function(R){xe=R},this.setTransparentSort=function(R){ke=R},this.getClearColor=function(R){return R.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,re=!0){let Z=0;if(R){let Q=!1;if(K!==null){let Re=K.texture.format;Q=A.has(Re)}if(Q){let Re=K.texture.type,Oe=g.has(Re),Te=Se.getClearColor(),je=Se.getClearAlpha(),Ze=Te.r,tt=Te.g,Mt=Te.b;Oe?(f[0]=Ze,f[1]=tt,f[2]=Mt,f[3]=je,I.clearBufferuiv(I.COLOR,0,f)):(b[0]=Ze,b[1]=tt,b[2]=Mt,b[3]=je,I.clearBufferiv(I.COLOR,0,b))}else Z|=I.COLOR_BUFFER_BIT}k&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),v!==null&&v.dispose(),Se.dispose(),Me.dispose(),ye.dispose(),Ge.dispose(),Ne.dispose(),Ct.dispose(),W.dispose(),T.dispose(),Y.dispose(),se.dispose(),he.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",st),ee.removeEventListener("sessionend",Ht),Pt.stop()};function pe(R){R.preventDefault(),Xs("WebGLRenderer: Context Lost."),L=!0}function We(){Xs("WebGLRenderer: Context Restored."),L=!1;let R=xt.autoReset,k=ce.enabled,re=ce.autoUpdate,Z=ce.needsUpdate,Q=ce.type;oe(),xt.autoReset=R,ce.enabled=k,ce.autoUpdate=re,ce.needsUpdate=Z,ce.type=Q}function Ce(R){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function fe(R){let k=R.target;k.removeEventListener("dispose",fe),Ye(k)}function Ye(R){$e(R),Ne.remove(R)}function $e(R){let k=Ne.get(R).programs;k!==void 0&&(k.forEach(function(re){he.releaseProgram(re)}),(R.isShaderMaterial||R.isNodeMaterial)&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,re,Z,Q,Re){k===null&&(k=qe);let Oe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=vr(R,k,re,Z,Q);we.setMaterial(Z,Oe);let je=re.index,Ze=1;if(Z.wireframe===!0){if(je=T.getWireframeAttribute(re),je===void 0)return;Ze=2}let tt=re.drawRange,Mt=re.attributes.position,Ke=tt.start*Ze,dt=(tt.start+tt.count)*Ze;Re!==null&&(Ke=Math.max(Ke,Re.start*Ze),dt=Math.min(dt,(Re.start+Re.count)*Ze)),je!==null?(Ke=Math.max(Ke,0),dt=Math.min(dt,je.count)):Mt!=null&&(Ke=Math.max(Ke,0),dt=Math.min(dt,Mt.count));let ot=dt-Ke;if(ot<0||ot===1/0)return;Y.setup(Q,Z,Te,re,je);let it,et=C;if(je!==null&&(it=N.get(je),et=H,et.setIndex(it)),Q.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*ft()),et.setMode(I.LINES)):et.setMode(I.TRIANGLES);else if(Q.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),we.setLineWidth(Yt*ft()),Q.isLineSegments?et.setMode(I.LINES):Q.isLineLoop?et.setMode(I.LINE_LOOP):et.setMode(I.LINE_STRIP)}else Q.isPoints?et.setMode(I.POINTS):Q.isSprite&&et.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Yt=Q._multiDrawStarts,Qe=Q._multiDrawCounts,pa=Q._multiDrawCount,ea=je?N.get(je).bytesPerElement:1,ar=Ne.get(Z).currentProgram.getUniforms();for(let fa=0;fa<pa;fa++)ar.setValue(I,"_gl_DrawID",fa),et.render(Yt[fa]/ea,Qe[fa])}else if(Q.isInstancedMesh)et.renderInstances(Ke,ot,Q.count);else if(re.isInstancedBufferGeometry){let Yt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Qe=Math.min(re.instanceCount,Yt);et.renderInstances(Ke,ot,Qe)}else et.render(Ke,ot)};function Ot(R,k,re,Z){P!==null&&R.isNodeMaterial&&P.setObject(Z,R),Ft===!0&&B.setState(R,re,!1),R.transparent===!0&&R.side===ha&&R.forceSinglePass===!1?(R.side=Pa,R.needsUpdate=!0,$t(R,k,Z),R.side=Lr,R.needsUpdate=!0,$t(R,k,Z),R.side=ha):$t(R,k,Z)}this.compile=function(R,k,re=null){re===null&&(re=R),P!==null&&P.renderStart(R,k,re),S=ye.get(re),S.init(k),h.push(S),re.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),R!==re&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ue=this.localClippingEnabled,Ft=B.init(this.clippingPlanes,ue),Ft===!0&&B.setGlobalState(this.clippingPlanes,k),P!==null&&ce.render(S.state.shadowsArray,re,k);let Z=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Re=Q.material;if(Re)if(Array.isArray(Re))for(let Oe=0;Oe<Re.length;Oe++){let Te=Re[Oe];Ot(Te,re,k,Q),Z.add(Te)}else Ot(Re,re,k,Q),Z.add(Re)}),S=h.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(R,k,re=null){let Z=this.compile(R,k,re);return new Promise(Q=>{function Re(){if(Z.forEach(function(Oe){let Te=Ne.get(Oe).currentProgram;(Te===void 0||Te.isReady())&&Z.delete(Oe)}),Z.size===0){Q(R);return}setTimeout(Re,10)}rt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let zt=null;function mt(R){zt&&zt(R)}function st(){Pt.stop()}function Ht(){Pt.start()}let Pt=new ud;Pt.setAnimationLoop(mt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(R){zt=R,ee.setAnimationLoop(R),R===null?Pt.stop():Pt.start()},ee.addEventListener("sessionstart",st),ee.addEventListener("sessionend",Ht),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(R,k);let re=ee.enabled===!0&&ee.isPresenting===!0,Z=v!==null&&(K===null||re)&&v.begin(w,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(k),k=ee.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,k,K),S=ye.get(R,h.length),S.init(k),S.state.textureUnits=Ge.getTextureUnits(),h.push(S),de.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?kt.setFromArrayCamera(k):Ut.setFromProjectionMatrix(de,$a,k.reversedDepth),ue=this.localClippingEnabled,Ft=B.init(this.clippingPlanes,ue),E=Me.get(R,x.length),E.init(),x.push(E),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let Re=w.xr.getDepthSensingMesh();Re!==null&&oa(Re,k,-1/0,w.sortObjects)}oa(R,k,0,w.sortObjects),E.finish(),P!==null&&P.updateLights(S.state.lightsArray),w.sortObjects===!0&&E.sort(xe,ke),Je=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Je&&Se.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&B.beginShadows();let Q=S.state.shadowsArray;if(ce.render(Q,R,k),Ft===!0&&B.endShadows(),(Z&&v.hasRenderPass())===!1){let Re=E.opaque,Oe=E.transmissive;if(S.setupLights(),k.isArrayCamera){let Te=k.cameras;if(Oe.length>0)for(let je=0,Ze=Te.length;je<Ze;je++){let tt=Te[je];xa(Re,Oe,R,tt)}Je&&Se.render(R);for(let je=0,Ze=Te.length;je<Ze;je++){let tt=Te[je];Qt(E,R,tt,tt.viewport)}}else Oe.length>0&&xa(Re,Oe,R,k),Je&&Se.render(R),Qt(E,R,k)}K!==null&&ne===0&&(Ge.updateMultisampleRenderTarget(K),Ge.updateRenderTargetMipmap(K)),Z&&v.end(w),R.isScene===!0&&R.onAfterRender(w,R,k),Y.resetDefaultState(),le=-1,z=null,h.pop(),h.length>0?(S=h[h.length-1],Ge.setTextureUnits(S.state.textureUnits),Ft===!0&&B.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,P!==null&&P.renderEnd()};function oa(R,k,re,Z){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Re=k.isArrayCamera?kt:Ut;if(!R.frustumCulled||R.intersectsFrustum(Re)){Z&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let Oe=W.update(R),Te=R.material;Te.visible&&E.push(R,Oe,Te,re,De.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Re=k.isArrayCamera?kt:Ut;if(!R.frustumCulled||R.intersectsFrustum(Re)){let Oe=W.update(R),Te=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),De.copy(Oe.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Te)){let je=Oe.groups;for(let Ze=0,tt=je.length;Ze<tt;Ze++){let Mt=je[Ze],Ke=Te[Mt.materialIndex];Ke&&Ke.visible&&E.push(R,Oe,Ke,re,De.z,Mt,k)}}else Te.visible&&E.push(R,Oe,Te,re,De.z,null,k)}}}let Q=R.children;for(let Re=0,Oe=Q.length;Re<Oe;Re++)oa(Q[Re],k,re,Z)}function Qt(R,k,re,Z){let{opaque:Q,transmissive:Re,transparent:Oe}=R;S.setupLightsView(re),Ft===!0&&B.setGlobalState(w.clippingPlanes,re),Z&&we.viewport(J.copy(Z)),Q.length>0&&Ma(Q,k,re),Re.length>0&&Ma(Re,k,re),Oe.length>0&&Ma(Oe,k,re),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function xa(R,k,re,Z){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Mt=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new ka(1,1,{generateMipmaps:!0,type:Mt?Ua:Da,minFilter:fr,samples:Math.max(4,wt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Q=S.state.transmissionRenderTarget[Z.id],Re=Z.viewport||J;Q.setSize(Re.z*w.transmissionResolutionScale,Re.w*w.transmissionResolutionScale);let Oe=w.getRenderTarget(),Te=w.getActiveCubeFace(),je=w.getActiveMipmapLevel();w.setRenderTarget(Q),w.getClearColor(ae),$=w.getClearAlpha(),$<1&&w.setClearColor(16777215,.5),w.clear(),Je&&Se.render(re);let Ze=w.toneMapping;w.toneMapping=pr;let tt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Ft===!0&&B.setGlobalState(w.clippingPlanes,Z),Ma(R,re,Z),Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Ke=0,dt=k.length;Ke<dt;Ke++){let ot=k[Ke],{object:it,geometry:et,material:Yt,group:Qe}=ot;if(Yt.side===ha&&it.layers.test(Z.layers)){let pa=Yt.side;Yt.side=Pa,Yt.needsUpdate=!0,jt(it,re,Z,et,Yt,Qe),Yt.side=pa,Yt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q))}w.setRenderTarget(Oe,Te,je),w.setClearColor(ae,$),tt!==void 0&&(Z.viewport=tt),w.toneMapping=Ze}function Ma(R,k,re){let Z=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Re=R.length;Q<Re;Q++){let Oe=R[Q],{object:Te,geometry:je,group:Ze}=Oe,tt=Oe.material;tt.allowOverride===!0&&Z!==null&&(tt=Z),Te.layers.test(re.layers)&&jt(Te,k,re,je,tt,Ze)}}function jt(R,k,re,Z,Q,Re){P!==null&&Q.isNodeMaterial&&P.setObject(R,Q),R.onBeforeRender(w,k,re,Z,Q,Re),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(w,k,re,Z,R,Re),Q.transparent===!0&&Q.side===ha&&Q.forceSinglePass===!1?(Q.side=Pa,Q.needsUpdate=!0,w.renderBufferDirect(re,k,Z,Q,R,Re),Q.side=Lr,Q.needsUpdate=!0,w.renderBufferDirect(re,k,Z,Q,R,Re),Q.side=ha):w.renderBufferDirect(re,k,Z,Q,R,Re),R.onAfterRender(w,k,re,Z,Q,Re)}function da(R){let k=0;for(let re of R)re.texture!==null&&k++;return k}function $t(R,k,re){k.isScene!==!0&&(k=qe);let Z=Ne.get(R),Q=S.state.lights,Re=S.state.shadowsArray,Oe=Q.state.version,Te=he.getParameters(R,Q.state,Re,k,re,S.state.lightProbeGridArray),je=he.getProgramCacheKey(Te),Ze=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=Ct.get(R.envMap||Z.environment,tt),Z.envMapRotation=Z.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",fe),Ze=new Map,Z.programs=Ze,Z.programVariants=new Map);let Mt=Ze.get(je);if(Mt!==void 0){if(Z.currentProgram===Mt&&Z.lightsStateVersion===Oe)return Na(R,Te),Mt}else Te.uniforms=he.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,re,Te),R.onBeforeCompile(Te,w),Mt=he.acquireProgram(Te,je),Ze.set(je,Mt),Z.uniforms=Te.uniforms;let Ke=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=B.uniform),Na(R,Te),Z.needsLights=Wn(R),Z.lightsStateVersion=Oe,Z.needsLights&&(Ke.ambientLightColor.value=Q.state.ambient,Ke.sunLights.value=Q.state.sun,Ke.sunLightShadows.value=Q.state.sunShadow,Ke.directionalLights.value=Q.state.directional,Ke.directionalLightShadows.value=Q.state.directionalShadow,Ke.spotLights.value=Q.state.spot,Ke.spotLightShadows.value=Q.state.spotShadow,Ke.rectAreaLights.value=Q.state.rectArea,Ke.ltc_1.value=Q.state.rectAreaLTC1,Ke.ltc_2.value=Q.state.rectAreaLTC2,Ke.pointLights.value=Q.state.point,Ke.pointLightShadows.value=Q.state.pointShadow,Ke.hemisphereLights.value=Q.state.hemi,Ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ke.sunShadowCascade.value=Q.state.sunShadowCascade,Ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ke.spotLightMatrix.value=Q.state.spotLightMatrix,Ke.spotLightMap.value=Q.state.spotLightMap,Ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=da(S.state.lightProbeGridArray),Z.currentProgram=Mt,Z.uniformsList=null,Mt}function La(R,k,re,Z,Q){let Re=Ne.get(R),Oe=Re.currentProgram.id+","+Z+","+Q,Te=Re.programVariants.get(Oe);return Te===void 0?(Te=$t(R,k,re),Re.programVariants.set(Oe,Te)):(Re.currentProgram=Te,Re.uniformsList=null,Re.outputColorSpace=Z,Re.toneMapping=Q),Te}function la(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=ks.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Na(R,k){let re=Ne.get(R);re.outputColorSpace=k.outputColorSpace,re.batching=k.batching,re.batchingColor=k.batchingColor,re.instancing=k.instancing,re.instancingColor=k.instancingColor,re.instancingMorph=k.instancingMorph,re.skinning=k.skinning,re.morphTargets=k.morphTargets,re.morphNormals=k.morphNormals,re.morphColors=k.morphColors,re.morphTargetsCount=k.morphTargetsCount,re.numClippingPlanes=k.numClippingPlanes,re.numIntersection=k.numClipIntersection,re.vertexAlphas=k.vertexAlphas,re.vertexTangents=k.vertexTangents,re.toneMapping=k.toneMapping}function vr(R,k,re,Z,Q){k.isScene!==!0&&(k=qe),Ge.resetTextureUnits();let Re=k.fog,Oe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Te=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Lt.workingColorSpace,je=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ze=Ct.get(Z.envMap||Oe,je),tt=Z.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Mt=!!re.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ke=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,ot=!!re.morphAttributes.color,it=pr;Z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(it=w.toneMapping);let et=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Yt=et!==void 0?et.length:0,Qe=Ne.get(Z),pa=S.state.lights;if(Ft===!0&&(ue===!0||R!==z)){let _t=R===z&&Z.id===le;B.setState(Z,R,_t)}let ea=!1,ar=!1;Z.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==pa.state.version||Q.isBatchedMesh&&Qe.batching===!1||!Q.isBatchedMesh&&Qe.batching===!0||Q.isBatchedMesh&&Qe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Qe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Qe.instancing===!1||!Q.isInstancedMesh&&Qe.instancing===!0||Q.isSkinnedMesh&&Qe.skinning===!1||!Q.isSkinnedMesh&&Qe.skinning===!0||Q.isInstancedMesh&&Qe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Qe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Qe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Qe.instancingMorph===!1&&Q.morphTexture!==null||Qe.envMap!==Ze||Z.fog===!0&&Qe.fog!==Re||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==B.numPlanes||Qe.numIntersection!==B.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==Mt||Qe.morphTargets!==Ke||Qe.morphNormals!==dt||Qe.morphColors!==ot||Qe.morphTargetsCount!==Yt||Qe.numLightProbeGrids!==da(S.state.lightProbeGridArray)?ea=!0:(Qe.outputColorSpace!==Te||Qe.toneMapping!==it)&&(ar=!0):(ea=!0,Qe.__version=Z.version);let fa=Qe.currentProgram;(ea===!0||ar===!0)&&(fa=ar===!0?La(Z,k,Q,Te,it):$t(Z,k,Q),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,fa,Qe));let Fr=!1,rr=!1,nt=!1,pt=fa.getUniforms(),Wt=Qe.uniforms;if(we.useProgram(fa.program)&&(Fr=!0,rr=!0,nt=!0),Z.id!==le&&(le=Z.id,rr=!0),Fr||z!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pt.setValue(I,"projectionMatrix",R.projectionMatrix),pt.setValue(I,"viewMatrix",R.matrixWorldInverse);let _t=pt.map.cameraPosition;_t!==void 0&&_t.setValue(I,Le.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&pt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,rr=!0,nt=!0)}if(Qe.needsLights&&(pa.state.sunShadowMap.length>0&&pt.setValue(I,"sunShadowMap",pa.state.sunShadowMap,Ge),pa.state.directionalShadowMap.length>0&&pt.setValue(I,"directionalShadowMap",pa.state.directionalShadowMap,Ge),pa.state.spotShadowMap.length>0&&pt.setValue(I,"spotShadowMap",pa.state.spotShadowMap,Ge),pa.state.pointShadowMap.length>0&&pt.setValue(I,"pointShadowMap",pa.state.pointShadowMap,Ge)),Q.isSkinnedMesh){pt.setOptional(I,Q,"bindMatrix"),pt.setOptional(I,Q,"bindMatrixInverse");let _t=Q.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),pt.setValue(I,"boneTexture",_t.boneTexture,Ge))}Q.isBatchedMesh&&(pt.setOptional(I,Q,"batchingTexture"),pt.setValue(I,"batchingTexture",Q._matricesTexture,Ge),pt.setOptional(I,Q,"batchingIdTexture"),pt.setValue(I,"batchingIdTexture",Q._indirectTexture,Ge),pt.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&pt.setValue(I,"batchingColorTexture",Q._colorsTexture,Ge));let qt=re.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&Ve.update(Q,re,fa),(rr||Qe.receiveShadow!==Q.receiveShadow)&&(Qe.receiveShadow=Q.receiveShadow,pt.setValue(I,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(Wt.envMapIntensity.value=k.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=zb()),rr){if(pt.setValue(I,"toneMappingExposure",w.toneMappingExposure),Qe.needsLights&&Ur(Wt,nt),Re&&Z.fog===!0&&ie.refreshFogUniforms(Wt,Re),ie.refreshMaterialUniforms(Wt,Z,ze,_e,S.state.transmissionRenderTarget[R.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let _t=y,Kt=0;for(let ba of S.state.lightProbeGridArray)ba.texture!==null&&(_t.textures[Kt]=ba.texture,_t.min[Kt]=ba.boundingBox.min,_t.max[Kt]=ba.boundingBox.max,_t.resolution[Kt]=ba.resolution,_t.intensity[Kt]=ba.intensity,Kt++);for(let ba in _t)_t[ba].length=Kt;Wt.probesSH.value=_t.textures,Wt.probesMin.value=_t.min,Wt.probesMax.value=_t.max,Wt.probesResolution.value=_t.resolution,Wt.probesIntensity.value=_t.intensity}ks.upload(I,la(Qe),Wt,Ge)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ks.upload(I,la(Qe),Wt,Ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pt.setValue(I,"center",Q.center),pt.setValue(I,"modelViewMatrix",Q.modelViewMatrix),pt.setValue(I,"normalMatrix",Q.normalMatrix),pt.setValue(I,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let _t=Z.uniformsGroups;for(let Kt=0,ba=_t.length;Kt<ba;Kt++){let Zr=_t[Kt];se.update(Zr,fa),se.bind(Zr,fa)}}return fa}function Ur(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Wn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,k,re){let Z=Ne.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ne.get(R.texture).__webglTexture=k,Ne.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:re,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let re=Ne.get(R);re.__webglFramebuffer=k,re.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,re=0){K=R,X=k,ne=re;let Z=null,Q=!1,Re=!1;if(R){let Oe=Ne.get(R);if(Oe.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(I.FRAMEBUFFER,Oe.__webglFramebuffer),J.copy(R.viewport),be.copy(R.scissor),Ae=R.scissorTest,we.viewport(J),we.scissor(be),we.setScissorTest(Ae),le=-1;return}else if(Oe.__webglFramebuffer===void 0)Ge.setupRenderTarget(R);else if(Oe.__hasExternalTextures)Ge.rebindTextures(R,Ne.get(R.texture).__webglTexture,Ne.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(Oe.__boundDepthTexture!==Ze){if(Ze!==null&&Ne.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Re=!0);let je=Ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[k])?Z=je[k][re]:Z=je[k],Q=!0):R.samples>0&&Ge.useMultisampledRTT(R)===!1?Z=Ne.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[re]:Z=je,J.copy(R.viewport),be.copy(R.scissor),Ae=R.scissorTest}else J.copy(Xe).multiplyScalar(ze).round(),be.copy(Be).multiplyScalar(ze).round(),Ae=Rt;if(re!==0&&(Z=O),we.bindFramebuffer(I.FRAMEBUFFER,Z)&&we.drawBuffers(R,Z),we.viewport(J),we.scissor(be),we.setScissorTest(Ae),Q){let Oe=Ne.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Oe.__webglTexture,re)}else if(Re){let Oe=k;for(let Te=0;Te<R.textures.length;Te++){let je=Ne.get(R.textures[Te]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Te,je.__webglTexture,re,Oe)}}else if(R!==null&&re!==0){let Oe=Ne.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,re)}le=-1};function on(R){let k=Ne.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=wt.textureFormatReadable(R.format),k.__typeReadable=wt.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,re,Z,Q,Re,Oe,Te=0){if(!(R&&R.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(je=je[Oe]),Array.isArray(je)&&(je=je[0]),je){let Ze=we.getBoundFramebuffer(I.READ_FRAMEBUFFER);we.bindFramebuffer(I.READ_FRAMEBUFFER,je);try{let tt=R.textures[Te],Mt=tt.format,Ke=tt.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te);let dt=on(tt);if(dt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-Z&&re>=0&&re<=R.height-Q&&I.readPixels(k,re,Z,Q,V.convert(Mt),V.convert(Ke),Re)}finally{we.bindFramebuffer(I.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,k,re,Z,Q,Re,Oe,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(je=je[Oe]),Array.isArray(je)&&(je=je[0]),je)if(k>=0&&k<=R.width-Z&&re>=0&&re<=R.height-Q){let Ze=we.getBoundFramebuffer(I.READ_FRAMEBUFFER);we.bindFramebuffer(I.READ_FRAMEBUFFER,je);let tt=R.textures[Te],Mt=tt.format,Ke=tt.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te);let dt=on(tt);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.bufferData(I.PIXEL_PACK_BUFFER,Re.byteLength,I.STREAM_READ),I.readPixels(k,re,Z,Q,V.convert(Mt),V.convert(Ke),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(I.READ_FRAMEBUFFER,Ze);let it=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Dp(I,it,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Re),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ot),I.deleteSync(it),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,re=0){let Z=Math.pow(2,-re),Q=Math.floor(R.image.width*Z),Re=Math.floor(R.image.height*Z),Oe=k!==null?k.x:0,Te=k!==null?k.y:0;Ge.setTexture2D(R,0),we.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,Oe,Te,Q,Re),we.unbindTexture()},this.copyTextureToTexture=function(R,k,re=null,Z=null,Q=0,Re=0){let Oe,Te,je,Ze,tt,Mt,Ke,dt,ot,it=R.isCompressedTexture?R.mipmaps[Re]:R.image;if(re!==null)Oe=re.max.x-re.min.x,Te=re.max.y-re.min.y,je=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,tt=re.min.y,Mt=re.isBox3?re.min.z:0;else{let pt=Math.pow(2,-Q);Oe=Math.floor(R.width*pt),Te=Math.floor(R.height*pt),R.isDataArrayTexture?je=it.depth:R.isData3DTexture?je=Math.floor(it.depth*pt):je=1,Ze=0,tt=0,Mt=0}Z!==null?(Ke=Z.x,dt=Z.y,ot=Z.z):(Ke=0,dt=0,ot=0);let et=V.convert(k.format),Yt=V.convert(k.type),Qe;k.isData3DTexture?(Ge.setTexture3D(k,0),Qe=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),Qe=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),Qe=I.TEXTURE_2D),we.activeTexture(I.TEXTURE0),we.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),we.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),we.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let pa=we.getParameter(I.UNPACK_ROW_LENGTH),ea=we.getParameter(I.UNPACK_IMAGE_HEIGHT),ar=we.getParameter(I.UNPACK_SKIP_PIXELS),fa=we.getParameter(I.UNPACK_SKIP_ROWS),Fr=we.getParameter(I.UNPACK_SKIP_IMAGES);we.pixelStorei(I.UNPACK_ROW_LENGTH,it.width),we.pixelStorei(I.UNPACK_IMAGE_HEIGHT,it.height),we.pixelStorei(I.UNPACK_SKIP_PIXELS,Ze),we.pixelStorei(I.UNPACK_SKIP_ROWS,tt),we.pixelStorei(I.UNPACK_SKIP_IMAGES,Mt);let rr=R.isDataArrayTexture||R.isData3DTexture,nt=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let pt=Ne.get(R),Wt=Ne.get(k),qt=Ne.get(pt.__renderTarget),_t=Ne.get(Wt.__renderTarget);we.bindFramebuffer(I.READ_FRAMEBUFFER,qt.__webglFramebuffer),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Kt=0;Kt<je;Kt++)rr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.get(R).__webglTexture,Q,Mt+Kt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,Re,ot+Kt)),I.blitFramebuffer(Ze,tt,Ze+Oe,tt+Te,Ke,dt,Ke+Oe,dt+Te,I.DEPTH_BUFFER_BIT,I.NEAREST);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Ne.has(R)){let pt=Ne.get(R),Wt=Ne.get(k);we.bindFramebuffer(I.READ_FRAMEBUFFER,U),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let qt=0;qt<je;qt++)rr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.__webglTexture,Q,Mt+qt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pt.__webglTexture,Q),nt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,Re,ot+qt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,Re),Q!==0?I.blitFramebuffer(Ze,tt,Ze+Oe,tt+Te,Ke,dt,Ke+Oe,dt+Te,I.COLOR_BUFFER_BIT,I.NEAREST):nt?I.copyTexSubImage3D(Qe,Re,Ke,dt,ot+qt,Ze,tt,Oe,Te):I.copyTexSubImage2D(Qe,Re,Ke,dt,Ze,tt,Oe,Te);we.bindFramebuffer(I.READ_FRAMEBUFFER,null),we.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nt?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Qe,Re,Ke,dt,ot,Oe,Te,je,et,Yt,it.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Qe,Re,Ke,dt,ot,it.width,it.height,je,et,it.data):I.texSubImage3D(Qe,Re,Ke,dt,ot,Oe,Te,je,et,Yt,it):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Re,Ke,dt,Oe,Te,et,Yt,it.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Re,Ke,dt,it.width,it.height,et,it.data):I.texSubImage2D(I.TEXTURE_2D,Re,Ke,dt,Oe,Te,et,Yt,it);we.pixelStorei(I.UNPACK_ROW_LENGTH,pa),we.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ea),we.pixelStorei(I.UNPACK_SKIP_PIXELS,ar),we.pixelStorei(I.UNPACK_SKIP_ROWS,fa),we.pixelStorei(I.UNPACK_SKIP_IMAGES,Fr),Re===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(Qe),we.unbindTexture()},this.initRenderTarget=function(R){Ne.get(R).__webglFramebuffer===void 0&&Ge.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ge.setTextureCube(R,0):R.isData3DTexture?Ge.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ge.setTexture2DArray(R,0):Ge.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){X=0,ne=0,K=null,we.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $a}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},Ku=(function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",a=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(a)?l(t):l(e),n,s=WebAssembly.instantiate(i,{}).then(function(f){n=f.instance,n.exports.__wasm_call_ctors()});function l(f){for(var b=new Uint8Array(f.length),y=0;y<f.length;++y){var E=f.charCodeAt(y);b[y]=E>96?E-97:E>64?E-39:E+4}for(var S=0,y=0;y<f.length;++y)b[S++]=b[y]<60?r[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,S)}function o(f,b,y,E,S,x,h){var v=f.exports.sbrk,w=E+3&-4,L=v(w*S),P=v(x.length),O=new Uint8Array(f.exports.memory.buffer);O.set(x,P);var U=b(L,E,S,P,x.length);if(U==0&&h&&h(L,w,S),y.set(O.subarray(L,L+E*S)),v(L-v(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],p=0;function m(f){var b={object:new Worker(f),pending:0,requests:{}};return b.object.onmessage=function(y){var E=y.data;b.pending-=E.count,b.requests[E.id][E.action](E.value),delete b.requests[E.id]},b}function _(f){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),E=URL.createObjectURL(y),S=d.length;S<f;++S)d[S]=m(E);for(var S=f;S<d.length;++S)d[S].object.postMessage({});d.length=f,URL.revokeObjectURL(E)}function A(f,b,y,E,S){for(var x=d[0],h=1;h<d.length;++h)d[h].pending<x.pending&&(x=d[h]);return new Promise(function(v,w){var L=new Uint8Array(y),P=++p;x.pending+=f,x.requests[P]={resolve:v,reject:w},x.object.postMessage({id:P,count:f,size:b,source:L,mode:E,filter:S},[L.buffer])})}function g(f){var b=f.data;self.ready.then(function(y){if(!b.id)return self.close();try{var E=new Uint8Array(b.count*b.size);o(y,y.exports[b.mode],E,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:E},[E.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:s,supported:!0,useWorkers:function(f){_(f)},decodeVertexBuffer:function(f,b,y,E,S){o(n,n.exports.meshopt_decodeVertexBuffer,f,b,y,E,n.exports[c[S]])},decodeIndexBuffer:function(f,b,y,E){o(n,n.exports.meshopt_decodeIndexBuffer,f,b,y,E)},decodeIndexSequence:function(f,b,y,E){o(n,n.exports.meshopt_decodeIndexSequence,f,b,y,E)},decodeGltfBuffer:function(f,b,y,E,S,x){o(n,n.exports[u[S]],f,b,y,E,n.exports[c[x]])},decodeGltfBufferAsync:function(f,b,y,E,S){return d.length>0?A(f,b,y,u[E],c[S]):s.then(function(){var x=new Uint8Array(f*b);return o(n,n.exports[u[E]],x,f,b,y,n.exports[c[S]]),x})}}})(),Yi=Math.PI*2,Et=(e,t,a)=>e<t?t:e>a?a:e,ra=(e,t,a)=>{let r=Et((a-e)/(t-e),0,1);return r*r*(3-2*r)},dr=e=>e*e;function kb(e,t){let{v0:a,n0:r,v:i,tri:n,noise:s}=e,l=a.length/3,[o,c,u]=[t.H,t.F,t.R],d=()=>new Float32Array(l),p={N:l,v0:a,n0:r,v:i,n:e.n,sh:e.sh,tri:n,noise:s,holes:t.holes,u:d(),h:d(),w:d(),nf:d(),head:d(),headK:d(),tabby:d(),ear:d(),band:d(),phase:d(),tail:new Uint8Array(l),door:null},[m]=t.holes,_=m.c,A=[o[0]+c[0]*.03,o[1]+c[1]*.03,o[2]+.012];for(let g=0;g<l;g++){let f=a[3*g],b=a[3*g+1],y=a[3*g+2],E=r[3*g],S=r[3*g+1],x=r[3*g+2],h=f-o[0],v=b-o[1],w=y-o[2],L=h*u[0]+v*u[1],P=h*c[0]+v*c[1],O=E*c[0]+S*c[1],U=Math.abs(L),G=.25*Et(-.03-b,0,.05),X=ra(.168,.192,y+G),ne=s.f38_0[g],K=y<.021&&b>-.045;p.u[g]=L,p.h[g]=w,p.w[g]=P,p.nf[g]=O,p.head[g]=X,p.headK[g]=ra(.168,.18,y+G),p.tail[g]=K?1:0;let le=Math.atan2(y-.035,b+.075),z=S*Math.cos(le)+x*Math.sin(le),J=Math.cos(le*21+ne*1.3)-(.12+.62*Math.pow(Et(1-z,0,2),1.3)),be=ra(-.028,-.05,b)*(y<.15?1:0),Ae=Math.cos(y*Yi/.023+ne*1.5)-.55-.9*Et(-S,0,1);J=J*(1-be)+Ae*be,K&&(J=Math.cos(b*Yi/.03+ne)-.25);let ae=Math.cos(L*Yi/.0145)-(.35+1.2*ra(.03,.012,w)+1*ra(.024,.034,U)),$=Math.cos((w+.35*(U-.03)-.004)*Yi/.0165)-(.45+1.4*ra(.034,.024,U)),Ee=Math.max(w>.012?ae:-1,w<.022?$:-1);p.tabby[g]=Ee*X+J*(1-X),p.ear[g]=1-dr((U-.034-.1*(w-.052))/.0085)-dr((w-.053)/.0145)-4*ra(.55,.25,O);let _e=y+.2*Et(-.03-b,0,.05);p.band[g]=.0052-Math.abs(_e-.1745);let ze=Math.hypot(f-_[0],b-_[1],y-_[2]),xe=Math.atan2(y-_[2],b-_[1]),ke=ze+9e-4*Math.sin(36*xe)*ra(.02,.04,ze),Xe=f-A[0],Be=b-A[1],Rt=y-A[2],Ut=Math.hypot(Xe,Be,Rt),kt=Math.atan2(Rt,Xe*u[0]+Be*u[1]),Ft=Ut+6e-4*Math.sin(24*kt)*ra(.012,.025,Ut),ue=ra(.165,.185,_e);p.phase[g]=ke*(1-ue)+Ft*ue}return p}var Nn=(e,t)=>new Float32Array(e).fill(t);function Sd(e,t,a,r){let{N:i,tabby:n,tail:s,noise:l,v0:o}=e,c=new Float32Array(i),u=t.muster==="getupft";for(let d=0;d<i;d++){let p=n[d]+((r[d]?Math.max(a,.6):a)-.5)*.7;c[d]=p,u&&!r[d]&&!s[d]&&!(ra(-.028,-.05,o[3*d+1])*(o[3*d+2]<.1?1:0)>.5)&&(c[d]=(.36+.1*a+.1*l.f25_9[d]-l.cells[d])*2.6)}return c}function Gb(e,t){let{N:a,v0:r,n0:i,u:n,h:s,w:l,head:o,tail:c,noise:u}=e,d=t.muster??"einfarbig",p=t.weiss??{},m=+(t.staerke??.6),_=o.map(b=>b>.5?1:0),A=Nn(a,-1),g=Nn(a,-1),f=Nn(a,-1);if(d==="getigert")for(let b=0;b<a;b++)A[b]=e.tabby[b]+((_[b]?Math.max(m,.6):m)-.5)*.7;if(d==="getupft"&&(A=Sd(e,t,m,_)),d==="points"){let b=+(t.maske??1);for(let y=0;y<a;y++){let E=1-Math.pow(Math.abs(n[y])/(.034*b),2.6)-Math.pow(Math.abs(s[y]+.004)/(s[y]>-.004?.034*b:.042),2.6)-3*ra(.01,-.012,l[y])+.25*u.f90_7[y],S=(s[y]-.036+.01*(b-1))/.012,x=(.04-r[3*y+2])/.012-3*ra(-.03,-.01,r[3*y+1]);A[y]=Math.max(Et(E,-1,1),Et(S,-1,1),Et(x,-1,1),c[y]?1:-1)}}if(d==="schildpatt")for(let b=0;b<a;b++){let y=u.f21_3[b]*3+(m-.5)*1.6+.25*u.f90_7[b];if(_[b]){let E=n[b]*40*(s[b]>-.006?1:-1)+.4*u.f90_7[b];y=Et(m>.5?Math.max(y,E):Math.min(y+.3,E),-1,1)}g[b]=y}for(let b=0;b<a;b++){let y=r[3*b],E=r[3*b+1],S=r[3*b+2],x=u.f90_7[b],h=-1;p.schnauze&&(h=Math.max(h,Et(1-dr(n[b]/.021)-dr((s[b]+.021)/.0165)-4*ra(.03,.01,l[b]),-2,1))),p.blesse&&(h=Math.max(h,Et(1-dr(n[b]/(.006+.25*Et(.03-s[b],0,.1)))-dr((s[b]-.008)/.03)-4*ra(.03,.01,l[b]),-2,1))),p.brust&&(h=Math.max(h,Et(1-dr((y-(.01-(S-.1)*.05))/.027)-dr((S-.137)/.052)-3*ra(-.15,.25,i[3*b+1])+.25*x,-2,1))),p.pfoten&&(h=Math.max(h,E<-.03?Et((.034-S+.004*x)/.012,-2,1):-2)),p.rumpf&&(h=Math.max(h,_[b]?-1:Et((.62-u.f15_5[b]*2.6+.2*x)*(c[b]?-1:1),-1,1))),f[b]=h}return{stripe:A,white:f,patch:g}}function Yu(e,t,a,r){let i=Math.ceil(r*2.6),n=[],s=0;for(let c=-i;c<=i;c++)n.push(Math.exp(-c*c/(2*r*r))),s+=n[n.length-1];let l=new Float64Array(t*a),o=new Float64Array(t*a);for(let c=0;c<a;c++)for(let u=0;u<t;u++){let d=0;for(let p=-i;p<=i;p++)d+=e[Et(c+p,0,a-1)*t+u]*n[p+i];l[c*t+u]=d/s}for(let c=0;c<a;c++)for(let u=0;u<t;u++){let d=0;for(let p=-i;p<=i;p++)d+=l[c*t+Et(u+p,0,t-1)]*n[p+i];o[c*t+u]=d/s}return o}var Ju=(e,t,a,r,i)=>{r=Et(r,0,t-1.001),i=Et(i,0,a-1.001);let n=r|0,s=i|0,l=r-n,o=i-s,c=s*t+n;return(e[c]*(1-l)+e[c+1]*l)*(1-o)+(e[c+t]*(1-l)+e[c+t+1]*l)*o};function Zu(e,t,a,r){let i=e.length,n=e[0].length,s=new Float64Array(n*i),l=new Float64Array(n*i);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=e[u][d];l[u*n+d]=p===" "?0:1,s[u*n+d]=p===t?1:0}let o=Yu(s,n,i,a),c=Yu(l,n,i,a);for(let u=0;u<o.length;u++)o[u]/=Math.max(c[u],r);return{g:o,W:n,H:i}}function Qu(e,t,a,r){if(t<=.005)return Nn(e.length,-1);let i=Float64Array.from(e.filter((o,c)=>a[c])).sort(),n=(1-Math.min(.995,t))*(i.length-1),s=Math.floor(n),l=i[s]+(i[Math.min(s+1,i.length-1)]-i[s])*(n-s);return e.map(o=>(o-l)*r)}function Vb(e,t){let{N:a,v0:r,n0:i,u:n,h:s,nf:l,headK:o,tail:c,noise:u}=e,d=t.karte,p=d.zeilen,m=t.rolle==="points",_=t.koerper,A=p.join(""),g=z=>A.includes(z),f=/[^W ]/.test(A),b=o.map(z=>z>.5?1:0),y=t.ohr??{},E=z=>{let{g:J,W:be,H:Ae}=Zu(p,z,2,.001),ae=new Float32Array(a);for(let $=0;$<a;$++){let Ee=ra(.05,-.45,l[$]),_e=s[$],ze=_e<.031?_e*(1-Ee)+.031*Ee:.031,xe=Et(n[$]*(_e>.031?.8:1),-.0405,.0405),ke=(Ju(J,be,Ae,(xe-d.u0)/d.d,(ze-d.h0)/d.d)-.5)*2.4+.05*u.f90_7[$],Xe=ra(.034,.043,_e);for(let[Be,Rt]of[[-1,y.l],[1,y.r]])Rt&&n[$]*Be>0&&(ke=ke*(1-Xe)+(Rt===z?1:-1)*Xe);ae[$]=ke}return ae},S=Nn(a,-1),x=g("W")&&f?E("W"):S,h=g("B")?E("B"):S;g("W")&&!f&&_.weiss<.97&&(x=s.map(z=>-1+2*(z<.5?1:0)));let v=_.weiss,w=_.zweite,L=S.slice(),P=S.slice();if(v>.02){let z=new Float32Array(a),J=new Uint8Array(a);for(let be=0;be<a;be++){let Ae=r[3*be+1],ae=r[3*be+2];z[be]=-ae/.2-.9*Et(Ae+.02,0,.2)/.2+.34*u.f30_5[be]+.06*u.f90_7[be]-2.2*c[be],J[be]=!b[be]&&!c[be]?1:0}L=Qu(z,v,J,3)}if(w>.02&&!m&&(P=Qu(u.f26_3.map((z,J)=>z+.35*u.f60_13[J]),w,b.map(z=>1-z),3.5)),m)for(let z=0;z<a;z++)P[z]=Math.max(Et((.04-r[3*z+2])/.012-3*ra(-.03,-.01,r[3*z+1]),-1,1),c[z]?1:-1);let O=_.flanke;if(O&&!m){let z=[-.02,.172],J=[.118,.05],be=Math.hypot(J[0]-z[0],J[1]-z[1]),Ae=[(J[0]-z[0])/be,(J[1]-z[1])/be],ae=[-Ae[1],Ae[0]];ae[1]>=0&&(ae=[-ae[0],-ae[1]]);for(let $ of["W","B"]){if($==="W"?v<=.02:w<=.02)continue;let{g:Ee,W:_e,H:ze}=Zu(O.zeilen,$,.9,.05),xe=$==="W"?L:P;for(let ke=0;ke<a;ke++){if(c[ke]||b[ke])continue;let Xe=r[3*ke+1],Be=ra(.25,.6,Math.abs(i[3*ke]))*ra(-.045,-.02,Xe);if(!Be)continue;let Rt=Xe-z[0],Ut=r[3*ke+2]-z[1],kt=(Ju(Ee,_e,ze,(Rt*Ae[0]+Ut*Ae[1])/be/O.dt,((Rt*ae[0]+Ut*ae[1])/be-O.q0)/O.dq)-.5)*2.4+.1*u.f90_7[ke];xe[ke]=xe[ke]*(1-Be)+kt*Be}}}let U=t.brust;if(U){let z=Et(U.breit*.058,.014,.04),J=Et(.175-(U.tief-.9)*.034,.1,.15),be=(.185+J)/2,Ae=(.185-J)/2+.012;for(let ae=0;ae<a;ae++)if(b[ae])L[ae]=Math.max(L[ae],-1);else{let $=r[3*ae+2],Ee=.01-($-.1)*.05+U.x*.03;L[ae]=Math.max(L[ae],Et(1-dr((r[3*ae]-Ee)/z)-dr(($-be)/Ae)-3*ra(-.15,.25,i[3*ae+1])+.3*u.f90_7[ae],-1,1))}}else if(v<.3)for(let z=0;z<a;z++)r[3*z+1]<-.03&&r[3*z+2]>.06&&(L[z]=Math.min(L[z],-.3));let G=t.pfoten??[];if(G[0]||G[1])for(let z=0;z<a;z++){let J=r[3*z]>.018;L[z]=Math.max(L[z],(J?G[0]:G[1])?Et(r[3*z+1]<-.03?(.032-r[3*z+2]+.004*u.f90_7[z])/.012:-2,-1,1):-1)}let X=new Float32Array(a),ne=new Float32Array(a),K=+(t.staerke??.6);for(let z=0;z<a;z++){let J=Et(o[z]*2-.5,0,1);X[z]=Et(x[z]*J+L[z]*(1-J),-1,1),ne[z]=Et(h[z]*J+P[z]*(1-J),-1,1)}let le=S;return t.muster==="getigert"||t.muster==="getupft"?le=Sd(e,t,K,b):t.dritte&&(le=S.map((z,J)=>b[J]?Math.min(u.f60_21[J]*3-.9,-h[J]-.1):u.f48_21[J]*3-.75)),{stripe:le.map(z=>Et(z,-1,1)),white:X,patch:ne}}function Ps(e,t,a){let r=e.length,i=new Int32Array(r).map((o,c)=>c),n=o=>{for(;i[o]!==o;)o=i[o]=i[i[o]];return o},s=(o,c)=>{e[o]>0&&e[c]>0&&(o=n(o),c=n(c),o!==c&&(i[Math.max(o,c)]=Math.min(o,c)))};for(let o=0;o<t.length;o+=3)s(t[o],t[o+1]),s(t[o+1],t[o+2]);let l=new Int32Array(r);for(let o=0;o<r;o++)e[o]>0&&l[n(o)]++;return e.map((o,c)=>o>0&&l[n(c)]<a?-.05:o)}function $u(e,t,a,r,i){let{v:n,n:s,sh:l,tri:o,N:c}=e,u=t.map(b=>b-a||1e-9),d=new Map,p=[],m=[],_=(b,y)=>{b>y&&([b,y]=[y,b]);let E=b*c+y,S=d.get(E);if(S!==void 0)return S;let x=u[b]/(u[b]-u[y]),h=new Float32Array(15);for(let v=0;v<3;v++)h[v]=n[3*b+v]+(n[3*y+v]-n[3*b+v])*x,h[3+v]=s[3*b+v]+(s[3*y+v]-s[3*b+v])*x;for(let v=0;v<9;v++)h[6+v]=l[9*b+v]+(l[9*y+v]-l[9*b+v])*x;return S=p.length,p.push(h),m.push([-1,-1]),d.set(E,S),S},A=(b,y)=>{let E=m[b];E[0]<0?E[0]=y:E[1]=y};for(let b=0;b<o.length;b+=3){let y=o[b],E=o[b+1],S=o[b+2],x=u[y]>0,h=u[E]>0,v=u[S]>0;if(x===h&&h===v)continue;let w=[];x!==h&&w.push(_(y,E)),h!==v&&w.push(_(E,S)),v!==x&&w.push(_(S,y)),A(w[0],w[1]),A(w[1],w[0])}let g=new Uint8Array(p.length),f=[];for(let b=0;b<p.length;b++){if(g[b])continue;let y=[b],E=!1;for(g[b]=1;;){let v=m[y[y.length-1]],w=v[0]>=0&&!g[v[0]]?v[0]:v[1]>=0&&!g[v[1]]?v[1]:-1;if(w<0){E=y.length>2&&(v[0]===b||v[1]===b);break}y.push(w),g[w]=1}let S=y.map(v=>p[v]),x=S.length;for(let v=0;v<r&&x>2;v++)S=S.map((w,L)=>{if(!E&&(L===0||L===x-1))return w;let P=S[(L+x-1)%x],O=S[(L+1)%x],U=w.slice();for(let G=0;G<6;G++)U[G]=(P[G]+2*w[G]+O[G])/4;return U});let h=0;for(let v=1;v<x;v++)h+=Math.hypot(S[v][0]-S[v-1][0],S[v][1]-S[v-1][1],S[v][2]-S[v-1][2]);h>i&&f.push({p:S,closed:E})}return f}function eh(e,t){for(let{c:a,n:r,r:i,rim:n}of t){let s=[];for(let{p:l,closed:o}of e){let c=m=>{let _=[m[0]-a[0],m[1]-a[1],m[2]-a[2]],A=_[0]*r[0]+_[1]*r[1]+_[2]*r[2];return A<-.03||n?.(m)||!n&&Math.hypot(_[0]-A*r[0],_[1]-A*r[1],_[2]-A*r[2])>i},u=l.map(c);if(u.every(Boolean)){s.push({p:l,closed:o});continue}let d=l,p=u.indexOf(!1);o&&(d=[...l.slice(p),...l.slice(0,p)],u=[...u.slice(p),...u.slice(0,p)]);for(let m=0;m<d.length;){let _=m;for(;_<d.length&&u[_]===u[m];)_++;u[m]&&_-m>2&&s.push({p:d.slice(m,_),closed:!1}),m=_}}e=s}return e}var Hb=class{constructor(){this.pos=[],this.nrm=[],this.sh=[],this.idx=[],this.n=0}vert(e,t,a,r,i,n,s,l){this.pos.push(e,t,a),this.nrm.push(r*127,i*127,n*127,s);for(let o=0;o<9;o++)this.sh.push(l[6+o]);return this.n++}},th=[-1.75,-.95,-.32,.32,.95,1.75].map(e=>[Math.sin(e),Math.cos(e)]);function Wb(e,t,a){for(let{p:r,closed:i}of t){let n=[r[0]];for(let o=1;o<r.length;o++){let c=n[n.length-1];Math.hypot(r[o][0]-c[0],r[o][1]-c[1],r[o][2]-c[2])>45e-5&&n.push(r[o])}let s=n.length;if(s<3)continue;let l=[];for(let o=0;o<s;o++){let c=n[i?(o+s-1)%s:Math.max(0,o-1)],u=n[i?(o+1)%s:Math.min(s-1,o+1)],d=n[o],p=u[0]-c[0],m=u[1]-c[1],_=u[2]-c[2],A=Math.hypot(p,m,_)||1;p/=A,m/=A,_/=A;let g=d[3],f=d[4],b=d[5],y=g*p+f*m+b*_;g-=y*p,f-=y*m,b-=y*_,A=Math.hypot(g,f,b)||1,g/=A,f/=A,b/=A;let E=m*b-_*f,S=_*g-p*b,x=p*f-m*g,h=e.n;for(let[v,w]of th){let L=E*v+g*w,P=S*v+f*w,O=x*v+b*w;e.vert(d[0]+L*a,d[1]+P*a,d[2]+O*a,L,P,O,0,d)}l.push(h)}for(let o=0;o<(i?s:s-1);o++){let c=l[o],u=l[(o+1)%s];for(let d=0;d<th.length-1;d++)e.idx.push(c+d,u+d,c+d+1,c+d+1,u+d,u+d+1)}}}function jb(e,t,a,r){for(let{p:i,closed:n}of t){let s=n?[...i,i[0]]:i,l=[0];for(let d=1;d<s.length;d++)l.push(l[d-1]+Math.hypot(s[d][0]-s[d-1][0],s[d][1]-s[d-1][1],s[d][2]-s[d-1][2]));let o=l[l.length-1],c=Math.floor(o/a);if(c<2)continue;let u=0;for(let d=0;d<c;d++){let p=n?o*d/c:o*d/(c-1);for(;u<l.length-2&&l[u+1]<p;)u++;let m=Et((p-l[u])/(l[u+1]-l[u]||1),0,1),_=s[u],A=s[u+1],g=[0,1,2].map(P=>_[P]+(A[P]-_[P])*m),f=[_[3],_[4],_[5]],b=Math.hypot(...f);f=f.map(P=>P/b);let y=Math.abs(f[2])<.8?[0,0,1]:[1,0,0],E=[y[1]*f[2]-y[2]*f[1],y[2]*f[0]-y[0]*f[2],y[0]*f[1]-y[1]*f[0]],S=Math.hypot(...E);E=E.map(P=>P/S);let x=[f[1]*E[2]-f[2]*E[1],f[2]*E[0]-f[0]*E[2],f[0]*E[1]-f[1]*E[0]],h=(P,O)=>{let U=Math.sin(P),G=Math.cos(P),X=Math.cos(O),ne=Math.sin(O),K=[0,1,2].map(le=>(E[le]*X+x[le]*ne)*U+f[le]*G);return e.vert(g[0]+K[0]*r,g[1]+K[1]*r,g[2]+K[2]*r,K[0],K[1],K[2],127,_)},v=h(0,0),w=[],L=[];for(let P=0;P<7;P++)w.push(h(.75,P*Yi/7)),L.push(h(1.6,P*Yi/7));for(let P=0;P<7;P++){let O=(P+1)%7;e.idx.push(v,w[P],w[O],w[P],L[P],w[O],w[O],L[P],L[O])}}}}function qb(e,t){let a=t.muster==="getupft",{N:r,band:i}=e,n=t.karte?Vb(e,t):Gb(e,t),s=a?7:t.dritte?45:160,l=Ps(n.stripe,e.tri,s),o=Ps(n.white,e.tri,s),c=Ps(e.ear,e.tri,s),u=Ps(n.patch,e.tri,s),d=new Float32Array(r*4),p=new Float32Array(r),m=new Float32Array(r),_=new Float32Array(r),A=new Float32Array(r);for(let S=0;S<r;S++){d[4*S]=l[S],d[4*S+1]=o[S],d[4*S+2]=c[S],d[4*S+3]=u[S];let x=-Et(i[S]*400,-1,1),h=Math.min(c[S],x),v=Math.min(o[S],x,-Et(h,-1,1)),w=Math.min(l[S],-Et(v,-1,1),x,-Et(h,-1,1));_[S]=h,m[S]=v,p[S]=w,A[S]=Math.min(u[S],-Et(w,-1,1),-Et(v,-1,1),x,-Et(h,-1,1))}let g=!!t.patch,f=!!t.stripe||!!t.dritte,b=new Hb,y=S=>S.some(x=>x>0),E=[[p,a?.01:.024],[m,.024],[_,.024],...g?[[A,.024]]:[]];return Wb(b,eh(E.flatMap(([S,x])=>y(S)?$u(e,S,0,3,x):[]),e.holes),a?26e-5:4e-4),jb(b,eh((a||t.dritte?[m,A]:[p,m,A]).flatMap(S=>y(S)?$u(e,S,.3,3,.01):[]),e.holes),.004,36e-5),{field:d,wire:{pos:new Float32Array(b.pos),nrm:new Int8Array(b.nrm),sh:new Float32Array(b.sh),idx:new Uint32Array(b.idx)}}}var sn=`
precision highp float; precision highp int; precision highp samplerCube; precision highp sampler3D;
#define PI 3.14159265
uniform samplerCube uEnv, uProbe; uniform vec3 uEye; uniform vec3 uLc[3], uLx[3], uLy[3], uLn[3], uLe[3]; uniform float uLh[3], uDay;  // uDay: how bright the room is, 1 = as in the renders
out vec4 outColor;
float sq(float x) { return x * x; } float pow5(float x) { float y = x * x; return y * y * x; } float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
float edge(float x) { return .5 + .5 * x / sqrt(1. + x * x); }
float box(float u, float s) { return max(edge((1. - u) / s) + edge((1. + u) / s) - 1., 0.); }
vec4 encode(vec3 c) { c = clamp(c, 0., 60.); return vec4(c / (1. + max(c.r, max(c.g, c.b))), 1.); }  // bright values are pulled together before the samples of a pixel are averaged
float lodOf(float rough) { return 5. * pow(rough, .55); }
vec3 envAt(vec3 R, float rough) { return textureLod(uEnv, R, lodOf(rough)).rgb * uDay; }
/** Reflection of one soft box: the ray meets the plane of the lamp, its edge is as soft as the lobe is wide. */
vec3 boxSpec(int i, vec3 P, vec3 R, float a, float px) {
  float d = dot(R, uLn[i]), f = dot(P - uLc[i], uLn[i]); if (d > -.02 || f < 0.) return vec3(0.); float t = -f / d; vec3 q = P + R * t - uLc[i]; float s = (a * t + px * t) / uLh[i] + .012;
  vec2 u = abs(vec2(dot(q, uLx[i]), dot(q, uLy[i]))) / uLh[i]; return uLe[i] * (box(u.x, s) * box(u.y, s)) * smoothstep(-.02, -.12, d) * mix(1., .86, clamp(dot(u, u) * .5, 0., 1.)); }
/** Radiance that a white matt surface would send out below one soft box. */
vec3 boxDiffuse(int i, vec3 P, vec3 N, out vec3 l) { l = uLc[i] - P; float d2 = dot(l, l); l /= sqrt(d2); return uLe[i] * (4. * uLh[i] * uLh[i] * max(dot(N, l), 0.) * max(-dot(l, uLn[i]), 0.) / (PI * d2)); }
/** The same with a brushed surface: wide along T, narrow across. */
vec3 boxBrushed(int i, vec3 P, vec3 R, vec3 T, float at, float ab, float px) {
  float d = dot(R, uLn[i]), f = dot(P - uLc[i], uLn[i]); if (d > -.02 || f < 0.) return vec3(0.); float t = -f / d; vec3 q = P + R * t - uLc[i]; vec2 k = vec2(sq(dot(T, uLx[i])), sq(dot(T, uLy[i]))), s = (sqrt(mix(vec2(ab * ab), vec2(at * at), k)) + px) * t / uLh[i] + .012;
  vec2 u = abs(vec2(dot(q, uLx[i]), dot(q, uLy[i]))) / uLh[i]; return uLe[i] * (box(u.x, s.x) * box(u.y, s.y)) * smoothstep(-.02, -.12, d); }
vec3 fresnel(vec3 f0, float c) { return f0 + (1. - f0) * pow5(1. - c); }
vec2 dfg(float rough, float nv) { vec4 r = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y; return vec2(-1.04, 1.04) * a + r.zw; }
`,Ed=`
float shVis(vec4 a, vec4 b, float c, vec3 d) { return .282095 * a.x + .488603 * (a.y * d.y + a.z * d.z + a.w * d.x) + 1.092548 * (b.x * d.x * d.y + b.y * d.y * d.z + b.w * d.x * d.z) + .315392 * b.z * (3. * d.z * d.z - 1.) + .546274 * c * (d.x * d.x - d.y * d.y); }
float open(float v) { return smoothstep(.10, .92, v); }
`,fc="uniform float uMirror; vec4 place(vec4 w) { w.z *= uMirror; return projectionMatrix * viewMatrix * w; }",ah=`
${fc}
#ifdef WIRE
in vec4 aNrm; in vec3 aS0, aS1, aS2; out vec3 vTint;
#else
in vec4 aNormal, aRest, aVisA, aVisB, aVisC, aField; in vec3 aMisc; uniform vec3 uLo, uSize, uRestLo, uRestSize; out vec4 vField; out vec3 vMisc, vRest;
#endif
uniform mat3 uTurn; uniform float uVis, uPixel; out vec3 vW, vN, vO; out vec4 vA, vB; out float vC;
void main() {
#ifdef WIRE
  vec3 p = position, n = aNrm.xyz; p += n * max(.00006, uPixel * 1.15 - .00040); vTint = mix(vec3(.90, .60, .22), vec3(1., .72, .30), aNrm.w); vA = vec4(aS0, aS1.x); vB = vec4(aS1.yz, aS2.xy); vC = aS2.z;
#else
  vec3 p = uLo + (position * .5 + .5) * uSize, n = aNormal.xyz; vField = aField; vMisc = aMisc; vRest = uRestLo + (aRest.xyz * .5 + .5) * uRestSize; vA = aVisA * uVis; vB = aVisB * uVis; vC = aVisC.x * uVis;
#endif
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * n; vO = p; gl_Position = place(w);
}`,rh=`
${sn}${Ed}
in vec3 vW, vN, vO; in vec4 vA, vB; in float vC; uniform mat3 uTurn; uniform sampler2D uNoise; uniform float uDetail, uDull; uniform vec3 uSelf, uCoat; uniform vec4 uWave;
/** Asleep (1) or awake (0): a front of light runs out from uWave.xyz and has come as far as uWave.w; y is the front itself. */
vec2 sleep() { if (uDull <= 0.) return vec2(0.); float d = distance(vO, uWave.xyz) - uWave.w; return uDull * vec2(smoothstep(-.045, .010, d), exp(-sq(d / .011))); }
#ifdef WIRE
in vec3 vTint;
#else
in vec4 vField; in vec3 vMisc, vRest; uniform vec3 uRing1, uRing2, uSide; uniform vec3 uBase, uStripe, uWhite, uEar, uPatch;
/** Distance that the engraved waves follow: round the hatch on the body, round the forehead on the head (cat.py, 'phase'). */
float wave(vec3 v) { float nk = v.z + .2 * clamp(-.03 - v.y, 0., .05), hk = smoothstep(.165, .185, nk), p = 0.; if (hk < 1.) { vec3 d = v - uRing1; float r = length(d); p += (r + .0009 * sin(36. * atan(d.z, d.y)) * smoothstep(.02, .04, r)) * (1. - hk); } if (hk > 0.) { vec3 d = v - uRing2; float r = length(d); p += (r + .0006 * sin(24. * atan(d.z, dot(d, uSide))) * smoothstep(.012, .025, r)) * hk; } return p; }
float cover(float f) { float w = fwidth(f) * .75 + 1e-5; return smoothstep(-w, w, f); }
#endif
float vis(vec3 d) { return open(shVis(vA, vB, vC, d * uTurn)); }  // world -> cat
vec3 incoming(vec3 R, float rough, float px, float v, vec3 self) { float a = rough * rough * 2.; return (envAt(R, rough) + boxSpec(0, vW, R, a, px) + boxSpec(1, vW, R, a, px) + boxSpec(2, vW, R, a, px)) * v + self * (1. - v); }
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW); float px = length(fwidth(N)) * .3; vec3 c;
#ifdef WIRE
  vec2 z = sleep(); float nv = clamp(dot(N, V), .02, 1.); float ru = clamp(length(fwidth(N)) * .42, .17, .62); vec3 R = reflect(-V, N), F = vTint * (.9 + .1 * nv); vec3 near = uCoat * mix(.42, .16, nv); outColor = encode(F * (incoming(R, ru, px, vis(R), uSelf * 2.2) * mix(.95, 1.3, nv) + near) * mix(1., .30, z.x) + vec3(2.6, 1.35, .42) * z.y); return;
#else
  c = uBase; c = mix(c, uPatch, cover(vField.w)); c = mix(c, uStripe, cover(vField.x)); c = mix(c, uWhite, cover(vField.y)); c = mix(c, uEar, cover(vField.z)); c *= vMisc.z; float brass = cover(vMisc.y); vec2 z = sleep(); c = mix(c, vec3(lum(c)) * vec3(.80, .86, 1.) * .8, .55 * z.x);
  // engine-turned waves: slope of the sine along the gradient of the phase
  float ws = wave(vRest), ph = ws / .00125, fw = fwidth(ph), fade = (1. - smoothstep(.28, .62, fw)) * uDetail; vec3 dx = dFdx(vW), dy = dFdy(vW), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1); vec3 G = (r1 * dFdx(ws) + r2 * dFdy(ws)) / (abs(det) + 1e-14) * sign(det); G /= max(length(G), 1e-4);
  vec3 Nb = normalize(mix(N, normalize(N - G * 1.76 * cos(ph * 2. * PI)), .34 * fade * (1. - brass)));
  if (brass > 0.) { vec4 q = texture(uNoise, vO.xy * 60. + vO.z * 37.); Nb = normalize(mix(Nb, N + (q.xyz - .5) * .16, brass)); }
  float nv = clamp(dot(N, V), .02, 1.), nb = clamp(dot(Nb, V), .05, 1.), rough = mix(sqrt(sqrt(.01336 + (1. - fade) * .055)), .22, brass); rough = mix(rough, .62, z.x * .8); vec3 Rb = reflect(-V, Nb); if (dot(Rb, N) < 0.) Rb = normalize(Rb - 1.02 * dot(Rb, N) * N); vec3 R = reflect(-V, N); float v = vis(R), vb = vis(Rb), vn = vis(N); vec3 self = uSelf * (.35 + c);
  vec3 Lb = incoming(Rb, rough, px, vb, self * c * 1.2), l, D = envAt(N, 1.) * mix(.25, 1., vn); for (int i = 0; i < 3; i++) { vec3 e = boxDiffuse(i, vW, Nb, l); D += e * (i == 2 ? vn : vis(l)); }
  vec2 ab = dfg(rough, nb); vec3 metal = Lb * (c * ab.x + ab.y), matt = D * c * .96 + Lb * (.034 * ab.x + ab.y), body = mix(matt, metal, .62);
  float Fc = .0465 + .9535 * pow5(1. - nv); vec3 coat = Lb; if (z.x < .999) coat = mix(incoming(R, .035, px, v, self * 1.4), Lb, z.x); /* the dull coat costs nothing extra */ vec3 en = body * (1. - Fc) + coat * Fc;
  vec3 b = vec3(.72, .43, .14); vec3 br = incoming(Rb, .2, px, vb, uSelf * b) * fresnel(b, nb); outColor = encode(mix(en, br, brass) * mix(1., .58, z.x) + (c * .9 + .06) * vec3(1.5, .85, .35) * z.y);
#endif
}`,Wi=`
${fc}
in vec4 aLocal, aNormal, aBake, aExtra; uniform float uPixel; uniform vec3 uLo, uSize; uniform float uLocal, uInner; uniform vec4 uRot[GROUPS]; uniform vec2 uDrum;
#ifdef WORKS
uniform vec4 uMove[GROUPS], uGlow[GROUPS]; uniform vec2 uTilt[GROUPS]; uniform float uAway; flat out vec4 vGlow; out vec3 vP; flat out int vGroup;
#endif
#ifdef LIDS
uniform vec3 uLidC[2], uLidAxis[2], uLidZ[2]; uniform vec3 uLidCol[2]; uniform float uLidTurn; flat out vec3 vLid, vLidZ; vec3 about(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1. - cos(a)); }
#endif
out vec3 vW, vN, vL, vT; out vec4 vBake; out vec2 vFinAo; flat out int vMat; flat out float vSeed; out float vSpring;
void main() {
  vec3 p = uLo + (position * .5 + .5) * uSize, n = aNormal.xyz, l = aLocal.xyz * uLocal; int g = int(aExtra.z + .5); vMat = int(aExtra.w + .5); vec3 ax = vec3(0., 0., 1.); if (vMat == 21) p += n * max(0., uPixel * .80 - .00016);
#ifdef LIDS
  vLid = vLidZ = vec3(0.); if (g > 0) { // 1, 2: upper lids, 3, 4: lower lids. They meet a little below the middle of the eye, on a line that hangs down between the corners; the lower one slips under the upper one
    bool low = g > 2; int e = low ? g - 3 : g - 1; vLid = uLidCol[e]; vLidZ = mat3(modelMatrix) * uLidZ[e]; vec3 k = uLidAxis[e], o = uLidC[e]; float x = dot(p - o, k) / .01225, sag = .30 * max(0., 1. - x * x), a = uLidTurn * (low ? sag - .50 : .60 + sag); p = o + about(p - o, k, a) * (low ? 1. - .012 * uLidTurn : 1.); n = about(n, k, a); g = 0; }
#endif
  if (g > 0) { vec4 r = uRot[g]; float a = r.z * aExtra.x / 255., s = sin(a), c = cos(a); if (g == 12) { vec2 q = p.yz - uDrum; p.yz = uDrum + vec2(c * q.x - s * q.y, s * q.x + c * q.y); n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z); ax = vec3(1., 0., 0.); } else { vec2 q = p.xy - r.xy; p.xy = r.xy + vec2(c * q.x - s * q.y, s * q.x + c * q.y); n.xy = vec2(c * n.x - s * n.y, s * n.x + c * n.y); } }
#ifdef WORKS
  if (g > 0) { vec4 m = uMove[g]; vec2 t = uTilt[g]; p.z += dot(p.xy - uRot[g].xy, t); n.xy -= t * n.z; p += m.xyz; if (m.w > .5 || uAway > .5) p = vec3(0., 0., -30.); } vGlow = uGlow[g]; vP = p; vGroup = g;
#endif
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * n); vL = l; vT = mat3(modelMatrix) * ax; vBake = vec4(aBake.rgb * aBake.rgb * 6. * uInner, aBake.a * aBake.a); vFinAo = vec2(aNormal.w * 1.27, aExtra.y / 255.); 
#ifdef WORKS
  if (g > 12) g = int[13](2, 3, 4, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0)[g - 13];  // parts cut out by works.js keep the grain of the group they came from
#endif
  vSeed = fract(float(vMat) * .618 + float(g) * .37); vSpring = 1. - aExtra.x / 255.; gl_Position = place(w);
#ifdef LAYERS
  gl_Position = vec4(p.xy / 48., 0., 1.); if (vGroup == 12 || vGroup == 24) vP.z = -13.; /* the drum is as thick as three layers and must not lie in its own way */ if (vGroup == 0 || vGroup == 6 || vGroup == 13 || vGroup == 14 || vGroup == 15 || vGroup == 19 || vGroup == 20 || vGroup == 25) gl_Position = vec4(3., 3., 3., 1.); // case, arbors and rear wheel: their light is baked together
#endif
}`,Xb="precision highp float; in vec3 vP; layout(location = 0) out vec4 a; layout(location = 1) out vec4 b; float w(float lo, float hi) { return step(lo, vP.z) * step(vP.z, hi); } void main() { a = vec4(w(-40., -18.2), w(-18.2, -14.2), w(-14.2, -11.5), w(-11.5, -9.4)); b = vec4(w(-9.4, -7.05), w(-7.05, -4.1), w(-4.1, 90.), 0.); }",ih=`
${sn}
in vec3 vW, vN, vL, vT; in vec4 vBake; in vec2 vFinAo; flat in int vMat; flat in float vSeed; in float vSpring;
uniform vec4 uCol[23], uCol2[23], uEdge[23], uFin[23]; uniform mat4 uFrame; uniform vec3 uHole, uHoleN, uLamp, uLampE, uSelf, uCoat; uniform float uHoleR, uInside, uShut; uniform mat3 uProbeRot; uniform sampler2D uNoise;
#ifdef WORKS
flat in vec4 vGlow; in vec3 vP; uniform vec4 uSpot[4]; uniform vec3 uSpotCol[4];
#endif
#ifdef FREE
// The clockwork outside the cat. uLayers holds its outline from the front in seven layers of height: a mirror ray or the light of the room is stopped by the layers it meets,
// so every part darkens what lies behind it, wherever it is put.
uniform sampler2D uLayerA, uLayerB; uniform float uShow; const float SIDE = 96., CELL = SIDE / 256.;
float seen(sampler2D t, vec2 q, float wide, vec4 pick) { return dot(textureLod(t, q / SIDE + .5, max(log2(wide / CELL), 0.)), pick); }
void layer(sampler2D t, vec4 pick, float low, float z, vec3 p, vec2 dir, float rz, bool open, float rough, inout float a, inout float b) { float h = z - p.z; float on = clamp((low - p.z) / .8, 0., 1.);
  a = max(a, on * seen(t, p.xy + dir * h, rough * h / rz * 1.8 + .45, pick)); if (open) b *= 1. - .74 * on * seen(t, p.xy, h * 1.9 + .6, pick); }
vec2 stopped(vec3 p, vec3 r, vec3 n, float rough) { float a = 0., b = 1., rz = max(abs(r.z), .06); vec2 dir = r.xy / rz;
  if (r.z > 0.) { bool open = n.z > .3; layer(uLayerA, vec4(1, 0, 0, 0), -21., -19.5, p, dir, rz, open, rough, a, b); layer(uLayerA, vec4(0, 1, 0, 0), -18.2, -16.2, p, dir, rz, open, rough, a, b); layer(uLayerA, vec4(0, 0, 1, 0), -14.2, -12.6, p, dir, rz, open, rough, a, b); layer(uLayerA, vec4(0, 0, 0, 1), -11.5, -10.6, p, dir, rz, open, rough, a, b);
    layer(uLayerB, vec4(1, 0, 0, 0), -9.4, -8.3, p, dir, rz, open, rough, a, b); layer(uLayerB, vec4(0, 1, 0, 0), -7.05, -5.7, p, dir, rz, open, rough, a, b); layer(uLayerB, vec4(0, 0, 1, 0), -4.1, -2.6, p, dir, rz, open, rough, a, b); }
  else if (p.z > -25.9) { float h = p.z + (length(p.xy) < 43. && p.z > -16.9 ? 17. : 26.), s = rough * h / rz + .5; a = 1. - smoothstep(45. - s, 45. + s, length(p.xy + dir * h)); if (n.z < -.3) b = mix(1., .4, 1. / (1. + h * .08)); } // the plates below
  return vec2(a, b); }
#endif
#ifdef LIDS
flat in vec3 vLid, vLidZ; uniform float uDull;
#endif
float D_ggx(float nh, float a) { float d = nh * nh * (a * a - 1.) + 1.; return a * a / (PI * d * d); }
void main() {
#ifdef FREE
  if (uShow < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) >= uShow) discard;
#endif
  vec3 N = normalize(vN), V = normalize(uEye - vW); if (dot(N, V) < 0. && uInside > .5) N = normalize(N - 1.02 * dot(N, V) * V); vec4 m = uCol[vMat], m2 = uCol2[vMat], me = uEdge[vMat], fi = uFin[vMat]; float fin = vFinAo.x, cham = smoothstep(.7, .8, fin), cap = 1. - smoothstep(.2, .3, fin), flank = max(1. - cham - cap, 0.), ao = vFinAo.y;
  // grain: circles about the own axis, straight lines, stripes or spots; far away the texture averages itself out
  float r = length(vL.xy), an = atan(vL.y, vL.x), kind = fi.x; vec2 dir = vec2(cos(fi.y), sin(fi.y)); float along = dot(vL.xy, dir), across = dot(vL.xy, vec2(-dir.y, dir.x)); vec2 g = kind < 1.5 ? vec2(r * .20 + vL.z * .2, an * .3183) : kind < 2.5 ? vec2(across * .22, along * .008 + vL.z * .1) : kind < 3.5 ? vec2(an * 2.7056, r * .02) : kind < 4.5 ? vec2(along * .56 + sq(fract(across / fi.z) - .5) * 1.2, across * .05) : vL.xy * .11;
  bool own = vMat < 16; float fine = texture(uNoise, g + vSeed).r; vec2 qn = own ? vL.xy * .02 + vL.z * .027 + vSeed : vW.xz * 7. + vW.y * 5.; vec4 big = texture(uNoise, qn), mid = texture(uNoise, own ? vL.xy * .07 + vL.z * .08 + vSeed * 3. : qn * 2.3); if (!own) fine = .5;
  vec3 T = normalize(kind < 1.5 ? cross(vT, vN) + 1e-5 : (uFrame * vec4(dir, 0., 0.)).xyz); float tilt = 0., shade = 1., ring = 1.;
  if (kind > 3.5 && kind < 4.5) { float t = fract(across / fi.z) - .5; tilt = t * .13 * cap; }
  if (kind > 4.5) { vec2 q = vL.xy / fi.z; vec2 k = floor(q), f; float best = 9.; for (int n = 0; n < 9; n++) { vec2 c = k + vec2(1 - n % 3, n / 3 - 1), e = q - c - vec2(mod(c.y, 2.) * .5, 0.); float d = length(e); if (d < .74) { best = d; f = e; shade = .72 + .28 * fract(sin(dot(c, vec2(12.98, 78.23))) * 43758.5); break; } } float far = smoothstep(.9, .3, fwidth(q.x) * 6.); ring = (1. - .6 * far * smoothstep(.69, .74, best)) * mix(1., .62 + .25 * sin(best * 95.) + .13 * sin(best * 41. + 1.), smoothstep(.10, .03, fwidth(q.x))); T = normalize((uFrame * vec4(-f.y + 1e-4, f.x, 0., 0.)).xyz); N = normalize(N + (uFrame * vec4(f, 0., 0.)).xyz * 60. * 0. + normalize((uFrame * vec4(f + 1e-4, 0., 0.)).xyz) * .05 * cap * far); }
  N = normalize(N + tilt * normalize((uFrame * vec4(-dir.y, dir.x, 0., 0.)).xyz) + (texture(uNoise, vL.xy * .021 + vL.z * .03 + vSeed * 7.).xyz - .5) * .055 * fi.w + (fine - .5) * .05 * fi.w * normalize(cross(N, T) + 1e-5));
  float tar = smoothstep(.40, .64, big.g * .7 + mid.b * .3) * m2.w; vec3 c = mix(m.rgb, m2.rgb, tar); c = mix(c, m.rgb * .38, smoothstep(.56, .34, fine) * .42 * fi.w); c = mix(c, m.rgb * .55, (1. - shade) * cap * .7); c = mix(c, m.rgb * .4, (1. - ring) * cap * .45); c = mix(c, m2.rgb * .5, flank * .55); c = mix(c, me.rgb, cham * mix(1., .6, tar));
  if (vSpring > .002 && vMat == 11) { c = vec3(.05, .22, 1.); }
  float dirt = smoothstep(.85, .30, ao + (mid.g - .5) * .5) * me.w; c = mix(c, vec3(.018, .010, .005), dirt);
  float rough = clamp((m.w + (mid.r - .45) * .22 + (fine - .5) * .22 * fi.w + tar * .12 + flank * .10) * mix(1., .55, cham) + dirt * .4, .07, 1.); rough = max(rough, min(.62, length(fwidth(normalize(vN))) * .42)); float a = rough * rough, nv = clamp(dot(N, V), .04, 1.), px = length(fwidth(N)) * .3;
  // brushed faces: the lobe is wide along the grain, as in the renders
  if (vSpring > .002 && vMat == 11) dirt = 0.; float asp = kind > .5 ? mix(.64, 1., cham) : 1., ax = max(a / asp, .008), ay = max(a * asp, .008); vec3 B = cross(N, T), R = reflect(-V, N), inner = vBake.rgb; float sky = vBake.a;
  float openR = 1., t = 0.; if (uInside > .5) { float d = dot(R, uHoleN); t = dot(uHole - vW, uHoleN) / max(d, .02); openR = d > .02 ? smoothstep(uHoleR * 1.01 + a * 2. * t, uHoleR * .97 - a * 2. * t, length(vW + R * max(t, 0.) - uHole)) : 0.; } else openR = smoothstep(.0, .62, sky + (nv - .5) * .1);
#ifdef FREE
  { mat3 F = mat3(uFrame) / length(uFrame[0].xyz); vec2 s = stopped(vP, R * F, normalize(vN) * F, clamp(rough, .12, .6)); openR *= 1. - .93 * s.x; ao *= mix(.45, 1., s.y); inner *= s.y; sky *= s.y; }
#elif defined(WORKS)
  if (vP.z > 7. && vMat != 18) openR = 1.;  // lifted out of the housing
#endif
  vec3 outer = envAt(R, rough) + boxBrushed(0, vW, R, T, 2. * ax, 2. * ay, px) + boxBrushed(1, vW, R, T, 2. * ax, 2. * ay, px) + boxBrushed(2, vW, R, T, 2. * ax, 2. * ay, px); vec3 Rp = uProbeRot * R; vec3 room = textureLod(uProbe, normalize(Rp), lodOf(rough)).rgb * (inner + .06) * 2.6 + inner * .10; if (uInside < .5) { room += vec3(.20, .135, .08) * (.4 + .6 * ao); if (vMat == 19) room += vec3(1.6, .95, .45) * 1.25 * (1. - uShut); if (vMat == 18) room += vec3(.30, .19, .10); room += uCoat * .12 * (1. - nv); ao = mix(ao, 1., .5); } vec3 L = mix(room, outer, openR * mix(.5, 1., ao));
  if (vMat == 21) { outColor = encode(vec3(.80, .81, .84) * (envAt(R, .6) * .9 + .10 + .02 * (boxSpec(0, vW, N, .8, 0.) + boxSpec(1, vW, N, .8, 0.)))); return; }
  if (vMat == 15) { float f = .045 + .955 * pow5(1. - nv); vec3 rub = vec3(.62, .004, .02) * (inner * 1.5 + outer * .35 * sky + .05) + vec3(.045, .0005, .0025); outColor = encode(rub + L * f * 1.4); return; }
  vec2 ab = dfg(rough, nv); vec3 col = L * (c * (ab.x + ab.y * .7) + ab.y * .3);
#ifdef LIDS
  if (vMat == 19 && uShut > 0.) { // a closed lid is enamel like the coat, engraved along its edge
    float w = atan(vL.z, vL.y) * 12.25 / 1.15, fw = fwidth(w), sl = 1. - uDull; vec3 up = normalize(cross(dFdx(vW), dFdy(vW))); vec3 Ne = normalize(normalize(mix(normalize(vN), normalize(vLidZ), .55)) + vec3(0., 0., .34 * cos(w * 2. * PI) * (1. - smoothstep(.3, .6, fw)))); if (dot(Ne, V) < 0.) Ne = -Ne; float ne = clamp(dot(Ne, V), .05, 1.); vec3 Re = reflect(-V, Ne), l1, D = envAt(Ne, 1.) * .8; for (int i = 0; i < 3; i++) D += boxDiffuse(i, vW, Ne, l1);
    vec3 c1 = mix(vec3(lum(vLid)) * .8, vLid, .45 + .55 * sl), Lm = envAt(Re, .35) + boxSpec(0, vW, Re, .16, px) + boxSpec(1, vW, Re, .16, px) + boxSpec(2, vW, Re, .16, px); vec3 e = mix(D * c1 * .9, Lm * c1, .5) + Lm * (.05 + .95 * pow5(1. - ne)) * mix(.4, 1., sl) * .7; e *= mix(.58, 1., sl) * smoothstep(-.35, .5, sky + .2);
    // asleep, neither blind nor peeping: both lids wear the coat, lit almost flat so that they are no balls; where they meet hangs one dark arc, the shut lashes, thinner toward the corners; a soft shade under the upper ring
    float ed = abs(PI * .5 - atan(vL.z, vL.y)), ex = vL.x / max(length(vL), 1e-6), fe = fwidth(ed), lw = .185 * (1. - .72 * ex * ex), lash = vL.y < 0. ? 0. : 1. - smoothstep(lw - fe, lw + fe, ed); e *= 1.25; if (vL.y > 0.) e *= 1. - .28 * exp(-max(0., ed - lw) / .09); e *= mix(1., .62, smoothstep(.62, 1.25, ed)); e = mix(e, vec3(.010, .007, .007) + Lm * (.03 + .5 * pow5(1. - ne)), lash); col = mix(col, e, uShut); outColor = encode(col); return; }
#endif
  // the small lamp, with a highlight drawn out across the grain
  vec3 l = uLamp - vW; float d2 = dot(l, l), nl; l /= sqrt(d2); nl = dot(N, l); if (nl > 0.) { vec3 E = uLampE / d2; float seen = clamp(lum(inner) / (lum(E) * nl / PI + .02) * 1.1 - .1, 0., 1.); vec3 h = normalize(l + V); ax = max(ax, .02); ay = max(ay, .02); float th = dot(T, h), bh = dot(B, h), nh = dot(N, h), d = sq(th / ax) + sq(bh / ay) + nh * nh, Dn = 1. / (PI * ax * ay * d * d); vec3 F = fresnel(c, max(dot(h, V), 0.)); col += E * F * min(Dn * .25 / mix(nl * nv, 1., a), 40.) * nl * seen; }
  col += c * inner * .06 * (1. - dirt); if (vSpring > .002 && vMat == 11) col += c * (.10 + inner * .4);
#ifdef WORKS
  col += vGlow.rgb * (.10 + c * .35 + .9 * sq(1. - nv) + .5 * cham); for (int i = 0; i < 4; i++) col += uSpotCol[i] * (c * 1.2 + .25 + cham) * smoothstep(uSpot[i].w, uSpot[i].w * .35, length((vP - uSpot[i].xyz) * vec3(1., 1., .5)));
#endif
  outColor = encode(col * mix(.55, 1., ao));
}`,cl="precision highp float; flat in int vGroup; out vec4 outColor; void main() { outColor = vec4(float(vGroup) / 255., 0., 0., 1.); }",nh="precision highp float; out vec4 outColor; void main() { outColor = vec4(0.); }",sh=`
${fc}
out vec3 vW, vN, vO; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vO = position; vN = normalize(transpose(inverse(mat3(modelMatrix))) * normal); gl_Position = place(w); }`,Kb=`
${sn}
in vec3 vW, vN, vO; uniform vec3 uIris; uniform sampler2D uNoise; uniform mat4 modelMatrix; uniform vec2 uGaze; uniform float uLid, uSlit, uShine;
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW), Vo = normalize(V * mat3(modelMatrix)); vec2 p = vO.xy - uGaze * vO.z + (vO.xy * .10 - (Vo.xy - uGaze) * .16) * smoothstep(.3, .9, vO.z); float r = length(p), an = atan(p.y, p.x) / (2. * PI);
  float ns = texture(uNoise, vec2(an * 2., r * .10)).r * .55 + texture(uNoise, vec2(an * 5., r * .16 + .3)).g * .30 + texture(uNoise, vec2(an * 11., r * .2)).b * .15, x = r + (ns - .5) * .62;
  vec3 a = min(uIris + vec3(.35, .25, 0.) + .10, 1.), c = x < .42 ? mix(a, uIris, clamp(x / .42, 0., 1.)) : x < .70 ? mix(uIris, uIris * .42, (x - .42) / .28) : mix(uIris * .42, uIris * .05, clamp((x - .70) / .22, 0., 1.));
  float s = pow(abs(p.x) / uSlit, 1.8) + sq(p.y / .70), w = fwidth(s) + .02; float dark = max(smoothstep(1. + w, 1. - w, s), smoothstep(.87, .92, r)); c = mix(c, vec3(.002, .002, .003), dark);
  float phi = atan(vO.y, vO.z), lid = smoothstep(-.03, .22, uLid - phi) * smoothstep(-.03, .16, phi + .628); float nv = clamp(dot(N, V), .02, 1.), f = .0816 + .9184 * pow5(1. - nv); vec3 R = reflect(-V, N), l, D = envAt(N, 1.); for (int i = 0; i < 3; i++) D += boxDiffuse(i, vW, N, l);
  vec3 L = envAt(R, .02) + boxSpec(0, vW, R, .002, .01) + boxSpec(1, vW, R, .002, .01) + boxSpec(2, vW, R, .002, .01), Lb = envAt(R, .25) + boxSpec(0, vW, R, .08, .01) + boxSpec(1, vW, R, .08, .01);
  vec3 body = c * (.55 + D * .65 + Lb * .35); outColor = encode(body * (1. - f) * mix(.22, 1., lid) * (1. + uShine) + L * f * mix(.1, 1., lid));
}`,Yb=`
${sn}
in vec3 vW, vN, vO;
void main() { vec3 N = normalize(vN), V = normalize(uEye - vW), R = reflect(-V, N); float f = .0222 + .9778 * pow5(1. - clamp(dot(N, V), 0., 1.)); vec3 L = envAt(R, .01) + boxSpec(0, vW, R, .001, .004) + boxSpec(1, vW, R, .001, .004) + boxSpec(2, vW, R, .001, .004); outColor = vec4(encode(L * f).rgb, 0.); }`,wd=`
uniform sampler2D uBack; uniform vec4 uBackBox;  // west, south, width, height in radians
vec4 cubicW(float v) { vec4 n = vec4(1., 2., 3., 4.) - v, s = n * n * n; float x = s.x, y = s.y - 4. * s.x, z = s.z - 4. * s.y + 6. * s.x; return vec4(x, y, z, 6. - x - y - z) / 6.; }
vec3 backAt(vec3 d) { vec2 sz = vec2(textureSize(uBack, 0)), q = (vec2(atan(d.x, d.y), asin(clamp(d.z, -1., 1.))) - uBackBox.xy) / uBackBox.zw * sz - .5, f = fract(q); q -= f; vec4 x = cubicW(f.x), y = cubicW(f.y), c = q.xxyy + vec2(-.5, 1.5).xyxy, s = vec4(x.xz + x.yw, y.xz + y.yw), o = (c + vec4(x.yw, y.yw) / s) / sz.xxyy; float sx = s.x / (s.x + s.y), sy = s.z / (s.z + s.w); return mix(mix(textureLod(uBack, o.yw, 0.).rgb, textureLod(uBack, o.xw, 0.).rgb, sx), mix(textureLod(uBack, o.yz, 0.).rgb, textureLod(uBack, o.xz, 0.).rgb, sx), sy); }
`,Jb="uniform mat4 uUnproject; out vec3 vD; uniform vec3 uEye; void main() { gl_Position = vec4(position.xy, 0., 1.); vec4 q = uUnproject * vec4(position.xy, 1., 1.); vD = q.xyz / q.w - uEye; }",Zb=`${sn}${wd} in vec3 vD; void main() { outColor = encode(backAt(normalize(vD)) * uDay); }`,oh="out vec2 vUv; void main() { gl_Position = vec4(position.xy, 1., 1.); vUv = position.xy * .5 + .5; }",Qb="precision highp float; uniform sampler2D uWall; uniform vec2 uAt; in vec2 vUv; out vec4 outColor; void main() { float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uAt, vec2(.06711056, .00583715)))) - .5; outColor = vec4(textureLod(uWall, vUv, 0.).rgb * (1. + n * .012), 1.); }",$b="uniform vec4 uRect; void main() { gl_Position = vec4(mix(uRect.xy, uRect.zw, position.xy * .5 + .5), -1., 1.); }",e_="precision highp float; out vec4 outColor; void main() { outColor = vec4(0., 0., 0., 1.); }",t_="in vec4 aVisA, aVisB, aVisC; uniform float uVis; out vec3 vW; out vec4 vA, vB; out float vC, vSky, vFar; void main() { vFar = length(position.xy); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vA = aVisA * uVis; vB = aVisB * uVis; vC = aVisC.x * uVis; vSky = aVisC.y; gl_Position = projectionMatrix * viewMatrix * w; }",a_=`${sn}${Ed}${wd}
in vec3 vW; in vec4 vA, vB; in float vC, vSky, vFar; uniform mat3 uTurn; uniform sampler2D uMirrorTex; uniform vec2 uView, uMirrorY, uAt; uniform float uHasMirror;
void main() {
  vec3 V = normalize(uEye - vW), d = -V; vec3 c = backAt(d) * uDay; vec2 uv = (gl_FragCoord.xy + uAt) / uView; uv.y = (uv.y * 2. - 1. - uMirrorY.x) / (uMirrorY.y - uMirrorY.x); float vis = open(shVis(vA, vB, vC, reflect(d, vec3(0., 0., 1.)) * uTurn)), near = 1. - vSky; vec4 m = vec4(0.); float lod = mix(3.7, 1.9, near);
  if (uHasMirror > .5) { for (int i = -2; i <= 2; i++) m += textureLod(uMirrorTex, uv + vec2(0., float(i) * .035 * vSky), lod) * (i == 0 ? .3 : abs(i) == 1 ? .22 : .13); } else m.a = (1. - vis) * .8; m *= smoothstep(.60, .30, vFar); float sky = mix(vSky, 1., smoothstep(.22, .30, vFar));
  float F = .04 + .96 * pow5(1. - clamp(V.z, 0., 1.)); c = c * mix(1., .10, clamp(m.a, 0., 1.)) * mix(.30, 1., smoothstep(0., .75, sky)) + m.rgb / max(1. - max(m.r, max(m.g, m.b)), .1) * F * 1.8; float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uAt, vec2(.06711056, .00583715)))) - .5; outColor = encode(c * (1. + n * .012));
}`,Tr="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",r_="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.x, -position.y, 0., 1.); }",Dr="precision highp float; precision highp sampler3D; precision highp samplerCube; in vec2 vUv; out vec4 o;",i_=`${Dr} uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst; vec3 s(vec2 d) { vec3 c = textureLod(uTex, vUv + d * uPx, 0.).rgb; if (uFirst > .5) { c = c / max(1. - max(c.r, max(c.g, c.b)), .016); c = min(c, 24.); } return c; }
void main() { vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.))) * .125 + (s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.)) + s(vec2(0., 2.))) * .0625; o = vec4(c, 1.); }`,n_=`${Dr} uniform sampler2D uTex; uniform vec2 uPx; uniform float uGain; void main() { vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += textureLod(uTex, vUv + vec2(x, y) * uPx, 0.).rgb * float((2 - abs(x)) * (2 - abs(y))); o = vec4(c / 16. * uGain, 1.); }`,s_=`${Dr} uniform sampler2D uTex; uniform vec2 uPx; float L(vec2 p) { vec3 c = textureLod(uTex, p, 0.).rgb; return sqrt(dot(c, vec3(.299, .587, .114))); }
void main() { vec2 X = vec2(uPx.x, 0.), Y = vec2(0., uPx.y); vec3 c = textureLod(uTex, vUv, 0.).rgb; o = vec4(c, 1.); float m = L(vUv), n = L(vUv + Y), s = L(vUv - Y), e = L(vUv + X), w = L(vUv - X), hi = max(m, max(max(n, s), max(e, w))), lo = min(m, min(min(n, s), min(e, w))), range = hi - lo; if (range < max(.022, hi * .09)) return;
  float ne = L(vUv + X + Y), nw = L(vUv - X + Y), se = L(vUv + X - Y), sw = L(vUv - X - Y), eh = abs(nw + sw - 2. * w) + 2. * abs(n + s - 2. * m) + abs(ne + se - 2. * e), ev = abs(nw + ne - 2. * n) + 2. * abs(w + e - 2. * m) + abs(sw + se - 2. * s); bool h = eh >= ev; float a = h ? s : w, b = h ? n : e, ga = abs(a - m), gb = abs(b - m), g = .25 * max(ga, gb), side = ga >= gb ? -1. : 1., mid = .5 * ((ga >= gb ? a : b) + m);
  vec2 off = (h ? Y : X) * side, step1 = h ? X : Y, p = vUv + off * .5, q1 = p - step1, q2 = p + step1; float d1 = L(q1) - mid, d2 = L(q2) - mid; bool r1 = abs(d1) >= g, r2 = abs(d2) >= g; const float K[8] = float[8](1., 1.5, 2., 2., 2., 4., 6., 8.);
  for (int i = 0; i < 8 && !(r1 && r2); i++) { if (!r1) { q1 -= step1 * K[i]; d1 = L(q1) - mid; r1 = abs(d1) >= g; } if (!r2) { q2 += step1 * K[i]; d2 = L(q2) - mid; r2 = abs(d2) >= g; } }
  float t1 = h ? vUv.x - q1.x : vUv.y - q1.y, t2 = h ? q2.x - vUv.x : q2.y - vUv.y, near = min(t1, t2); bool good = ((t1 < t2 ? d1 : d2) < 0.) != (m - mid < 0.); float shift = good ? .5 - near / (t1 + t2) : 0.; float sub = clamp(abs((2. * (n + s + e + w) + ne + nw + se + sw) / 12. - m) / range, 0., 1.); sub = sub * sub * (3. - 2. * sub); shift = max(shift, sub * sub * .6); o = vec4(textureLod(uTex, vUv + off * shift, 0.).rgb, 1.); }`,o_=`${Dr} uniform sampler2D uTex, uBloom; uniform sampler3D uLook; uniform float uGlow; uniform vec2 uRange, uFrom;
vec3 wide() { vec2 p = vUv * uFrom - .5, f = fract(p), g = 1. - f, c = floor(p) + .5; vec2 w0 = mix(f * (-.5 + f * (1. - .5 * f)), g * g * g / 6., .3333), w1 = mix(1. + f * f * (1.5 * f - 2.5), (4. - 6. * f * f + 3. * f * f * f) / 6., .3333), w3 = mix(f * f * (.5 * f - .5), f * f * f / 6., .3333), w2 = 1. - w0 - w1 - w3, m = w1 + w2, a = (c - 1.) / uFrom, b = (c + w2 / m) / uFrom, d = (c + 2.) / uFrom;
  vec4 s = vec4(textureLod(uTex, b, 0.).rgb, 1.) * m.x * m.y + vec4(textureLod(uTex, vec2(a.x, b.y), 0.).rgb, 1.) * w0.x * m.y + vec4(textureLod(uTex, vec2(d.x, b.y), 0.).rgb, 1.) * w3.x * m.y + vec4(textureLod(uTex, vec2(b.x, a.y), 0.).rgb, 1.) * m.x * w0.y + vec4(textureLod(uTex, vec2(b.x, d.y), 0.).rgb, 1.) * m.x * w3.y; return clamp(s.rgb / s.a, 0., .9836); }
void main() { vec3 c = uFrom.x > 0. ? wide() : textureLod(uTex, vUv, 0.).rgb; c = c / max(1. - max(c.r, max(c.g, c.b)), .016); c = mix(c, textureLod(uBloom, vUv, 0.).rgb, uGlow); vec3 x = clamp((log2(max(c, 1e-6)) - uRange.x) / (uRange.y - uRange.x), 0., 1.); c = texture(uLook, x * (32. / 33.) + .5 / 33.).rgb; float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 17., vec2(.06711056, .00583715)))) - .5; o = vec4(c + n / 255., 1.); }`,l_=`${Dr} uniform sampler2D uTex, uBloom; uniform sampler3D uLook; uniform float uGlow; uniform vec2 uRange; uniform vec4 uPart;
void main() { vec4 s = textureLod(uTex, vUv, 0.); if (s.a < .003) { o = vec4(0.); return; } vec3 c = s.rgb / s.a; c = c / max(1. - max(c.r, max(c.g, c.b)), .016); c = mix(c, textureLod(uBloom, uPart.xy + vUv * uPart.zw, 0.).rgb, uGlow); vec3 x = clamp((log2(max(c, 1e-6)) - uRange.x) / (uRange.y - uRange.x), 0., 1.); o = vec4(texture(uLook, x * (32. / 33.) + .5 / 33.).rgb * s.a, s.a); }`,lh=Tr,Td="vec3 dirOf(vec2 p, int f) { return normalize(f == 0 ? vec3(1., -p.y, -p.x) : f == 1 ? vec3(-1., -p.y, p.x) : f == 2 ? vec3(p.x, 1., p.y) : f == 3 ? vec3(p.x, -1., -p.y) : f == 4 ? vec3(p.x, -p.y, 1.) : vec3(-p.x, -p.y, -1.)); }",c_=`${Dr} uniform sampler2D uTex; uniform int uFace; uniform float uInner; ${Td} void main() { vec3 d = dirOf(vUv * 2. - 1., uFace); if (uInner > .5) d = vec3(d.x, -d.z, d.y); o = vec4(textureLod(uTex, vec2(atan(d.x, d.y) / 6.2831853 + .5, asin(clamp(d.z, -1., 1.)) / 3.14159265 + .5), 0.).rgb, 1.); }`,u_=`${Dr} uniform samplerCube uTex; uniform int uFace; uniform float uRough, uSize; ${Td}
void main() { vec3 N = dirOf(vUv * 2. - 1., uFace); if (uRough < .01) { o = vec4(textureLod(uTex, N, 0.).rgb, 1.); return; } vec3 up = abs(N.z) < .9 ? vec3(0., 0., 1.) : vec3(1., 0., 0.), T = normalize(cross(up, N)), B = cross(N, T), sum = vec3(0.); float a = uRough * uRough, w = 0.; const int K = 96;
  for (int i = 0; i < K; i++) { uint b = uint(i); b = (b << 16u) | (b >> 16u); b = ((b & 0x55555555u) << 1u) | ((b & 0xAAAAAAAAu) >> 1u); b = ((b & 0x33333333u) << 2u) | ((b & 0xCCCCCCCCu) >> 2u); b = ((b & 0x0F0F0F0Fu) << 4u) | ((b & 0xF0F0F0F0u) >> 4u); b = ((b & 0x00FF00FFu) << 8u) | ((b & 0xFF00FF00u) >> 8u); vec2 x = vec2((float(i) + .5) / float(K), float(b) * 2.3283064365386963e-10); float ph = 6.2831853 * x.x, ct = sqrt((1. - x.y) / (1. + (a * a - 1.) * x.y)), st = sqrt(1. - ct * ct); vec3 h = T * st * cos(ph) + B * st * sin(ph) + N * ct, l = 2. * dot(N, h) * h - N; float nl = dot(N, l); if (nl <= 0.) continue; float q = ct * ct * (a * a - 1.) + 1., pdf = a * a / (3.14159265 * q * q) / 4., lod = max(.5 * log2(6. * uSize * uSize / (float(K) * pdf * 12.566)) + 1., 0.); sum += textureLod(uTex, l, lod).rgb * nl; w += nl; }
  o = vec4(sum / w, 1.); }`,h_=`${Dr} uniform sampler2D uTex, uSoft; uniform float uBlur, uDim; vec3 open(vec3 c) { return c / max(1. - max(c.r, max(c.g, c.b)), .016); } void main() { vec3 c = open(textureLod(uTex, vUv, 0.).rgb); if (uBlur > 0.) c = mix(c, textureLod(uSoft, vUv, 0.).rgb, smoothstep(0., 1., uBlur)); c *= uDim; o = vec4(c / (1. + max(c.r, max(c.g, c.b))), 1.); }`,d_="precision highp float; uniform sampler2D uTex; in vec2 vUv; out vec4 outColor; void main() { outColor = textureLod(uTex, vUv, 0.); }",p_=["arbor_center","arbor_third","arbor_idler","bridge","cock_escape","ratchet","arbor_fly","arbor_barrel","cock_balance","cock_barrel","cock_fly","drumset","case"],ch={gear_center:-8.3,gear_third:-5.7,gear_idler:-12.6,gear_fly:-19.7},f_=1.05,uh={gear_crown:[24,-18],gear_setting:[2.959,30.969]},m_=-11.35,pi=(e,t)=>e.attributes[t];function g_(e,t){let a=t.centers,r=[...t.groups,...p_],i={...a,arbor_center:a.gear_center,arbor_third:a.gear_third,arbor_idler:a.gear_idler,arbor_fly:a.gear_fly,arbor_barrel:a.barrel,ratchet:a.barrel,bridge:a.gear_center,cock_escape:a.escape,cock_balance:a.balance,cock_barrel:a.barrel,cock_fly:a.gear_fly,drumset:[-3,t.drum[0]],case:[0,0]},n=e.extras,s=pi(e,"POSITION"),l=s.count,o=s.array,c=pi(e,"_LOCAL").array,u=pi(e,"_EXTRA").array,d=(w,L)=>n.lo[L]+(o[4*w+L]/65534+.5)*(n.hi[L]-n.lo[L]),p=w=>r.indexOf(w),m=t.mats.indexOf("brass_line"),_=t.mats.indexOf("steel_polish"),A=[m,_,t.mats.indexOf("blue")],g=t.mats.indexOf("c_inner"),f=new Map;for(let w=0;w<l;w++){let L=r[u[4*w+2]],P=d(w,2),O=P-c[4*w+2]/32767*n.loc/f_,U=(z,J=.06)=>Math.abs(O-z)<J;if(ch[L]!==void 0){U(ch[L],.2)||(u[4*w+2]=p(L.replace("gear","arbor")));continue}if(L!=="still")continue;let G=d(w,0),X=d(w,1),ne=u[4*w+3],K=(z,J)=>Math.hypot(G-z[0],X-z[1])<J,le=null;if(ne===m||A.includes(ne)&&P>-16&&X<-11&&G<18&&G>-21&&!U(-1.5)&&!U(-11.9))le="drumset";else if(U(-11.9)&&P>-14)le="cock_fly";else if(U(-1.5)&&P>-4.6)le="bridge";else if(U(-2.1)&&P>-4.6)le="cock_escape";else if(U(-1.1,.08)&&P>-4)le="cock_balance";else if(U(-4.85,.04)&&P>-5)le="ratchet";else if(P>-7.1&&[-5,-4.7,-3.8,-3.65].some(z=>U(z,.04)))le="cock_barrel";else if(U(0,.1)&&K(a.barrel,1.9)&&ne===_)le="arbor_barrel";else for(let z in uh)K(uh[z],3.2)&&(U(z==="gear_crown"?-10.8:-10.5)?le=z:U(0,.1)&&f.set(w,z));(le||ne!==g)&&(u[4*w+2]=p(le??"case"))}let b=new Map,y=w=>{let L=w.slice();for(let P=0;P<w.length;P+=3)if(!(!f.get(w[P])||Math.min(d(w[P],2),d(w[P+1],2),d(w[P+2],2))<m_))for(let O=0;O<3;O++){let U=w[P+O];b.has(U)||b.set(U,l+b.size),L[P+O]=b.get(U)}return L},E=y(e.index.array),S=y(n.lod);for(let w of Object.values(e.attributes)){let L=new w.array.constructor((l+b.size)*w.size);L.set(w.array);for(let[P,O]of b)for(let U=0;U<w.size;U++)L[O*w.size+U]=w.array[P*w.size+U];w.array=L,w.count=l+b.size}{let w=pi(e,"_EXTRA").array;for(let[L,P]of b)w[4*P+2]=p(f.get(L))}let x=pi(e,"POSITION").array,h=24,v=w=>{let L=new Uint32Array(h+1),P=new Uint8Array(w.length/3);for(let U=0;U<P.length;U++){let G=(x[4*w[3*U]+2]+x[4*w[3*U+1]+2]+x[4*w[3*U+2]+2])/196602+.5;P[U]=Math.min(h-1,Math.max(0,Math.floor((1-G)*h))),L[P[U]+1]++}for(let U=0;U<h;U++)L[U+1]+=L[U];let O=new Uint32Array(w.length);for(let U=0;U<P.length;U++){let G=L[P[U]]++;O[3*G]=w[3*U],O[3*G+1]=w[3*U+1],O[3*G+2]=w[3*U+2]}return O};return e.index={...e.index,array:v(E)},n.lod=v(S),{names:r,centers:i}}function v_(e,t){let a=e.extras,r=pi(e,"POSITION"),i=r.count,n=r.array,s=pi(e,"_EXTRA").array,l=y=>[0,1,2].map(E=>a.lo[E]+(n[4*y+E]/65534+.5)*(a.hi[E]-a.lo[E])),o=(y,E)=>y[0]*E[0]+y[1]*E[1]+y[2]*E[2],c=(y,E)=>[y[1]*E[2]-y[2]*E[1],y[2]*E[0]-y[0]*E[2],y[0]*E[1]-y[1]*E[0]],u=y=>{let E=Math.hypot(...y);return y.map(S=>S/E)},d=t.eyes.map((y,E)=>{let S=y.slice(12,15),x=u(y.slice(8,11)),h=u(y.slice(4,7)),v=c(h,x),w=E?1:-1,L=u([0,1,2].map(X=>h[X]+v[X]*-.196*w)),P=u(c(L,x)),O=c(x,P),U=26*Math.PI/180,G=36*Math.PI/180;return{c:S,axis:P,z:x,over:[0,1,2].map(X=>O[X]*Math.cos(U)-x[X]*Math.sin(U)),under:[0,1,2].map(X=>-O[X]*Math.cos(G)-x[X]*Math.sin(G))}}),p=y=>d.some(E=>{let S=[y[0]-E.c[0],y[1]-E.c[1],y[2]-E.c[2]];return Math.hypot(...S)<.0128&&Math.abs(o(S,E.axis))>.0118}),m=new Uint32Array(i).map((y,E)=>E),_=y=>{for(;m[y]!==y;)y=m[y]=m[m[y]];return y},A=new Map,g=e.index.array;for(let y=0;y<i;y++){if(s[4*y+3]===19&&p(l(y)))continue;let E=n[4*y]+","+n[4*y+1]+","+n[4*y+2],S=A.get(E);S===void 0?A.set(E,y):m[_(y)]=_(S)}for(let y=0;y<g.length;y+=3)m[_(g[y])]=_(g[y+1]),m[_(g[y+2])]=_(g[y+1]);let f=new Map;for(let y=0;y<i;y++){let E=s[4*y+3];if(E!==16&&E!==19)continue;let S=_(y),x=l(y),h=f.get(S);h||f.set(S,h={list:[],ok:[...d,...d].map(()=>!0)}),h.list.push(y),[...d,...d].forEach((v,w)=>{if(!h.ok[w])return;let L=[x[0]-v.c[0],x[1]-v.c[1],x[2]-v.c[2]],P=Math.hypot(...L),O=o(L,w<d.length?v.over:v.under);h.ok[w]=E===19?Math.abs(P-.01225)<2e-4&&O>-6e-4:Math.abs(P-.01232)<7e-4&&Math.abs(O)<7e-4})}let b=0;for(let y of f.values())y.ok.forEach((E,S)=>{if(E){b++;for(let x of y.list)s[4*x+2]=S+1}});return d.found=b,d}function b_(e,t){let{c:a,n:r,r:i}=t.holes[0],n=t.doorMatrix,s=(ue,de)=>ue.map((Le,De)=>Le-de[De]),l=(ue,de)=>ue[0]*de[0]+ue[1]*de[1]+ue[2]*de[2],o=(ue,de)=>[ue[1]*de[2]-ue[2]*de[1],ue[2]*de[0]-ue[0]*de[2],ue[0]*de[1]-ue[1]*de[0]],c=ue=>{let de=Math.hypot(...ue);return ue.map(Le=>Le/de)},u=c([1-r[0]*r[0],-r[0]*r[1],-r[0]*r[2]]),d=o(r,u),p=ue=>{let de=s(ue,a),Le=l(de,u),De=l(de,d);return[Math.atan2(De,Le),Math.hypot(Le,De),l(de,r)]},m=ue=>{let de=ue.extras,Le=ue.attributes.POSITION.array;return{at:De=>[0,1,2].map(qe=>de.lo[qe]+(Le[4*De+qe]/65534+.5)*(de.hi[qe]-de.lo[qe])),put:(De,qe)=>{for(let Je=0;Je<3;Je++)Le[4*De+Je]=Math.max(-32767,Math.min(32767,Math.round(((qe[Je]-de.lo[Je])/(de.hi[Je]-de.lo[Je])-.5)*65534)))}}},_=m(e.body),A=e.body.index.array,[g,f]=e.body.extras.split,b=new Map;for(let ue=g;ue<f;ue++)if(!b.has(A[ue])){let de=p(_.at(A[ue]));Math.abs(de[1]-i)<5e-5&&b.set(A[ue],de)}let y=[...b.values()].sort((ue,de)=>ue[0]-de[0]),E=11,S=2*E+1,x=ue=>{let de=[1];for(let Le=1;Le<=E;Le++)de.push(Math.cos(Le*ue),Math.sin(Le*ue));return de},h=ue=>{let de=Array.from({length:S},()=>new Float64Array(S+1));for(let[De,,qe]of ue){let Je=x(De);for(let ft=0;ft<S;ft++){for(let I=0;I<S;I++)de[ft][I]+=Je[ft]*Je[I];de[ft][S]+=Je[ft]*qe}}for(let De=0;De<S;De++){de[De][De]+=1e-6;let qe=De;for(let Je=De+1;Je<S;Je++)Math.abs(de[Je][De])>Math.abs(de[qe][De])&&(qe=Je);[de[De],de[qe]]=[de[qe],de[De]];for(let Je=0;Je<S;Je++)if(Je!==De){let ft=de[Je][De]/de[De][De];for(let I=De;I<=S;I++)de[Je][I]-=ft*de[De][I]}}let Le=de.map((De,qe)=>De[S]/De[qe]);return De=>x(De).reduce((qe,Je,ft)=>qe+Je*Le[ft],0)},v=.0046,w=new Set,L=[];for(let ue=g;ue<f;ue++)if(!w.has(A[ue])){w.add(A[ue]);let de=p(_.at(A[ue]));Math.abs(de[1]-i+v)<9e-4&&L.push(de)}let P=h(y),O=h(L),U=y.map(([ue,,de])=>[ue,P(ue)-de]),G=ue=>{let de=U.findIndex(ft=>ft[0]>ue);de<0&&(de=0);let Le=U[(de||U.length)-1],De=U[de],qe=ft=>(ft+4*Math.PI)%(2*Math.PI),Je=qe(De[0]-Le[0])||1;return Le[1]+(De[1]-Le[1])*Math.min(1,qe(ue-Le[0])/Je)},X=0;for(let[ue,[de,,Le]]of b){let De=P(de)-Le;X=Math.max(X,Math.abs(De)),_.put(ue,_.at(ue).map((qe,Je)=>qe+r[Je]*De))}let ne=m(e.parts),K=e.parts.attributes._EXTRA.array,le=[0,1,2].map(ue=>n.slice(4*ue,4*ue+3)),z=n.slice(12,15),J=t.mats.indexOf("c_inner");for(let ue=0;ue<K.length/4;ue++)if(K[4*ue+3]===J){let de=ne.at(ue),Le=s(de,z),[De,qe,Je]=p(le.map(I=>l(I,Le)));if(qe<i-.0014||qe>i+.0014||Math.abs(Je-P(De))>.006)continue;let ft=G(De);ne.put(ue,de.map((I,ht)=>I+ft*(le[0][ht]*r[0]+le[1][ht]*r[1]+le[2][ht]*r[2])))}let be=180,Ae=12,ae=.00155,$=[],Ee=[],_e=[],ze=ue=>{let de=Math.cos(ue),Le=Math.sin(ue),De=P(ue)-8e-4;return[0,1,2].map(qe=>a[qe]+(i-2e-4)*(u[qe]*de+d[qe]*Le)+r[qe]*De)};for(let ue=0;ue<be;ue++){let de=ue/be*2*Math.PI,Le=ze(de),De=c(s(ze(de+.01),ze(de-.01))),qe=c(s(Le,a).map((I,ht)=>I-r[ht]*l(s(Le,a),r))),Je=c(o(De,qe)),ft=o(Je,De);for(let I=0;I<Ae;I++){let ht=I/Ae*2*Math.PI,rt=[0,1,2].map(xt=>ft[xt]*Math.cos(ht)+Je[xt]*Math.sin(ht));Ee.push(rt),$.push(Le.map((xt,Ne)=>xt+rt[Ne]*ae));let wt=(I+1)%Ae,we=(ue+1)%be;_e.push(ue*Ae+I,we*Ae+I,we*Ae+wt,ue*Ae+I,we*Ae+wt,ue*Ae+wt)}}let xe=ue=>{let de=P(ue),Le=O(ue),De=.0016*Math.hypot(1,(de-Le)/v),qe=5e-4,Je=[0,1,2].map(ht=>u[ht]*Math.cos(ue)+d[ht]*Math.sin(ue)),ft=(ht,rt)=>a.map((wt,we)=>wt+Je[we]*(i-ht)+r[we]*rt),I=ht=>de+(Le-de)*ht/v-De-qe;return[ft(6e-4,I(6e-4)),ft(v-9e-4,I(v-9e-4)),ft(v-5e-4,I(v-5e-4)+1e-4),ft(v-1e-4,I(v)+qe+4e-4)]};for(let ue=0;ue<3;ue++){let de=$.length;for(let Le=0;Le<be;Le++){let De=Le/be*2*Math.PI,qe=xe(De),Je=s(qe[ue+1],qe[ue]),ft=c(o(Je,s(xe(De+.01)[ue],xe(De-.01)[ue]))),I=l(ft,r)>0?-1:1;for(let rt of[qe[ue],qe[ue+1]])$.push(rt),Ee.push(ft.map(wt=>wt*I));let ht=(Le+1)%be;_e.push(de+2*Le,de+2*ht,de+2*ht+1,de+2*Le,de+2*ht+1,de+2*Le+1)}}if(!t.hinge){let ue=[0,1,.35],de=c(s(ue,r.map(Ne=>Ne*l(ue,r)))),Le=a.map((Ne,Ge)=>Ne+de[Ge]*(i+.0035)+r[Ge]*.004),De=o(de,r),qe=Ne=>{let Ge=s(Ne,z);return le.map(Ct=>l(Ct,Ge))},Je=Ne=>Ne,ft=Ne=>le.map(Ge=>l(Ge,Ne)),I=(Ne,Ge,Ct)=>Le.map((N,T)=>N+de[T]*Ne+r[T]*Ge+De[T]*Ct),ht=(Ne,Ge,Ct,N)=>{let T=$.length,W=Ne.length;for(let he of Ne)for(let[ie,Me]of he)$.push(Ct(ie)),Ee.push(N(Me));for(let he=0;he<W-1;he++)for(let ie=0;ie<Ge;ie++){let Me=he*Ge+ie,ye=he*Ge+(ie+1)%Ge,B=Me+Ge,ce=ye+Ge;for(let Se of[[Me,B,ce],[Me,ce,ye]]){let Ve=Se.map(V=>$[T+V]),C=o(s(Ve[1],Ve[0]),s(Ve[2],Ve[0])),H=Se.reduce((V,Y)=>V.map((se,oe)=>se+Ee[T+Y][oe]),[0,0,0]);l(C,H)<0&&Se.reverse(),_e.push(...Se.map(V=>T+V))}}},rt=(Ne,Ge,Ct,N,T)=>{let W=[[0,0],[.003,Ct[1]*.42],[.0012,Ct[1]*.92],Ct],he=[],ie=16;for(let Me=0;Me<=14;Me++){let ye=Me/14,B=1-ye,ce=[0,1].map(Y=>B**3*W[0][Y]+3*B*B*ye*W[1][Y]+3*B*ye*ye*W[2][Y]+ye**3*W[3][Y]),Se=[0,1].map(Y=>3*B*B*(W[1][Y]-W[0][Y])+6*B*ye*(W[2][Y]-W[1][Y])+3*ye*ye*(W[3][Y]-W[2][Y])),Ve=Math.hypot(...Se),C=[-Se[1]/Ve,Se[0]/Ve],H=Ge*(1+.55*ye**3)/2,V=75e-5;he.push(Array.from({length:ie},(Y,se)=>{let oe=(se+.5)/ie*2*Math.PI,ee=Math.cos(oe),pe=Math.sin(oe),We=Math.sign(ee)*Math.abs(ee)**.45*H,Ce=Math.sign(pe)*Math.abs(pe)**.7*V,fe=c([Math.sign(ee)*Math.abs(ee)**1.55/H*V,Math.sign(pe)*Math.abs(pe)**1.3]);return[I(ce[0]+C[0]*Ce,ce[1]+C[1]*Ce,Ne+We),[0,1,2].map(Ye=>De[Ye]*fe[0]+(de[Ye]*C[0]+r[Ye]*C[1])*fe[1])]}))}ht(he,ie,N,T)},wt=Ne=>{ht(Ne.map(([Ge,Ct],N)=>{let T=Ne[Math.max(0,N-1)],W=Ne[Math.min(Ne.length-1,N+1)],he=c([W[1]-T[1],W[0]-T[0]]);return Array.from({length:20},(ie,Me)=>{let ye=Me/20*2*Math.PI,B=[0,1,2].map(ce=>de[ce]*Math.cos(ye)+r[ce]*Math.sin(ye));return[Le.map((ce,Se)=>ce+B[Se]*Ct+De[Se]*Ge),B.map((ce,Se)=>ce*he[1]-De[Se]*he[0])]})}),20,qe,ft)},we=Math.atan2(l(de,d),l(de,u)),xt=Ne=>{let Ge=we+(l(De,d)*l(de,u)-l(De,u)*l(de,d))*Ne/i;return[-.0037-Ne*Ne/(2*i),P(Ge)-.0048]};for(let Ne of[-.0065,.0065])rt(Ne,.0052,xt(Ne),Je,Je);rt(0,.0034,[xt(0)[0]+4e-4,xt(0)[1]-4e-4],qe,ft),wt([[-.0019,0],[-.0019,.0018],[-.0016,.0021],[.0016,.0021],[.0019,.0018],[.0019,0]]);for(let Ne of[-1,1])wt([0,.25,.5,.75,1].map(Ge=>[Ne*(.0108+.0016*Math.sin(Ge*Math.PI/2)),.0015*Math.cos(Ge*Math.PI/2)]))}let ke=[0,1,2].map(ue=>Math.min(...$.map(de=>de[ue]))),Xe=[0,1,2].map(ue=>Math.max(...$.map(de=>de[ue]))),Be=200,Rt=$.length,Ut=(ue,de,Le=!0)=>{let De=new ue(Rt*4);for(let qe=0;qe<Rt;qe++)De.set(de(qe),4*qe);return{array:De,size:4,normalized:Le,count:Rt}},kt=t.mats.indexOf("c_wire"),Ft=new Uint32Array(_e);return{worst:X,index:{array:Ft},extras:{lo:ke,hi:Xe,loc:Be,lod:Ft},attributes:{POSITION:Ut(Int16Array,ue=>[...$[ue].map((de,Le)=>Math.round(((de-ke[Le])/(Xe[Le]-ke[Le])-.5)*65534)),0]),_LOCAL:Ut(Int16Array,ue=>[...$[ue].map(de=>Math.round(de*1e3/Be*32767)),0]),NORMAL:Ut(Int8Array,ue=>[...Ee[ue].map(de=>Math.round(de*127)),0]),_BAKE:Ut(Uint8Array,()=>[40,31,21,235]),_EXTRA:Ut(Uint8Array,()=>[255,255,0,kt],!1)}}}var Tn=[{m:[-.051928,-.027165,.219729],n:[-.882341,.455499,.118298],e:[.45872,.888581,0],f:[-.105117,.054266,-.992978],r:[.010929,115e-6,23e-5,591e-6,-.001114,52e-6,-5e-5,-72e-6,-9e-5],h:[934e-6,15e-6,-92e-6,-.001154,35e-6,99e-6,175e-6,-57e-6,106e-6]},{m:[-.051078,-.065736,.214916],n:[-.876733,-.48014,-.02838],e:[-.480334,.877086,0],f:[.024892,.013632,-.999597],r:[.010938,24e-6,-57e-6,.001022,744e-6,-4e-5,11e-6,31e-6,119e-6],h:[938e-6,-29e-6,-35e-6,-94e-5,159e-6,-86e-6,275e-6,-88e-6,-6e-5]}];function __(e,t,a){if(Math.hypot(...Tn[0].m.map((S,x)=>S-t.eyes[0][12+x]))>.012)throw new Error("figure: the rings round the eyes were measured on another model");let r=(S,x)=>{let h=S[0];for(let v=1;v<=4;v++)h+=S[2*v-1]*Math.cos(v*x)+S[2*v]*Math.sin(v*x);return h},i=(S,x)=>S[0]*x[0]+S[1]*x[1]+S[2]*x[2],n=(S,x)=>{let h=x.map((P,O)=>P-S.m[O]),v=i(h,S.e),w=i(h,S.f),L=Math.atan2(w,v);return[Math.hypot(v,w)-r(S.r,L),L,i(h,S.n)]},s=(S,x,h=0,v=1)=>[0,1,2].map(w=>S.m[w]+(S.e[w]*Math.cos(x)+S.f[w]*Math.sin(x))*r(S.r,x)*v+S.n[w]*(h||r(S.h,x)-2e-4)),l=e.body.extras,o=e.body.attributes.POSITION.array,c=o.length/4,u=S=>[0,1,2].map(x=>l.lo[x]+(o[4*S+x]/65534+.5)*(l.hi[x]-l.lo[x])),d=new Map;for(let S=0;S<c;S++){let x=u(S);Tn.forEach((h,v)=>{if(Math.abs(x[2]-h.m[2])>.02)return;let[w,L,P]=n(h,x);w<0&&Math.abs(P)<.016&&d.set(S,[v,L])})}let p=S=>{let x=[];for(let h=0;h<S.length;h+=3)d.has(S[h])&&d.has(S[h+1])&&d.has(S[h+2])||x.push(S[h],S[h+1],S[h+2]);return new Uint32Array(x)},[m,_]=l.split,A=e.body.index.array,g=p(A.subarray(0,m)),f=A.subarray(m),b=new Uint32Array(g.length+f.length);b.set(g),b.set(f,g.length),e.body.index={...e.body.index,array:b},l.split=[g.length,g.length+_-m],l.lod=p(a(l.lod).array);for(let[S,[x,h]]of d)s(Tn[x],h).forEach((v,w)=>{o[4*S+w]=Math.max(-32767,Math.min(32767,Math.round(((v-l.lo[w])/(l.hi[w]-l.lo[w])-.5)*65534)))});let y=64,E=[];for(let S of Tn){let x=S.m.map((h,v)=>h+S.n[v]*-.0106);for(let h=0;h<y;h++){let v=h/y*2*Math.PI,w=(h+1)/y*2*Math.PI,L=s(S,v),P=s(S,w),O=s(S,v,-.0106),U=s(S,w,-.0106);E.push(...L,...P,...U,...L,...U,...O,...O,...U,...x)}}return{holes:Tn.map(S=>({c:S.m,n:S.n,r:S.r[0],rim:x=>n(S,x)[0]>0})),dark:new Float32Array(E)}}var hh=45e4,x_=80,dh=150,hi=(e,t,a)=>Math.min(a,Math.max(t,e)),An=[[0,0],[.17,.05],[-.17,-.05],[-.05,.17],[.05,-.17],[.09,-.12],[-.09,.12],[.12,.14],[-.12,-.14]];function M_(e,t,a){let r=[],i=[];for(let n=0;n<e.length;n+=3)(a.has(t[4*e[n]+2])?r:i).push(e[n],e[n+1],e[n+2]);return[new Xt(new Uint32Array(r),1),new Xt(new Uint32Array(i),1)]}function y_(e){let{renderer:t,canvas:a,scene:r,camera:i,target:n,pass:s,canvasTo:l,keep:o,sizes:c,detail:u,shared:d,finalMat:p,finalU:m,overMat:_,overU:A,addMat:g,addU:f,cat:b}=e,y=new di,E=new WeakMap;y.matrixAutoUpdate=y.matrixWorldAutoUpdate=!1;let S=0,x=0,h="",v=0,w=null,L=!1,P=0,O=hh,U=0,G=17,X=1,ne=0,K=!1,le=null,z=null,J=null,be=null,Ae=null,ae=0,$=null,Ee=null,_e=null,ze=[],xe={first:.9,more:1},ke=C=>{let H=new ma(C.geometry,C.material);return H.frustumCulled=H.matrixAutoUpdate=H.matrixWorldAutoUpdate=!1,H},Xe=(C,H,V)=>{let Y=o(new Ca);for(let oe of Object.keys(C.geometry.attributes))Y.setAttribute(oe,C.geometry.attributes[oe]);V&&Y.setIndex(V);let se=ke({geometry:Y,material:H});return se.of=C,se},Be=(C,H)=>{let V=o(new Ki({glslVersion:gi,vertexShader:C.vertexShader,defines:C.defines,side:C.side,...H}));return V.uniforms=C.uniforms,V},Rt=C=>Be(C,{fragmentShader:nh,colorWrite:!1}),Ut=o(new Ki({glslVersion:gi,vertexShader:p.vertexShader.replace(Tr,r_),fragmentShader:p.fragmentShader,depthTest:!1,depthWrite:!1,side:ha}));Ut.uniforms=m;let kt={transparent:!0,blending:fi,blendDst:Dn},Ft=o(new Ki({glslVersion:gi,vertexShader:p.vertexShader,fragmentShader:nh,depthTest:!1,depthWrite:!1,...kt,blendSrc:gh})),ue=o(new Ki({glslVersion:gi,vertexShader:_.vertexShader,fragmentShader:_.fragmentShader,depthTest:!1,depthWrite:!1,...kt,blendSrc:Dn,blendDst:mi}));ue.uniforms=A;function de(){let C=e.works.map(({mesh:Y,groups:se,turning:oe,lods:ee,points:pe,...We})=>{let Ce=new Set(oe.keys()),fe=ee.map(oa=>M_(oa.array,se,Ce)),Ye=Xe(Y,Y.material,fe[0][0]),$e=Xe(Y,Y.material,fe[0][1]),Ot=Xe(Y,Rt(Y.material),fe[0][1]);$e.matrix.copy(Y.matrix),$e.matrixWorldAutoUpdate=!0,$e.visible=!1,b.add($e),Ot.renderOrder=-2,y.add(Ye,Ot);let zt=new Map,{array:mt,by:st,from:Ht}=pe;for(let oa of new Set(fe[0][0].array)){let Qt=se[4*oa+2],{at:[xa,Ma],drum:jt}=oe.get(Qt),da=[0,1,2].map(Na=>Ht[Na]+st[Na]*mt[4*oa+Na]),$t=jt?da[0]:da[2],La=jt?Math.hypot(da[1]-xa,da[2]-Ma):Math.hypot(da[0]-xa,da[1]-Ma),la=zt.get(Qt);la?(La>la[0]&&(la[0]=La),$t<la[1]&&(la[1]=$t),$t>la[2]&&(la[2]=$t)):zt.set(Qt,[La,$t,$t])}let Pt=[];for(let[oa,[Qt,xa,Ma]]of zt){let{at:[jt,da],drum:$t}=oe.get(oa);for(let La=0;La<16;La++)for(let la of[xa,Ma]){let Na=jt+1.02*Qt*Math.cos(La*Math.PI/8),vr=da+1.02*Qt*Math.sin(La*Math.PI/8);Pt.push($t?[la,Na,vr]:[Na,vr,la])}}return{mesh:Y,go:Ye,stay:$e,veil:Ot,cut:fe,ring:Pt,...We}}),H=e.covers.map(Y=>{let se=Xe(Y,Rt(Y.material),new Xt(new Uint32Array(3),1));return se.renderOrder=-2,y.add(se),se}),V=Xe(e.crystal,Be(e.crystal.material,{fragmentShader:e.crystal.material.fragmentShader,transparent:!0,depthWrite:!1,blending:fi,blendSrc:_h,blendDst:mi}),e.crystal.geometry.index);return V.renderOrder=5,y.add(V),{works:C,covers:H,glass:V}}async function Le(){z=de();let C=n(4,4,{depthBuffer:!0,samples:c().samples}),H=n(4,4),V=n(4,4),Y=new di;Y.add(...[_,g,Ut,Ft,ue].map(oe=>new ma(e.quadGeo,oe))),t.setRenderTarget(C);let se=[t.compileAsync(y,i),t.compileAsync(Y,i)];if(t.setRenderTarget(null),await Promise.all(se),e.gone())return!1;t.setRenderTarget(C),t.render(y,i),A.uTex.value=A.uBloom.value=f.uTex.value=H.texture;for(let oe of[_,g,Ft,ue])s(oe,V);{let oe=n(4,4,{type:Da});m.uTex.value=m.uBloom.value=H.texture,s(Ut,oe),oe.dispose()}for(let oe of[C,H,V])oe.dispose();return t.setRenderTarget(null),!0}let De=new Dt,qe=new q,Je=C=>De.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(C.matrixWorld).elements;function ft(C){let{FW:H,FH:V}=c(),{array:Y,stride:se,by:oe,from:ee}=C.points,pe=Je(C),We=Y.length/se,Ce=new Float32Array(2*We);for(let fe=0;fe<We;fe++){let Ye=ee[0]+oe[0]*Y[se*fe],$e=ee[1]+oe[1]*Y[se*fe+1],Ot=ee[2]+oe[2]*Y[se*fe+2],zt=pe[3]*Ye+pe[7]*$e+pe[11]*Ot+pe[15];Ce[2*fe]=((pe[0]*Ye+pe[4]*$e+pe[8]*Ot+pe[12])/zt*.5+.5)*H,Ce[2*fe+1]=((pe[1]*Ye+pe[5]*$e+pe[9]*Ot+pe[13])/zt*.5+.5)*V}return Ce}function I(){let{FW:C,FH:H}=c(),V=[1/0,1/0,-1/0,-1/0];for(let{mesh:We,go:Ce,veil:fe,hole:Ye,ring:$e}of z.works){let Ot=qe.set(...Ye.c).applyMatrix4(b.matrixWorld).clone(),zt=qe.set(...Ye.n).transformDirection(b.matrixWorld).dot(Ot.negate().add(d.uEye.value))>0;if(Ce.visible=fe.visible=zt,Ye.glass&&(z.glass.visible=zt),!zt)continue;let mt=Je(We);for(let[st,Ht,Pt]of $e){let oa=mt[3]*st+mt[7]*Ht+mt[11]*Pt+mt[15],Qt=((mt[0]*st+mt[4]*Ht+mt[8]*Pt+mt[12])/oa*.5+.5)*C,xa=((mt[1]*st+mt[5]*Ht+mt[9]*Pt+mt[13])/oa*.5+.5)*H;V[0]=Math.min(V[0],Qt),V[1]=Math.min(V[1],xa),V[2]=Math.max(V[2],Qt),V[3]=Math.max(V[3],xa)}}if(!(V[2]>0&&V[3]>0&&V[0]<C&&V[1]<H))return null;let Y=Math.max(0,Math.floor((V[0]-2)/8)*8),se=Math.max(0,Math.floor((H-V[3]-2)/8)*8),oe=Math.min(Math.ceil((V[2]+2-Y)/8)*8,Math.ceil((C-Y)/8)*8),ee=Math.min(Math.ceil((H-V[1]+2-se)/8)*8,Math.ceil((H-se)/8)*8),pe=hi(Math.floor(8*Math.sqrt(c().room*X/(oe*ee))),2,8)/8;return{x:Y,y:H-se-ee,top:se,w:oe,h:ee,k:pe,pw:oe*pe,ph:ee*pe}}function ht(){y.children.forEach(H=>H.matrixWorld.copy(H.of.matrixWorld));let C=wt();for(let{cut:H,go:V,veil:Y}of z.works)V.geometry.setIndex(H[C][0]),Y.geometry.setIndex(H[C][1])}function*rt(C,H){u(!wt(),!0);let{of:V,geometry:Y}=C,se=V.geometry.index.array,oe=E.get(se);if(!oe){let st=new Uint8Array(V.points.array.length/V.points.stride),Ht=0;for(let Pt=0;Pt<se.length;Pt++)st[se[Pt]]||(st[se[Pt]]=1,Ht++);oe=new Uint32Array(Ht),Ht=0;for(let Pt=0;Pt<st.length;Pt++)st[Pt]&&(oe[Ht++]=Pt);E.set(se,oe),yield .3}let ee=ft(V);yield .3;for(let st=0;st<oe.length;st++){let Ht=ee[2*oe[st]],Pt=ee[2*oe[st]+1];Ht<H[0]&&(H[0]=Ht),Ht>H[2]&&(H[2]=Ht),Pt<H[1]&&(H[1]=Pt),Pt>H[3]&&(H[3]=Pt)}if(C.visible=!1,!_e)return;let{x:pe,y:We,w:Ce,h:fe}=_e,Ye=pe+Ce,$e=We+fe,Ot=V.material.side===Lr;for(let st of Object.keys(V.geometry.attributes))Y.attributes[st]!==V.geometry.attributes[st]&&Y.setAttribute(st,V.geometry.attributes[st]);Y.index.count<se.length&&Y.setIndex(new Xt(new Uint32Array(se.length),1));let zt=Y.index.array,mt=0;for(let st=0;st<se.length;st+=3){st&&st%15e4===0&&(yield .3);let Ht=se[st],Pt=se[st+1],oa=se[st+2],Qt=ee[2*Ht],xa=ee[2*Pt],Ma=ee[2*oa];if(Qt<pe&&xa<pe&&Ma<pe||Qt>Ye&&xa>Ye&&Ma>Ye)continue;let jt=ee[2*Ht+1],da=ee[2*Pt+1],$t=ee[2*oa+1];jt<We&&da<We&&$t<We||jt>$e&&da>$e&&$t>$e||Ot&&(xa-Qt)*($t-jt)<(Ma-Qt)*(da-jt)||(zt[mt++]=Ht,zt[mt++]=Pt,zt[mt++]=oa)}C.visible=mt>0,Y.setDrawRange(0,mt),Y.index.clearUpdateRanges(),Y.index.addUpdateRange(0,Math.max(3,mt)),Y.index.needsUpdate=!0,yield .3}let wt=()=>{let{FH:C,zoom:H}=c();return H*C>1700?0:1},we=null,xt=["width","height","margin","objectFit","objectPosition","transformOrigin","transform"],Ne=()=>{if(we)for(let C of xt)a.style[C]=we[C]};function Ge(){let{FW:C,FH:H}=c(),{left:V,top:Y,width:se,height:oe}=a.getBoundingClientRect(),{x:ee,top:pe,k:We}=_e??{x:0,top:-9,k:1};we=Object.fromEntries(xt.map(Ce=>[Ce,a.style[Ce]])),Object.assign($.style,{left:V+"px",top:Y+"px",width:se+"px",height:oe+"px"}),Ge.to={width:C*We+"px",height:H*We+"px",margin:`0 ${se-C*We}px ${oe-H*We}px 0`,objectFit:"none",objectPosition:`${ee*We}px ${pe*We}px`,transformOrigin:"0 0",transform:`scale(${se/C/We},${oe/H/We})`},Object.assign(a.style,Ge.to)}let Ct=()=>{let C=document.createElement("canvas");C.setAttribute("aria-hidden","true");let{left:H,top:V,width:Y,height:se}=a.getBoundingClientRect();return C.style.cssText=`position:fixed;left:${H}px;top:${V}px;width:${Y}px;height:${se}px;pointer-events:none;visibility:hidden`,a.parentNode.insertBefore(C,a),getComputedStyle(a).position==="static"&&(a.style.position="relative"),C};function N(C,H,V){let{FW:Y,FH:se,H:oe}=c(),ee=d.uPixel.value,pe=e.floorU.uView.value,We=pe.clone();d.uPixel.value=ee*oe/se,pe.set(Y,se),e.uAt.value.set(C,H);try{V()}finally{d.uPixel.value=ee,pe.copy(We),e.uAt.value.set(0,0)}}function T(C,H){let{FW:V,FH:Y}=c(),se=b.children.map(ee=>ee.visible),oe=e.backdrop.renderOrder;b.children.forEach(ee=>{ee.visible=ee===e.floor}),e.backdrop.renderOrder=-1,J.viewport.set(0,0,V,Y),J.scissor.set(0,C,V,H),J.scissorTest=!0;try{N(0,0,()=>{t.setRenderTarget(J),t.render(r,i)})}finally{b.children.forEach((ee,pe)=>{ee.visible=se[pe]}),e.backdrop.renderOrder=oe,J.scissorTest=!1}}function W(C,H,V,Y,se){let{FW:oe,FH:ee}=c(),pe=i.projectionMatrix.elements,We=pe[8],Ce=pe[9],fe=wt();pe[8]-=An[se][0]*2/oe,pe[9]-=An[se][1]*2/ee,u(!fe,!0);for(let{mesh:$e,stay:Ot,cut:zt}of z.works)Ot.geometry.setIndex(zt[fe][1]),$e.visible=!1,Ot.visible=!0;be.viewport.set(-C,-H,oe,ee);try{N(C,H,()=>{t.setRenderTarget(be),t.setClearColor(0,0),t.clear(!0,!0,!1),t.render(r,i)})}finally{pe[8]=We,pe[9]=Ce;for(let{mesh:$e,stay:Ot}of z.works)$e.visible=!0,Ot.visible=!1}J.viewport.set(C,H,V,Y);let Ye=g.blendAlpha;g.blendAlpha=1/(se+1),f.uTex.value=be.texture,s(g,J),g.blendAlpha=Ye}function he(C,H){let{FW:V,FH:Y}=c(),se=m.uFrom.value.clone(),oe=w,ee=Y-C-H;(!Ae||Ae.width!==V||Ae.height<H)&&(Ae?.dispose(),Ae=n(V,H,{type:Da})),Ae.viewport.set(0,-ee,V,Y),m.uFrom.value.set(0,0),m.uTex.value=J.texture,m.uBloom.value=e.bloom(),s(Ut,Ae),m.uFrom.value.copy(se);let pe=new Uint8Array(4*V*H);ae++,t.readRenderTargetPixelsAsync(Ae,0,0,V,H,pe).then(()=>{oe===w&&(($.pen??=$.getContext("2d",{alpha:!1})).putImageData(new ImageData(new Uint8ClampedArray(pe.buffer),V,H),0,ee),ae--)},()=>{oe===w&&(le=!1,Me())}),t.setRenderTarget(null)}function*ie(){let{FW:C,FH:H,samples:V}=c(),Y=[1/0,1/0,-1/0,-1/0];ae=0,xe.first=hi(xe.first,.7,1.3),_e=I(),ht(),$??=Ct(),($.width!==C||$.height!==H)&&($.width=C,$.height=H),$.style.visibility="visible",yield .3;for(let Ce of z.covers)yield*rt(Ce,Y);let se=hi(Math.floor(Y[0])-3,0,C-2),oe=hi(Math.floor(Y[1])-3,0,H-2),ee=hi(Math.ceil(Y[2])+3,se+2,C)-se,pe=hi(Math.ceil(Y[3])+3,oe+2,H)-oe,We=Math.ceil(55e4/C);J=n(C,H);for(let Ce=0;Ce<3;Ce++){let fe=Math.floor(H*Ce/3);T(fe,Math.floor(H*(Ce+1)/3)-fe),yield .5}for(let Ce=0;Ce<An.length;Ce++){let fe=Math.ceil(ee*pe/O),Ye=Math.ceil(pe/fe),$e=Ce===An.length-1,Ot=Ce===0||$e;(!be||be.width!==ee||be.height!==Ye)&&(be?.dispose(),be=n(ee,Ye,{depthBuffer:!0,samples:V}));let zt=Ce?oe:0;for(let mt=0;mt<fe;mt++)if(W(se,oe+mt*Ye,ee,Ye,Ce),yield 1,Ot)for(let st=mt<fe-1?oe+(mt+1)*Ye:Ce?oe+pe:H;zt<st&&(st-zt>=We||st===H||mt===fe-1);){let Ht=Math.min(We,st-zt);he(zt,Ht),zt+=Ht,yield .5}if(Ot){for(;ae;)yield 9;if(!Ce){for(let mt=S;S-mt<dh;yield 9)x=hi((S-mt)/dh,.02,1);ye()}}P=Ce+1}Me()}let Me=()=>{J?.dispose(),be?.dispose(),Ae?.dispose(),J=be=Ae=w=null};function ye(){L=!0,x=0,Ge(),_e||(l(8,8),t.setRenderTarget(null),t.setClearColor(0,0),t.clear(!0,!1,!1))}function B(){w&&Me(),P=x=0,K=!1,$&&($.style.visibility="hidden"),L&&(L=!1,Ne(),we=null,Ee?.dispose(),Ee=null,ne=2)}function ce(){let{x:C,y:H,w:V,h:Y,pw:se,ph:oe}=_e,{FW:ee,FH:pe,H:We,samples:Ce}=c(),fe=i.projectionMatrix.elements,Ye=[...fe],$e=(2*C+V)/ee-1,Ot=(2*H+Y)/pe-1;for(let mt=0;mt<4;mt++){let st=fe[4*mt+3];fe[4*mt]=(fe[4*mt]-st*$e)*ee/V,fe[4*mt+1]=(fe[4*mt+1]-st*Ot)*pe/Y}(Ee?.width!==se||Ee?.height!==oe)&&(Ee?.dispose(),Ee=n(se,oe,{depthBuffer:!0,samples:Ce}));let zt=d.uPixel.value;d.uPixel.value=zt*We/pe,t.setRenderTarget(Ee),t.setClearColor(0,0),t.clear(!0,!0,!1),t.render(y,i),d.uPixel.value=zt,i.projectionMatrix.fromArray(Ye)}let Se=C=>{let{x:H,y:V,w:Y,h:se}=_e,{FW:oe,FH:ee}=c();A.uTex.value=Ee.texture,A.uBloom.value=e.bloom(),A.uPart.value.set(H/oe,V/ee,Y/oe,se/ee),s(C,null),A.uPart.value.set(0,0,1,1)};function Ve(){if(!_e){K="none";return}K="parts",ce(),l(_e.pw,_e.ph),Se(_)}return{step(C,H){if(S=H,le===null&&(le=!1,Le().then(V=>{le=V},()=>{})),C===null||C!==h)return h=C??"",v=H,B(),!1;if(!le||H-v<x_)return!1;if(P<An.length||w){w??=ie();let V=L?xe.more:xe.first;for(;V>0;){let Y=w.next();if(Y.done)break;V-=Y.value}ne=3}return L?(Ve(),!0):!1},fade(){if(!x||L||(Ft.blendAlpha=1-x,s(Ft,null),!_e))return;let{FW:C,FH:H}=c(),V=a.width/C,Y=a.height/H,{x:se,y:oe,w:ee,h:pe}=_e;ce(),t.setRenderTarget(null),t.setViewport(Math.round(se*V),Math.round(oe*Y),Math.round(ee*V),Math.round(pe*Y)),ue.blendAlpha=x,Se(ue),t.setViewport(0,0,a.width,a.height)},pace(C){if(w&&x)return!0;if(w){let H=L?"more":"first",[V,Y,se]=L?[24,18.5,4]:[Math.max(38,G+14),Math.max(30,G+6),1.6];return C>V?(xe[H]=Math.max(L?.3:.6,xe[H]*.75),C>V+8&&++U>1&&O>2e5&&(O/=2,U=0)):(C<26&&(U=0),C<Y&&(xe[H]=Math.min(se,xe[H]*1.1),xe[H]>1.5&&O<hh&&(O*=2))),!0}return L?(ne?ne--:(ze.push(C),ze.length>90&&ze.shift(),ze.length===90&&_e&&[...ze].sort((H,V)=>H-V)[45]>34&&X>.3&&(X/=2,ze.length=0,_e=I(),Ne(),Ge())),!0):ne?(ne--,!0):(G+=(Math.min(C,80)-G)*.15,!1)},drop(){B(),h="",X=1,$?.remove(),$=null},box(){L&&Ne();let C=[a.clientWidth,a.clientHeight];return L&&Object.assign(a.style,Ge.to),C},picture(){if(!L)return null;let{FW:C,FH:H}=c(),V=Object.assign(document.createElement("canvas"),{width:C,height:H}),Y=V.getContext("2d",{alpha:!1});return Y.drawImage($,0,0),_e&&(Ve(),Y.drawImage(a,_e.x,_e.top,_e.w,_e.h)),V},get shown(){return L&&K},get n(){return P},get ms(){return ze},get size(){return L?{sheet:[$.width,$.height],pane:_e&&{..._e}}:null}}}var ur=Math.PI*2,Ra=(e,t,a)=>Math.min(a,Math.max(t,e)),Js=Gf.toHalfFloat,ph={high:{pixels:32e5,ratio:2,samples:4,mirror:288,bloom:5,pane:3e6},medium:{pixels:145e4,ratio:1.25,samples:4,mirror:192,bloom:4,pane:18e5},low:{pixels:95e4,ratio:1,samples:2,mirror:0,bloom:3,pane:12e5}},Ls=["high","medium","low"],Vt={yaw:82*Math.PI/180,pitch:Math.atan2(.092,Math.hypot(.108,1.15)),azimuth:Math.atan2(-1.15,.108),distance:Math.hypot(.108,1.15,.092),target:new q(-.008,0,.148),tan:18/108};function S_(e=256,t=128){let a=new Uint16Array(e*t*4),r=Js(1),i=(s,l,o,c)=>{let u=(d,p,m)=>{let _=Ra((m-d)/(p-d),0,1);return _*_*(3-2*_)};return u(l-c,l+c,s)*(1-u(o-c,o+c,s))};for(let s=0;s<t;s++)for(let l=0;l<e;l++){let o=((l+.5)/e-.5)*360,c=((s+.5)/t-.5)*180,u=180-Math.abs(o),d=o>0,p=[.03,.034,.045],m=(g,f)=>{for(let b=0;b<3;b++)p[b]+=g[b]*f},_=Math.max(0,Math.sin(c*Math.PI/180));m([.1,.075,.05],1-_),d?m([.62,.8,1.12],i(u,46,116,14)*i(c,-10,44,12)*.85):m([1.55,1.18,.78],i(u,34,122,16)*i(c,-22,52,13)*(.55+.45*_)),m([1.45,1.22,.92],i(c,58,120,9)),m([.56,.44,.31],i(u,-20,30,16)*(.12+1.1*i(c,4,60,14))),m([.3,.19,.09],i(c,-100,-34,12));let A=4*(s*e+l);for(let g=0;g<3;g++)a[A+g]=Js(p[g]);a[A+3]=r}let n=new kn(a,e,t,Ea,Ua);return n.minFilter=n.magFilter=ia,n.wrapS=Qi,n.needsUpdate=!0,n}function E_(e){if(typeof WebGL2RenderingContext>"u")throw new Error("figure: this browser has no WebGL2");let t=e.getContext("webgl2",{antialias:!1,alpha:!0,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw new Error("figure: WebGL2 is not available (switched off, blocked graphics driver, or the canvas already has another context)");if(t.isContextLost())throw new Error("figure: the WebGL2 context was lost right after it was opened (graphics driver reset or too many contexts)");let a=t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT);if(!a||a.precision<23)throw new Error("figure: the graphics unit offers no usable highp floats in fragment shaders");if(!t.getExtension("EXT_color_buffer_float")&&!t.getExtension("EXT_color_buffer_half_float"))throw new Error("figure: the graphics unit cannot render to float textures");return t}async function fh(e,t){let a=t;if(!a){let d=await fetch(e);if(!d.ok)throw new Error(`figure: ${e} could not be loaded (${d.status})`);a=await d.arrayBuffer()}new Uint8Array(a,0,2)[0]===31&&(a=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let r=new DataView(a);if(r.getUint32(0,!0)!==1179937895)throw new Error(`figure: ${e} is not a GLB file`);await Ku.ready;let i=r.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(a,20,i))),s=28+i,l={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array},o={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},c=d=>{let p=n.accessors[d],m=n.bufferViews[p.bufferView].extensions.EXT_meshopt_compression,_=new Uint8Array(m.count*m.byteStride);return Ku.decodeGltfBuffer(_,m.count,m.byteStride,new Uint8Array(a,s+m.byteOffset,m.byteLength),m.mode,m.filter),{array:new l[p.componentType](_.buffer),size:o[p.type],normalized:!!p.normalized,count:p.count}},u={};for(let d of n.meshes){let p=d.primitives[0];u[d.name]={extras:d.extras,index:p.indices===void 0?null:c(p.indices),attributes:Object.fromEntries(Object.entries(p.attributes).map(([m,_])=>[m,c(_)]))}}return{meshes:u,extras:n.extras,get:c}}var Ba=e=>new Xt(e.array,e.size,e.normalized);function ul(e,t){let a=e.array,r=t.w*t.h,i=new Uint16Array(r*4),n=Js(1);for(let l=0;l<r;l++){let o=2**(a[4*l+3]/8-16)/255;for(let c=0;c<3;c++)i[4*l+c]=Js(Math.min(a[4*l+c]*o,6e4));i[4*l+3]=n}let s=new kn(i,t.w,t.h,Ea,Ua);return s.minFilter=s.magFilter=ia,s.wrapS=Qi,s.needsUpdate=!0,s}function w_(e=256){let t=new Uint8Array(e*e*4),a=7,r=()=>(a=a*16807%2147483647)/2147483647;for(let n=0;n<4;n++){let s=new Float32Array(e*e),l=1,o=0;for(let u=8;u<=128;u*=2){let d=new Float32Array(u*u).map(r),p=u/e;for(let m=0;m<e;m++){let _=m*p,A=_|0,g=_-A,f=g*g*(3-2*g),b=A%u*u,y=(A+1)%u*u;for(let E=0;E<e;E++){let S=E*p,x=S|0,h=S-x,v=h*h*(3-2*h),w=x%u,L=(x+1)%u;s[m*e+E]+=l*((d[b+w]*(1-v)+d[b+L]*v)*(1-f)+(d[y+w]*(1-v)+d[y+L]*v)*f-.5)}}o+=l*l,l*=.68}let c=.115/(.2*Math.sqrt(o));for(let u=0;u<s.length;u++)t[4*u+n]=Ra(127.5+s[u]*c*255,0,255)}let i=new kn(t,e,e,Ea);return i.wrapS=i.wrapT=Qi,i.magFilter=ia,i.minFilter=fr,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function T_(e){let t=[.74,.4,.105],a=[.36,.165,.042],r=[1,.66,.25],i=[.5,.5,.51],n=[.27,.26,.26],s=[.88,.88,.9],l=c=>c*Math.PI/180,o=c=>c.map(u=>u*.45);return[[t,.2,a,.45,r,.75,1,0,1,1],[t,.24,a,.5,r,.75,2,l(8),1,1],[[.52,.3,.105],.32,[.22,.12,.048],.85,[.8,.5,.2],.9,1,0,1,1.2],[[.82,.47,.135],.13,a,.3,r,.8,0,0,1,.5],[[.74,.27,.135],.2,[.36,.095,.045],.45,[1,.5,.31],.75,1,0,1,1],[[.52,.15,.058],.26,[.2,.05,.025],.7,[.95,.4,.2],.85,1,0,1,1.1],[i,.24,n,.3,s,.7,2,l(12),1,1],[i,.22,n,.3,s,.7,1,0,1,1],[i,.2,n,.2,s,.7,3,0,1,1],[[.62,.62,.63],.11,n,.2,s,.35,0,0,1,.4],[[.4,.385,.37],.2,[.25,.23,.2],.25,[.95,.92,.87],.75,4,l(68),1.55,1],[[.012,.034,.19],.14,[.04,.016,.13],.8,[.1,.25,.92],.4,0,0,1,.4],[[.18,.15,.125],.36,[.095,.08,.065],.5,[.8,.56,.26],.7,5,0,1.75,1],[[.58,.35,.13],.36,[.28,.15,.055],.5,r,.7,5,0,2.1,1],[[.02,.016,.012],.6,[.03,.02,.012],.2,[.03,.02,.012],.2,0,0,1,.3],[[.4,.002,.01],.05,[.4,.002,.01],0,[.4,.002,.01],0,0,0,1,0],[[.95,.585,.175],.15,o([.95,.55,.15]),.35,[.95,.585,.175],.4,0,0,1,.3],[[.62,.64,.68],.15,o([.62,.64,.68]),.2,[.62,.64,.68],.4,0,0,1,.2],[[.42,.27,.12],.42,[.2,.13,.06],.5,[.42,.27,.12],.4,0,0,1,.5],[[.36,.15,.05],.26,[.18,.07,.025],.5,[.36,.15,.05],.4,0,0,1,.4],[e,.18,o(e),.3,e,.3,0,0,1,.2],[[.8,.8,.82],.14,[.4,.4,.4],.1,[.8,.8,.82],0,0,0,1,.1],[[1,.72,.3],.12,[.5,.36,.15],.1,[1,.72,.3],0,0,0,1,.1]]}async function P_(e,{base:t="figure/",quality:a="auto",speed:r=1,data:i,works:n,manual:s=!1}={}){let l=performance.now(),o=E_(e),c=new URL(t.endsWith("/")?t:t+"/",document.baseURI),u=await fh(new URL("figure-b87ecfb13f.glb.gz",c),i),d=u.meshes,p=u.extras;if(o.isContextLost())throw new Error("figure: the WebGL2 context was lost while the figure was loading");let m=new Bb({canvas:e,context:o});m.outputColorSpace=In,m.toneMapping=pr,m.autoClear=!1,m.info.autoReset=!1;let _=[],A=M=>(_.push(M),M),g=o.getExtension("WEBGL_debug_renderer_info"),f=g?o.getParameter(g.UNMASKED_RENDERER_WEBGL):"unknown",b=/swiftshader|software|llvmpipe|basic render/i.test(f),y=a==="auto"?b?2:0:Math.max(0,Ls.indexOf(a)),E=ph[Ls[y]],S=A(w_()),x=p.images,h=A(ul(u.get(x.back.accessor),x.back));h.wrapS=Qa;let v=A(new Wh(u.get(x.look.accessor).array,33,33,33));v.format=Ea,v.minFilter=v.magFilter=ia,v.wrapS=v.wrapT=v.wrapR=Qa,v.unpackAlignment=1,v.needsUpdate=!0;let w=A(new Ca);w.setAttribute("position",new Xt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let L=new uc,P=new ma(w);P.frustumCulled=!1;let O=new di;O.add(P);let U=`precision highp float; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position;
`,G=(M,D,F,j={})=>{let{normal:te,...ve}=j;return A(new Ki({glslVersion:gi,vertexShader:U+(te?`in vec3 normal;
`:"")+M,fragmentShader:D,uniforms:F,...ve}))},X=(M,D,F=0,j=0)=>{P.material=M,m.setRenderTarget(D,F,j),m.render(O,L)},ne={depthTest:!1,depthWrite:!1};function K(M,D,F){let j={type:Ua,format:Ea,depthBuffer:!1,magFilter:ia,minFilter:fr},te=new zn(D,{...j,generateMipmaps:!0}),ve=A(new zn(D,{...j,generateMipmaps:!1}));ve.texture.mipmaps=Array.from({length:6},()=>({}));let Pe=G(lh,c_,{uTex:{value:M},uFace:{value:0},uInner:{value:F?1:0}},ne),Ie=G(lh,u_,{uTex:{value:te.texture},uFace:{value:0},uRough:{value:0},uSize:{value:D}},ne);for(let Fe=0;Fe<6;Fe++)Pe.uniforms.uFace.value=Fe,X(Pe,te,Fe);for(let Fe=0;Fe<6;Fe++)for(let Ue=0;Ue<6;Ue++)Ie.uniforms.uFace.value=Ue,Ie.uniforms.uRough.value=Fe?Math.pow(Fe/5,1/.55):0,ve.viewport.set(0,0,D>>Fe,D>>Fe),X(Ie,ve,Ue,Fe);return m.setRenderTarget(null),te.dispose(),ve.texture}let le=ul(u.get(x.env.accessor),x.env),z=ul(u.get(x.probe.accessor),x.probe),J=K(le,256,!1),be=K(z,64,!0);le.dispose(),z.dispose();let Ae=(M,D)=>new q(M[D],M[D+1],M[D+2]),ae=p.lights.slice(0,3),$={uEnv:{value:J},uProbe:{value:be},uEye:{value:new q},uLc:{value:ae.map(M=>Ae(M.m,12))},uLx:{value:ae.map(M=>Ae(M.m,0))},uLy:{value:ae.map(M=>Ae(M.m,4))},uLn:{value:ae.map(M=>Ae(M.m,8).negate())},uLe:{value:ae.map(M=>new q(...M.c).multiplyScalar(M.power/(Math.PI*M.size*M.size)))},uLh:{value:ae.map(M=>M.size/2)},uDay:{value:1},uDull:{value:0},uWave:{value:new Nt(...p.heartHole.c,9)},uNoise:{value:S},uMirror:{value:1},uTurn:{value:new gt},uVis:{value:d.body.extras.visScale},uSelf:{value:new q(.05,.04,.035)},uCoat:{value:new q},uDetail:{value:1},uPixel:{value:3e-4},uBack:{value:h},uBackBox:{value:new Nt(...x.back.box.map(M=>M*Math.PI/180))}},Ee=new di,_e=new Cn;Ee.matrixAutoUpdate=!1,Ee.add(_e),_e.position.set(0,.01,.0048);let ze=(M,D,F)=>{let j=new ma(A(M),D);return j.frustumCulled=!1,F&&(j.matrixAutoUpdate=!1,j.matrix.fromArray(F)),_e.add(j),j};d.rim=b_(d,p);let xe=__(d,p,u.get),ke=d.body.extras,Xe=d.body.attributes,Be=Xe.POSITION.count,Rt=(M,D)=>{let F=new Float32Array(Be*3);for(let j=0;j<Be;j++)for(let te=0;te<3;te++)F[3*j+te]=D.lo[te]+(M[4*j+te]/65534+.5)*(D.hi[te]-D.lo[te]);return F},Ut=(M,D)=>{let F=new Float32Array(Be*3);for(let j=0;j<Be;j++){let te=M[4*j]/D,ve=M[4*j+1]/D,Pe=M[4*j+2]/D,Ie=Math.hypot(te,ve,Pe)||1;F[3*j]=te/Ie,F[3*j+1]=ve/Ie,F[3*j+2]=Pe/Ie}return F},kt=new Float32Array(Be*9),Ft=[Xe._VISA.array,Xe._VISB.array,Xe._VISC.array],ue={};for(let M=0;M<Be;M++)for(let D=0;D<9;D++)kt[9*M+D]=Ft[D>>2][4*M+(D&3)]/127*ke.visScale;ke.noise.forEach((M,D)=>{let F=[Xe._NOISEA,Xe._NOISEB,Xe._NOISEC][D>>2].array,j=ue[M]=new Float32Array(Be);for(let te=0;te<Be;te++)j[te]=F[4*te+(D&3)]*ke.noiseScale});let de=kb({v0:Rt(Xe._REST.array,ke.rest),n0:Ut(Xe._RESTN.array,127),v:Rt(Xe.POSITION.array,ke),n:Ut(Xe.NORMAL.array,32760),sh:kt,tri:d.body.index.array,noise:ue},{...p,holes:[...p.holes,...xe.holes]}),Le=new Ca,De=new Xt(new Float32Array(Be*4),4),qe=new Float32Array(Be*3);De.setUsage(Rp);for(let M=0;M<Be;M++)qe[3*M]=de.phase[M],qe[3*M+1]=de.band[M],qe[3*M+2]=Ra(.9+.85*ue.f38_0[M]+.4*ue.f90_7[M],.62,1.18);let Je=[],ft=(M,D,F)=>{let j=new Xt(D,1),te=new Xt(typeof F=="number"?u.get(F).array:F,1);M.setIndex(j),Je.push([M,j,te])};ft(Le,d.body.index.array.slice(0,ke.split[0]),ke.lod),Le.setAttribute("position",Ba(Xe.POSITION)),Le.setAttribute("aNormal",Ba(Xe.NORMAL)),Le.setAttribute("aVisA",Ba(Xe._VISA)),Le.setAttribute("aVisB",Ba(Xe._VISB)),Le.setAttribute("aVisC",Ba(Xe._VISC)),Le.setAttribute("aRest",Ba(Xe._REST)),Le.setAttribute("aMisc",new Xt(qe,3)),Le.setAttribute("aField",De);let I=M=>new q(M.hi[0]-M.lo[0],M.hi[1]-M.lo[1],M.hi[2]-M.lo[2]),ht=()=>({value:new q}),rt={uBase:ht(),uStripe:ht(),uWhite:ht(),uEar:ht(),uPatch:ht()},wt=G(ah,rh,{...$,...rt,uLo:{value:new q(...ke.lo)},uSize:{value:I(ke)},uRestLo:{value:new q(...ke.rest.lo)},uRestSize:{value:I(ke.rest)},uRing1:{value:new q(...p.holes[0].c)},uRing2:{value:new q(p.H[0]+p.F[0]*.03,p.H[1]+p.F[1]*.03,p.H[2]+.012)},uSide:{value:new q(...p.R)}}),we=M=>({array:M.attributes.POSITION.array,stride:4,by:[0,1,2].map(D=>(M.extras.hi[D]-M.extras.lo[D])/65534),from:[0,1,2].map(D=>(M.extras.lo[D]+M.extras.hi[D])/2)}),xt=ze(Le,wt);xt.points=we(d.body);{let M=new Ca;M.setAttribute("position",new Xt(xe.dark,3)),ze(M,G("void main() { gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }","precision highp float; out vec4 o; void main() { o = vec4(.004, .0032, .0026, 1.); }",{},{side:ha}))}let Ne=new Ca;for(let M of Object.keys(Le.attributes))Ne.setAttribute(M,Le.attributes[M]);Ne.setIndex(new Xt(d.body.index.array.slice(ke.split[0],ke.split[1]),1));let Ge=ze(Ne,wt,p.doorMatrix);Ge.points=xt.points;let Ct=new Ca,N=G(ah,rh,{...$},{defines:{WIRE:1},side:ha}),T=ze(Ct,N);d.mech.extras.lod=u.get(d.mech.extras.lod).array;let{names:W,centers:he}=g_(d.mech,p),ie=M=>W.map(M),Me=ie(M=>new Nt(...he[M]??[0,0],0,0)),ye=ie(()=>new Nt),B=ie(()=>new Nt),ce=ie(()=>new Nt(0,0,0,0)),Se=ie(()=>new bt),Ve=ie(()=>new Nt),C=[0,1,2,3].map(()=>new Nt(0,0,0,1)),H=C.map(()=>new q),V=v_(d.parts,p),Y=()=>Array.from({length:23},()=>new Nt),se={uCol:{value:Y()},uCol2:{value:Y()},uEdge:{value:Y()},uFin:{value:Y()}},oe=[],ee=M=>T_(M).forEach(([D,F,j,te,ve,Pe,Ie,Fe,Ue,at],vt)=>{se.uCol.value[vt].set(...D,F),se.uCol2.value[vt].set(...j,te),se.uEdge.value[vt].set(...ve,Pe),se.uFin.value[vt].set(Ie,Fe,Ue,at)});ee([.86,.4,.3]);function pe(M,D,F,j,te,ve,Pe,Ie={},Fe={}){let Ue=d[M],at=new Ca;ft(at,Ue.index.array,Ue.extras.lod),at.setAttribute("position",Ba(Ue.attributes.POSITION)),at.setAttribute("aLocal",Ba(Ue.attributes._LOCAL)),at.setAttribute("aNormal",Ba(Ue.attributes.NORMAL)),at.setAttribute("aBake",Ba(Ue.attributes._BAKE)),at.setAttribute("aExtra",Ba(Ue.attributes._EXTRA));let vt=p.lamps[j],It={...$,...se,uLo:{value:new q(...Ue.extras.lo)},uSize:{value:I(Ue.extras)},uLocal:{value:Ue.extras.loc},uRot:{value:te},uDrum:{value:new bt(...p.drum)},uFrame:{value:new Dt},uProbeRot:{value:new gt},uHole:ht(),uHoleN:ht(),uHoleR:{value:F.r},uLamp:ht(),uLampE:{value:new q(...vt.c).multiplyScalar(vt.e/(4*Math.PI))},uInside:{value:ve},uInner:{value:1},uShut:{value:0},...Fe},lt=ze(at,G(Wi,ih,It,{side:ha,defines:{GROUPS:W.length,...Ie}}),D);lt.lampE=It.uLampE.value.clone(),lt.u=It,lt.points=we(Ue);let St=new q(...F.c),Tt=new q(...F.n),na=new q(...vt.p),qa=new Dt().fromArray(Pe),ni=new Dt;return oe.push(()=>{It.uFrame.value.copy(lt.matrixWorld),It.uHole.value.copy(St).applyMatrix4(_e.matrixWorld),It.uHoleN.value.copy(Tt).transformDirection(_e.matrixWorld),It.uLamp.value.copy(na).applyMatrix4(_e.matrixWorld);let sa=ni.multiplyMatrices(_e.matrixWorld,qa).elements,xn=Pi=>{let No=Math.hypot(sa[Pi],sa[Pi+1],sa[Pi+2]);return[sa[Pi]/No,sa[Pi+1]/No,sa[Pi+2]/No]},$d=xn(0),ep=xn(4),tp=xn(8);It.uProbeRot.value.set(...$d,...ep,...tp)}),lt}let We={value:0},Ce={value:0},fe={value:V.map(()=>new q(.2,.2,.2))},Ye=V.map(M=>{let D=[],F=Xe.POSITION.array;for(let j=0;j<Be;j+=2){let te=0;for(let ve=0;ve<3;ve++)te+=(ke.lo[ve]+(F[4*j+ve]/65534+.5)*(ke.hi[ve]-ke.lo[ve])-M.c[ve])**2;te<.0175**2&&D.push(j)}return D}),$e=pe("mech",p.mechMatrix,p.hatch,0,Me,1,p.mechMatrix,{WORKS:1},{uMove:{value:ce},uTilt:{value:Se},uGlow:{value:Ve},uSpot:{value:C},uSpotCol:{value:H},uAway:{value:0}}),Ot=pe("heart",p.heartMatrix,p.heartHole,1,ye,1,p.heartMatrix),zt=pe("parts",null,p.hatch,0,B,0,p.mechMatrix,{LIDS:1},{uShut:Ce,uLidC:{value:V.map(M=>new q(...M.c))},uLidAxis:{value:V.map(M=>new q(...M.axis))},uLidZ:{value:V.map(M=>new q(...M.z))},uLidTurn:We,uLidCol:fe}),mt=new Dt().fromArray(p.mechMatrix),st=d.key&&pe("key",p.mechMatrix,p.hatch,0,B,0,p.mechMatrix,{},{uDay:{value:1.15},uInner:{value:2.6}});st&&(st.visible=!1);let Ht=pe("rim",p.doorMatrix,p.hatch,0,B,0,p.mechMatrix),Pt=new _u(1,48,32),oa={value:new q(.85,.36,.01)},Qt={...$,uIris:oa,uLid:{value:.454},uSlit:{value:.3},uShine:{value:0}},xa=p.eyes.map(M=>{let D={value:new bt};return{gaze:D.value,o:ze(Pt,G(sh,Kb,{...Qt,uGaze:D},{normal:!0}),M)}}),Ma;{let M=p.heartHole,D=new q(...M.n),F=new q(0,0,1).cross(D).normalize(),j=D.clone().cross(F),te=M.r*.98,ve=new Dt().makeBasis(F,j,D).setPosition(new q(...M.c).addScaledVector(D,5e-4)).scale(new q(te,te,.0055)),Pe=new _u(1,64,20,0,ur,0,Math.PI/2).rotateX(Math.PI/2),Ie=ze(Pe,G(sh,Yb,{...$},{normal:!0,transparent:!0,depthWrite:!1,blending:fi,blendSrc:mi,blendDst:mi}),ve.toArray());Ie.renderOrder=5,Ma=Ie}let jt=d.floor.extras,da=d.floor.attributes,$t=new cc(2*jt.half,2*jt.half,jt.grid-1,jt.grid-1);{let M=$t.attributes.position;for(let D=0;D<M.count;D++){let F=D%jt.grid,j=D/jt.grid|0,te=F%(jt.grid-1)&&j%(jt.grid-1)?1:2.4;M.setXYZ(D,te*jt.half*(2*F/(jt.grid-1)-1),te*jt.half*(2*j/(jt.grid-1)-1),jt.z)}}for(let[M,D]of[["aVisA",da._VISA],["aVisB",da._VISB],["aVisC",da._VISC]])$t.setAttribute(M,Ba(D));let La={value:new bt},la={...$,uAt:La,uMirrorTex:{value:null},uView:{value:new bt},uHasMirror:{value:0},uMirrorY:{value:new bt(-1,1)}},Na=ze($t,G(t_,a_,la,{side:ha}));Na.renderOrder=1;let vr={...$,uAt:La,uWall:{value:null},uUnproject:{value:new Dt}},Ur=new ma(w,G(oh,Qb,vr,{depthWrite:!1}));Ur.frustumCulled=!1,Ur.renderOrder=2,Ee.add(Ur);let Wn={value:new Nt},on=A(new Ca);on.setAttribute("position",new Xt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3));let R=new ma(on,G($b,e_,{uRect:Wn},{side:ha}));R.frustumCulled=!1,R.renderOrder=-1,R.visible=!1,Ee.add(R);let k=G(Jb,Zb,vr,ne),re={value:new bt},Z={uTex:{value:null},uPx:re,uFirst:{value:0}},Q=G(Tr,i_,Z,ne),Re={uTex:{value:null},uPx:{value:new bt},uGain:{value:.6}},Oe=G(Tr,n_,Re,{...ne,transparent:!0,blending:fi,blendSrc:Dn,blendDst:hl,blendAlpha:.58}),Te={uTex:{value:null},uBloom:{value:null},uLook:{value:v},uGlow:{value:.055},uRange:{value:new bt(...x.look.range)},uFrom:{value:new bt}},je=G(Tr,o_,Te,ne);Re.uGain.value=1;let Ze=null,tt=null,Mt=null,Ke=null,dt=[],ot=0,it=0,et=new Wa,Yt=!0;et.matrixAutoUpdate=!1,et.up.set(0,0,1);let Qe=-2.1,pa=.1,ea=(M,D,F={})=>new ka(M,D,{type:Ua,format:Ea,minFilter:ia,magFilter:ia,depthBuffer:!1,...F}),ar=()=>{tt?.dispose(),Mt?.dispose(),Ke?.dispose(),dt.forEach(M=>M.dispose()),Zr?.dispose(),tt=Mt=Ke=Zr=null,dt=[],fa(),gc(),Oc(),Ze?.drop()},fa=()=>{Ti?.dispose(),ir.forEach(M=>M.dispose()),Ti=null,ir=[],me.sign=""},Fr=24,rr=6,nt={n:0,wait:0,tile:0,tiles:1,more:1,slow:0,busy:!1,ref:[],now:[],at:[],slid:[],loose:[],all:null,vec:null,sheet:null,shown:null,late:0},pt=0,Wt=0,qt=0,_t=0,Kt=null,ba=null,Zr=null,ln=null,Fa=null,cn={uTex:{value:null},uPx:{value:new bt}},mc=G(Tr,s_,cn,ne),gc=()=>{Kt?.dispose(),ba?.dispose(),ln?.dispose(),Fa?.remove(),Kt=ba=ln=Fa=null,nt.n=nt.wait=nt.tile=0,nt.vec=nt.sheet=nt.all=null},Si=(M,D)=>{(e.width!==M||e.height!==D)&&(m.setPixelRatio(1),m.setSize(M,D,!1))},so=1/0;function Ei(){let[M,D]=Ze?.box()??[e.clientWidth,e.clientHeight],F=Math.max(1,M||e.width),j=Math.max(1,D||e.height),te=Math.min(window.devicePixelRatio||1,E.ratio,Math.sqrt(Math.min(E.pixels,so)/(F*j))),ve=Math.max(2,Math.round(F*te)),Pe=Math.max(2,Math.round(j*te)),Ie=(Ue,at)=>{let vt=s?te:Math.max(te,Math.min(window.devicePixelRatio||1,2,Math.sqrt(Ue/(F*j))));return Math.round((at?j:F)*vt)},Fe=[Ie(24e5,0),Ie(24e5,1),Ie(8e6,0),Ie(8e6,1)];if(!(ve===ot&&Pe===it&&tt&&Fe.join()===[pt,Wt,qt,_t].join())){ot=ve,it=Pe,ar(),[pt,Wt,qt,_t]=Fe,Si(pt,Wt),Te.uFrom.value.set(pt>ot*1.01?ot:0,pt>ot*1.01?it:0),tt=ea(ot,it,{samples:Math.min(E.samples,m.capabilities.maxSamples),depthBuffer:!0}),E.mirror&&(Mt=ea(Math.round(E.mirror*Math.min(1.6,Math.max(1,ot/it))),E.mirror,{depthBuffer:!0,generateMipmaps:!0,minFilter:fr})),Ke=ea(Math.max(2,ot>>3),Math.max(2,it>>3));for(let Ue=1;Ue<=E.bloom;Ue++)dt.push(ea(Math.max(2,ot>>Ue),Math.max(2,it>>Ue)));Yt=!0}}let jn=.00105,oo=new q(0,0,-13),Ia=new di,me={on:!1,ready:null,mesh:null,key:null,t:0,x:0,y:0,r:.8,yaw:0,pitch:0,zoom:1,px:0,py:0,show:1,blur:1,dim:.6,front:!1,sign:""},Ga=new Dt,wi=new er;Ia.matrixAutoUpdate=Ia.matrixWorldAutoUpdate=!1;let ir=[],Ti=null,un={uTex:{value:null},uSoft:{value:null},uBlur:{value:0},uDim:{value:1}},Cd=G(Tr,h_,un,ne),vc={uTex:{value:null}},hn=new ma(w,G(oh,d_,vc,{depthWrite:!1}));hn.frustumCulled=!1,hn.renderOrder=9,Ia.add(hn);let Qr=[[[-.62,.7,.42],.34,.42,0],[[.85,.22,.1],.3,.42,1],[[-.15,.17,.56],.17,.18,2]].map(([M,D,F,j])=>({at:new q(...M),size:D,i:j,power:F})),Ai={uLc:{value:Qr.map(()=>new q)},uLx:{value:Qr.map(()=>new q)},uLy:{value:Qr.map(()=>new q)},uLn:{value:Qr.map(()=>new q)},uLe:{value:Qr.map(M=>$.uLe.value[M.i].clone().multiplyScalar((ae[M.i].size/M.size)**2*M.power))},uLh:{value:Qr.map(M=>M.size/2)}},nr=null,$r=null,bc=null,Pd=M=>me.ready??=(async()=>{let D=M??n;typeof D=="function"&&(D=await D());let F=await fh(new URL("works-98aa75e7d4.glb.gz",c),D);if(wa)throw new Error(wa);let j=p.lamps[0],te=S_(),ve=K(te,256,!1);te.dispose();let Pe={...$,...Ai,...se,uEnv:{value:ve},uDrum:{value:new bt(...p.drum)},uProbeRot:{value:new gt},uHole:ht(),uHoleN:ht(),uHoleR:{value:1},uLamp:{value:new q(0,0,9)},uLampE:{value:new q(...j.c).multiplyScalar(1e-6)},uInside:{value:0},uInner:{value:1},uShut:{value:0},uDay:{value:1},uCoat:{value:new q},uMirror:{value:1},uMove:{value:ce},uTilt:{value:Se},uGlow:{value:Ve},uSpot:{value:C},uSpotCol:{value:H},uAway:{value:0},uLayerA:{value:null},uLayerB:{value:null},uShow:{value:1}};me.u=Pe,me.layers=A(new ka(256,256,{count:2,depthBuffer:!1,generateMipmaps:!0,minFilter:fr,magFilter:ia})),Pe.uLayerA.value=me.layers.textures[0],Pe.uLayerB.value=me.layers.textures[1];let Ie=A(new kn(new Uint8Array(4),1,1));Ie.needsUpdate=!0;let Fe=(Ue,at)=>{let vt=Ue.attributes._EXTRA.array,It=Ue.extras.names.map(na=>Math.max(0,W.indexOf(na)));for(let na=2;na<vt.length;na+=4)vt[na]=at?0:It[vt[na]];let lt=new Ca;for(let[na,qa]of[["position","POSITION"],["aLocal","_LOCAL"],["aNormal","NORMAL"],["aBake","_BAKE"],["aExtra","_EXTRA"]])lt.setAttribute(na,Ba(Ue.attributes[qa]));lt.setIndex(new Xt(Ue.index.array,1)),at||(me.index=[lt.index,new Xt(F.get(Ue.extras.lod).array,1)]);let St={...Pe,uLo:{value:new q(...Ue.extras.lo)},uSize:{value:I(Ue.extras)},uLocal:{value:Ue.extras.loc},uFrame:{value:new Dt},uRot:{value:Me}};at&&(St.uLayerA=St.uLayerB={value:Ie});let Tt=new ma(A(lt),G(Wi,ih,St,{side:ha,defines:{GROUPS:W.length,WORKS:1,FREE:1}}));return Tt.u=St,Tt.frustumCulled=!1,Tt.matrixAutoUpdate=Tt.matrixWorldAutoUpdate=!1,Tt.renderOrder=0,Tt};me.mesh=Fe(F.meshes.works),me.key=Fe(F.meshes.key,!0),me.key.visible=!1,Ia.add(me.mesh,me.key);{let Ue=G(Wi,Xb,me.mesh.u,{...ne,side:ha,transparent:!0,blending:fi,blendEquation:mh,blendSrc:mi,blendDst:mi,defines:{GROUPS:W.length,WORKS:1,LAYERS:1}}),at=new ma(me.mesh.geometry,Ue);at.frustumCulled=!1,me.outline=new di,me.outline.add(at)}bc=G(Wi,cl,me.mesh.u,{side:ha,defines:{GROUPS:W.length,WORKS:1}}),nr=new di,nr.matrixWorldAutoUpdate=!1,nr.add(new ma(me.mesh.geometry,bc)),nr.children[0].frustumCulled=!1,nr.children[0].matrixAutoUpdate=nr.children[0].matrixWorldAutoUpdate=!1;{let Ue=G(Wi,cl,me.mesh.u,{side:ha,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2,defines:{GROUPS:W.length,WORKS:1}}),at=me.first=new ma(me.mesh.geometry,Ue);at.frustumCulled=!1,at.matrixAutoUpdate=at.matrixWorldAutoUpdate=!1,at.renderOrder=-2,Ia.add(at),me.fixed=ie(()=>new Nt);let vt=me.depth=new ma(me.mesh.geometry,G(Wi,cl,{...me.mesh.u,uMove:{value:me.fixed}},{side:ha,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.6,polygonOffsetUnits:2,defines:{GROUPS:W.length,WORKS:1}}));vt.frustumCulled=vt.visible=!1,vt.matrixAutoUpdate=vt.matrixWorldAutoUpdate=!1,vt.renderOrder=-2,Ia.add(vt)}try{if(m.setRenderTarget(tt),await m.compileAsync(Ia,et),await m.compileAsync(nr,et),await m.compileAsync(me.outline,L),wa)throw new Error(wa);let Ue=ea(4,4,{depthBuffer:!0,samples:Math.min(E.samples,m.capabilities.maxSamples)}),at=me.show;Pe.uShow.value=0;for(let[vt,It,lt]of[[Ia,_a,Ue],[nr,_a,Ue],[me.outline,L,me.layers]])m.setRenderTarget(lt),m.render(vt,It);Pe.uShow.value=at||1,Ue.dispose(),m.setRenderTarget(null)}catch{if(wa)throw new Error(wa)}return!0})().catch(D=>{throw me.ready=null,D}),ei=new er,lo=new q,co=new q,Ir=new q,dn=new q,_c=new q,ti=new q,qn=new Dt,uo=(M,D,F)=>{let j=Ra((F-M)/(D-M),0,1);return j*j*j*(j*(6*j-15)+10)};function Ld(){let M=me,[D,F]=vo(),j=.04725,te=jn;M.t>=1?ei.identity():qn.multiplyMatrices(_e.matrixWorld,mt).decompose(Ir,ei,co),Ir.copy(oo).multiplyScalar(jn).applyQuaternion(ei).add(Ir.setFromMatrixPosition(qn));let ve=ge.zoom*j/(M.r*F);ti.set(((M.x-Jt.x)/ge.zoom+ge.x)*D*ve,((M.y-Jt.y)/ge.zoom+ge.y)*F*ve,-ve).applyMatrix4(et.matrix),dn.setFromMatrixPosition(et.matrix).sub(ti).normalize(),_c.setFromMatrixColumn(et.matrix,1);let Pe=_c.clone().cross(dn).normalize(),Ie=dn.clone().cross(Pe);wi.setFromRotationMatrix(qn.makeBasis(Pe,Ie,dn));for(let[Fe,Ue]of Qr.entries()){let at=Ai.uLc.value[Fe].copy(Pe).multiplyScalar(Ue.at.x).addScaledVector(Ie,Ue.at.y).addScaledVector(dn,Ue.at.z),vt=Ai.uLn.value[Fe].copy(at).normalize().negate();Ai.uLx.value[Fe].crossVectors(Ie,vt).normalize(),Ai.uLy.value[Fe].crossVectors(vt,Ai.uLx.value[Fe]),at.add(ti)}if(wi.multiply(new er().setFromAxisAngle(new q(1,0,0),M.pitch)).multiply(new er().setFromAxisAngle(new q(0,1,0),M.yaw)),M.t<1){qn.multiplyMatrices(_e.matrixWorld,mt).decompose(Ir,ei,co),Ir.add(lo.copy(oo).multiplyScalar(jn).applyQuaternion(ei));let Fe=lo.set(0,0,1).applyQuaternion(ei).clone(),Ue=M.t,at=Ir.clone(),vt=Ir.clone().addScaledVector(Fe,.17),It=ti.clone().lerp(vt,.35),lt=1-Ue;ti.multiplyScalar(Ue**3).addScaledVector(Ir,lt**3).addScaledVector(vt,3*lt*lt*Ue).addScaledVector(It,3*lt*Ue*Ue),wi.copy(ei.slerp(wi,uo(.22,.95,Ue))),M.front=ti.clone().sub(at).dot(Fe)>.055,te=jn*(1-.075*uo(.004,.03,Ue)*(1-uo(.14,.34,Ue)))}else M.front=!0;Ga.compose(ti.sub(lo.copy(oo).multiplyScalar(te).applyQuaternion(wi)),wi,co.setScalar(te)),M.mesh.matrixWorld.copy(Ga),M.first.matrixWorld.copy(Ga),M.depth.matrixWorld.copy(Ga),M.mesh.u.uFrame.value.copy(Ga),M.key.visible&&(M.key.matrixWorld.multiplyMatrices(Ga,M.key.matrix),M.key.u.uFrame.value.copy(M.key.matrixWorld)),M.u.uProbeRot.value.set(1,0,0,0,1,0,0,0,1)}let xc=()=>{me.on=!1,$e.u.uAway.value=0,fa(),gc(),me.mesh&&me.mesh.parent!==Ia&&Ia.add(me.mesh,me.key)},_a=new Wa;_a.matrixAutoUpdate=_a.matrixWorldAutoUpdate=!1;function Xn(){_a.matrix.copy(et.matrix),_a.matrixWorld.copy(et.matrixWorld),_a.matrixWorldInverse.copy(et.matrixWorldInverse);let M=_a.projectionMatrix.copy(et.projectionMatrix).elements,D=.06,F=3,{zoom:j,px:te,py:ve}=me;for(let Pe=0;Pe<4;Pe++){let Ie=M[4*Pe+3];M[4*Pe]=M[4*Pe]*j+Ie*te,M[4*Pe+1]=M[4*Pe+1]*j+Ie*ve}M[10]=-(F+D)/(F-D),M[14]=-2*F*D/(F-D),_a.projectionMatrixInverse.copy(_a.projectionMatrix).invert()}let ge={yaw:Vt.yaw,pitch:Vt.pitch,zoom:1,x:0,y:0,vy:0,vp:0,tz:1,tx:0,ty:0},br=new Map,Jt={x:0,y:0},Or=null,zr=!0,Mc=!0,pn=0,Br=1,fn=0,yc=[],kr=(M,D,F,j)=>{M.addEventListener(D,F,j),yc.push(()=>M.removeEventListener(D,F,j))},Nd=e.style.touchAction,Dd=e.style.cursor;e.style.touchAction="pan-y",e.style.cursor="grab";let Sc=(M,D,F)=>{let j=e.getBoundingClientRect(),te=(D-j.left)/j.width*2-1,ve=1-(F-j.top)/j.height*2;if(M=Ra(M,.8,4.5),Math.abs(M-ge.tz)<1e-4)return!1;let Pe=ge.tx+(te-Jt.x)/ge.tz,Ie=ge.ty+(ve-Jt.y)/ge.tz,Fe=Math.max(0,1-1/M)*.92;return ge.tz=M,ge.tx=Ra(Pe-(te-Jt.x)/M,-Fe,Fe),ge.ty=Ra(Ie-(ve-Jt.y)/M,-Fe,Fe),!0};kr(e,"pointerdown",M=>{zr&&(M.pointerType==="mouse"&&M.button||(br.set(M.pointerId,[M.clientX,M.clientY]),e.setPointerCapture?.(M.pointerId),e.style.cursor="grabbing",Or=null,ge.vy=ge.vp=0,fn=0))}),kr(e,"pointermove",M=>{let D=br.get(M.pointerId);if(!D)return;let F=M.clientX-D[0],j=M.clientY-D[1];if(D[0]=M.clientX,D[1]=M.clientY,pn=performance.now(),br.size===1){let te=4.2/Math.max(300,Math.min(e.clientWidth,e.clientHeight))/Math.sqrt(ge.zoom);ge.yaw+=F*te,ge.vy=F*te*60,M.pointerType==="mouse"&&(ge.pitch=Ra(ge.pitch+j*te*.55,.02,.62),ge.vp=j*te*.55*60)}else{let[te,ve]=[...br.values()],Pe=Math.hypot(te[0]-ve[0],te[1]-ve[1]);fn&&Sc(ge.tz*Pe/fn,(te[0]+ve[0])/2,(te[1]+ve[1])/2),fn=Pe}});let Ec=M=>{br.delete(M.pointerId)&&(fn=0,performance.now()-pn>80&&(ge.vy=ge.vp=0),pn=performance.now(),br.size||(e.style.cursor="grab"))};kr(e,"pointerup",Ec),kr(e,"pointercancel",Ec),kr(e,"wheel",M=>{zr&&Sc(ge.tz*Math.exp(-Ra(M.deltaY*(M.deltaMode?30:1),-240,240)*.0016),M.clientX,M.clientY)&&M.preventDefault()},{passive:!1}),kr(e,"dblclick",()=>{zr&&(ge.tz=1),zr&&(ge.tx=ge.ty=0)});let wc=4,ai={time:0,heart:0,steps:0},Kn=ie(()=>({follow:1,turn:0})),Tc={run:1,steps:0,heart:1,heartGlow:1,day:1,dull:0,wave:9,lids:1,gaze:0,look:[0,0],slit:.3,shine:0,lamp:1},ca={...Tc},Ud=$.uLe.value.map(M=>M.clone()),mn=new q,Fd=new Dt;function Id(){let M=ca;$.uDay.value=M.day,$.uLe.value.forEach((D,F)=>D.copy(Ud[F]).multiplyScalar(M.day)),$.uDull.value=M.dull,$.uWave.value.w=M.wave,$e.u.uInner.value=M.lamp,$e.u.uLampE.value.copy($e.lampE).multiplyScalar(M.lamp),Ot.u.uInner.value=M.heartGlow,Ot.u.uLampE.value.copy(Ot.lampE).multiplyScalar(M.heartGlow),We.value=1-M.lids,Ce.value=Math.min(1,(1-M.lids)*2.2),Qt.uLid.value=.454-We.value*.8,Qt.uSlit.value=M.slit,Qt.uShine.value=M.shine;for(let{gaze:D,o:F}of xa){if(D.set(0,0),M.gaze>0){mn.copy($.uEye.value).applyMatrix4(Fd.copy(F.matrixWorld).invert());let j=Math.max(mn.z,.35*mn.length());D.set(Ra(mn.x/j,-.4,.4),Ra(mn.y/j,-.34,.34)).multiplyScalar(M.gaze)}D.x+=M.look[0],D.y+=M.look[1]}}function Ac(M){ai.heart+=M*r,ai.time+=M*r*ca.run;let D=ai.time,F=Math.sin(ur*wc*D),j=2*wc*D,te=Math.floor(j),ve=j-te,Pe=(te+Ra(ve/.28,0,1)**2*(3-2*Ra(ve/.28,0,1))+ca.steps)/30*ur,Ie=-Pe*8/50,Fe=-Ie*10/60,Ue=-Fe*12/56,at=-Ue*56/24,vt=-at*24/10,It=-vt*12/76,lt=-It*76/40,St=-vt*32/24,Tt={barrel:Ue,gear_center:Fe,gear_third:Ie,gear_idler:at,gear_setting:-Ue*56/19,gear_rear:It,gear_fly:lt,gear_crown:vt,escape:Pe,pallet:(te%2?1:-1)*(1-2*Ra(ve/.2,0,1))*.09,balance:F*1.9,drum:St};Tt.arbor_center=Fe,Tt.arbor_third=Ie,Tt.arbor_idler=at,Tt.arbor_fly=lt,W.forEach((na,qa)=>{let ni=Kn[qa];Me[qa].z=(Tt[na]??0)*ni.follow+ni.turn}),ye[p.groups.indexOf("balance")].z=Math.sin(ur*1.5*ai.heart)*1.5*ca.heart}let ri=o.getExtension("EXT_disjoint_timer_query_webgl2"),Gr=[],Yn=[],Rc=[],ii=[],Cc=!1,wa=null,ho=0,Jn=0,po=0,Ri=0,Pc=0,Lc=0,Zn=!1,Nc=!1,fo=0,Qn={},Dc=[[wt,Lr]],mo=(M,D=M)=>{for(let[F,j,te]of Je){let ve=(F===Le?D:M)?j:te;F.index!==ve&&F.setIndex(ve)}},go=(M,D)=>{let F=Math.cos(M);return D.set(Math.cos(Vt.azimuth)*F,Math.sin(Vt.azimuth)*F,Math.sin(M)).multiplyScalar(Vt.distance).add(Vt.target)},vo=()=>{let M=Vt.tan*Math.max(1,ot/it);return[M,M*it/ot]},Od=Array.from({length:8},(M,D)=>[.07*Math.cos(D*ur/8),.02+.07*Math.sin(D*ur/8),-.004]);function bo(){_e.rotation.z=ge.yaw,Ee.updateMatrixWorld(!0),$.uTurn.value.setFromMatrix4(_e.matrixWorld);for(let St of oe)St();go(ge.pitch,$.uEye.value),Id();let M=ot/it,D=Vt.tan*Math.max(1,M),F=D/M,j=.3,te=8,ve=ge.zoom,Pe=Math.cos(ge.pitch),Ie=$.uEye.value.set(Math.cos(Vt.azimuth)*Pe,Math.sin(Vt.azimuth)*Pe,Math.sin(ge.pitch)).multiplyScalar(Vt.distance).add(Vt.target);et.position.copy(Ie),et.lookAt(Vt.target),et.updateMatrix(),et.matrixWorld.copy(et.matrix),et.matrixWorldInverse.copy(et.matrix).invert(),et.projectionMatrix.makePerspective(j*D*(ge.x-(1+Jt.x)/ve),j*D*(ge.x+(1-Jt.x)/ve),j*F*(ge.y+(1-Jt.y)/ve),j*F*(ge.y-(1+Jt.y)/ve),j,te),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.matrixWorldAutoUpdate=!1,Ee.matrixWorldAutoUpdate=!1,$.uPixel.value=2*F*Vt.distance/(it*ve),me.on&&me.mesh&&Ld(),vr.uUnproject.value.multiplyMatrices(et.matrixWorld,et.projectionMatrixInverse),m.info.reset();let Fe=null;if(ri&&Gr.length<4&&(Fe=o.createQuery(),o.beginQuery(ri.TIME_ELAPSED_EXT,Fe)),Ze?.step(zd(),performance.now())){Fe&&(o.endQuery(ri.TIME_ELAPSED_EXT),Gr.push(Fe)),Qn={triangles:m.info.render.triangles,calls:m.info.render.calls};return}if(me.on&&me.mesh){Xn();let St=performance.now();nt.steady=kd(St),_o(Tt=>gn.has(Tt)||Tt<Vr&&St-(nt.slid[Tt]??-1e9)<140,Xd)}if(me.on&&me.mesh){let St=me.index[(me.front?me.zoom:1)*me.r*it>1e3?0:1];me.mesh.geometry.index!==St&&me.mesh.geometry.setIndex(St)}let Ue=me.on&&me.mesh,at=Ue&&me.front;if(Ue){let St=me.mesh,Tt=at?Ia:Ee;St.parent!==Tt&&(Tt.add(St),Tt.add(me.key))}let vt=at?[ot,it,ge.yaw,ge.pitch,ve,ge.x,ge.y,Jt.x,Jt.y,ca.heart,ca.heartGlow,ca.day,ca.dull,ca.wave,ca.lids,ca.gaze,...ca.look,ca.slit,ca.shine,ca.heart>0?ai.heart:0,me.blur,me.dim,ho].join():"",It=!at||vt!==me.sign;if($e.u.uAway.value=Ue&&me.show>=1?1:0,m.setClearColor(0,0),Mt&&It&&Od.some(St=>Lo(St,ge).y>-.9)){mo(!1),T.visible=!1,Ue&&!at&&(me.mesh.visible=!1),$.uMirror.value=-1,Ie.z=-Ie.z;let St=R.visible;R.visible=Na.visible=Ur.visible=!1;let Tt=et.projectionMatrix.elements,na=(Qe+pa)/2,qa=(pa-Qe)/2,ni=[Tt[1],Tt[5],Tt[9],Tt[13]];for(let sa=0;sa<4;sa++)Tt[4*sa+1]=(ni[sa]-na*Tt[4*sa+3])/qa;for(let[sa]of Dc)sa.side=Pa;m.setRenderTarget(Mt),m.clear(!0,!0,!1),m.render(Ee,et);for(let[sa,xn]of Dc)sa.side=xn;for(let sa=0;sa<4;sa++)Tt[4*sa+1]=ni[sa];la.uMirrorY.value.set(Qe,pa),Na.visible=Ur.visible=T.visible=!0,R.visible=St,Ie.z=-Ie.z,$.uMirror.value=1,la.uMirrorTex.value=Mt.texture,Ue&&(me.mesh.visible=!0)}if(la.uHasMirror.value=Mt?1:0,la.uView.value.set(ot,it),It&&(mo(ve*it>1700,ca.dull<=0&&(ve*it>1700||y===0||y===1&&Nc)),X(k,Ke),vr.uWall.value=Ke.texture,m.setRenderTarget(tt),m.clear(!0,!0,!1),m.render(Ee,et)),at){if(It&&(me.sign=vt,Kd()),vc.uTex.value=Ti.texture,Xn(),jd(nt.steady&&!It)){Fe&&(o.endQuery(ri.TIME_ELAPSED_EXT),Gr.push(Fe));return}if(nt.shown=null,!s){Hd(),Fe&&(o.endQuery(ri.TIME_ELAPSED_EXT),Gr.push(Fe)),Qn={triangles:m.info.render.triangles,calls:m.info.render.calls};return}m.setRenderTarget(tt),m.clear(!0,!0,!1),m.render(Ia,_a)}yo(tt.texture,ot,it);let lt=tt;Te.uFrom.value.x&&(lt=Zr??=ea(ot,it),cn.uTex.value=tt.texture,cn.uPx.value.set(1/ot,1/it),X(mc,Zr)),Te.uTex.value=lt.texture,Te.uBloom.value=dt[0].texture,Si(pt,Wt),X(je,null),Ze?.fade(),Fe&&(o.endQuery(ri.TIME_ELAPSED_EXT),Gr.push(Fe)),Qn={triangles:m.info.render.triangles,calls:m.info.render.calls}}let Uc=new Set(["barrel","gear_center","gear_third","gear_idler","gear_setting","gear_rear","gear_fly","gear_crown","escape","pallet","balance","drum","arbor_center","arbor_third","arbor_idler","arbor_fly"]);function zd(){if(me.on||so!==1/0||R.visible||st?.visible||!(_n||y===2)||Co()||!e.isConnected||ce.some((F,j)=>Math.abs(F.x)+Math.abs(F.y)+Math.abs(F.z)+F.w+Math.abs(Se[j].x)+Math.abs(Se[j].y)>.001))return null;let M=ca,D=[qt,_t,ge.yaw,ge.pitch,ge.zoom,ge.x,ge.y,Jt.x,Jt.y,M.heartGlow,M.day,M.dull,M.wave,M.lids,M.gaze,...M.look,M.slit,M.shine,M.lamp,ho];return W.forEach((F,j)=>{Uc.has(F)||D.push(Me[j].z,Ve[j].x,Ve[j].y,Ve[j].z)}),H.forEach(F=>D.push(F.x,F.y,F.z)),D.join()}let Vr=W.length,Hr=null,gn=new Set,vn=(M,D)=>M===D||!!M&&!!D&&M.every((F,j)=>Math.abs(F-D[j])<3e-5),Bd=(M,D)=>M.length===D.length&&M.every((F,j)=>vn(F,D[j]));function kd(M){for(let F=0;F<=Vr;F++){let j=ce[F],te=F===Vr?me.key.visible?me.key.matrix.toArray():Hr:j.w>.5?Hr:[j.x,j.y,j.z,Se[F].x,Se[F].y,Me[F].z,Ve[F].x,Ve[F].y,Ve[F].z],ve=nt.ref[F];if(!vn(te,ve??Hr)||ve===void 0){let Pe=!te||!ve||F===Vr||[0,1,2].some(Ie=>Math.abs(te[Ie]-ve[Ie])>3e-5);ve!==void 0&&(nt.at[F]=M,Pe&&(nt.slid[F]=M)),nt.ref[F]=te}nt.now[F]=te,nt.loose[F]=F===Vr||gn.has(F)||M-(nt.at[F]??-1e9)<260}let D=[qt,_t,me.u.uDay.value,me.u.uShow.value,..._a.projectionMatrix.elements,..._a.matrixWorld.elements,...Ga.elements];return C.forEach((F,j)=>D.push(...F.toArray(),...H[j].toArray())),nt.all&&vn(D,nt.all)?!0:(nt.all=D,!1)}let _o=(M,D)=>{let F=ce.map(te=>te.w),j=me.key.visible;for(let te=0;te<Vr;te++)M(te)&&(ce[te].w=1);M(Vr)&&(me.key.visible=!1);try{D()}finally{ce.forEach((te,ve)=>{te.w=F[ve]}),me.key.visible=j}},Fc=(M,D)=>{let F=1,j=0;for(;M;)F/=D,j+=F*(M%D),M=Math.floor(M/D);return j},xo={uTex:{value:null}},Mo=G(Tr,`${Dr} uniform sampler2D uTex; void main() { o = vec4(textureLod(uTex, vUv, 0.).rgb, 1.); }`,xo,{...ne,transparent:!0,blending:fi,blendSrc:Dn,blendDst:hl}),$n={...Te,uTex:{value:null},uBloom:{value:null},uPart:{value:new Nt(0,0,1,1)}},Ic=G(Tr,l_,$n,ne);if(!s){let M=F=>Je.find(j=>j[0]===F).slice(1),D=p.groups.indexOf("balance");Ze=y_({renderer:m,canvas:e,scene:Ee,camera:et,cat:_e,floor:Na,backdrop:Ur,crystal:Ma,target:ea,pass:X,canvasTo:Si,keep:A,detail:mo,shared:$,floorU:la,uAt:La,finalMat:je,finalU:Te,overMat:Ic,overU:$n,addMat:Mo,addU:xo,quadGeo:w,gone:()=>wa,bloom:()=>dt[0].texture,sizes:()=>({FW:qt,FH:_t,H:it,zoom:ge.zoom,samples:Math.min(4,m.capabilities.maxSamples),room:E.pane}),covers:[xt,Ge,T,zt,Ht],works:[{mesh:$e,groups:d.mech.attributes._EXTRA.array,points:$e.points,lods:M($e.geometry),hole:p.hatch,turning:new Map(W.flatMap((F,j)=>Uc.has(F)?[[j,F==="drum"?{at:p.drum,drum:!0}:{at:he[F]??[0,0]}]]:[]))},{mesh:Ot,groups:d.heart.attributes._EXTRA.array,points:Ot.points,lods:M(Ot.geometry),hole:{...p.heartHole,glass:!0},turning:new Map([[D,{at:[0,0]}]])}]})}let yo=(M,D,F)=>{let j=M,te=D,ve=F;dt.forEach((Pe,Ie)=>{Z.uTex.value=j,Z.uFirst.value=Ie?0:1,re.value.set(1/te,1/ve),X(Q,Pe),j=Pe.texture,te=Pe.width,ve=Pe.height});for(let Pe=dt.length-1;Pe>0;Pe--)Re.uTex.value=dt[Pe].texture,Re.uPx.value.set(1/dt[Pe].width,1/dt[Pe].height),X(Oe,dt[Pe-1])},So=(M,D)=>{let F=$.uPixel.value,j=me.mesh.geometry.index;$.uPixel.value=F*it/D,me.mesh.geometry.setIndex(me.index[me.zoom*me.r*D>1e3?0:1]),m.setRenderTarget(M),m.setClearColor(0,0),m.clear(!0,!0,!1),m.render(Ia,_a),$.uPixel.value=F,me.mesh.geometry.index!==j&&me.mesh.geometry.setIndex(j)},Eo=()=>!!nt.sheet&&nt.sheet.every((M,D)=>M===Hr||vn(M,nt.now[D]));function Gd(){let M=nt;Kt||(Kt=ea(qt,_t,{depthBuffer:!0}),ba=ea(qt,_t),Kt.scissorTest=!0),M.tile||(M.tiles=Eo()?M.more:Math.min(2,M.more));let D=_a.projectionMatrix.elements,F=(Fc(M.n+1,2)-.5)*2.3/qt,j=(Fc(M.n+1,3)-.5)*2.3/_t;for(let Ie=0;Ie<4;Ie++)D[4*Ie]+=D[4*Ie+3]*F,D[4*Ie+1]+=D[4*Ie+3]*j;let te=Math.floor(_t*M.tile/M.tiles);if(Kt.scissor.set(0,te,qt,Math.floor(_t*(M.tile+1)/M.tiles)-te),_o(Ie=>M.vec[Ie]===Hr,()=>So(Kt,_t)),Xn(),++M.tile<M.tiles||(M.tile=0,Mo.blendAlpha=1/++M.n,xo.uTex.value=Kt.texture,X(Mo,ba),!(M.n===Fr||M.n===rr||M.n===2||!Eo())))return;yo(ba.texture,qt,_t);let ve=Te.uFrom.value.clone();Te.uFrom.value.set(0,0),Te.uTex.value=ba.texture,Te.uBloom.value=dt[0].texture,Si(qt,_t),X(je,null),Te.uFrom.value.copy(ve),Fa||(Fa=document.createElement("canvas"),Fa.setAttribute("aria-hidden","true"),e.parentNode?.insertBefore(Fa,e),getComputedStyle(e).position==="static"&&(e.style.position="relative")),(Fa.width!==qt||Fa.height!==_t)&&(Fa.width=qt,Fa.height=_t);let Pe=e.getBoundingClientRect();Fa.style.cssText=`position:fixed;left:${Pe.left}px;top:${Pe.top}px;width:${Pe.width}px;height:${Pe.height}px;pointer-events:none`,(Fa.pen??=Fa.getContext("2d",{alpha:!1})).drawImage(e,0,0),M.sheet=M.vec,M.shown=null}function Vd(){let M=F=>nt.now[F]!==Hr&&!vn(nt.sheet[F],nt.now[F]),D=nt.now.some((F,j)=>M(j));if(!(!D&&nt.shown==="none")&&(Si(pt,Wt),m.setRenderTarget(null),m.setClearColor(0,0),m.clear(!0,!1,!1),nt.shown=D?"parts":"none",!!D)){ln??=ea(pt,Wt,{depthBuffer:!0,samples:Math.min(4,m.capabilities.maxSamples)});for(let F=0;F<Vr;F++)me.fixed[F].copy(ce[F]),(nt.sheet[F]===Hr||M(F))&&(me.fixed[F].w=1);hn.visible=me.first.visible=!1,me.depth.visible=!0;try{_o(F=>!M(F),()=>So(ln,Wt))}finally{hn.visible=me.first.visible=!0,me.depth.visible=!1}$n.uTex.value=ln.texture,$n.uBloom.value=dt[0].texture,X(Ic,null)}}let wo=[1,1.3,1.7],ta={k:0,ms:[],full:!1,on:!1,to:null,even:null},Oc=()=>{ta.to?.dispose(),ta.even?.dispose(),ta.to=ta.even=null};function Hd(){let M=Math.min(wo[ta.k],pt/ot),D=Math.round(ot*M),F=Math.round(it*M),j=Math.min(4,m.capabilities.maxSamples);(ta.to?.width!==D||ta.to?.height!==F)&&(Oc(),ta.to=ea(D,F,{depthBuffer:!0,samples:j}),ta.even=ea(D,F)),ta.on=!0,So(ta.to,F),yo(ta.to.texture,D,F),cn.uTex.value=ta.to.texture,cn.uPx.value.set(1/D,1/F),X(mc,ta.even);let te=Te.uFrom.value.clone();Te.uFrom.value.set(pt>D*1.01?D:0,pt>D*1.01?F:0),Te.uTex.value=ta.even.texture,Te.uBloom.value=dt[0].texture,Si(pt,Wt),X(je,null),Te.uFrom.value.copy(te)}function Wd(M){let D=ta;if(D.on=!1,D.ms.push(M),D.ms.length<26)return;let F=D.ms.sort((ve,Pe)=>ve-Pe),j=F[13],te=F[22];D.ms=[],j>20.5&&D.k?(D.k--,D.full=!0):!D.full&&j<17.6&&te<19.5&&D.k<wo.length-1&&wo[D.k]<pt/ot&&D.k++}function jd(M){let D=nt;if(D.busy=!1,!M)return D.n=D.tile=D.wait=0,D.vec=D.sheet=null,!1;if(s||++D.wait<=2)return!1;let F=D.now.map((j,te)=>D.loose[te]?Hr:j);if((!D.vec||!Bd(F,D.vec))&&(D.vec=F,D.n=D.tile=0),D.n<Fr&&(D.busy=!0,Gd()),Eo())D.late=0;else if(!D.sheet||++D.late>8)return!1;return Vd(),!0}let To=[],qd=0;function Xd(){let M=!To.length,D=!1;for(let F=0;F<W.length;F++){let j=ce[F],te=Se[F],ve=To[F]??=[],Pe=[j.x,j.y,j.z,j.w,te.x,te.y];for(let Ie=0;Ie<6;Ie++)Math.abs((ve[Ie]??9e9)-Pe[Ie])>.001&&(M=!0,ve[Ie]=Pe[Ie]);Math.abs((ve[6]??0)-Me[F].z)>.004&&j.w<.5&&(nt.wait<=2?D=!0:nt.loose[F]||(M=!0))}if(!(!M&&!(D&&++qd%3===0))){for(let F=0;F<W.length;F++)To[F][6]=Me[F].z;m.setRenderTarget(me.layers),m.setClearColor(0,0),m.clear(!0,!1,!1),m.render(me.outline,L)}}function Kd(){Ti||(Ti=ea(ot,it),ir=[1,2,3].map(j=>ea(Math.max(2,ot>>j),Math.max(2,it>>j))));let M=tt.texture,D=ot,F=it;if(me.blur>0){ir.forEach((te,ve)=>{Z.uTex.value=M,Z.uFirst.value=ve?0:1,re.value.set(1/D,1/F),X(Q,te),M=te.texture,D=te.width,F=te.height});let j=Oe.blendAlpha;Oe.blendAlpha=1;for(let te=ir.length-1;te>0;te--)Re.uTex.value=ir[te].texture,Re.uPx.value.set(1/ir[te].width,1/ir[te].height),X(Oe,ir[te-1]);Oe.blendAlpha=j}un.uTex.value=tt.texture,un.uSoft.value=ir[0].texture,un.uBlur.value=me.blur,un.uDim.value=me.dim,X(Cd,Ti)}let Ao=(M,D,F=120)=>{M.push(D),M.length>F&&M.shift()},es=M=>M.length?M.reduce((D,F)=>D+F,0)/M.length:null,bn=(M,D)=>M.length?[...M].sort((F,j)=>F-j)[Math.min(M.length-1,Math.floor(M.length*D))]:null;function zc(M){if(wa)return;Jn=requestAnimationFrame(zc);let D=po?(M-po)/1e3:0;po=M,D>.25?Ri=0:ta.on&&me.on&&!nt.busy?(ta.on=!1,D&&Wd(D*1e3)):nt.busy&&me.on?(ta.on=!1,nt.slow=D>.045&&nt.n<Fr?nt.slow+1:0,nt.slow>1&&nt.more<8&&(nt.more*=2,nt.slow=0)):D&&!Ze?.pace(D*1e3)&&(Ao(ii,D*1e3),Ri++);let F=Math.min(D,.05),j=br.size>0||M-pn<2200,te=Co()&&!j?1:0;if(Br+=(te-Br)*Math.min(1,F*1.6),(!te&&Br<.02||!Bc())&&(Br=0),Or!==null){let Fe=1-Math.exp(-F*2.8);ge.yaw+=(Or-ge.yaw)*Fe,ge.pitch+=(Vt.pitch-ge.pitch)*Fe,Br=0,pn=M+1500,Math.abs(Or-ge.yaw)<.004&&(Or=null)}if(!br.size){ge.yaw+=ge.vy*F,ge.pitch=Ra(ge.pitch+ge.vp*F,.02,.62);let Fe=Math.exp(-F*3.2);ge.vy*=Fe,ge.vp*=Fe,Math.abs(ge.vy)<.008&&(ge.vy=0),Math.abs(ge.vp)<.008&&(ge.vp=0)}let ve=Math.cos(ge.yaw-Vt.yaw-.12);ge.yaw+=Br*F*(.42-.3*Math.max(0,ve)**2);let Pe=1-Math.exp(-F*10);ge.zoom+=(ge.tz-ge.zoom)*Pe,ge.x+=(ge.tx-ge.x)*Pe,ge.y+=(ge.ty-ge.y)*Pe,Math.abs(ge.tz/ge.zoom-1)<2e-4&&Math.abs(ge.tx-ge.x)<2e-4&&Math.abs(ge.ty-ge.y)<2e-4&&(ge.zoom=ge.tz,ge.x=ge.tx,ge.y=ge.ty);for(let Fe of ts)Fe(F,M);if(Ac(F),Zn){let Fe=performance.now();bo(),Ao(Rc,performance.now()-Fe)}for(;Gr.length&&o.getQueryParameter(Gr[0],o.QUERY_RESULT_AVAILABLE);){let Fe=Gr.shift();o.getParameter(ri.GPU_DISJOINT_EXT)||Ao(Yn,o.getQueryParameter(Fe,o.QUERY_RESULT)/1e6),o.deleteQuery(Fe)}a==="auto"&&y>(b?9:0)&&!Cc&&Ri>240&&bn(ii,.95)<18.5&&(Cc=!0,Ro(y-1,M)),a==="auto"&&y<2&&!_n&&Ri>26&&bn(ii.slice(-20),.5)>30&&Ro(y+1,M);let Ie=y>0&&!_n;if(a==="auto"&&Ri>(Ie?46:70)&&M-fo>(Ie?700:2500)&&y<2){fo=M;let Fe=ii.slice(Ie?-40:-60);Fe.filter(Ue=>Ue>25).length/Fe.length>.15||bn(Fe,.5)>19?Ro(y+1,M):_n=!0}}let _n=a!=="auto";function Ro(M,D){let F=Br>.2;y=M,E=ph[Ls[M]],_n=!1,fo=D,ii.length=Yn.length=Ri=0,tt?.dispose(),ot=0,Ei(),F&&!Co()&&(Or=Vt.yaw+Math.round((ge.yaw-Vt.yaw)/ur)*ur)}let Bc=()=>y===0&&ot>qt*.98,Co=()=>Mc&&zr&&Bc(),ts=new Set,sr=()=>{if(wa)throw new Error(wa)};kr(e,"webglcontextlost",M=>{M.preventDefault(),wa="figure: the WebGL2 context was lost (graphics driver reset, or the browser took it away); create the figure again on a new canvas",cancelAnimationFrame(Jn)});let kc=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>{wa||Ei()});kc?.observe(e),kr(window,"resize",()=>{!wa&&!s&&Ei()}),Ei();let _r=new q,Ci=new q,xr=new Dt,Po=new q(0,0,1),Lo=(M,D)=>{_r.set(...M).applyAxisAngle(Po,D.yaw).add(_e.position),go(D.pitch,Ci),xr.lookAt(Ci,Vt.target,Po),_r.sub(Ci).applyMatrix4(xr.transpose());let[F,j]=vo(),te=-_r.z;return{x:(_r.x/(te*F)-(D.x??0))*(D.zoom??1)+Jt.x,y:(_r.y/(te*j)-(D.y??0))*(D.zoom??1)+Jt.y,scale:(D.zoom??1)/(te*j)}},Gc=(M,D,F)=>{go(ge.pitch,Ci),xr.lookAt(Ci,Vt.target,Po),_r.set(M,D,F).applyMatrix4(Ga).sub(Ci).applyMatrix4(xr.transpose());let[j,te]=vo(),ve=-_r.z,Pe=me.front?me:Yd;return{x:((_r.x/(ve*j)-ge.x)*ge.zoom+Jt.x)*Pe.zoom+Pe.px,y:((_r.y/(ve*te)-ge.y)*ge.zoom+Jt.y)*Pe.zoom+Pe.py,scale:ge.zoom*Pe.zoom/(ve*te)}},Yd={zoom:1,px:0,py:0},Jd=(M,D,F)=>new q(M,D,F).applyMatrix4(mt),Zd={hatch:{c:p.hatch.c,r:p.hatch.r},heart:{c:p.heartHole.c,r:p.heartHole.r},face:{c:[0,1,2].map(M=>(p.eyes[0][12+M]+p.eyes[1][12+M])/2),r:.052}},Qd=M=>{let D=W.indexOf(M);if(D<0)throw new Error("figure: no part "+M);return D},as={setCoat(M){sr();let D=performance.now(),F=qb(de,M),j=M.dritte&&M.muster!=="getigert"&&M.muster!=="getupft",te=(Ue,at)=>Ue.value.set(...at);De.array.set(F.field),De.needsUpdate=!0,te(rt.uBase,M.base),te(rt.uStripe,j?M.dritte:M.stripe??M.base),te(rt.uWhite,M.white??M.base),te(rt.uEar,M.ear),te(rt.uPatch,M.patch??M.base),oa.value.set(...M.eye),ee(M.nase??[.86,.4,.3]);let ve=F.wire,Pe=new Qp(ve.sh,9);for(let[Ue,at]of[["position",new Xt(ve.pos,3)],["aNrm",new Xt(ve.nrm,4,!0)],["aS0",new rl(Pe,3,0)],["aS1",new rl(Pe,3,3)],["aS2",new rl(Pe,3,6)]])Ct.setAttribute(Ue,at);Ct.dispose(),Ct.setIndex(new Xt(ve.idx,1)),T.points={array:ve.pos,stride:3,by:[1,1,1],from:[0,0,0]};let Ie=M.base,Fe=.05;{let Ue=[0,0,0],at=F.field,vt=0;for(let lt=0;lt<Be;lt+=37){let St=at[4*lt+1]>0?rt.uWhite:at[4*lt]>0?rt.uStripe:at[4*lt+3]>0?rt.uPatch:rt.uBase;Ue[0]+=St.value.x,Ue[1]+=St.value.y,Ue[2]+=St.value.z,vt++}$.uCoat.value.set(...Ue.map(lt=>lt/vt));let It=F.field;Ye.forEach((lt,St)=>{let Tt=fe.value[St].set(0,0,0);for(let na of lt)Tt.add((It[4*na+1]>0?rt.uWhite:It[4*na]>0?rt.uStripe:It[4*na+3]>0?rt.uPatch:rt.uBase).value);Tt.divideScalar(Math.max(1,lt.length))})}$.uSelf.value.set(Fe*(.5+Ie[0]),Fe*(.48+Ie[1]),Fe*(.46+Ie[2])),Pc=performance.now()-D,Zn=!0,ho++,Nc=M.muster==="getupft"},setSpin(M){sr(),Mc=!!M},resize(){sr(),Ei()},front(){sr(),Or=Vt.yaw+Math.round((ge.yaw-Vt.yaw)/ur)*ur,ge.vy=ge.vp=0,ge.tz=1,ge.tx=ge.ty=0},setShift(M=0,D=0){Jt.x=M,Jt.y=D},get view(){return{yaw:ge.yaw,pitch:ge.pitch,zoom:ge.zoom,x:ge.x,y:ge.y}},frame(M,{x:D=0,y:F=0,r:j=.8,yaw:te=Vt.yaw,pitch:ve=Vt.pitch}={}){let Pe=Zd[M]??M,Ie=Lo(Pe.c,{yaw:te,pitch:ve}),Fe=j/(Pe.r*Ie.scale);return{yaw:te,pitch:ve,zoom:Fe,x:Ie.x-Jt.x-(D-Jt.x)/Fe,y:Ie.y-Jt.y-(F-Jt.y)/Fe}},home:{yaw:Vt.yaw,pitch:Vt.pitch,zoom:1,x:0,y:0},setHands(M){zr=!!M,zr||(br.clear(),ge.vy=ge.vp=0,Or=null),e.style.cursor=zr?"grab":"default"},mood(M){return M===null?Object.assign(ca,Tc):Object.assign(ca,M),ca},cover(M){R.visible=!!M,M&&Wn.value.set(...M)},limit(M){sr(),so=M??1/0,Ei()},paint(){sr(),Zn&&bo()},picture(){return sr(),Ze?.picture()||(Zn&&bo(),e)},onFrame(M){return ts.add(M),()=>ts.delete(M)},works:{groups:W,centers:he,hasKey:!!st,set(M,D){let F=Qd(M),j=ce[F],te=Kn[F];D.x!==void 0&&(j.x=D.x),D.y!==void 0&&(j.y=D.y),D.z!==void 0&&(j.z=D.z),D.hide!==void 0&&(j.w=D.hide?1:0),D.tilt&&Se[F].set(...D.tilt),D.glow&&Ve[F].set(...D.glow,0),D.turn!==void 0&&(te.turn=D.turn),D.follow!==void 0&&(te.follow=D.follow),D.loose!==void 0&&(D.loose?gn.add(F):gn.delete(F))},spot(M,D,F,j){D&&C[M].set(...D,F),j&&H[M].set(...j)},key(M){if(me.mesh&&(me.key.visible=!!M&&me.on,M&&me.key.matrix.makeTranslation(M.x??he.barrel[0],M.y??he.barrel[1],M.z??-3.2).multiply(xr.makeRotationX(M.lean??0)).multiply(xr.makeRotationZ(M.turn??0)),me.on)){st&&(st.visible=!1);return}st&&(st.visible=!!M,M&&st.matrix.copy(mt).multiply(xr.makeTranslation(M.x??he.barrel[0],M.y??he.barrel[1],M.z??-3.2)).multiply(xr.makeRotationX(M.lean??0)).multiply(xr.makeRotationZ(M.turn??0)))},reset(){gn.clear(),W.forEach((M,D)=>{ce[D].set(0,0,0,0),Se[D].set(0,0),Ve[D].set(0,0,0,0),Kn[D].follow=1,Kn[D].turn=0}),H.forEach(M=>M.set(0,0,0)),st&&(st.visible=!1),me.key&&(me.key.visible=!1),xc()},load(M){return sr(),Pd(M)},get ready(){return!!me.mesh},bench(M){if(!M){xc();return}me.mesh&&(Object.assign(me,M),me.on||Ze?.drop(),me.on=!0,me.u.uShow.value=me.show,M.light!==void 0&&(me.u.uDay.value=M.light))},pick(M,D,F=3){if(sr(),!me.on||!me.mesh)return null;let j=2*Math.round(F)+1,te=e.getBoundingClientRect(),ve=te.width/j,Pe=te.height/j,Ie=(M-te.left)/te.width*2-1,Fe=1-(D-te.top)/te.height*2;(!$r||$r.width!==j)&&($r?.dispose(),$r=new ka(j,j,{depthBuffer:!0,minFilter:Zt,magFilter:Zt})),Xn();let Ue=_a.projectionMatrix.elements;for(let lt=0;lt<4;lt++){let St=Ue[4*lt+3];Ue[4*lt]=(Ue[4*lt]-St*Ie)*ve,Ue[4*lt+1]=(Ue[4*lt+1]-St*Fe)*Pe}nr.children[0].matrixWorld.copy(Ga),m.setRenderTarget($r),m.setClearColor(0,0),m.clear(!0,!0,!1),m.render(nr,_a);let at=new Uint8Array(4*j*j);m.readRenderTargetPixels($r,0,0,j,j,at),m.setRenderTarget(null);let vt=null,It=1e9;for(let lt=0;lt<j;lt++)for(let St=0;St<j;St++){let Tt=W[at[4*(lt*j+St)]];if(!at[4*(lt*j+St)+3])continue;let na=Math.hypot(St-(j-1)/2,lt-(j-1)/2),qa=Tt==="case"||Tt.startsWith("arbor")?na+F*.9:na;qa<It&&(It=qa,vt=Tt)}return vt},under(M,D,F=[0,0,0]){let j=Gc(...F),te=e.getBoundingClientRect(),ve=(M-te.left)/te.width*2-1,Pe=1-(D-te.top)/te.height*2,Ie=1/j.scale,Fe=new q().setFromMatrixColumn(et.matrixWorld,0),Ue=new q().setFromMatrixColumn(et.matrixWorld,1);return new q(...F).applyMatrix4(Ga).addScaledVector(Fe,(ve-j.x)*Ie*ot/it).addScaledVector(Ue,(Pe-j.y)*Ie).applyMatrix4(new Dt().copy(Ga).invert()).toArray()},get eye(){return $.uEye.value.clone().applyMatrix4(new Dt().copy(Ga).invert()).normalize().toArray()},toScreen(M,D,F,j=ge){let te=e.getBoundingClientRect(),ve=me.on&&me.mesh&&j===ge?Gc(M,D,F):Lo(Jd(M,D,F).toArray(),j);return{x:te.left+(ve.x+1)/2*te.width,y:te.top+(1-ve.y)/2*te.height,mm:ve.scale*.00105*te.height/2}},fromScreen(M,D,F){let j=as.works.toScreen(0,0,F),te=as.works.toScreen(1,0,F),ve=as.works.toScreen(0,1,F),Pe=te.x-j.x,Ie=te.y-j.y,Fe=ve.x-j.x,Ue=ve.y-j.y,at=Pe*Ue-Ie*Fe,vt=M-j.x,It=D-j.y;return[(vt*Ue-It*Fe)/at,(Pe*It-Ie*vt)/at]}},pose({yaw:M=Vt.yaw,pitch:D=Vt.pitch,zoom:F=1,x:j=0,y:te=0,time:ve}={}){sr(),Object.assign(ge,{yaw:M,pitch:D,zoom:F,x:j,y:te,tz:F,tx:j,ty:te,vy:0,vp:0}),Br=0,ve!==void 0&&(ai.time=ai.heart=ve,Ac(0))},stats(){return{quality:Ls[y],auto:a==="auto",width:ot,height:it,samples:E.samples,frameMs:es(ii),frameP95:bn(ii,.95),gpuMs:es(Yn),gpuP95:bn(Yn,.95),cpuMs:es(Rc),canvas:[e.width,e.height],still:me.on?nt.n:Ze?.n??0,strips:nt.tiles,sharp:me.on?!!nt.sheet&&nt.shown:Ze?.shown??!1,calm:Ze?.size??null,calmMs:Ze?es(Ze.ms):null,live:ta.to&&[ta.to.width,ta.to.height],...Qn,coatMs:Pc,loadMs:Lc,gpu:f,lost:wa}},dispose(){wa??="figure: disposed",ts.clear(),cancelAnimationFrame(Jn),kc?.disconnect(),yc.forEach(M=>M()),e.style.touchAction=Nd,e.style.cursor=Dd,ar(),$r?.dispose(),_.forEach(M=>M.dispose()),m.dispose()}};return Lc=performance.now()-l,s||(Jn=requestAnimationFrame(zc)),as}var to=e=>440*2**(e/12),ao={C4:-9,D4:-7,E4:-5,F4:-4,G4:-2,A4:0,B4:2,C5:3,D5:5,E5:7,F5:8,G5:10,A5:12,B5:14,C6:15,D6:17,E6:19,F6:20,G6:22},ro=[[0,"G5",1],[1,"E5",.7],[2,"C5",.7],[3,"D5",.9],[4,"E5",.7],[5,"F5",.7],[6,"E5",1],[8,"G5",.7],[9,"A5",1],[10,"F5",.7],[11,"A5",.7],[12,"G5",1],[14,"E5",.6],[15,"F5",.9],[16,"A5",.7],[17,"C6",.8],[18,"B5",.9],[19,"G5",.7],[20,"D5",.7],[21,"E5",.8],[22,"D5",.7],[23,"B4",.6],[24,"C5",1],[25.5,"G5",.5],[26,"E6",.55],[27,"C6",.7],[0,"C4",.55],[1,"G4",.35],[3,"G4",.5],[4,"B4",.35],[6,"C4",.55],[7,"G4",.35],[9,"F4",.55],[10,"C5",.35],[12,"C4",.55],[13,"G4",.35],[15,"F4",.55],[16,"A4",.35],[18,"G4",.5],[19,"B4",.3],[21,"G4",.5],[24,"C4",.55],[25,"E4",.4],[26,"G4",.4],[27,"C5",.4]].sort((e,t)=>e[0]-t[0]),Ad=.46,Rd=["C5","E5","G5","C6","E6"],io=new Set,no=!1,A_={get muted(){return no},mute(e){no=!!e;for(let t of io)t(no)}};function e1({context:e,time:t}={}){let a=null,r=x=>{let v=new Float32Array(7);for(let w=1;w<=6;w++){let L=Math.PI*w/7;v[w]=(w%2?1:-1)/w*Math.sin(L)/L}return x.createPeriodicWave(new Float32Array(7),v)},i=null,n=null,s=null,l=null,o=e?!1:no,c=null,u=null,d=0,p=x=>{o=x,i&&n.gain.setTargetAtTime(x?0:.8,_(),.04)};e||io.add(p);let m=(x,h,v,w,L)=>{x.gain.setValueAtTime(0,h),x.gain.linearRampToValueAtTime(v,h+w),x.gain.exponentialRampToValueAtTime(1e-4,h+w+L)},_=t??(()=>i.currentTime),A=(...x)=>x.reduce((h,v)=>(h.connect(v),v)),g=x=>{let h=i.createGain();return h.gain.value=x,h},f=(x,h,v=1)=>{let w=i.createBiquadFilter();return w.type=x,w.frequency.value=h,w.Q.value=v,w};function b(x,h,v,w,L,P="bandpass"){let O=i.createBufferSource();O.buffer=l;let U=g(0);A(O,f(P,h,v),U,n),m(U,x,w,.001,L),O.start(x,Math.random()*.8,L+.05)}function y(x,h,v,w,L=0){let P=i.createOscillator(),O=g(0);P.frequency.value=h,A(P,O,n),L&&A(O,g(L),s),m(O,x,v,.002,w),P.start(x),P.stop(x+w+.1)}let E=(x,h=1,v=_())=>{for(let[w,L,P]of[[1,.17,1.9],[2.002,.06,1.1],[3.01,.022,.6],[5.43,.016,.22],[8.9,.007,.09]])x*w<12e3&&y(v,x*w,L*h,P,w<4?.5:0);b(v,5200,2,.012*h,.02)};return{wake(){try{if(!i){let x=e?null:globalThis.AudioContext??globalThis.webkitAudioContext;if(!e&&!x)return;i=e??new x,n=g(o?0:.8);let h=i.createDynamicsCompressor();A(n,h,i.destination),l=i.createBuffer(1,i.sampleRate,i.sampleRate);{let L=l.getChannelData(0);for(let P=0;P<L.length;P++)L[P]=Math.random()*2-1}s=i.createConvolver();let v=Math.floor(i.sampleRate*1.3),w=i.createBuffer(2,v,i.sampleRate);for(let L=0;L<2;L++){let P=w.getChannelData(L);for(let O=0;O<v;O++)P[O]=(Math.random()*2-1)*(1-O/v)**3.2}s.buffer=w,A(s,g(.16),n)}i.state==="suspended"&&i.resume().catch(()=>{})}catch{i=null}},get muted(){return o},mute(x){e?p(x):(io.add(p),A_.mute(x))},lift(){i&&(b(_(),3400,3,.05,.03),y(_(),2100,.02,.09))},tick(x=1){i&&(b(_(),4300,4,.06*x,.018),y(_(),3100,.012*x,.03))},seat(){if(!i)return;let x=_();b(x,2600,2,.16,.03),y(x,1480,.05,.16,.3),y(x,2230,.03,.11,.3),b(x+.055,3600,3,.09,.02)},clunk(){if(!i)return;let x=_();b(x,700,1.4,.24,.07),y(x,310,.09,.13),y(x,467,.05,.09),b(x+.09,900,2,.1,.05)},along(x=0){if(!i)return;let h=_();b(h,3600+260*x,5,.035,.02),y(h,1250*1.09**x,.016,.09,.3)},clack(){if(!i)return;let x=_();b(x,1300,2.2,.13,.035),y(x,540,.045,.1),y(x,812,.022,.07)},slide(x=1.6,h=1){if(!i)return;let v=_(),w=i.createBufferSource(),L=f("bandpass",700,1.1),P=g(0);w.buffer=l,w.loop=!0,A(w,L,P,n),L.frequency.setValueAtTime(520,v),L.frequency.exponentialRampToValueAtTime(1500,v+x),P.gain.setValueAtTime(0,v),P.gain.linearRampToValueAtTime(.028*h,v+x*.4),P.gain.linearRampToValueAtTime(0,v+x),w.start(v),w.stop(v+x+.1)},ratchet(){if(!i)return;let x=_();b(x,3e3,3,.13,.016),b(x+.012,1700,3,.1,.024),y(x,1900+Math.random()*120,.014,.04)},bridge(){if(!i)return;let x=_();b(x,1500,1.5,.2,.05),y(x,880,.05,.3,.5),y(x,1320,.03,.24,.5)},drum(x=3){if(i)for(let h=0;h<x;h++)E(to(ao[Rd[d++%Rd.length]]),.55,_()+h*.21)},good(){i&&(E(to(ao.G5),.35),E(to(ao.C6),.35,_()+.09))},whirr(){if(!i)return;let x=_(),h=i.createBufferSource(),v=f("bandpass",500,2.4),w=g(0);h.buffer=l,h.loop=!0,A(h,v,w,n),v.frequency.setValueAtTime(380,x),v.frequency.exponentialRampToValueAtTime(2300,x+1.9),v.frequency.exponentialRampToValueAtTime(900,x+4.4),w.gain.setValueAtTime(0,x),w.gain.linearRampToValueAtTime(.045,x+1.4),w.gain.linearRampToValueAtTime(0,x+4.5),h.start(x),h.stop(x+4.6)},thump(x=1){if(i)for(let[h,v]of[[0,1],[.16,.6]]){let w=_()+h,L=i.createOscillator(),P=g(0);L.frequency.setValueAtTime(95,w),L.frequency.exponentialRampToValueAtTime(48,w+.14),A(L,P,n),m(P,w,.3*x*v,.008,.2),L.start(w),L.stop(w+.3)}},melody(){c={at:0,i:0}},step(x){if(c){for(c.at+=x;c.i<ro.length&&ro[c.i][0]*Ad<c.at+.12;){let[h,v,w]=ro[c.i++];i&&E(to(ao[v]),w*.8,_()+Math.max(0,h*Ad-c.at))}c.i>=ro.length&&(c=null)}},purr(x){if(!i)return;if(!x){if(u){let ne=u;u=null,ne.g.gain.setTargetAtTime(0,_(),.5),setTimeout(()=>ne.stop.forEach(K=>{try{K.stop()}catch{}}),2600)}return}if(u)return;let h=i.createBufferSource(),v=g(0),w=g(.5),L=i.createOscillator(),P=g(.5),O=i.createOscillator(),U=g(.32),G=g(.66),X=_();h.buffer=l,h.loop=!0,L.setPeriodicWave(a??=r(i)),L.frequency.value=25,O.frequency.value=.36,A(h,f("lowpass",420,.4),f("peaking",130,1),w,G,v,n),A(L,P),P.connect(w.gain),A(O,U),U.connect(G.gain),v.gain.setTargetAtTime(.85,X,.9);for(let ne of[h,L,O])ne.start(X);u={g:v,stop:[h,L,O]}},dispose(){if(io.delete(p),c=null,!i)return;let x=i;n.gain.setTargetAtTime(0,_(),.25),i=null,setTimeout(()=>x.close().catch(()=>{}),1500)}}}export{P_ as a,A_ as b,e1 as c};
