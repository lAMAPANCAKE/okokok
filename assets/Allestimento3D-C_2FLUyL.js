const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-Gi1V7bhd.js","assets/index-Cn56J6T7.js","assets/index-CdzM8xeA.css"])))=>i.map(i=>d[i]);
var tf=Object.defineProperty;var ef=(i,t,e)=>t in i?tf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Ht=(i,t,e)=>ef(i,typeof t!="symbol"?t+"":t,e);import{r as Tt,j as w,I as as,t as kn,B as Ie,_ as Oh,l as ca,w as nf,e as sf,C as rf,A as Xr,s as Vs,o as nc,ad as af,L as of,T as ic,m as Ts,af as lf,ap as cf,aq as hf,X as uf}from"./index-Cn56J6T7.js";import{s as ci,e as Ti,a as sc,v as ve,b as mo,P as go,c as xo,C as ff,T as Xs,S as Ys,p as us,d as hi,r as Bh,n as df,f as rc,g as pf,h as mf,i as gf,l as xf}from"./allestimento-B6NzaJcU.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sl="180",ii={ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,ac=1,_f=2,kh=1,Vh=2,Bn=3,ai=0,We=1,Tn=2,Ne=0,os=1,vo=2,oc=3,lc=4,Hh=5,mn=100,Mf=101,Sf=102,yf=103,bf=104,Os=200,Ef=201,Tf=202,wf=203,_o=204,Mo=205,So=206,Af=207,yo=208,Cf=209,Rf=210,Pf=211,Df=212,Lf=213,Nf=214,bo=0,Eo=1,To=2,fs=3,wo=4,Ao=5,Co=6,Ro=7,yl=0,If=1,Uf=2,si=0,Gh=1,Wh=2,jh=3,bl=4,Xh=5,Yh=6,qh=7,$h=300,ds=301,ps=302,Po=303,Do=304,ha=306,oi=1e3,bi=1001,Lo=1002,je=1003,zf=1004,rr=1005,Cn=1006,Ma=1007,Ei=1008,vn=1009,Zh=1010,Kh=1011,qs=1012,El=1013,Ai=1014,Rn=1015,xn=1016,Tl=1017,wl=1018,ms=1020,Jh=35902,Qh=35899,tu=1021,eu=1022,ln=1023,$s=1026,gs=1027,Al=1028,Cl=1029,nu=1030,Rl=1031,Pl=1033,Yr=33776,qr=33777,$r=33778,Zr=33779,No=35840,Io=35841,Uo=35842,zo=35843,Fo=36196,Oo=37492,Bo=37496,ko=37808,Vo=37809,Ho=37810,Go=37811,Wo=37812,jo=37813,Xo=37814,Yo=37815,qo=37816,$o=37817,Zo=37818,Ko=37819,Jo=37820,Qo=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,rl=36285,al=36286,Ff=3200,Of=3201,ua=0,Bf=1,ti="",Be="srgb",xs="srgb-linear",Qr="linear",fe="srgb",Ni=7680,cc=519,kf=512,Vf=513,Hf=514,iu=515,Gf=516,Wf=517,jf=518,Xf=519,ol=35044,hc="300 es",Pn=2e3,ta=2001;class Pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uc=1234567;const Hs=Math.PI/180,Zs=180/Math.PI;function Dn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Dl(i,t){return(i%t+t)%t}function Yf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qf(i,t,e){return i!==t?(e-i)/(t-i):0}function Gs(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))}function Zf(i,t=1){return t-Math.abs(Dl(i,t*2)-t)}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function td(i,t){return i+Math.random()*(t-i)}function ed(i){return i*(.5-Math.random())}function nd(i){i!==void 0&&(uc=i);let t=uc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function id(i){return i*Hs}function sd(i){return i*Zs}function rd(i){return(i&i-1)===0&&i!==0}function ad(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ld(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ll={DEG2RAD:Hs,RAD2DEG:Zs,generateUUID:Dn,clamp:Qt,euclideanModulo:Dl,mapLinear:Yf,inverseLerp:qf,lerp:Gs,damp:$f,pingpong:Zf,smoothstep:Kf,smootherstep:Jf,randInt:Qf,randFloat:td,randFloatSpread:ed,seededRandom:nd,degToRad:id,radToDeg:sd,isPowerOfTwo:rd,ceilPowerOfTwo:ad,floorPowerOfTwo:od,setQuaternionFromProperEuler:ld,normalize:de,denormalize:gn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _n{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,p*y);m=Math.sin(m*b)/C,o=Math.sin(o*b)/C}const v=o*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new N,fc=new _n;class Jt{constructor(t,e,n,s,r,a,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],C=s[2],b=s[5],E=s[8];return r[0]=a*x+o*y+l*C,r[3]=a*m+o*M+l*b,r[6]=a*p+o*v+l*E,r[1]=c*x+h*y+u*C,r[4]=c*m+h*M+u*b,r[7]=c*p+h*v+u*E,r[2]=f*x+d*y+g*C,r[5]=f*m+d*M+g*b,r[8]=f*p+d*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new Jt;function su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){const i=Ks("canvas");return i.style.display="block",i}const dc={};function Js(i){i in dc||(dc[i]=!0,console.warn(i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const pc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}const le=ud();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=Ks("canvas")),Ii.width=t.width,Ii.height=t.height;const s=Ii.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pd=0;const Ea=new N;class Ue extends Pi{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=bi,s=bi,r=Cn,a=Ei,o=ln,l=vn,c=Ue.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Dn(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=$h;Ue.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,C=(p+1)/2,b=(h+f)/4,E=(u+x)/4,D=(g+m)/4;return M>v&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=E/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=D/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class md extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ue(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qe extends md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ru extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gd extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),or.subVectors(this.max,ws),Ui.subVectors(t.a,ws),zi.subVectors(t.b,ws),Fi.subVectors(t.c,ws),Yn.subVectors(zi,Ui),qn.subVectors(Fi,zi),pi.subVectors(Ui,Fi);let e=[0,-Yn.z,Yn.y,0,-qn.z,qn.y,0,-pi.z,pi.y,Yn.z,0,-Yn.x,qn.z,0,-qn.x,pi.z,0,-pi.x,-Yn.y,Yn.x,0,-qn.y,qn.x,0,-pi.y,pi.x,0];return!Ta(e,Ui,zi,Fi,or)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Ui,zi,Fi,or))?!1:(lr.crossVectors(Yn,qn),e=[lr.x,lr.y,lr.z],Ta(e,Ui,zi,Fi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const In=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,ar=new ui,Ui=new N,zi=new N,Fi=new N,Yn=new N,qn=new N,pi=new N,ws=new N,or=new N,lr=new N,mi=new N;function Ta(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);const o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xd=new ui,As=new N,wa=new N;class ys{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(wa)),this.expandByPoint(As.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Un=new N,Aa=new N,cr=new N,$n=new N,Ca=new N,hr=new N,Ra=new N;class fa{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Aa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=$n.dot(this.direction),l=-$n.dot(cr),c=$n.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(cr,f),d}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){Ca.subVectors(e,t),hr.subVectors(n,t),Ra.crossVectors(Ca,hr);let a=this.direction.dot(Ra),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,t);const l=o*this.direction.dot(hr.crossVectors($n,hr));if(l<0)return null;const c=o*this.direction.dot(Ca.cross($n));if(c<0||l+c>a)return null;const h=-o*$n.dot(Ra);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),a=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,_d)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Zn.crossVectors(n,Ze),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Zn.crossVectors(n,Ze)),Zn.normalize(),ur.crossVectors(Ze,Zn),s[0]=Zn.x,s[4]=ur.x,s[8]=Ze.x,s[1]=Zn.y,s[5]=ur.y,s[9]=Ze.y,s[2]=Zn.z,s[6]=ur.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],C=n[15],b=s[0],E=s[4],D=s[8],_=s[12],S=s[1],R=s[5],z=s[9],k=s[13],B=s[2],U=s[6],H=s[10],et=s[14],q=s[3],O=s[7],I=s[11],G=s[15];return r[0]=a*b+o*S+l*B+c*q,r[4]=a*E+o*R+l*U+c*O,r[8]=a*D+o*z+l*H+c*I,r[12]=a*_+o*k+l*et+c*G,r[1]=h*b+u*S+f*B+d*q,r[5]=h*E+u*R+f*U+d*O,r[9]=h*D+u*z+f*H+d*I,r[13]=h*_+u*k+f*et+d*G,r[2]=g*b+x*S+m*B+p*q,r[6]=g*E+x*R+m*U+p*O,r[10]=g*D+x*z+m*H+p*I,r[14]=g*_+x*k+m*et+p*G,r[3]=y*b+M*S+v*B+C*q,r[7]=y*E+M*R+v*U+C*O,r[11]=y*D+M*z+v*H+C*I,r[15]=y*_+M*k+v*et+C*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,M=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,v=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,C=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,b=e*y+n*M+s*v+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=y*E,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=M*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=v*E,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=C*E,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,M=l*h,v=l*u,C=n.x,b=n.y,E=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+v)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+M)*E,s[9]=(m-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Oi.set(s[0],s[1],s[2]).length();const a=Oi.set(s[4],s[5],s[6]).length(),o=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const c=1/r,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ta)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Pn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ta)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Oi=new N,dn=new ie,vd=new N(0,0,0),_d=new N(1,1,1),Zn=new N,ur=new N,Ze=new N,gc=new ie,xc=new _n;class un{constructor(t=0,e=0,n=0,s=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Md=0;const vc=new N,Bi=new _n,zn=new ie,fr=new N,Cs=new N,Sd=new N,yd=new _n,_c=new N(1,0,0),Mc=new N(0,1,0),Sc=new N(0,0,1),yc={type:"added"},bd={type:"removed"},ki={type:"childadded",child:null},Pa={type:"childremoved",child:null};class Te extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new N,e=new un,n=new _n,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Jt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fr.copy(t):fr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Cs,fr,this.up):zn.lookAt(fr,Cs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(zn),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new N(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new N,Fn=new N,Da=new N,On=new N,Vi=new N,Hi=new N,bc=new N,La=new N,Na=new N,Ia=new N,Ua=new ge,za=new ge,Fa=new ge;class on{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Fn.subVectors(n,e),Da.subVectors(t,e);const a=pn.dot(pn),o=pn.dot(Fn),l=pn.dot(Da),c=Fn.dot(Fn),h=Fn.dot(Da),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ua.setScalar(0),za.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(za,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Fn.subVectors(t,e),pn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,n),Hi.subVectors(r,n),La.subVectors(t,n);const l=Vi.dot(La),c=Hi.dot(La);if(l<=0&&c<=0)return e.copy(n);Na.subVectors(t,s);const h=Vi.dot(Na),u=Hi.dot(Na);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vi,a);Ia.subVectors(t,r);const d=Vi.dot(Ia),g=Hi.dot(Ia);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Hi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return bc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(bc,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Vi,a).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Dl(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oa(a,r,t+1/3),this.g=Oa(a,r,t),this.b=Oa(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace(Fe.copy(this),t),Math.round(Qt(Fe.r*255,0,255))*65536+Math.round(Qt(Fe.g*255,0,255))*256+Math.round(Qt(Fe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Be){le.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(dr);const n=Gs(Kn.h,dr.h,e),s=Gs(Kn.s,dr.s,e),r=Gs(Kn.l,dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new $t;$t.NAMES=au;let Ed=0;class Xn extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=os,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=Mo,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==mn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class cs extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new N,pr=new it;let Td=0;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ol,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}}class ou extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lu extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wd=0;const sn=new ie,Ba=new Te,Gi=new N,Ke=new ui,Rs=new ui,Le=new N;class we extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(su(t)?lu:ou)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(Ke.min,Rs.min),Ke.expandByPoint(Le),Le.addVectors(Ke.max,Rs.max),Ke.expandByPoint(Le)):(Ke.expandByPoint(Rs.min),Ke.expandByPoint(Rs.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(t,c),Le.add(Gi)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new N,l[D]=new N;const c=new N,h=new N,u=new N,f=new it,d=new it,g=new it,x=new N,m=new N;function p(D,_,S){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(x),o[_].add(x),o[S].add(x),l[D].add(m),l[_].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,_=y.length;D<_;++D){const S=y[D],R=S.start,z=S.count;for(let k=R,B=R+z;k<B;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new N,v=new N,C=new N,b=new N;function E(D){C.fromBufferAttribute(s,D),b.copy(C);const _=o[D];M.copy(_),M.sub(C.multiplyScalar(C.dot(_))).normalize(),v.crossVectors(b,_);const R=v.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,_=y.length;D<_;++D){const S=y[D],R=S.start,z=S.count;for(let k=R,B=R+z;k<B;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new ie,gi=new fa,mr=new ys,Tc=new N,gr=new N,xr=new N,vr=new N,ka=new N,_r=new N,wc=new N,Mr=new N;class oe extends Te{constructor(t=new we,e=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ka.fromBufferAttribute(u,t),a?_r.addScaledVector(ka,h):_r.addScaledVector(ka.sub(e),h))}e.add(_r)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(mr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(mr,Tc)===null||gi.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=M;v<C;v+=3){const b=o.getX(v),E=o.getX(v+1),D=o.getX(v+2);s=Sr(this,p,t,n,c,h,u,b,E,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=Sr(this,a,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=M;v<C;v+=3){const b=v,E=v+1,D=v+2;s=Sr(this,p,t,n,c,h,u,b,E,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,M=m+1,v=m+2;s=Sr(this,a,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ad(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ai,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:i}}function Sr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,gr),i.getVertexPosition(l,xr),i.getVertexPosition(c,vr);const h=Ad(i,t,e,n,gr,xr,vr,wc);if(h){const u=new N;on.getBarycoord(wc,gr,xr,vr,u),s&&(h.uv=on.getInterpolatedAttribute(s,o,l,c,u,new it)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,l,c,u,new it)),a&&(h.normal=on.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new N,materialIndex:0};on.getNormal(gr,xr,vr,f.normal),h.face=f,h.barycoord=u}return h}class cn extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(x,m,p,y,M,v,C,b,E,D,_){const S=v/E,R=C/D,z=v/2,k=C/2,B=b/2,U=E+1,H=D+1;let et=0,q=0;const O=new N;for(let I=0;I<H;I++){const G=I*R-k;for(let $=0;$<U;$++){const xt=$*S-z;O[x]=xt*y,O[m]=G*M,O[p]=B,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push($/E),u.push(1-I/D),et+=1}}for(let I=0;I<D;I++)for(let G=0;G<E;G++){const $=f+G+U*I,xt=f+G+U*(I+1),At=f+(G+1)+U*(I+1),It=f+(G+1)+U*I;l.push($,xt,It),l.push(xt,At,It),q+=6}o.addGroup(d,q,_),d+=q,f+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){const t={};for(let e=0;e<i.length;e++){const n=vs(i[e]);for(const s in n)t[s]=n[s]}return t}function Cd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const wn={clone:vs,merge:He};var Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new N,Ac=new it,Cc=new it;class Ge extends hu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Cc),e.subVectors(Cc,Ac)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,ji=1;class Dd extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(Wi,ji,t,e);s.layers=this.layers,this.add(s);const r=new Ge(Wi,ji,t,e);r.layers=this.layers,this.add(r);const a=new Ge(Wi,ji,t,e);a.layers=this.layers,this.add(a);const o=new Ge(Wi,ji,t,e);o.layers=this.layers,this.add(o);const l=new Ge(Wi,ji,t,e);l.layers=this.layers,this.add(l);const c=new Ge(Wi,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uu extends Ue{constructor(t=[],e=ds,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ld extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Ne});r.uniforms.tEquirect.value=e;const a=new oe(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Cn),new Dd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Je extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Il{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new Il(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fu extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Id{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new N;class ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class du extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xi;const Ps=new N,Yi=new N,qi=new N,$i=new it,Ds=new it,pu=new ie,yr=new N,Ls=new N,br=new N,Rc=new it,Ha=new it,Pc=new it;class Dc extends Te{constructor(t=new du){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Id(e,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new ea(n,3,0,!1)),Xi.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Xi,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Er(yr.set(-.5,-.5,0),qi,a,Yi,s,r),Er(Ls.set(.5,-.5,0),qi,a,Yi,s,r),Er(br.set(.5,.5,0),qi,a,Yi,s,r),Rc.set(0,0),Ha.set(1,0),Pc.set(1,1);let o=t.ray.intersectTriangle(yr,Ls,br,!1,Ps);if(o===null&&(Er(Ls.set(-.5,.5,0),qi,a,Yi,s,r),Ha.set(0,1),o=t.ray.intersectTriangle(yr,br,Ls,!1,Ps),o===null))return;const l=t.ray.origin.distanceTo(Ps);l<t.near||l>t.far||e.push({distance:l,point:Ps.clone(),uv:on.getInterpolation(Ps,yr,Ls,br,Rc,Ha,Pc,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Er(i,t,e,n,s,r){$i.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ds.x=r*$i.x-s*$i.y,Ds.y=s*$i.x+r*$i.y):Ds.copy($i),i.copy(t),i.x+=Ds.x,i.y+=Ds.y,i.applyMatrix4(pu)}const Tr=new N,Lc=new N;class Nc extends Te{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Tr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(Tr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Tr.setFromMatrixPosition(t.matrixWorld),Lc.setFromMatrixPosition(this.matrixWorld);const n=Tr.distanceTo(Lc)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}}class Ul extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=je,h=je,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ic extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new ie,Uc=new ie,wr=[],zc=new ui,Ud=new ie,Ns=new oe,Is=new ys;class zd extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ud)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),zc.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(zc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Is.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Uc.multiplyMatrices(n,Zi),Ns.matrixWorld=Uc,Ns.raycast(t,wr);for(let a=0,o=wr.length;a<o;a++){const l=wr[a];l.instanceId=r,l.object=this,e.push(l)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ul(new Float32Array(s*this.count),s,this.count,Al,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ga=new N,Fd=new N,Od=new Jt;class Vn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ga.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ga),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(Ga).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new ys,Bd=new it(.5,.5),Ar=new N;class zl{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],M=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,p-g,C-y).normalize(),s[1].setComponents(c+a,d+h,p+g,C+y).normalize(),s[2].setComponents(c+o,d+u,p+x,C+M).normalize(),s[3].setComponents(c-o,d-u,p-x,C-M).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,C-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,C-v).normalize(),e===Pn)s[5].setComponents(c+l,d+f,p+m,C+v).normalize();else if(e===ta)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);const e=Bd.distanceTo(t.center);return xi.radius=.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fl extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new N,ia=new N,Fc=new ie,Us=new fa,Cr=new ys,Wa=new N,Oc=new N;class cl extends Te{constructor(t=new we,e=new Fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;Fc.copy(s).invert(),Us.copy(t.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=h.getX(x),y=h.getX(x+1),M=Rr(this,t,Us,l,p,y,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=Rr(this,t,Us,l,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=Rr(this,t,Us,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Rr(this,t,Us,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(na.fromBufferAttribute(o,s),ia.fromBufferAttribute(o,r),e.distanceSqToSegment(na,ia,Wa,Oc)>n)return;Wa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:Oc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Bc=new N,kc=new N;class kd extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bc.fromBufferAttribute(e,s),kc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bc.distanceTo(kc);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mu extends Ue{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ol extends Ue{constructor(t,e,n=Ai,s,r,a,o=je,l=je,c,h=$s,u=1){if(h!==$s&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gu extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oe extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function y(){const v=new N,C=new N;let b=0;const E=(e-t)/n;for(let D=0;D<=r;D++){const _=[],S=D/r,R=S*(e-t)+t;for(let z=0;z<=s;z++){const k=z/s,B=k*l+o,U=Math.sin(B),H=Math.cos(B);C.x=R*U,C.y=-S*n+m,C.z=R*H,u.push(C.x,C.y,C.z),v.set(U,E,H).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-S),_.push(g++)}x.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){const S=x[_][D],R=x[_+1][D],z=x[_+1][D+1],k=x[_][D+1];(t>0||_!==0)&&(h.push(S,R,k),b+=3),(e>0||_!==r-1)&&(h.push(R,z,k),b+=3)}c.addGroup(p,b,0),p+=b}function M(v){const C=g,b=new it,E=new N;let D=0;const _=v===!0?t:e,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const R=g;for(let z=0;z<=s;z++){const B=z/s*l+o,U=Math.cos(B),H=Math.sin(B);E.x=_*H,E.y=m*S,E.z=_*U,u.push(E.x,E.y,E.z),f.push(0,S,0),b.x=U*.5+.5,b.y=H*.5*S+.5,d.push(b.x,b.y),g++}for(let z=0;z<s;z++){const k=C+z,B=R+z;v===!0?h.push(B,B+1,k):h.push(B+1,B,k),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sa extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new sa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bl extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new N,v=new N,C=new N;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],C),l(M,v,C,y)}function l(y,M,v,C){const b=C+1,E=[];for(let D=0;D<=b;D++){E[D]=[];const _=y.clone().lerp(v,D/b),S=M.clone().lerp(v,D/b),R=b-D;for(let z=0;z<=R;z++)z===0&&D===b?E[D][z]=_:E[D][z]=_.clone().lerp(S,z/R)}for(let D=0;D<b;D++)for(let _=0;_<2*(b-D)-1;_++){const S=Math.floor(_/2);_%2===0?(f(E[D][S+1]),f(E[D+1][S]),f(E[D][S])):(f(E[D][S+1]),f(E[D+1][S+1]),f(E[D+1][S]))}}function c(y){const M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const y=new N;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const v=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;a.push(v,1-C)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],v=a[y+2],C=a[y+4],b=Math.max(M,v,C),E=Math.min(M,v,C);b>.9&&E<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const y=new N,M=new N,v=new N,C=new N,b=new it,E=new it,D=new it;for(let _=0,S=0;_<r.length;_+=9,S+=6){y.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),b.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),D.set(a[S+4],a[S+5]),C.copy(y).add(M).add(v).divideScalar(3);const R=m(C);x(b,S+0,y,R),x(E,S+2,M,R),x(D,S+4,v,R)}}function x(y,M,v,C){C<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.vertices,t.indices,t.radius,t.details)}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],a=[],o=new N,l=new ie;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kl extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vd extends kl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Pr=new N,ja=new Vl,Xa=new Vl,Ya=new Vl;class xu extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pr.subVectors(s[0],s[1]).add(s[0]),c=Pr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Xa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Ya.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Xa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ya.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(l),Xa.calc(l),Ya.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Hd(i,t){const e=1-i;return e*e*t}function Gd(i,t){return 2*(1-i)*i*t}function Wd(i,t){return i*i*t}function Ws(i,t,e,n){return Hd(i,t)+Gd(i,e)+Wd(i,n)}function jd(i,t){const e=1-i;return e*e*e*t}function Xd(i,t){const e=1-i;return 3*e*e*i*t}function Yd(i,t){return 3*(1-i)*i*i*t}function qd(i,t){return i*i*i*t}function js(i,t,e,n,s){return jd(i,t)+Xd(i,e)+Yd(i,n)+qd(i,s)}class vu extends Ln{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $d extends Ln{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y),js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _u extends Ln{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zd extends Ln{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends Ln{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,s.x,r.x,a.x),Ws(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hl extends Ln{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,s.x,r.x,a.x),Ws(t,s.y,r.y,a.y),Ws(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vc(o,l.x,c.x,h.x,u.x),Vc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new it().fromArray(s))}return this}}var ra=Object.freeze({__proto__:null,ArcCurve:Vd,CatmullRomCurve3:xu,CubicBezierCurve:vu,CubicBezierCurve3:$d,EllipseCurve:kl,LineCurve:_u,LineCurve3:Zd,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:Hl,SplineCurve:Su});class Kd extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ra[s.type]().fromJSON(s))}return this}}class Hc extends Kd{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new _u(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Mu(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new vu(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Su(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new kl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _s extends Hc{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Hc().fromJSON(s))}return this}}function Jd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=yu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ip(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qs(r,a,e,o,l,c,0),a}function yu(i,t,e,n,s){let r;if(s===pp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Gc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Gc(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(er(r),r=r.next),r}function Ci(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ms(e,e.next)||be(e.prev,e,e.next)===0)){if(er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?tp(i,n,s,r):Qd(i)){t.push(l.i,i.i,c.i),er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ep(Ci(i),t),Qs(i,t,e,n,s,r,2)):a===2&&np(i,t,e,n,s,r):Qs(Ci(i),t,e,n,s,r,1);break}}}function Qd(i){const t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Bs(s,o,r,l,a,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),m=Math.max(h,u,f),p=hl(d,g,t,e,n),y=hl(x,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Bs(o,h,l,u,c,f,M.x,M.y)&&be(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Bs(o,h,l,u,c,f,v.x,v.y)&&be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Bs(o,h,l,u,c,f,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Bs(o,h,l,u,c,f,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ep(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ms(n,s)&&Eu(n,e,e.next,s)&&tr(n,s)&&tr(s,n)&&(t.push(n.i,e.i,s.i),er(e),er(e.next),e=i=s),e=e.next}while(e!==i);return Ci(e)}function np(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&up(a,o)){let l=Tu(a,o);a=Ci(a,a.next),l=Ci(l,l.next),Qs(a,t,e,n,s,r,0),Qs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ip(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hp(c))}s.sort(sp);for(let r=0;r<s.length;r++)e=rp(s[r],e);return e}function sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rp(i,t){const e=ap(i,t);if(!e)return t;const n=Tu(e,i);return Ci(n,n.next),Ci(e,e.next)}function ap(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Ms(i,e))return e;do{if(Ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);tr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&op(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function op(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function lp(i,t,e,n){let s=i;do s.z===0&&(s.z=hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bu(i,t,e,n,s,r,a,o)}function up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fp(i,t)&&(tr(i,t)&&tr(t,i)&&dp(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Ms(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ms(i,t){return i.x===t.x&&i.y===t.y}function Eu(i,t,e,n){const s=Lr(be(i,t,e)),r=Lr(be(i,t,n)),a=Lr(be(e,n,i)),o=Lr(be(e,n,t));return!!(s!==r&&a!==o||s===0&&Dr(i,e,t)||r===0&&Dr(i,n,t)||a===0&&Dr(e,i,n)||o===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function tr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function dp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Tu(i,t){const e=ul(i.i,i.x,i.y),n=ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gc(i,t,e,n){const s=ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ul(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class mp{static triangulate(t,e,n=2){return Jd(t,e,n)}}class Wn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Wn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Wc(t),jc(n,t);let a=t.length;e.forEach(Wc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,jc(n,e[l]);const o=mp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Wc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class nr extends we{constructor(t=new _s([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:gp;let M,v=!1,C,b,E,D;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),b=new N,E=new N,D=new N),f||(m=0,d=0,g=0,x=0);const _=o.extractPoints(c);let S=_.shape;const R=_.holes;if(!Wn.isClockWise(S)){S=S.reverse();for(let ht=0,lt=R.length;ht<lt;ht++){const at=R[ht];Wn.isClockWise(at)&&(R[ht]=at.reverse())}}function k(ht){const at=10000000000000001e-36;let ot=ht[0];for(let Mt=1;Mt<=ht.length;Mt++){const pt=Mt%ht.length,yt=ht[pt],jt=yt.x-ot.x,Gt=yt.y-ot.y,P=jt*jt+Gt*Gt,T=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(ot.x),Math.abs(ot.y)),X=at*T*T;if(P<=X){ht.splice(pt,1),Mt--;continue}ot=yt}}k(S),R.forEach(k);const B=R.length,U=S;for(let ht=0;ht<B;ht++){const lt=R[ht];S=S.concat(lt)}function H(ht,lt,at){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(lt,at)}const et=S.length;function q(ht,lt,at){let ot,Mt,pt;const yt=ht.x-lt.x,jt=ht.y-lt.y,Gt=at.x-ht.x,P=at.y-ht.y,T=yt*yt+jt*jt,X=yt*P-jt*Gt;if(Math.abs(X)>Number.EPSILON){const Q=Math.sqrt(T),dt=Math.sqrt(Gt*Gt+P*P),nt=lt.x-jt/Q,Ut=lt.y+yt/Q,vt=at.x-P/dt,zt=at.y+Gt/dt,Dt=((vt-nt)*P-(zt-Ut)*Gt)/(yt*P-jt*Gt);ot=nt+yt*Dt-ht.x,Mt=Ut+jt*Dt-ht.y;const ft=ot*ot+Mt*Mt;if(ft<=2)return new it(ot,Mt);pt=Math.sqrt(ft/2)}else{let Q=!1;yt>Number.EPSILON?Gt>Number.EPSILON&&(Q=!0):yt<-Number.EPSILON?Gt<-Number.EPSILON&&(Q=!0):Math.sign(jt)===Math.sign(P)&&(Q=!0),Q?(ot=-jt,Mt=yt,pt=Math.sqrt(T)):(ot=yt,Mt=jt,pt=Math.sqrt(T/2))}return new it(ot/pt,Mt/pt)}const O=[];for(let ht=0,lt=U.length,at=lt-1,ot=ht+1;ht<lt;ht++,at++,ot++)at===lt&&(at=0),ot===lt&&(ot=0),O[ht]=q(U[ht],U[at],U[ot]);const I=[];let G,$=O.concat();for(let ht=0,lt=B;ht<lt;ht++){const at=R[ht];G=[];for(let ot=0,Mt=at.length,pt=Mt-1,yt=ot+1;ot<Mt;ot++,pt++,yt++)pt===Mt&&(pt=0),yt===Mt&&(yt=0),G[ot]=q(at[ot],at[pt],at[yt]);I.push(G),$=$.concat(G)}let xt;if(m===0)xt=Wn.triangulateShape(U,R);else{const ht=[],lt=[];for(let at=0;at<m;at++){const ot=at/m,Mt=d*Math.cos(ot*Math.PI/2),pt=g*Math.sin(ot*Math.PI/2)+x;for(let yt=0,jt=U.length;yt<jt;yt++){const Gt=H(U[yt],O[yt],pt);Pt(Gt.x,Gt.y,-Mt),ot===0&&ht.push(Gt)}for(let yt=0,jt=B;yt<jt;yt++){const Gt=R[yt];G=I[yt];const P=[];for(let T=0,X=Gt.length;T<X;T++){const Q=H(Gt[T],G[T],pt);Pt(Q.x,Q.y,-Mt),ot===0&&P.push(Q)}ot===0&&lt.push(P)}}xt=Wn.triangulateShape(ht,lt)}const At=xt.length,It=g+x;for(let ht=0;ht<et;ht++){const lt=f?H(S[ht],$[ht],It):S[ht];v?(E.copy(C.normals[0]).multiplyScalar(lt.x),b.copy(C.binormals[0]).multiplyScalar(lt.y),D.copy(M[0]).add(E).add(b),Pt(D.x,D.y,D.z)):Pt(lt.x,lt.y,0)}for(let ht=1;ht<=h;ht++)for(let lt=0;lt<et;lt++){const at=f?H(S[lt],$[lt],It):S[lt];v?(E.copy(C.normals[ht]).multiplyScalar(at.x),b.copy(C.binormals[ht]).multiplyScalar(at.y),D.copy(M[ht]).add(E).add(b),Pt(D.x,D.y,D.z)):Pt(at.x,at.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){const lt=ht/m,at=d*Math.cos(lt*Math.PI/2),ot=g*Math.sin(lt*Math.PI/2)+x;for(let Mt=0,pt=U.length;Mt<pt;Mt++){const yt=H(U[Mt],O[Mt],ot);Pt(yt.x,yt.y,u+at)}for(let Mt=0,pt=R.length;Mt<pt;Mt++){const yt=R[Mt];G=I[Mt];for(let jt=0,Gt=yt.length;jt<Gt;jt++){const P=H(yt[jt],G[jt],ot);v?Pt(P.x,P.y+M[h-1].y,M[h-1].x+at):Pt(P.x,P.y,u+at)}}}j(),rt();function j(){const ht=s.length/3;if(f){let lt=0,at=et*lt;for(let ot=0;ot<At;ot++){const Mt=xt[ot];bt(Mt[2]+at,Mt[1]+at,Mt[0]+at)}lt=h+m*2,at=et*lt;for(let ot=0;ot<At;ot++){const Mt=xt[ot];bt(Mt[0]+at,Mt[1]+at,Mt[2]+at)}}else{for(let lt=0;lt<At;lt++){const at=xt[lt];bt(at[2],at[1],at[0])}for(let lt=0;lt<At;lt++){const at=xt[lt];bt(at[0]+et*h,at[1]+et*h,at[2]+et*h)}}n.addGroup(ht,s.length/3-ht,0)}function rt(){const ht=s.length/3;let lt=0;St(U,lt),lt+=U.length;for(let at=0,ot=R.length;at<ot;at++){const Mt=R[at];St(Mt,lt),lt+=Mt.length}n.addGroup(ht,s.length/3-ht,1)}function St(ht,lt){let at=ht.length;for(;--at>=0;){const ot=at;let Mt=at-1;Mt<0&&(Mt=ht.length-1);for(let pt=0,yt=h+m*2;pt<yt;pt++){const jt=et*pt,Gt=et*(pt+1),P=lt+ot+jt,T=lt+Mt+jt,X=lt+Mt+Gt,Q=lt+ot+Gt;Yt(P,T,X,Q)}}}function Pt(ht,lt,at){l.push(ht),l.push(lt),l.push(at)}function bt(ht,lt,at){ee(ht),ee(lt),ee(at);const ot=s.length/3,Mt=y.generateTopUV(n,s,ot-3,ot-2,ot-1);L(Mt[0]),L(Mt[1]),L(Mt[2])}function Yt(ht,lt,at,ot){ee(ht),ee(lt),ee(ot),ee(lt),ee(at),ee(ot);const Mt=s.length/3,pt=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);L(pt[0]),L(pt[1]),L(pt[3]),L(pt[1]),L(pt[2]),L(pt[3])}function ee(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function L(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ra[s.type]().fromJSON(s)),new nr(n,t.options)}}const gp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(f,1-g),new it(x,1-p)]:[new it(o,1-l),new it(h,1-u),new it(d,1-g),new it(m,1-p)]}};function xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class an extends Bl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new an(t.radius,t.detail)}}class da extends we{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,f=new it,d=new N,g=new N,x=new N;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=e;y++){const M=n+y*h*s,v=Math.sin(M),C=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*C,a.push(u.x,u.y,u.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);const E=l[3*b+0]*v,D=l[3*b+1],_=l[3*b+0]*C;c.push(E,D,_)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const v=M+y*t.length,C=v,b=v+t.length,E=v+t.length+1,D=v+1;r.push(C,b,D),r.push(E,D,b)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.points,t.segments,t.phiStart,t.phiLength)}}class ni extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-a;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,v=y+c*(p+1),C=y+1+c*(p+1),b=y+1+c*p;d.push(M,v,b),d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class aa extends we{constructor(t=new _s([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(a,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Wn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Wn.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=Wn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){const y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],M=y[0]+u,v=y[1]+u,C=y[2]+u;n.push(M,v,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return vp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new aa(n,t.curveSegments)}}function vp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class An extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const b=C/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],v=h[p][y],C=h[p+1][y],b=h[p+1][y+1];(p!==0||a>0)&&d.push(M,v,b),(p!==n-1||l<Math.PI)&&d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hs extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pa extends we{constructor(t=new Hl(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new N,l=new N,c=new it;let h=new N;const u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),p()}function m(M){h=t.getPointAt(M/e,h);const v=a.normals[M],C=a.binormals[M];for(let b=0;b<=s;b++){const E=b/s*Math.PI*2,D=Math.sin(E),_=-Math.cos(E);l.x=_*v.x+D*C.x,l.y=_*v.y+D*C.y,l.z=_*v.z+D*C.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const C=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),E=(s+1)*M+v,D=(s+1)*(M-1)+v;g.push(C,b,D),g.push(b,E,D)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pa(new ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _p extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bn extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mp extends Xn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Sp extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yp extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bp extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ep{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Tp=new Ep;class Gl{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ki=new WeakMap;class wp extends Gl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=qa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ki.get(a);u===void 0&&(u=[],Ki.set(a,u)),u.push({onLoad:e,onError:s})}return a}const o=Ks("img");function l(){h(),e&&e(this);const u=Ki.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Ki.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),qa.remove(`image:${t}`);const f=Ki.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Ap extends Gl{constructor(t){super(t)}load(t,e,n,s){const r=new Ue,a=new wp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Wl extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cp extends Wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $a=new ie,Xc=new N,Yc=new N;class wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qc=new ie,zs=new N,Za=new N;class Rp extends wu{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(zs),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,n.coordinateSystem,n.reversedDepth)}}class fl extends Wl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jl extends hu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pp extends wu{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dp extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Pp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lp extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Np{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const $c=new ie;class Ip{constructor(t,e,n=0,s=1/0){this.ray=new fa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(t,e=!0,n=[]){return dl(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dl(t[s],this,n,e);return n.sort(Zc),n}}function Zc(i,t){return i.distance-t.distance}function dl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)dl(r[a],t,e,!0)}}class Kc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Jc=new it;class Up{constructor(t=new it(1/0,1/0),e=new it(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Jc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}class zp extends kd{constructor(t=10,e=10,n=4473924,s=8947848){n=new $t(n),s=new $t(s);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,g=-o;f<=e;f++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const x=f===r?n:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}const h=new we;h.setAttribute("position",new se(l,3)),h.setAttribute("color",new se(c,3));const u=new Fl({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Fp extends Pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Qc(i,t,e,n){const s=Op(n);switch(e){case tu:return i*t;case Al:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case nu:return i*t*2/s.components*s.byteLength;case Rl:return i*t*2/s.components*s.byteLength;case eu:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case Yr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:case zo:return Math.max(i,16)*Math.max(t,8)/4;case No:case Uo:return Math.max(i,8)*Math.max(t,8)/2;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rl:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Op(i){switch(i){case vn:case Zh:return{byteLength:1,components:1};case qs:case Kh:case xn:return{byteLength:2,components:1};case Tl:case wl:return{byteLength:2,components:4};case Ai:case El:case Rn:return{byteLength:4,components:1};case Jh:case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Au(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,um=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Lm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nm=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Om=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,E0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:kp,alphahash_pars_fragment:Vp,alphamap_fragment:Hp,alphamap_pars_fragment:Gp,alphatest_fragment:Wp,alphatest_pars_fragment:jp,aomap_fragment:Xp,aomap_pars_fragment:Yp,batching_pars_vertex:qp,batching_vertex:$p,begin_vertex:Zp,beginnormal_vertex:Kp,bsdfs:Jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:am,color_pars_vertex:om,color_vertex:lm,common:cm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Lm,envmap_vertex:ym,fog_vertex:bm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:wm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Cm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Im,lights_phong_fragment:Um,lights_phong_pars_fragment:zm,lights_physical_fragment:Fm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:km,lights_fragment_end:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:jm,map_fragment:Xm,map_pars_fragment:Ym,map_particle_fragment:qm,map_particle_pars_fragment:$m,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Km,morphinstance_vertex:Jm,morphcolor_vertex:Qm,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:f0,opaque_fragment:d0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:v0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:y0,shadowmap_vertex:b0,shadowmask_pars_fragment:E0,skinbase_vertex:T0,skinning_pars_vertex:w0,skinning_vertex:A0,skinnormal_vertex:C0,specularmap_fragment:R0,specularmap_pars_fragment:P0,tonemapping_fragment:D0,tonemapping_pars_fragment:L0,transmission_fragment:N0,transmission_pars_fragment:I0,uv_pars_fragment:U0,uv_pars_vertex:z0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:k0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:W0,depth_vert:j0,depth_frag:X0,distanceRGBA_vert:Y0,distanceRGBA_frag:q0,equirect_vert:$0,equirect_frag:Z0,linedashed_vert:K0,linedashed_frag:J0,meshbasic_vert:Q0,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:vg},Rt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},En={basic:{uniforms:He([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:He([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:He([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:He([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:He([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new $t(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:He([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:He([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:He([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:He([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:He([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:He([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:He([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:He([Rt.lights,Rt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};En.physical={uniforms:He([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Nr={r:0,b:0,g:0},vi=new un,_g=new ie;function Mg(i,t,e,n,s,r,a){const o=new $t(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const C=g(M);C===null?p(o,l):C&&C.isColor&&(p(C,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===ha)?(h===void 0&&(h=new oe(new cn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:vs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(v.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(vi)),h.material.toneMapped=le.getTransfer(C.colorSpace)!==fe,(u!==C||f!==C.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new oe(new ni(2,2),new Ce({name:"BackgroundMaterial",uniforms:vs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(C.colorSpace)!==fe,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Nr,cu(i)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:m,dispose:y}}function Sg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,R,z,k,B){let U=!1;const H=u(k,z,R);r!==H&&(r=H,c(r.object)),U=d(S,k,z,B),U&&g(S,k,z,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(S,R,z,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,z){const k=z.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let U=B[R.id];U===void 0&&(U={},B[R.id]=U);let H=U[k];return H===void 0&&(H=f(l()),U[k]=H),H}function f(S){const R=[],z=[],k=[];for(let B=0;B<e;B++)R[B]=0,z[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,R,z,k){const B=r.attributes,U=R.attributes;let H=0;const et=z.getAttributes();for(const q in et)if(et[q].location>=0){const I=B[q];let G=U[q];if(G===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),I===void 0||I.attribute!==G||G&&I.data!==G.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function g(S,R,z,k){const B={},U=R.attributes;let H=0;const et=z.getAttributes();for(const q in et)if(et[q].location>=0){let I=U[q];I===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(I=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(I=S.instanceColor));const G={};G.attribute=I,I&&I.data&&(G.data=I.data),B[q]=G,H++}r.attributes=B,r.attributesNum=H,r.index=k}function x(){const S=r.newAttributes;for(let R=0,z=S.length;R<z;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){const z=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;z[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),B[S]!==R&&(i.vertexAttribDivisor(S,R),B[S]=R)}function y(){const S=r.newAttributes,R=r.enabledAttributes;for(let z=0,k=R.length;z<k;z++)R[z]!==S[z]&&(i.disableVertexAttribArray(z),R[z]=0)}function M(S,R,z,k,B,U,H){H===!0?i.vertexAttribIPointer(S,R,z,B,U):i.vertexAttribPointer(S,R,z,k,B,U)}function v(S,R,z,k){x();const B=k.attributes,U=z.getAttributes(),H=R.defaultAttributeValues;for(const et in U){const q=U[et];if(q.location>=0){let O=B[et];if(O===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){const I=O.normalized,G=O.itemSize,$=t.get(O);if($===void 0)continue;const xt=$.buffer,At=$.type,It=$.bytesPerElement,j=At===i.INT||At===i.UNSIGNED_INT||O.gpuType===El;if(O.isInterleavedBufferAttribute){const rt=O.data,St=rt.stride,Pt=O.offset;if(rt.isInstancedInterleavedBuffer){for(let bt=0;bt<q.locationSize;bt++)p(q.location+bt,rt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let bt=0;bt<q.locationSize;bt++)m(q.location+bt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let bt=0;bt<q.locationSize;bt++)M(q.location+bt,G/q.locationSize,At,I,St*It,(Pt+G/q.locationSize*bt)*It,j)}else{if(O.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)p(q.location+rt,O.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let rt=0;rt<q.locationSize;rt++)m(q.location+rt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let rt=0;rt<q.locationSize;rt++)M(q.location+rt,G/q.locationSize,At,I,G*It,G/q.locationSize*rt*It,j)}}else if(H!==void 0){const I=H[et];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(q.location,I);break;case 3:i.vertexAttrib3fv(q.location,I);break;case 4:i.vertexAttrib4fv(q.location,I);break;default:i.vertexAttrib1fv(q.location,I)}}}}y()}function C(){D();for(const S in n){const R=n[S];for(const z in R){const k=R[z];for(const B in k)h(k[B].object),delete k[B];delete R[z]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const z in R){const k=R[z];for(const B in k)h(k[B].object),delete k[B];delete R[z]}delete n[S.id]}function E(S){for(const R in n){const z=n[R];if(z[S.id]===void 0)continue;const k=z[S.id];for(const B in k)h(k[B].object),delete k[B];delete z[S.id]}}function D(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function yg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==ln&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const D=E===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Rn&&!D)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function Eg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Vn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,M=y*4;let v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Tg(i){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=ds:o===Do&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Po||o===Do)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ld(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ss=4,th=[.125,.215,.35,.446,.526,.582],yi=20,Ka=new jl,eh=new $t;let Ja=null,Qa=0,to=0,eo=!1;const Si=(1+Math.sqrt(5))/2,Ji=1/Si,nh=[new N(-Si,Ji,0),new N(Si,Ji,0),new N(-Ji,0,Si),new N(Ji,0,Si),new N(0,Si,-Ji),new N(0,Si,Ji),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],wg=new N;class pl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=wg}=r;Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:xn,format:ln,colorSpace:xs,depthBuffer:!1},s=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Cg(r,t,e)}return s}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s,r){const l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(eh),u.toneMapping=si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new cs({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new oe(new cn,x);let p=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(eh),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const C=this._cubeSize;Ir(s,v*C,M>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ka)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(s-r-1)%nh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new oe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const p=[];let y=0;for(let E=0;E<yi;++E){const D=E/x,_=Math.exp(-D*D/2);p.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[s],C=3*v*(s>M-ss?s-M+ss:0),b=4*(this._cubeSize-v);Ir(e,C,b,3*v,2*v),l.setRenderTarget(e),l.render(u,Ka)}}function Ag(i){const t=[],e=[],n=[];let s=i;const r=i-ss+1+th.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ss?l=th[a-i+ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,D=b>2?0:-1,_=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];y.set(_,x*g*b),M.set(f,m*g*b);const S=[b,b,b,b,b,b];v.set(S,p*g*b)}const C=new we;C.setAttribute("position",new tn(y,x)),C.setAttribute("uv",new tn(M,m)),C.setAttribute("faceIndex",new tn(v,p)),t.push(C),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ih(i,t,e){const n=new Qe(i,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cg(i,t,e){const n=new Float32Array(yi),s=new N(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ne,depthTest:!1,depthWrite:!1})}function sh(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ne,depthTest:!1,depthWrite:!1})}function rh(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ne,depthTest:!1,depthWrite:!1})}function Xl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Po||l===Do,h=l===ds||l===ps;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new pl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new pl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Pg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let M=0,v=y.length;M<v;M+=3){const C=y[M+0],b=y[M+1],E=y[M+2];f.push(C,b,b,E,E,C)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const C=M+0,b=M+1,E=M+2;f.push(C,b,b,E,E,C)}}else return;const m=new(su(f)?lu:ou)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Lg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ng(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){const n=new WeakMap,s=new ge;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let _=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*C*4*u),E=new ru(b,v,C,u);E.type=Rn,E.needsUpdate=!0;const D=M*4;for(let S=0;S<u;S++){const R=m[S],z=p[S],k=y[S],B=v*C*4*S;for(let U=0;U<R.count;U++){const H=U*D;d===!0&&(s.fromBufferAttribute(R,U),b[B+H+0]=s.x,b[B+H+1]=s.y,b[B+H+2]=s.z,b[B+H+3]=0),g===!0&&(s.fromBufferAttribute(z,U),b[B+H+4]=s.x,b[B+H+5]=s.y,b[B+H+6]=s.z,b[B+H+7]=0),x===!0&&(s.fromBufferAttribute(k,U),b[B+H+8]=s.x,b[B+H+9]=s.y,b[B+H+10]=s.z,b[B+H+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new it(v,C)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ug(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Cu=new Ue,ah=new Ol(1,1),Ru=new ru,Pu=new gd,Du=new uu,oh=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ma(i,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function kg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;uh.set(n),i.uniformMatrix2fv(this.addr,!1,uh),De(e,n)}}function Vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),De(e,n)}}function Hg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),De(e,n)}}function Gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Yg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function $g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=iu,r=ah):r=Cu,e.setTexture2D(t||r,s)}function Jg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pu,s)}function Qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Du,s)}function tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ru,s)}function ex(i){switch(i){case 5126:return zg;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return kg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return jg;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return qg;case 36295:return $g;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function ax(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ox(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function dx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Cu,r[a])}function vx(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pu,r[a])}function _x(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Du,r[a])}function Mx(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ru,r[a])}function Sx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return Mx}}class yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}}class bx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}}class Ex{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function fh(i,t){i.seq.push(t),i.map[t.id]=t}function Tx(i,t,e){const n=i.name,s=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fh(e,c===void 0?new yx(o,i,t):new bx(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ex(o),fh(e,u)),e=u}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Tx(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function dh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const wx=37297;let Ax=0;function Cx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ph=new Jt;function Rx(i){le._getMatrix(ph,le.workingColorSpace,i);const t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(t),o)}else return r}function Px(i,t){const e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dx(i,t){let e;switch(t){case Gh:e="Linear";break;case Wh:e="Reinhard";break;case jh:e="Cineon";break;case bl:e="ACESFilmic";break;case Yh:e="AgX";break;case qh:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new N;function Lx(){le.getLuminanceCoefficients(Ur);const i=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Ix(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function gh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(zx,Ox)}const Fx=new Map;function Ox(i,t){let e=te[t];if(e===void 0){const n=Fx.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ml(e)}const Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(Bx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function Wx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yl:t="ENVMAP_BLENDING_MULTIPLY";break;case If:t="ENVMAP_BLENDING_MIX";break;case Uf:t="ENVMAP_BLENDING_ADD";break}return t}function jx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Vx(e),c=Hx(e),h=Gx(e),u=Wx(e),f=jx(e),d=Nx(e),g=Ix(r),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(m=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?te.tonemapping_pars_fragment:"",e.toneMapping!==si?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=ml(a),a=gh(a,e),a=xh(a,e),o=ml(o),o=gh(o,e),o=xh(o,e),a=vh(a),o=vh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+a,v=y+p+o,C=dh(s,s.VERTEX_SHADER,M),b=dh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(C)||"",B=s.getShaderInfoLog(b)||"",U=z.trim(),H=k.trim(),et=B.trim();let q=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,b);else{const I=mh(s,C,"vertex"),G=mh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+I+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||et==="")&&(O=!1);O&&(R.diagnostics={runnable:q,programLog:U,vertexShader:{log:H,prefix:m},fragmentShader:{log:et,prefix:p}})}s.deleteShader(C),s.deleteShader(b),D=new Kr(s,x),_=Ux(s,x)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,wx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=b,this}let Yx=0;class qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $x(t),e.set(t,n)),n}}class $x{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}}function Zx(i,t,e,n,s,r,a){const o=new Nl,l=new qx,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,R,z,k){const B=z.fog,U=k.geometry,H=_.isMeshStandardMaterial?z.environment:null,et=(_.isMeshStandardMaterial?e:t).get(_.envMap||H),q=et&&et.mapping===ha?et.image.height:null,O=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const I=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=I!==void 0?I.length:0;let $=0;U.morphAttributes.position!==void 0&&($=1),U.morphAttributes.normal!==void 0&&($=2),U.morphAttributes.color!==void 0&&($=3);let xt,At,It,j;if(O){const he=En[O];xt=he.vertexShader,At=he.fragmentShader}else xt=_.vertexShader,At=_.fragmentShader,l.update(_),It=l.getVertexShaderID(_),j=l.getFragmentShaderID(_);const rt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Pt=k.isInstancedMesh===!0,bt=k.isBatchedMesh===!0,Yt=!!_.map,ee=!!_.matcap,L=!!et,ht=!!_.aoMap,lt=!!_.lightMap,at=!!_.bumpMap,ot=!!_.normalMap,Mt=!!_.displacementMap,pt=!!_.emissiveMap,yt=!!_.metalnessMap,jt=!!_.roughnessMap,Gt=_.anisotropy>0,P=_.clearcoat>0,T=_.dispersion>0,X=_.iridescence>0,Q=_.sheen>0,dt=_.transmission>0,nt=Gt&&!!_.anisotropyMap,Ut=P&&!!_.clearcoatMap,vt=P&&!!_.clearcoatNormalMap,zt=P&&!!_.clearcoatRoughnessMap,Dt=X&&!!_.iridescenceMap,ft=X&&!!_.iridescenceThicknessMap,Ct=Q&&!!_.sheenColorMap,V=Q&&!!_.sheenRoughnessMap,Z=!!_.specularMap,st=!!_.specularColorMap,Et=!!_.specularIntensityMap,F=dt&&!!_.transmissionMap,ut=dt&&!!_.thicknessMap,mt=!!_.gradientMap,wt=!!_.alphaMap,gt=_.alphaTest>0,ct=!!_.alphaHash,Ft=!!_.extensions;let Kt=si;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);const _e={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:xt,fragmentShader:At,defines:_.defines,customVertexShaderID:It,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:bt,batchingColor:bt&&k._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:xs,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:ee,envMap:L,envMapMode:L&&et.mapping,envMapCubeUVHeight:q,aoMap:ht,lightMap:lt,bumpMap:at,normalMap:ot,displacementMap:f&&Mt,emissiveMap:pt,normalMapObjectSpace:ot&&_.normalMapType===Bf,normalMapTangentSpace:ot&&_.normalMapType===ua,metalnessMap:yt,roughnessMap:jt,anisotropy:Gt,anisotropyMap:nt,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:vt,clearcoatRoughnessMap:zt,dispersion:T,iridescence:X,iridescenceMap:Dt,iridescenceThicknessMap:ft,sheen:Q,sheenColorMap:Ct,sheenRoughnessMap:V,specularMap:Z,specularColorMap:st,specularIntensityMap:Et,transmission:dt,transmissionMap:F,thicknessMap:ut,gradientMap:mt,opaque:_.transparent===!1&&_.blending===os&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:gt,alphaHash:ct,combine:_.combine,mapUv:Yt&&x(_.map.channel),aoMapUv:ht&&x(_.aoMap.channel),lightMapUv:lt&&x(_.lightMap.channel),bumpMapUv:at&&x(_.bumpMap.channel),normalMapUv:ot&&x(_.normalMap.channel),displacementMapUv:Mt&&x(_.displacementMap.channel),emissiveMapUv:pt&&x(_.emissiveMap.channel),metalnessMapUv:yt&&x(_.metalnessMap.channel),roughnessMapUv:jt&&x(_.roughnessMap.channel),anisotropyMapUv:nt&&x(_.anisotropyMap.channel),clearcoatMapUv:Ut&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:V&&x(_.sheenRoughnessMap.channel),specularMapUv:Z&&x(_.specularMap.channel),specularColorMapUv:st&&x(_.specularColorMap.channel),specularIntensityMapUv:Et&&x(_.specularIntensityMap.channel),transmissionMapUv:F&&x(_.transmissionMap.channel),thicknessMapUv:ut&&x(_.thicknessMap.channel),alphaMapUv:wt&&x(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ot||Gt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Yt||wt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===fe,decodeVideoTextureEmissive:pt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ft&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&_.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(S,_),M(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){const S=g[_.type];let R;if(S){const z=En[S];R=wn.clone(z.uniforms)}else R=_.uniforms;return R}function C(_,S){let R;for(let z=0,k=h.length;z<k;z++){const B=h[z];if(B.cacheKey===S){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Xx(i,S,_,r),h.push(R)),R}function b(_){if(--_.usedTimes===0){const S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:D}}function Kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Jx),n.length>1&&n.sort(f||Mh),s.length>1&&s.sort(f||Mh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Qx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Sh,i.set(n,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new $t};break;case"SpotLight":e={position:new N,direction:new N,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function ev(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let nv=0;function iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sv(i){const t=new tv,e=ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new ie,a=new ie;function o(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,M=0,v=0,C=0,b=0,E=0;c.sort(iv);for(let _=0,S=c.length;_<S;_++){const R=c[_],z=R.color,k=R.intensity,B=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],k);E++}else if(R.isDirectionalLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const et=R.shadow,q=e.get(R);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=H,d++}else if(R.isSpotLight){const H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(z).multiplyScalar(k),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;const et=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,et.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[x]=et.matrix,R.castShadow){const q=e.get(R);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=U,v++}x++}else if(R.isRectAreaLight){const H=t.get(R);H.color.copy(z).multiplyScalar(k),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=H,m++}else if(R.isPointLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const et=R.shadow,q=e.get(R);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=H,g++}else if(R.isHemisphereLight){const H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(k),H.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=E,n.version=nv++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function yh(i){const t=new sv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new yh(i),t.set(s,[o])):r>=a.length?(o=new yh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lv(i,t,e){let n=new zl;const s=new it,r=new it,a=new ge,o=new yp({depthPacking:Of}),l=new bp,c={},h=e.maxTextureSize,u={[ai]:We,[We]:ai,[Tn]:Tn},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:av,fragmentShader:ov}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(b,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const _=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ne),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=p!==Bn&&this.type===Bn,B=p===Bn&&this.type!==Bn;for(let U=0,H=b.length;U<H;U++){const et=b[U],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const O=q.getFrameExtents();if(s.multiply(O),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,q.mapSize.y=r.y)),q.map===null||k===!0||B===!0){const G=this.type!==Bn?{minFilter:je,magFilter:je}:{};q.map!==null&&q.map.dispose(),q.map=new Qe(s.x,s.y,G),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const I=q.getViewportCount();for(let G=0;G<I;G++){const $=q.getViewport(G);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a),q.updateMatrices(et,G),n=q.getFrustum(),v(E,D,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===Bn&&y(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,S,R)};function y(b,E){const D=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qe(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,D,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,D,d,x,null)}function M(b,E,D,_){let S=null;const R=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=D.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const z=S.uuid,k=E.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let U=B[k];U===void 0&&(U=S.clone(),B[k]=U,E.addEventListener("dispose",C)),S=U}if(S.visible=E.visible,S.wireframe=E.wireframe,_===Bn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=i.properties.get(S);z.light=D}return S}function v(b,E,D,_,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Bn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const k=t.update(b),B=b.material;if(Array.isArray(B)){const U=k.groups;for(let H=0,et=U.length;H<et;H++){const q=U[H],O=B[q.materialIndex];if(O&&O.visible){const I=M(b,O,_,S);b.onBeforeShadow(i,b,E,D,k,I,q),i.renderBufferDirect(D,null,k,I,b,q),b.onAfterShadow(i,b,E,D,k,I,q)}}}else if(B.visible){const U=M(b,B,_,S);b.onBeforeShadow(i,b,E,D,k,U,null),i.renderBufferDirect(D,null,k,U,b,null),b.onAfterShadow(i,b,E,D,k,U,null)}}const z=b.children;for(let k=0,B=z.length;k<B;k++)v(z[k],E,D,_,S)}function C(b){b.target.removeEventListener("dispose",C);for(const D in c){const _=c[D],S=b.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const cv={[bo]:Eo,[To]:Co,[wo]:Ro,[fs]:Ao,[Eo]:bo,[Co]:To,[Ro]:wo,[Ao]:fs};function hv(i,t){function e(){let F=!1;const ut=new ge;let mt=null;const wt=new ge(0,0,0,0);return{setMask:function(gt){mt!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),mt=gt)},setLocked:function(gt){F=gt},setClear:function(gt,ct,Ft,Kt,_e){_e===!0&&(gt*=Kt,ct*=Kt,Ft*=Kt),ut.set(gt,ct,Ft,Kt),wt.equals(ut)===!1&&(i.clearColor(gt,ct,Ft,Kt),wt.copy(ut))},reset:function(){F=!1,mt=null,wt.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,mt=null,wt=null,gt=null;return{setReversed:function(ct){if(ut!==ct){const Ft=t.get("EXT_clip_control");ct?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),ut=ct;const Kt=gt;gt=null,this.setClear(Kt)}},getReversed:function(){return ut},setTest:function(ct){ct?rt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(ct){mt!==ct&&!F&&(i.depthMask(ct),mt=ct)},setFunc:function(ct){if(ut&&(ct=cv[ct]),wt!==ct){switch(ct){case bo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=ct}},setLocked:function(ct){F=ct},setClear:function(ct){gt!==ct&&(ut&&(ct=1-ct),i.clearDepth(ct),gt=ct)},reset:function(){F=!1,mt=null,wt=null,gt=null,ut=!1}}}function s(){let F=!1,ut=null,mt=null,wt=null,gt=null,ct=null,Ft=null,Kt=null,_e=null;return{setTest:function(he){F||(he?rt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(he){ut!==he&&!F&&(i.stencilMask(he),ut=he)},setFunc:function(he,Nn,Mn){(mt!==he||wt!==Nn||gt!==Mn)&&(i.stencilFunc(he,Nn,Mn),mt=he,wt=Nn,gt=Mn)},setOp:function(he,Nn,Mn){(ct!==he||Ft!==Nn||Kt!==Mn)&&(i.stencilOp(he,Nn,Mn),ct=he,Ft=Nn,Kt=Mn)},setLocked:function(he){F=he},setClear:function(he){_e!==he&&(i.clearStencil(he),_e=he)},reset:function(){F=!1,ut=null,mt=null,wt=null,gt=null,ct=null,Ft=null,Kt=null,_e=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,C=null,b=null,E=new $t(0,0,0),D=0,_=!1,S=null,R=null,z=null,k=null,B=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,et=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=et>=2);let O=null,I={};const G=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),xt=new ge().fromArray(G),At=new ge().fromArray($);function It(F,ut,mt,wt){const gt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(F,ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<mt;Ft++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ut+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ct}const j={};j[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(fs),at(!1),ot(ac),rt(i.CULL_FACE),ht(Ne);function rt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function St(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Pt(F,ut){return u[F]!==ut?(i.bindFramebuffer(F,ut),u[F]=ut,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function bt(F,ut){let mt=d,wt=!1;if(F){mt=f.get(ut),mt===void 0&&(mt=[],f.set(ut,mt));const gt=F.textures;if(mt.length!==gt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ft=gt.length;ct<Ft;ct++)mt[ct]=i.COLOR_ATTACHMENT0+ct;mt.length=gt.length,wt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(mt)}function Yt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const ee={[mn]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};ee[yf]=i.MIN,ee[bf]=i.MAX;const L={[Os]:i.ZERO,[Ef]:i.ONE,[Tf]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[yo]:i.DST_COLOR,[So]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(F,ut,mt,wt,gt,ct,Ft,Kt,_e,he){if(F===Ne){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),F!==Hh){if(F!==m||he!==_){if((p!==mn||v!==mn)&&(i.blendEquation(i.FUNC_ADD),p=mn,v=mn),he)switch(F){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,M=null,C=null,b=null,E.set(0,0,0),D=0,m=F,_=he}return}gt=gt||ut,ct=ct||mt,Ft=Ft||wt,(ut!==p||gt!==v)&&(i.blendEquationSeparate(ee[ut],ee[gt]),p=ut,v=gt),(mt!==y||wt!==M||ct!==C||Ft!==b)&&(i.blendFuncSeparate(L[mt],L[wt],L[ct],L[Ft]),y=mt,M=wt,C=ct,b=Ft),(Kt.equals(E)===!1||_e!==D)&&(i.blendColor(Kt.r,Kt.g,Kt.b,_e),E.copy(Kt),D=_e),m=F,_=!1}function lt(F,ut){F.side===Tn?St(i.CULL_FACE):rt(i.CULL_FACE);let mt=F.side===We;ut&&(mt=!mt),at(mt),F.blending===os&&F.transparent===!1?ht(Ne):ht(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const wt=F.stencilWrite;o.setTest(wt),wt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function ot(F){F!==vf?(rt(i.CULL_FACE),F!==R&&(F===ac?i.cullFace(i.BACK):F===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),R=F}function Mt(F){F!==z&&(H&&i.lineWidth(F),z=F)}function pt(F,ut,mt){F?(rt(i.POLYGON_OFFSET_FILL),(k!==ut||B!==mt)&&(i.polygonOffset(ut,mt),k=ut,B=mt)):St(i.POLYGON_OFFSET_FILL)}function yt(F){F?rt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function jt(F){F===void 0&&(F=i.TEXTURE0+U-1),O!==F&&(i.activeTexture(F),O=F)}function Gt(F,ut,mt){mt===void 0&&(O===null?mt=i.TEXTURE0+U-1:mt=O);let wt=I[mt];wt===void 0&&(wt={type:void 0,texture:void 0},I[mt]=wt),(wt.type!==F||wt.texture!==ut)&&(O!==mt&&(i.activeTexture(mt),O=mt),i.bindTexture(F,ut||j[F]),wt.type=F,wt.texture=ut)}function P(){const F=I[O];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(F){xt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),xt.copy(F))}function V(F){At.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),At.copy(F))}function Z(F,ut){let mt=c.get(ut);mt===void 0&&(mt=new WeakMap,c.set(ut,mt));let wt=mt.get(F);wt===void 0&&(wt=i.getUniformBlockIndex(ut,F.name),mt.set(F,wt))}function st(F,ut){const wt=c.get(ut).get(F);l.get(ut)!==wt&&(i.uniformBlockBinding(ut,wt,F.__bindingPointIndex),l.set(ut,wt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,I={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,C=null,b=null,E=new $t(0,0,0),D=0,_=!1,S=null,R=null,z=null,k=null,B=null,xt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:St,bindFramebuffer:Pt,drawBuffers:bt,useProgram:Yt,setBlending:ht,setMaterial:lt,setFlipSided:at,setCullFace:ot,setLineWidth:Mt,setPolygonOffset:pt,setScissorTest:yt,activeTexture:jt,bindTexture:Gt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:X,texImage2D:Dt,texImage3D:ft,updateUBOMapping:Z,uniformBlockBinding:st,texStorage2D:vt,texStorage3D:zt,texSubImage2D:Q,texSubImage3D:dt,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ut,scissor:Ct,viewport:V,reset:Et}}function uv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):Ks("canvas")}function x(P,T,X){let Q=1;const dt=Gt(P);if((dt.width>X||dt.height>X)&&(Q=X/Math.max(dt.width,dt.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const nt=Math.floor(Q*dt.width),Ut=Math.floor(Q*dt.height);u===void 0&&(u=g(nt,Ut));const vt=T?g(nt,Ut):u;return vt.width=nt,vt.height=Ut,vt.getContext("2d").drawImage(P,0,0,nt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+nt+"x"+Ut+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,X,Q,dt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=T;if(T===i.RED&&(X===i.FLOAT&&(nt=i.R32F),X===i.HALF_FLOAT&&(nt=i.R16F),X===i.UNSIGNED_BYTE&&(nt=i.R8)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.R8UI),X===i.UNSIGNED_SHORT&&(nt=i.R16UI),X===i.UNSIGNED_INT&&(nt=i.R32UI),X===i.BYTE&&(nt=i.R8I),X===i.SHORT&&(nt=i.R16I),X===i.INT&&(nt=i.R32I)),T===i.RG&&(X===i.FLOAT&&(nt=i.RG32F),X===i.HALF_FLOAT&&(nt=i.RG16F),X===i.UNSIGNED_BYTE&&(nt=i.RG8)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RG8UI),X===i.UNSIGNED_SHORT&&(nt=i.RG16UI),X===i.UNSIGNED_INT&&(nt=i.RG32UI),X===i.BYTE&&(nt=i.RG8I),X===i.SHORT&&(nt=i.RG16I),X===i.INT&&(nt=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),X===i.UNSIGNED_INT&&(nt=i.RGB32UI),X===i.BYTE&&(nt=i.RGB8I),X===i.SHORT&&(nt=i.RGB16I),X===i.INT&&(nt=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),X===i.UNSIGNED_INT&&(nt=i.RGBA32UI),X===i.BYTE&&(nt=i.RGBA8I),X===i.SHORT&&(nt=i.RGBA16I),X===i.INT&&(nt=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),T===i.RGBA){const Ut=dt?Qr:le.getTransfer(Q);X===i.FLOAT&&(nt=i.RGBA32F),X===i.HALF_FLOAT&&(nt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(nt=Ut===fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(P,T){let X;return P?T===null||T===Ai||T===ms?X=i.DEPTH24_STENCIL8:T===Rn?X=i.DEPTH32F_STENCIL8:T===qs&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ai||T===ms?X=i.DEPTH_COMPONENT24:T===Rn?X=i.DEPTH_COMPONENT32F:T===qs&&(X=i.DEPTH_COMPONENT16),X}function C(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),D(T),T.isVideoTexture&&h.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),S(T)}function D(P){const T=n.get(P);if(T.__webglInit===void 0)return;const X=P.source,Q=f.get(X);if(Q){const dt=Q[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&_(P),Object.keys(Q).length===0&&f.delete(X)}n.remove(P)}function _(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const X=P.source,Q=f.get(X);delete Q[T.__cacheKey],a.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let dt=0;dt<T.__webglFramebuffer[Q].length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[Q][dt]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=P.textures;for(let Q=0,dt=X.length;Q<dt;Q++){const nt=n.get(X[Q]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(X[Q])}n.remove(P)}let R=0;function z(){R=0}function k(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function B(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function U(P,T){const X=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,P,T);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function H(P,T){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){j(X,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function et(P,T){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){j(X,P,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function q(P,T){const X=n.get(P);if(P.version>0&&X.__version!==P.version){rt(X,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}const O={[oi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},I={[je]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},G={[kf]:i.NEVER,[Xf]:i.ALWAYS,[Vf]:i.LESS,[iu]:i.LEQUAL,[Hf]:i.EQUAL,[jf]:i.GEQUAL,[Gf]:i.GREATER,[Wf]:i.NOTEQUAL};function $(P,T){if(T.type===Rn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===Ma||T.magFilter===rr||T.magFilter===Ei||T.minFilter===Cn||T.minFilter===Ma||T.minFilter===rr||T.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,O[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,O[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,O[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,I[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,I[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==rr&&T.minFilter!==Ei||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(P,T){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const Q=T.source;let dt=f.get(Q);dt===void 0&&(dt={},f.set(Q,dt));const nt=B(T);if(nt!==P.__cacheKey){dt[nt]===void 0&&(dt[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),dt[nt].usedTimes++;const Ut=dt[P.__cacheKey];Ut!==void 0&&(dt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&_(T)),P.__cacheKey=nt,P.__webglTexture=dt[nt].texture}return X}function At(P,T,X){return Math.floor(Math.floor(P/X)/T)}function It(P,T,X,Q){const nt=P.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,Q,T.data);else{nt.sort((ft,Ct)=>ft.start-Ct.start);let Ut=0;for(let ft=1;ft<nt.length;ft++){const Ct=nt[Ut],V=nt[ft],Z=Ct.start+Ct.count,st=At(V.start,T.width,4),Et=At(Ct.start,T.width,4);V.start<=Z+1&&st===Et&&At(V.start+V.count-1,T.width,4)===st?Ct.count=Math.max(Ct.count,V.start+V.count-Ct.start):(++Ut,nt[Ut]=V)}nt.length=Ut+1;const vt=i.getParameter(i.UNPACK_ROW_LENGTH),zt=i.getParameter(i.UNPACK_SKIP_PIXELS),Dt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ft=0,Ct=nt.length;ft<Ct;ft++){const V=nt[ft],Z=Math.floor(V.start/4),st=Math.ceil(V.count/4),Et=Z%T.width,F=Math.floor(Z/T.width),ut=st,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Et,F,ut,mt,X,Q,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function j(P,T,X){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);const dt=xt(P,T),nt=T.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+X);const Ut=n.get(nt);if(nt.version!==Ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+X);const vt=le.getPrimaries(le.workingColorSpace),zt=T.colorSpace===ti?null:le.getPrimaries(T.colorSpace),Dt=T.colorSpace===ti||vt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ft=x(T.image,!1,s.maxTextureSize);ft=jt(T,ft);const Ct=r.convert(T.format,T.colorSpace),V=r.convert(T.type);let Z=M(T.internalFormat,Ct,V,T.colorSpace,T.isVideoTexture);$(Q,T);let st;const Et=T.mipmaps,F=T.isVideoTexture!==!0,ut=Ut.__version===void 0||dt===!0,mt=nt.dataReady,wt=C(T,ft);if(T.isDepthTexture)Z=v(T.format===gs,T.type),ut&&(F?e.texStorage2D(i.TEXTURE_2D,1,Z,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Z,ft.width,ft.height,0,Ct,V,null));else if(T.isDataTexture)if(Et.length>0){F&&ut&&e.texStorage2D(i.TEXTURE_2D,wt,Z,Et[0].width,Et[0].height);for(let gt=0,ct=Et.length;gt<ct;gt++)st=Et[gt],F?mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,st.width,st.height,Ct,V,st.data):e.texImage2D(i.TEXTURE_2D,gt,Z,st.width,st.height,0,Ct,V,st.data);T.generateMipmaps=!1}else F?(ut&&e.texStorage2D(i.TEXTURE_2D,wt,Z,ft.width,ft.height),mt&&It(T,ft,Ct,V)):e.texImage2D(i.TEXTURE_2D,0,Z,ft.width,ft.height,0,Ct,V,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Z,Et[0].width,Et[0].height,ft.depth);for(let gt=0,ct=Et.length;gt<ct;gt++)if(st=Et[gt],T.format!==ln)if(Ct!==null)if(F){if(mt)if(T.layerUpdates.size>0){const Ft=Qc(st.width,st.height,T.format,T.type);for(const Kt of T.layerUpdates){const _e=st.data.subarray(Kt*Ft/st.data.BYTES_PER_ELEMENT,(Kt+1)*Ft/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Kt,st.width,st.height,1,Ct,_e)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,ft.depth,Ct,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Z,st.width,st.height,ft.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,ft.depth,Ct,V,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Z,st.width,st.height,ft.depth,0,Ct,V,st.data)}else{F&&ut&&e.texStorage2D(i.TEXTURE_2D,wt,Z,Et[0].width,Et[0].height);for(let gt=0,ct=Et.length;gt<ct;gt++)st=Et[gt],T.format!==ln?Ct!==null?F?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,st.width,st.height,Ct,st.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Z,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,st.width,st.height,Ct,V,st.data):e.texImage2D(i.TEXTURE_2D,gt,Z,st.width,st.height,0,Ct,V,st.data)}else if(T.isDataArrayTexture)if(F){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Z,ft.width,ft.height,ft.depth),mt)if(T.layerUpdates.size>0){const gt=Qc(ft.width,ft.height,T.format,T.type);for(const ct of T.layerUpdates){const Ft=ft.data.subarray(ct*gt/ft.data.BYTES_PER_ELEMENT,(ct+1)*gt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ft.width,ft.height,1,Ct,V,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ct,V,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,ft.width,ft.height,ft.depth,0,Ct,V,ft.data);else if(T.isData3DTexture)F?(ut&&e.texStorage3D(i.TEXTURE_3D,wt,Z,ft.width,ft.height,ft.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ct,V,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Z,ft.width,ft.height,ft.depth,0,Ct,V,ft.data);else if(T.isFramebufferTexture){if(ut)if(F)e.texStorage2D(i.TEXTURE_2D,wt,Z,ft.width,ft.height);else{let gt=ft.width,ct=ft.height;for(let Ft=0;Ft<wt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Z,gt,ct,0,Ct,V,null),gt>>=1,ct>>=1}}else if(Et.length>0){if(F&&ut){const gt=Gt(Et[0]);e.texStorage2D(i.TEXTURE_2D,wt,Z,gt.width,gt.height)}for(let gt=0,ct=Et.length;gt<ct;gt++)st=Et[gt],F?mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ct,V,st):e.texImage2D(i.TEXTURE_2D,gt,Z,Ct,V,st);T.generateMipmaps=!1}else if(F){if(ut){const gt=Gt(ft);e.texStorage2D(i.TEXTURE_2D,wt,Z,gt.width,gt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,V,ft)}else e.texImage2D(i.TEXTURE_2D,0,Z,Ct,V,ft);m(T)&&p(Q),Ut.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function rt(P,T,X){if(T.image.length!==6)return;const Q=xt(P,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const nt=n.get(dt);if(dt.version!==nt.__version||Q===!0){e.activeTexture(i.TEXTURE0+X);const Ut=le.getPrimaries(le.workingColorSpace),vt=T.colorSpace===ti?null:le.getPrimaries(T.colorSpace),zt=T.colorSpace===ti||Ut===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const Dt=T.isCompressedTexture||T.image[0].isCompressedTexture,ft=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let ct=0;ct<6;ct++)!Dt&&!ft?Ct[ct]=x(T.image[ct],!0,s.maxCubemapSize):Ct[ct]=ft?T.image[ct].image:T.image[ct],Ct[ct]=jt(T,Ct[ct]);const V=Ct[0],Z=r.convert(T.format,T.colorSpace),st=r.convert(T.type),Et=M(T.internalFormat,Z,st,T.colorSpace),F=T.isVideoTexture!==!0,ut=nt.__version===void 0||Q===!0,mt=dt.dataReady;let wt=C(T,V);$(i.TEXTURE_CUBE_MAP,T);let gt;if(Dt){F&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Et,V.width,V.height);for(let ct=0;ct<6;ct++){gt=Ct[ct].mipmaps;for(let Ft=0;Ft<gt.length;Ft++){const Kt=gt[Ft];T.format!==ln?Z!==null?F?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,0,0,Kt.width,Kt.height,Z,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,Et,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,0,0,Kt.width,Kt.height,Z,st,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,Et,Kt.width,Kt.height,0,Z,st,Kt.data)}}}else{if(gt=T.mipmaps,F&&ut){gt.length>0&&wt++;const ct=Gt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Et,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ft){F?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ct[ct].width,Ct[ct].height,Z,st,Ct[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,Ct[ct].width,Ct[ct].height,0,Z,st,Ct[ct].data);for(let Ft=0;Ft<gt.length;Ft++){const _e=gt[Ft].image[ct].image;F?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,0,0,_e.width,_e.height,Z,st,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,Et,_e.width,_e.height,0,Z,st,_e.data)}}else{F?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Z,st,Ct[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Et,Z,st,Ct[ct]);for(let Ft=0;Ft<gt.length;Ft++){const Kt=gt[Ft];F?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,0,0,Z,st,Kt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,Et,Z,st,Kt.image[ct])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),nt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function St(P,T,X,Q,dt,nt){const Ut=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),zt=M(X.internalFormat,Ut,vt,X.colorSpace),Dt=n.get(T),ft=n.get(X);if(ft.__renderTarget=T,!Dt.__hasExternalTextures){const Ct=Math.max(1,T.width>>nt),V=Math.max(1,T.height>>nt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,nt,zt,Ct,V,T.depth,0,Ut,vt,null):e.texImage2D(dt,nt,zt,Ct,V,0,Ut,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,dt,ft.__webglTexture,0,Mt(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,dt,ft.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(P,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const Q=T.depthTexture,dt=Q&&Q.isDepthTexture?Q.type:null,nt=v(T.stencilBuffer,dt),Ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Mt(T);pt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{const Q=T.textures;for(let dt=0;dt<Q.length;dt++){const nt=Q[dt],Ut=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),zt=M(nt.internalFormat,Ut,vt,nt.colorSpace),Dt=Mt(T);X&&pt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,zt,T.width,T.height):pt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,zt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,zt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);const dt=Q.__webglTexture,nt=Mt(T);if(T.depthTexture.format===$s)pt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(T.depthTexture.format===gs)pt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Yt(P){const T=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",dt)};Q.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=Q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?bt(T.__webglFramebuffer[0],P):bt(T.__webglFramebuffer,P)}else if(X){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),Pt(T.__webglDepthbuffer[Q],P,!1);else{const dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,nt)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pt(T.__webglDepthbuffer,P,!1);else{const dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(P,T,X){const Q=n.get(P);T!==void 0&&St(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Yt(P)}function L(P){const T=P.texture,X=n.get(P),Q=n.get(T);P.addEventListener("dispose",E);const dt=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,a.memory.textures++),nt){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let zt=0;zt<T.mipmaps.length;zt++)X.__webglFramebuffer[vt][zt]=i.createFramebuffer()}else X.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)X.__webglFramebuffer[vt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let vt=0,zt=dt.length;vt<zt;vt++){const Dt=n.get(dt[vt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&pt(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<dt.length;vt++){const zt=dt[vt];X.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);const Dt=r.convert(zt.format,zt.colorSpace),ft=r.convert(zt.type),Ct=M(zt.internalFormat,Dt,ft,zt.colorSpace,P.isXRRenderTarget===!0),V=Mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,Ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),$(i.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)St(X.__webglFramebuffer[vt][zt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt);else St(X.__webglFramebuffer[vt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let vt=0,zt=dt.length;vt<zt;vt++){const Dt=dt[vt],ft=n.get(Dt);let Ct=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ct=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ft.__webglTexture),$(Ct,Dt),St(X.__webglFramebuffer,P,Dt,i.COLOR_ATTACHMENT0+vt,Ct,0),m(Dt)&&p(Ct)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Q.__webglTexture),$(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)St(X.__webglFramebuffer[zt],P,T,i.COLOR_ATTACHMENT0,vt,zt);else St(X.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,vt,0);m(T)&&p(vt),e.unbindTexture()}P.depthBuffer&&Yt(P)}function ht(P){const T=P.textures;for(let X=0,Q=T.length;X<Q;X++){const dt=T[X];if(m(dt)){const nt=y(P),Ut=n.get(dt).__webglTexture;e.bindTexture(nt,Ut),p(nt),e.unbindTexture()}}}const lt=[],at=[];function ot(P){if(P.samples>0){if(pt(P)===!1){const T=P.textures,X=P.width,Q=P.height;let dt=i.COLOR_BUFFER_BIT;const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),vt=T.length>1;if(vt)for(let Dt=0;Dt<T.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const zt=P.texture.mipmaps;zt&&zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ft=n.get(T[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,X,Q,0,0,X,Q,dt,i.NEAREST),l===!0&&(lt.length=0,at.length=0,lt.push(i.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(lt.push(nt),at.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Dt=0;Dt<T.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const ft=n.get(T[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function pt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function jt(P,T){const X=P.colorSpace,Q=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==xs&&X!==ti&&(le.getTransfer(X)===fe?(Q!==ln||dt!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=ee,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pt}function fv(i,t){function e(n,s=ti){let r;const a=le.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===eu)return i.RGB;if(n===ln)return i.RGBA;if(n===$s)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===nu)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Yr||n===qr||n===$r||n===Zr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Io||n===Uo||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fo||n===Oo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===jo||n===Xo||n===Yo||n===qo||n===$o||n===Zo||n===Ko||n===Jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`;class mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new gu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ce({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gv extends Pi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new mv,p={},y=e.getContextAttributes();let M=null,v=null;const C=[],b=[],E=new it;let D=null;const _=new Ge;_.viewport=new ge;const S=new Ge;S.viewport=new ge;const R=[_,S],z=new Lp;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=C[j];return rt===void 0&&(rt=new Va,C[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=C[j];return rt===void 0&&(rt=new Va,C[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=C[j];return rt===void 0&&(rt=new Va,C[j]=rt),rt.getHandSpace()};function U(j){const rt=b.indexOf(j.inputSource);if(rt===-1)return;const St=C[rt];St!==void 0&&(St.update(j.inputSource,j.frame,c||a),St.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let j=0;j<C.length;j++){const rt=b[j];rt!==null&&(b[j]=null,C[j].disconnect(rt))}k=null,B=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?gs:$s,Pt=y.stencil?ms:Ai);const Yt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Qe(f.textureWidth,f.textureHeight,{format:ln,type:vn,depthTexture:new Ol(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Qe(d.framebufferWidth,d.framebufferHeight,{format:ln,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(j){for(let rt=0;rt<j.removed.length;rt++){const St=j.removed[rt],Pt=b.indexOf(St);Pt>=0&&(b[Pt]=null,C[Pt].disconnect(St))}for(let rt=0;rt<j.added.length;rt++){const St=j.added[rt];let Pt=b.indexOf(St);if(Pt===-1){for(let Yt=0;Yt<C.length;Yt++)if(Yt>=b.length){b.push(St),Pt=Yt;break}else if(b[Yt]===null){b[Yt]=St,Pt=Yt;break}if(Pt===-1)break}const bt=C[Pt];bt&&bt.connect(St)}}const q=new N,O=new N;function I(j,rt,St){q.setFromMatrixPosition(rt.matrixWorld),O.setFromMatrixPosition(St.matrixWorld);const Pt=q.distanceTo(O),bt=rt.projectionMatrix.elements,Yt=St.projectionMatrix.elements,ee=bt[14]/(bt[10]-1),L=bt[14]/(bt[10]+1),ht=(bt[9]+1)/bt[5],lt=(bt[9]-1)/bt[5],at=(bt[8]-1)/bt[0],ot=(Yt[8]+1)/Yt[0],Mt=ee*at,pt=ee*ot,yt=Pt/(-at+ot),jt=yt*-at;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(jt),j.translateZ(yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Gt=ee+yt,P=L+yt,T=Mt-jt,X=pt+(Pt-jt),Q=ht*L/P*Gt,dt=lt*L/P*Gt;j.projectionMatrix.makePerspective(T,X,Q,dt,Gt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function G(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,St=j.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),z.near=S.near=_.near=rt,z.far=S.far=_.far=St,(k!==z.near||B!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,B=z.far),z.layers.mask=j.layers.mask|6,_.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;const Pt=j.parent,bt=z.cameras;G(z,Pt);for(let Yt=0;Yt<bt.length;Yt++)G(bt[Yt],Pt);bt.length===2?I(z,_,S):z.projectionMatrix.copy(_.projectionMatrix),$(j,z,Pt)};function $(j,rt,St){St===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Zs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(j){return p[j]};let xt=null;function At(j,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Pt=!1;St.length!==z.cameras.length&&(z.cameras.length=0,Pt=!0);for(let L=0;L<St.length;L++){const ht=St[L];let lt=null;if(d!==null)lt=d.getViewport(ht);else{const ot=u.getViewSubImage(f,ht);lt=ot.viewport,L===0&&(t.setRenderTargetTextures(v,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(v))}let at=R[L];at===void 0&&(at=new Ge,at.layers.enable(L),at.viewport=new ge,R[L]=at),at.matrix.fromArray(ht.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ht.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(lt.x,lt.y,lt.width,lt.height),L===0&&(z.matrix.copy(at.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Pt===!0&&z.cameras.push(at)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const L=u.getDepthInformation(St[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<St.length;L++){const ht=St[L].camera;if(ht){let lt=p[ht];lt||(lt=new gu,p[ht]=lt);const at=u.getCameraImage(ht);lt.sourceTexture=at}}}}for(let St=0;St<C.length;St++){const Pt=b[St],bt=C[St];Pt!==null&&bt!==void 0&&bt.update(Pt,rt,c||a)}xt&&xt(j,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const It=new Au;It.setAnimationLoop(At),this.setAnimationLoop=function(j){xt=j},this.dispose=function(){}}}const _i=new un,xv=new ie;function vv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,_i.copy(v),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(_i)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(y,C);const b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){const M=u();y.__bindingPointIndex=M;const v=i.createBuffer(),C=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=v.length;b<E;b++){const D=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,S=D.length;_<S;_++){const R=D[_];if(d(R,b,_,C)===!0){const z=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let U=0;U<k.length;U++){const H=k[U],et=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,z+B,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,B),B+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,v,C){const b=y.value,E=M+"_"+v;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const D=C[E];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return C[E]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(y){const M=y.uniforms;let v=0;const C=16;for(let E=0,D=M.length;E<D;E++){const _=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,R=_.length;S<R;S++){const z=_[S],k=Array.isArray(z.value)?z.value:[z.value];for(let B=0,U=k.length;B<U;B++){const H=k[B],et=x(H),q=v%C,O=q%et.boundary,I=q+O;v+=O,I!==0&&C-I<et.storage&&(v+=C-I),z.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=et.storage}}}const b=v%C;return b>0&&(v+=C-b),y.__size=v,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Mv{constructor(t={}){const{canvas:e=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let C=!1;this._outputColorSpace=Be;let b=0,E=0,D=null,_=-1,S=null;const R=new ge,z=new ge;let k=null;const B=new $t(0);let U=0,H=e.width,et=e.height,q=1,O=null,I=null;const G=new ge(0,0,H,et),$=new ge(0,0,H,et);let xt=!1;const At=new zl;let It=!1,j=!1;const rt=new ie,St=new N,Pt=new ge,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ee(){return D===null?q:1}let L=n;function ht(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sl}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){const W="webgl2";if(L=ht(W,A),L===null)throw ht(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let lt,at,ot,Mt,pt,yt,jt,Gt,P,T,X,Q,dt,nt,Ut,vt,zt,Dt,ft,Ct,V,Z,st,Et;function F(){lt=new Pg(L),lt.init(),Z=new fv(L,lt),at=new bg(L,lt,t,Z),ot=new hv(L,lt),at.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),Mt=new Ng(L),pt=new Kx,yt=new uv(L,lt,ot,pt,at,Z,Mt),jt=new Tg(v),Gt=new Rg(v),P=new Bp(L),st=new Sg(L,P),T=new Dg(L,P,Mt,st),X=new Ug(L,T,P,Mt),ft=new Ig(L,at,yt),vt=new Eg(pt),Q=new Zx(v,jt,Gt,lt,at,st,vt),dt=new vv(v,pt),nt=new Qx,Ut=new rv(lt),Dt=new Mg(v,jt,Gt,ot,X,d,l),zt=new lv(v,X,at),Et=new _v(L,Mt,at,ot),Ct=new yg(L,lt,Mt),V=new Lg(L,lt,Mt),Mt.programs=Q.programs,v.capabilities=at,v.extensions=lt,v.properties=pt,v.renderLists=nt,v.shadowMap=zt,v.state=ot,v.info=Mt}F();const ut=new gv(v,L);this.xr=ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(H,et,!1))},this.getSize=function(A){return A.set(H,et)},this.setSize=function(A,W,J=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,et=W,e.width=Math.floor(A*q),e.height=Math.floor(W*q),J===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(H*q,et*q).floor()},this.setDrawingBufferSize=function(A,W,J){H=A,et=W,q=J,e.width=Math.floor(A*J),e.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(G)},this.setViewport=function(A,W,J,tt){A.isVector4?G.set(A.x,A.y,A.z,A.w):G.set(A,W,J,tt),ot.viewport(R.copy(G).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy($)},this.setScissor=function(A,W,J,tt){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,W,J,tt),ot.scissor(z.copy($).multiplyScalar(q).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){ot.setScissorTest(xt=A)},this.setOpaqueSort=function(A){O=A},this.setTransparentSort=function(A){I=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,J=!0){let tt=0;if(A){let Y=!1;if(D!==null){const _t=D.texture.format;Y=_t===Pl||_t===Rl||_t===Cl}if(Y){const _t=D.texture.type,Lt=_t===vn||_t===Ai||_t===qs||_t===ms||_t===Tl||_t===wl,Bt=Dt.getClearColor(),Ot=Dt.getClearAlpha(),Xt=Bt.r,qt=Bt.g,Vt=Bt.b;Lt?(g[0]=Xt,g[1]=qt,g[2]=Vt,g[3]=Ot,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Xt,x[1]=qt,x[2]=Vt,x[3]=Ot,L.clearBufferiv(L.COLOR,0,x))}else tt|=L.COLOR_BUFFER_BIT}W&&(tt|=L.DEPTH_BUFFER_BIT),J&&(tt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt.dispose(),nt.dispose(),Ut.dispose(),pt.dispose(),jt.dispose(),Gt.dispose(),X.dispose(),st.dispose(),Et.dispose(),Q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Mn),ut.removeEventListener("sessionend",Zl),fi.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=Mt.autoReset,W=zt.enabled,J=zt.autoUpdate,tt=zt.needsUpdate,Y=zt.type;F(),Mt.autoReset=A,zt.enabled=W,zt.autoUpdate=J,zt.needsUpdate=tt,zt.type=Y}function gt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){const W=A.target;W.removeEventListener("dispose",ct),Ft(W)}function Ft(A){Kt(A),pt.remove(A)}function Kt(A){const W=pt.get(A).programs;W!==void 0&&(W.forEach(function(J){Q.releaseProgram(J)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,J,tt,Y,_t){W===null&&(W=bt);const Lt=Y.isMesh&&Y.matrixWorld.determinant()<0,Bt=qu(A,W,J,tt,Y);ot.setMaterial(tt,Lt);let Ot=J.index,Xt=1;if(tt.wireframe===!0){if(Ot=T.getWireframeAttribute(J),Ot===void 0)return;Xt=2}const qt=J.drawRange,Vt=J.attributes.position;let re=qt.start*Xt,pe=(qt.start+qt.count)*Xt;_t!==null&&(re=Math.max(re,_t.start*Xt),pe=Math.min(pe,(_t.start+_t.count)*Xt)),Ot!==null?(re=Math.max(re,0),pe=Math.min(pe,Ot.count)):Vt!=null&&(re=Math.max(re,0),pe=Math.min(pe,Vt.count));const Ee=pe-re;if(Ee<0||Ee===1/0)return;st.setup(Y,tt,Bt,J,Ot);let Me,xe=Ct;if(Ot!==null&&(Me=P.get(Ot),xe=V,xe.setIndex(Me)),Y.isMesh)tt.wireframe===!0?(ot.setLineWidth(tt.wireframeLinewidth*ee()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(Y.isLine){let Wt=tt.linewidth;Wt===void 0&&(Wt=1),ot.setLineWidth(Wt*ee()),Y.isLineSegments?xe.setMode(L.LINES):Y.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else Y.isPoints?xe.setMode(L.POINTS):Y.isSprite&&xe.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Wt=Y._multiDrawStarts,Se=Y._multiDrawCounts,ce=Y._multiDrawCount,qe=Ot?P.get(Ot).bytesPerElement:1,Li=pt.get(tt).currentProgram.getUniforms();for(let $e=0;$e<ce;$e++)Li.setValue(L,"_gl_DrawID",$e),xe.render(Wt[$e]/qe,Se[$e])}else if(Y.isInstancedMesh)xe.renderInstances(re,Ee,Y.count);else if(J.isInstancedBufferGeometry){const Wt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Se=Math.min(J.instanceCount,Wt);xe.renderInstances(re,Ee,Se)}else xe.render(re,Ee)};function _e(A,W,J){A.transparent===!0&&A.side===Tn&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,sr(A,W,J),A.side=ai,A.needsUpdate=!0,sr(A,W,J),A.side=Tn):sr(A,W,J)}this.compile=function(A,W,J=null){J===null&&(J=A),p=Ut.get(J),p.init(W),M.push(p),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const tt=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _t=Y.material;if(_t)if(Array.isArray(_t))for(let Lt=0;Lt<_t.length;Lt++){const Bt=_t[Lt];_e(Bt,J,Y),tt.add(Bt)}else _e(_t,J,Y),tt.add(_t)}),p=M.pop(),tt},this.compileAsync=function(A,W,J=null){const tt=this.compile(A,W,J);return new Promise(Y=>{function _t(){if(tt.forEach(function(Lt){pt.get(Lt).currentProgram.isReady()&&tt.delete(Lt)}),tt.size===0){Y(A);return}setTimeout(_t,10)}lt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let he=null;function Nn(A){he&&he(A)}function Mn(){fi.stop()}function Zl(){fi.start()}const fi=new Au;fi.setAnimationLoop(Nn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(A){he=A,ut.setAnimationLoop(A),A===null?fi.stop():fi.start()},ut.addEventListener("sessionstart",Mn),ut.addEventListener("sessionend",Zl),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(W),W=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,W,D),p=Ut.get(A,M.length),p.init(W),M.push(p),rt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),At.setFromProjectionMatrix(rt,Pn,W.reversedDepth),j=this.localClippingEnabled,It=vt.init(this.clippingPlanes,j),m=nt.get(A,y.length),m.init(),y.push(m),ut.enabled===!0&&ut.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&va(_t,W,-1/0,v.sortObjects)}va(A,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(O,I),Yt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Yt&&Dt.addToRenderList(m,A),this.info.render.frame++,It===!0&&vt.beginShadows();const J=p.state.shadowsArray;zt.render(J,A,W),It===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,Y=m.transmissive;if(p.setupLights(),W.isArrayCamera){const _t=W.cameras;if(Y.length>0)for(let Lt=0,Bt=_t.length;Lt<Bt;Lt++){const Ot=_t[Lt];Jl(tt,Y,A,Ot)}Yt&&Dt.render(A);for(let Lt=0,Bt=_t.length;Lt<Bt;Lt++){const Ot=_t[Lt];Kl(m,A,Ot,Ot.viewport)}}else Y.length>0&&Jl(tt,Y,A,W),Yt&&Dt.render(A),Kl(m,A,W);D!==null&&E===0&&(yt.updateMultisampleRenderTarget(D),yt.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(v,A,W),st.resetDefaultState(),_=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],It===!0&&vt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function va(A,W,J,tt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||At.intersectsSprite(A)){tt&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);const Lt=X.update(A),Bt=A.material;Bt.visible&&m.push(A,Lt,Bt,J,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||At.intersectsObject(A))){const Lt=X.update(A),Bt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Pt.copy(Lt.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Bt)){const Ot=Lt.groups;for(let Xt=0,qt=Ot.length;Xt<qt;Xt++){const Vt=Ot[Xt],re=Bt[Vt.materialIndex];re&&re.visible&&m.push(A,Lt,re,J,Pt.z,Vt)}}else Bt.visible&&m.push(A,Lt,Bt,J,Pt.z,null)}}const _t=A.children;for(let Lt=0,Bt=_t.length;Lt<Bt;Lt++)va(_t[Lt],W,J,tt)}function Kl(A,W,J,tt){const Y=A.opaque,_t=A.transmissive,Lt=A.transparent;p.setupLightsView(J),It===!0&&vt.setGlobalState(v.clippingPlanes,J),tt&&ot.viewport(R.copy(tt)),Y.length>0&&ir(Y,W,J),_t.length>0&&ir(_t,W,J),Lt.length>0&&ir(Lt,W,J),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Jl(A,W,J,tt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Qe(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?xn:vn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const _t=p.state.transmissionRenderTarget[tt.id],Lt=tt.viewport||R;_t.setSize(Lt.z*v.transmissionResolutionScale,Lt.w*v.transmissionResolutionScale);const Bt=v.getRenderTarget(),Ot=v.getActiveCubeFace(),Xt=v.getActiveMipmapLevel();v.setRenderTarget(_t),v.getClearColor(B),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Dt.render(J);const qt=v.toneMapping;v.toneMapping=si;const Vt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),It===!0&&vt.setGlobalState(v.clippingPlanes,tt),ir(A,J,tt),yt.updateMultisampleRenderTarget(_t),yt.updateRenderTargetMipmap(_t),lt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let pe=0,Ee=W.length;pe<Ee;pe++){const Me=W[pe],xe=Me.object,Wt=Me.geometry,Se=Me.material,ce=Me.group;if(Se.side===Tn&&xe.layers.test(tt.layers)){const qe=Se.side;Se.side=We,Se.needsUpdate=!0,Ql(xe,J,tt,Wt,Se,ce),Se.side=qe,Se.needsUpdate=!0,re=!0}}re===!0&&(yt.updateMultisampleRenderTarget(_t),yt.updateRenderTargetMipmap(_t))}v.setRenderTarget(Bt,Ot,Xt),v.setClearColor(B,U),Vt!==void 0&&(tt.viewport=Vt),v.toneMapping=qt}function ir(A,W,J){const tt=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,_t=A.length;Y<_t;Y++){const Lt=A[Y],Bt=Lt.object,Ot=Lt.geometry,Xt=Lt.group;let qt=Lt.material;qt.allowOverride===!0&&tt!==null&&(qt=tt),Bt.layers.test(J.layers)&&Ql(Bt,W,J,Ot,qt,Xt)}}function Ql(A,W,J,tt,Y,_t){A.onBeforeRender(v,W,J,tt,Y,_t),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(v,W,J,tt,A,_t),Y.transparent===!0&&Y.side===Tn&&Y.forceSinglePass===!1?(Y.side=We,Y.needsUpdate=!0,v.renderBufferDirect(J,W,tt,Y,A,_t),Y.side=ai,Y.needsUpdate=!0,v.renderBufferDirect(J,W,tt,Y,A,_t),Y.side=Tn):v.renderBufferDirect(J,W,tt,Y,A,_t),A.onAfterRender(v,W,J,tt,Y,_t)}function sr(A,W,J){W.isScene!==!0&&(W=bt);const tt=pt.get(A),Y=p.state.lights,_t=p.state.shadowsArray,Lt=Y.state.version,Bt=Q.getParameters(A,Y.state,_t,W,J),Ot=Q.getProgramCacheKey(Bt);let Xt=tt.programs;tt.environment=A.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(A.isMeshStandardMaterial?Gt:jt).get(A.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",ct),Xt=new Map,tt.programs=Xt);let qt=Xt.get(Ot);if(qt!==void 0){if(tt.currentProgram===qt&&tt.lightsStateVersion===Lt)return ec(A,Bt),qt}else Bt.uniforms=Q.getUniforms(A),A.onBeforeCompile(Bt,v),qt=Q.acquireProgram(Bt,Ot),Xt.set(Ot,qt),tt.uniforms=Bt.uniforms;const Vt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=vt.uniform),ec(A,Bt),tt.needsLights=Zu(A),tt.lightsStateVersion=Lt,tt.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=qt,tt.uniformsList=null,qt}function tc(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ec(A,W){const J=pt.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function qu(A,W,J,tt,Y){W.isScene!==!0&&(W=bt),yt.resetTextureUnits();const _t=W.fog,Lt=tt.isMeshStandardMaterial?W.environment:null,Bt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xs,Ot=(tt.isMeshStandardMaterial?Gt:jt).get(tt.envMap||Lt),Xt=tt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qt=!!J.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!J.morphAttributes.position,re=!!J.morphAttributes.normal,pe=!!J.morphAttributes.color;let Ee=si;tt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ee=v.toneMapping);const Me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xe=Me!==void 0?Me.length:0,Wt=pt.get(tt),Se=p.state.lights;if(It===!0&&(j===!0||A!==S)){const ke=A===S&&tt.id===_;vt.setState(tt,A,ke)}let ce=!1;tt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Se.state.version||Wt.outputColorSpace!==Bt||Y.isBatchedMesh&&Wt.batching===!1||!Y.isBatchedMesh&&Wt.batching===!0||Y.isBatchedMesh&&Wt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Wt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Wt.instancing===!1||!Y.isInstancedMesh&&Wt.instancing===!0||Y.isSkinnedMesh&&Wt.skinning===!1||!Y.isSkinnedMesh&&Wt.skinning===!0||Y.isInstancedMesh&&Wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Wt.instancingMorph===!1&&Y.morphTexture!==null||Wt.envMap!==Ot||tt.fog===!0&&Wt.fog!==_t||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==vt.numPlanes||Wt.numIntersection!==vt.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==qt||Wt.morphTargets!==Vt||Wt.morphNormals!==re||Wt.morphColors!==pe||Wt.toneMapping!==Ee||Wt.morphTargetsCount!==xe)&&(ce=!0):(ce=!0,Wt.__version=tt.version);let qe=Wt.currentProgram;ce===!0&&(qe=sr(tt,W,Y));let Li=!1,$e=!1,Es=!1;const ye=qe.getUniforms(),en=Wt.uniforms;if(ot.useProgram(qe.program)&&(Li=!0,$e=!0,Es=!0),tt.id!==_&&(_=tt.id,$e=!0),Li||S!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(L,"projectionMatrix",A.projectionMatrix),ye.setValue(L,"viewMatrix",A.matrixWorldInverse);const Xe=ye.map.cameraPosition;Xe!==void 0&&Xe.setValue(L,St.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ye.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,$e=!0,Es=!0)}if(Y.isSkinnedMesh){ye.setOptional(L,Y,"bindMatrix"),ye.setOptional(L,Y,"bindMatrixInverse");const ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ye.setValue(L,"boneTexture",ke.boneTexture,yt))}Y.isBatchedMesh&&(ye.setOptional(L,Y,"batchingTexture"),ye.setValue(L,"batchingTexture",Y._matricesTexture,yt),ye.setOptional(L,Y,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",Y._indirectTexture,yt),ye.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",Y._colorsTexture,yt));const nn=J.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ft.update(Y,J,qe),($e||Wt.receiveShadow!==Y.receiveShadow)&&(Wt.receiveShadow=Y.receiveShadow,ye.setValue(L,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(en.envMap.value=Ot,en.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(en.envMapIntensity.value=W.environmentIntensity),$e&&(ye.setValue(L,"toneMappingExposure",v.toneMappingExposure),Wt.needsLights&&$u(en,Es),_t&&tt.fog===!0&&dt.refreshFogUniforms(en,_t),dt.refreshMaterialUniforms(en,tt,q,et,p.state.transmissionRenderTarget[A.id]),Kr.upload(L,tc(Wt),en,yt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Kr.upload(L,tc(Wt),en,yt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ye.setValue(L,"center",Y.center),ye.setValue(L,"modelViewMatrix",Y.modelViewMatrix),ye.setValue(L,"normalMatrix",Y.normalMatrix),ye.setValue(L,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const ke=tt.uniformsGroups;for(let Xe=0,_a=ke.length;Xe<_a;Xe++){const di=ke[Xe];Et.update(di,qe),Et.bind(di,qe)}}return qe}function $u(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Zu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,W,J){const tt=pt.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),pt.get(A.texture).__webglTexture=W,pt.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:J,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const J=pt.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const Ku=L.createFramebuffer();this.setRenderTarget=function(A,W=0,J=0){D=A,b=W,E=J;let tt=!0,Y=null,_t=!1,Lt=!1;if(A){const Ot=pt.get(A);if(Ot.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(L.FRAMEBUFFER,null),tt=!1;else if(Ot.__webglFramebuffer===void 0)yt.setupRenderTarget(A);else if(Ot.__hasExternalTextures)yt.rebindTextures(A,pt.get(A.texture).__webglTexture,pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Vt=A.depthTexture;if(Ot.__boundDepthTexture!==Vt){if(Vt!==null&&pt.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(A)}}const Xt=A.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Lt=!0);const qt=pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?Y=qt[W][J]:Y=qt[W],_t=!0):A.samples>0&&yt.useMultisampledRTT(A)===!1?Y=pt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[J]:Y=qt,R.copy(A.viewport),z.copy(A.scissor),k=A.scissorTest}else R.copy(G).multiplyScalar(q).floor(),z.copy($).multiplyScalar(q).floor(),k=xt;if(J!==0&&(Y=Ku),ot.bindFramebuffer(L.FRAMEBUFFER,Y)&&tt&&ot.drawBuffers(A,Y),ot.viewport(R),ot.scissor(z),ot.setScissorTest(k),_t){const Ot=pt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ot.__webglTexture,J)}else if(Lt){const Ot=W;for(let Xt=0;Xt<A.textures.length;Xt++){const qt=pt.get(A.textures[Xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xt,qt.__webglTexture,J,Ot)}}else if(A!==null&&J!==0){const Ot=pt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ot.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(A,W,J,tt,Y,_t,Lt,Bt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ot=Ot[Lt]),Ot){ot.bindFramebuffer(L.FRAMEBUFFER,Ot);try{const Xt=A.textures[Bt],qt=Xt.format,Vt=Xt.type;if(!at.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-tt&&J>=0&&J<=A.height-Y&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Bt),L.readPixels(W,J,tt,Y,Z.convert(qt),Z.convert(Vt),_t))}finally{const Xt=D!==null?pt.get(D).__webglFramebuffer:null;ot.bindFramebuffer(L.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,tt,Y,_t,Lt,Bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ot=Ot[Lt]),Ot)if(W>=0&&W<=A.width-tt&&J>=0&&J<=A.height-Y){ot.bindFramebuffer(L.FRAMEBUFFER,Ot);const Xt=A.textures[Bt],qt=Xt.format,Vt=Xt.type;if(!at.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Bt),L.readPixels(W,J,tt,Y,Z.convert(qt),Z.convert(Vt),0);const pe=D!==null?pt.get(D).__webglFramebuffer:null;ot.bindFramebuffer(L.FRAMEBUFFER,pe);const Ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hd(L,Ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(re),L.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,J=0){const tt=Math.pow(2,-J),Y=Math.floor(A.image.width*tt),_t=Math.floor(A.image.height*tt),Lt=W!==null?W.x:0,Bt=W!==null?W.y:0;yt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Lt,Bt,Y,_t),ot.unbindTexture()};const Ju=L.createFramebuffer(),Qu=L.createFramebuffer();this.copyTextureToTexture=function(A,W,J=null,tt=null,Y=0,_t=null){_t===null&&(Y!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=Y,Y=0):_t=0);let Lt,Bt,Ot,Xt,qt,Vt,re,pe,Ee;const Me=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(J!==null)Lt=J.max.x-J.min.x,Bt=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,qt=J.min.y,Vt=J.isBox3?J.min.z:0;else{const nn=Math.pow(2,-Y);Lt=Math.floor(Me.width*nn),Bt=Math.floor(Me.height*nn),A.isDataArrayTexture?Ot=Me.depth:A.isData3DTexture?Ot=Math.floor(Me.depth*nn):Ot=1,Xt=0,qt=0,Vt=0}tt!==null?(re=tt.x,pe=tt.y,Ee=tt.z):(re=0,pe=0,Ee=0);const xe=Z.convert(W.format),Wt=Z.convert(W.type);let Se;W.isData3DTexture?(yt.setTexture3D(W,0),Se=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(yt.setTexture2DArray(W,0),Se=L.TEXTURE_2D_ARRAY):(yt.setTexture2D(W,0),Se=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=L.getParameter(L.UNPACK_ROW_LENGTH),qe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Li=L.getParameter(L.UNPACK_SKIP_PIXELS),$e=L.getParameter(L.UNPACK_SKIP_ROWS),Es=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);const ye=A.isDataArrayTexture||A.isData3DTexture,en=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const nn=pt.get(A),ke=pt.get(W),Xe=pt.get(nn.__renderTarget),_a=pt.get(ke.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Xe.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let di=0;di<Ot;di++)ye&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(A).__webglTexture,Y,Vt+di),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(W).__webglTexture,_t,Ee+di)),L.blitFramebuffer(Xt,qt,Lt,Bt,re,pe,Lt,Bt,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||pt.has(A)){const nn=pt.get(A),ke=pt.get(W);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ju),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,Qu);for(let Xe=0;Xe<Ot;Xe++)ye?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,Y,Vt+Xe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,Y),en?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.__webglTexture,_t,Ee+Xe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ke.__webglTexture,_t),Y!==0?L.blitFramebuffer(Xt,qt,Lt,Bt,re,pe,Lt,Bt,L.COLOR_BUFFER_BIT,L.NEAREST):en?L.copyTexSubImage3D(Se,_t,re,pe,Ee+Xe,Xt,qt,Lt,Bt):L.copyTexSubImage2D(Se,_t,re,pe,Xt,qt,Lt,Bt);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else en?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Se,_t,re,pe,Ee,Lt,Bt,Ot,xe,Wt,Me.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Se,_t,re,pe,Ee,Lt,Bt,Ot,xe,Me.data):L.texSubImage3D(Se,_t,re,pe,Ee,Lt,Bt,Ot,xe,Wt,Me):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,re,pe,Lt,Bt,xe,Wt,Me.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,re,pe,Me.width,Me.height,xe,Me.data):L.texSubImage2D(L.TEXTURE_2D,_t,re,pe,Lt,Bt,xe,Wt,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Li),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Es),_t===0&&W.generateMipmaps&&L.generateMipmap(Se),ot.unbindTexture()},this.initRenderTarget=function(A){pt.get(A).__webglFramebuffer===void 0&&yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?yt.setTextureCube(A,0):A.isData3DTexture?yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?yt.setTexture2DArray(A,0):yt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){b=0,E=0,D=null,ot.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}const Lu=16/9,Sv=1.9,yv=[{tipi:["sposi"],titolo:"Tavolo degli sposi",altezzaObiettivo:1.1},{tipi:["palco","palco_americana","schermo"],titolo:"Palco e schermo",altezzaObiettivo:1.3},{tipi:["arco"],titolo:"Cerimonia",altezzaObiettivo:1.4},{tipi:["pista","dj"],titolo:"Pista da ballo",altezzaObiettivo:.6},{tipi:["torta"],titolo:"Torta",altezzaObiettivo:.9},{tipi:["buffet"],titolo:"Buffet",altezzaObiettivo:.9},{tipi:["coffee"],titolo:"Coffee break",altezzaObiettivo:.9},{tipi:["bar"],titolo:"Bar",altezzaObiettivo:1.1},{tipi:["gazebo"],titolo:"Gazebo",altezzaObiettivo:1.4},{tipi:["pianoforte"],titolo:"Pianoforte",altezzaObiettivo:.9},{tipi:["photobooth"],titolo:"Photo booth",altezzaObiettivo:1.3},{tipi:["lounge"],titolo:"Area lounge",altezzaObiettivo:.6},{tipi:["confettata","tableau","regali"],titolo:"Confettata e tableau",altezzaObiettivo:1}],Nu=["tondo_150","tondo_180","rettangolare","quadrato","imperiale"],bv=[...Nu,"sposi","fila","sedia"];function ri([i,t],e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const[a,o]=e[s],[l,c]=e[r];o>t!=c>t&&i<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function Ev([i,t],[[e,n],[s,r]]){const a=s-e,o=r-n,l=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/(a*a+o*o||1)));return Math.hypot(i-(e+l*a),t-(n+l*o))}const zr=i=>i.length?[i.reduce((t,e)=>t+e[0],0)/i.length,i.reduce((t,e)=>t+e[1],0)/i.length]:[0,0],Fr=([i,t])=>{const e=Math.hypot(i,t);return e<1e-6?[.45,.89]:[i/e,t/e]};function Tv(i){const t=i.pareti.chiusa&&i.pareti.punti.length>2,e=i.pareti.punti,n=ci(i.pareti),s=i.pareti.altezza,r=_=>t&&ri(_,e),a=(_,S)=>!t||r(_)===S&&n.every(R=>Ev(_,R)>.45),[o,l,c,h]=Ti(i),u=[(o+c)/2,(l+h)/2],f=t?zr(e):u,d=[],g=t?s:3,x=[o,c].flatMap(_=>[l,h].flatMap(S=>[0,g].map(R=>new N(_,R,S)))),m=(_,S)=>{const R=new N(u[0],0,u[1]),z=new Ge(S,Lu,.1,1e3),k=et=>(z.position.copy(R).addScaledVector(_,et),z.lookAt(R),z.updateMatrixWorld(),Math.max(...x.map(q=>{const O=q.clone().project(z);return Math.max(Math.abs(O.x),Math.abs(O.y))})));let[B,U]=[2,400];for(let et=0;et<30;et++){const q=(B+U)/2;k(q)>.92?B=q:U=q}const H=R.clone().addScaledVector(_,U);return{posizione:[H.x,H.y,H.z],obiettivo:[R.x,0,R.z]}};if(d.push({titolo:"Vista d’insieme",...m(new N(.38,.68,.78).normalize(),40),fov:40,interno:!1,casaDiBambola:!0}),d.push({titolo:"Pianta dall’alto",...m(new N(0,1,1e-5).normalize(),40),fov:40,interno:!1,casaDiBambola:!1}),t){const _=i.oggetti.find(B=>B.tipo==="porta");let S;if(_){const B=Fr([f[0]-_.x,f[1]-_.z]);S=[_.x+B[0]*1.2,_.z+B[1]*1.2]}else{const B=n.reduce((U,H)=>(H[0][1]+H[1][1])/2>(U[0][1]+U[1][1])/2?H:U);S=[(B[0][0]+B[1][0])/2,(B[0][1]+B[1][1])/2-1]}const R=(B,U,H)=>{const et=Fr([U[0]-B[0],U[1]-B[1]]);let q=B;for(let O=.5;O<H;O+=.25){const I=[B[0]+et[0]*O,B[1]+et[1]*O];if(!a(I,!0))break;q=I}return q},z=a(S,!0)?S:R(f,S,60);d.push(E("Dall’ingresso",z,[f[0],.6,f[1]],62,!0,2.4));const k=R(f,[2*f[0]-z[0],2*f[1]-z[1]],60);d.push(E("Verso l’ingresso",k,[f[0],.6,f[1]],62,!0,2.4))}const p=i.oggetti.filter(_=>bv.includes(_.tipo)),y=p.length?zr(p.map(_=>[_.x,_.z])):f,M=new Set;for(const _ of yv){const S=i.oggetti.find(B=>_.tipi.includes(B.tipo)&&!M.has(B.id));if(!S)continue;M.add(S.id);const R=_.tipi.includes("arco")?i.oggetti.filter(B=>B.tipo==="fila"):[],z=R.length?zr(R.map(B=>[B.x,B.z])):y,k=D(S,z,_.titolo,_.altezzaObiettivo);k&&!d.some(B=>!B.casaDiBambola&&Math.hypot(B.obiettivo[0]-k.obiettivo[0],B.obiettivo[2]-k.obiettivo[2])<2.5)&&d.push(k)}const v=i.oggetti.find(_=>Nu.includes(_.tipo));if(v){const _=Fr([f[0]-v.x,f[1]-v.z]),S=sc(v);d.push({titolo:"Dettaglio tavolo",posizione:[v.x+_[0]*(S+.6),1.75,v.z+_[1]*(S+.6)],obiettivo:[v.x,.7,v.z],fov:50,interno:r([v.x,v.z]),casaDiBambola:!1})}const C=i.oggetti.filter(_=>_.tipo==="cocktail");if(C.length>=3){const _=zr(C.map(R=>[R.x,R.z])),S=D({x:_[0],z:_[1],tipo:"cocktail"},r(_)?u:f,"Area aperitivo",1.1,5);S&&d.push(S)}const b=i.oggetti.find(_=>_.tipo==="giardino");if(b&&!r([b.x,b.z])){const _=b.lunghezza??20;d.push({titolo:"Giardino",posizione:[b.x-_*.45,_*.42,b.z+_*.55],obiettivo:[b.x,0,b.z],fov:50,interno:!1,casaDiBambola:!0})}return d;function E(_,S,R,z,k,B=Sv){return{titolo:_,posizione:[S[0],Math.min(B,t?s-.4:B),S[1]],obiettivo:R,fov:z,interno:k,casaDiBambola:!1}}function D(_,S,R,z,k=3.5){const B=r([_.x,_.z]),U=Math.hypot(S[0]-_.x,S[1]-_.z)<1.5,H=Fr(U?[u[0]-_.x+.6,u[1]-_.z+1]:[S[0]-_.x,S[1]-_.z]),et=Math.min(12,Math.max(k,sc(_)*1.8+2.5));for(const q of[0,.35,-.35,.7,-.7,Math.PI]){const O=Math.cos(q),I=Math.sin(q),G=[H[0]*O-H[1]*I,H[0]*I+H[1]*O];for(let $=et;$>=2;$-=.25){const xt=[_.x+G[0]*$,_.z+G[1]*$];if(a(xt,B))return E(R,xt,[_.x,z,_.z],55,B)}}return null}}const wv=i=>[i.reduce((t,e)=>t+e[0],0)/i.length,i.reduce((t,e)=>t+e[1],0)/i.length],ue=(i,t,e=0)=>({tipo:"rettangolo",x0:-i/2,z0:-t/2+e,x1:i/2,z1:t/2+e}),rn=i=>({tipo:"cerchio",r:i}),Qi=.57,Av=i=>{var t;return i.lunghezza??((t=ve(i.tipo).lunghezza)==null?void 0:t.iniziale)??1},Ri=i=>{var t;return i.sedie??((t=ve(i.tipo).sedie)==null?void 0:t.iniziali)??0};function ga(i){const t=Av(i);switch(i.tipo){case"tondo_150":return rn(.75);case"tondo_180":return rn(.9);case"rettangolare":return ue(1.8,.8);case"quadrato":return ue(.8,.8);case"imperiale":return ue(t,1.2);case"cocktail":return rn(.32);case"sedia":return ue(.46,.5);case"sgabello":return rn(.2);case"lanterna":return rn(.15);case"pianta":return rn(.4);case"albero":return rn(1.6);case"torta":return rn(.48);case"confettata":return rn(.6);case"palloncini":return rn(.4);case"cassa":return rn(.22);case"colonna":return ue(.4,.4);case"lounge":return ue(2,.8);case"bar":return ue(t+.1,1.2,.2);case"guardaroba":return ue(t,1.9,-.25);case"sbarazzo":return ue(t,1.6);case"regali":return ue(1.26,.66);case"palco":return ue(t,Math.max(2,t*.75));case"pista":case"palco_americana":case"gazebo":return ue(t,t);case"dj":return ue(1.6,.75);case"pianoforte":return ue(1.6,2.2);case"leggio":return ue(.6,.5);case"schermo":return ue(t,.4);case"rollup":return ue(.85,.3);case"arco":return ue(2.4,.4);case"photobooth":return ue(2.6,.6,.1);case"tableau":return ue(1,.6);case"porta":return ue(2.44,.26);case"tenda":return ue(t,.15);case"arco_palloncini":return ue(t,.5);case"giardino":return ue(t,t*.7);case"vialetto":return ue(t,2);case"tappeto":return ue(t,1.2);case"siepe":return ue(t,.8);case"fila":return ue(Ri(i)*.55,.55);default:return ue(t,.8)}}function oa(i){const t=ga(i);if(ve(i.tipo).categoria!=="Tavoli"||!Ri(i))return t;if(t.tipo==="cerchio")return rn(t.r+Qi);if(i.tipo==="sposi")return{...t,z0:t.z0-Qi};const e=Math.min(2,Math.max(0,Ri(i)-2*Math.max(1,Math.floor((t.x1-t.x0)/.6+1e-6))));return{...t,z0:t.z0-Qi,z1:t.z1+Qi,x0:t.x0-(e>1?Qi:0),x1:t.x1+(e>0?Qi:0)}}function Iu(i){const t=Ri(i),e=ga(i);if(i.tipo==="fila")return Array.from({length:t},(h,u)=>[(u-(t-1)/2)*.55,0]);if(ve(i.tipo).categoria!=="Tavoli"||!t)return[];if(e.tipo==="cerchio")return Array.from({length:t},(h,u)=>[Math.sin(u/t*2*Math.PI)*(e.r+.32),Math.cos(u/t*2*Math.PI)*(e.r+.32)]);const n=e.x1-e.x0,s=e.z1-e.z0;if(i.tipo==="sposi")return Array.from({length:t},(h,u)=>[-n/2+(u+.5)*n/t,-s/2-.3]);const r=Math.min(2,Math.max(0,t-2*Math.max(1,Math.floor(n/.6+1e-6)))),a=t-r,o=Math.ceil(a/2),l=Math.floor(a/2),c=[];for(const[h,u]of[[o,s/2+.3],[l,-s/2-.3]])for(let f=0;f<h;f++)c.push([-n/2+(f+.5)*n/h,u]);return r>0&&c.push([n/2+.3,0]),r>1&&c.push([-n/2-.3,0]),c}function gl(i,[t,e]){const n=i.rot*Math.PI/180;return[i.x+t*Math.cos(n)-e*Math.sin(n),i.z+t*Math.sin(n)+e*Math.cos(n)]}const io=32;function Uu(i,t){return t.tipo==="cerchio"?Array.from({length:io},(e,n)=>[i.x+Math.cos(n/io*2*Math.PI)*t.r,i.z+Math.sin(n/io*2*Math.PI)*t.r]):[[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(e=>gl(i,e))}const Cv=i=>i.tipo==="cerchio"?i.r:Math.hypot(Math.max(-i.x0,i.x1),Math.max(-i.z0,i.z1));function la([i,t],[e,n]){const s=n[0]-e[0],r=n[1]-e[1],a=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r||1)));return Math.hypot(i-e[0]-a*s,t-e[1]-a*r)}const Or=(i,t,e)=>(t[0]-i[0])*(e[1]-i[1])-(t[1]-i[1])*(e[0]-i[0]),zu=([i,t],[e,n])=>Or(i,t,e)*Or(i,t,n)<0&&Or(e,n,i)*Or(e,n,t)<0,xl=i=>i.map((t,e)=>[t,i[(e+1)%i.length]]),vl=(i,t)=>({x:i.x,z:i.z,r:Cv(t),f:t,p:Uu(i,t)});function _l(i,t){if(i.f.tipo==="cerchio"&&t.f.tipo==="cerchio")return Math.max(0,Math.hypot(i.x-t.x,i.z-t.z)-i.r-t.r);if(ri(i.p[0],t.p)||ri(t.p[0],i.p))return 0;const e=xl(i.p),n=xl(t.p);let s=1/0;for(const r of e)for(const a of n){if(zu(r,a))return 0;s=Math.min(s,la(r[0],a),la(a[0],r))}return s}const Fu=(i,t)=>{let e=1/0;for(const n of xl(i))for(const s of t){if(zu(n,s))return 0;e=Math.min(e,la(n[0],s),la(s[0],n))}return e},hn=i=>{const t=ve(i.tipo);return t.categoria==="Tavoli"&&!!t.sedie};function Yl(i){const t=new Map;let e=0;for(const n of i)hn(n)&&(e++,t.set(n.id,n.tipo==="sposi"?"Sposi":`T${n.numero??e}`));return t}const Ou=new Set(["giardino","gazebo"]),Rv=new Set(["arco","arco_palloncini","photobooth"]),Pv=i=>Math.max(1.8,Math.round(Math.ceil((i-2)/2)*.6*10)/10),Bu=i=>hn(i)&&i.tipo!=="sposi"&&!i.bloccato;function Dv(i,t,e){const n=i.pareti.punti;if(!i.pareti.chiusa||n.length<3)throw new Error("Prima chiudi le pareti della sala: servono per sapere dove mettere i tavoli.");const s=i.oggetti.filter(I=>!Bu(I)),r=s.filter(hn).reduce((I,G)=>I+Ri(G),0),a=Math.max(0,Math.round(t.ospiti)-r),o=t.tipo==="imperiale"?60:ve(t.tipo).sedie.max,l=Math.max(1,Math.min(o,Math.round(t.posti))),c=Math.ceil(a/l),h={tipo:t.tipo,sedie:l,...t.tipo==="imperiale"?{lunghezza:Pv(l)}:{}},u=oa(h),f=ci(i.pareti),d=s.filter(I=>!Ou.has(I.tipo)).map(I=>vl(I,oa(I))),g=n.map(I=>I[0]),x=n.map(I=>I[1]),[m,p,y,M]=[Math.min(...g),Math.max(...g),Math.min(...x),Math.max(...x)],v=(m+p)/2,C=(y+M)/2,[b,E]=u.tipo==="cerchio"?[2*u.r,2*u.r]:[u.x1-u.x0,u.z1-u.z0],D=(I,G,$,xt)=>{const[At,It]=G?[E,b]:[b,E],j=At+I,rt=It+I,St=[],Pt=Math.ceil((p-m)/j)+1,bt=Math.ceil((M-y)/rt)+1;for(let Yt=-bt;Yt<=bt;Yt++)for(let ee=-Pt;ee<=Pt;ee++){const L=v+(ee+$)*j,ht=C+(Yt+xt)*rt;if(L<m||L>p||ht<y||ht>M||!ri([L,ht],n))continue;const lt=vl({x:L,z:ht,rot:G},u);Fu(lt.p,f)<I/2-1e-6||d.some(at=>Math.hypot(at.x-L,at.z-ht)<at.r+lt.r+I&&_l(at,lt)<I-1e-6)||St.push([L,ht])}return St};let _={punti:[],rot:0,passaggio:t.passaggio};if(c>0){const I=[1.8,1.5,1.2,1,.8,.6].filter($=>$>t.passaggio+.01),G=t.tipo==="tondo_150"||t.tipo==="tondo_180"||t.tipo==="quadrato"?[0]:[0,90];t:for(const $ of[...I,t.passaggio]){for(const xt of G)for(const At of[0,.5])for(const It of[0,.5,.25,.75]){const j=D($,xt,At,It);(j.length>_.punti.length||j.length>=c&&_.punti.length<c)&&(_={punti:j,rot:xt,passaggio:$})}if(_.punti.length>=c)break t}}const S=s.find(I=>I.tipo==="sposi")??s.find(I=>I.tipo==="palco"||I.tipo==="palco_americana"||I.tipo==="pista"),[R,z]=S?[S.x,S.z]:wv(n),k=[..._.punti].sort((I,G)=>Math.round((Math.hypot(I[0]-R,I[1]-z)-Math.hypot(G[0]-R,G[1]-z))*100)||I[0]-G[0]).slice(0,c).sort((I,G)=>Math.round((I[1]-G[1])*100)||I[0]-G[0]),B=Math.min(a,k.length*l),U=k.length?Math.floor(B/k.length):0,H=k.length?B%k.length:0,et=new Set(s.map(I=>I.numero));let q=0;const O=k.map(([I,G],$)=>{do q++;while(et.has(q));return{id:e(),tipo:t.tipo,x:Math.round(I*100)/100,z:Math.round(G*100)/100,rot:_.rot,sedie:U+($<H?1:0),numero:q,...h.lunghezza?{lunghezza:h.lunghezza}:{}}});return{oggetti:[...s,...O],tavoli:O.length,seduti:r+B,mancano:a-B,passaggio:_.passaggio}}const bh=.45;function Lv(i,t){const e=[],n=i.oggetti.filter(hn),s=Yl(i.oggetti),r=f=>`${Math.round(f*100)} cm`,a=i.oggetti.reduce((f,d)=>f+(hn(d)?Ri(d):d.tipo==="sedia"?1:0),0);if(t&&n.length){const f=i.oggetti.reduce((d,g)=>d+(g.tipo==="fila"?Ri(g):0),0);a<t&&f>=t?e.push({livello:"attenzione",testo:`A tavola ${a} ospiti su ${t}; in platea ${f} posti`,ids:[]}):a<t?e.push({livello:"errore",testo:`Mancano ${t-a} coperti: ${a} su ${t} ospiti`,ids:[]}):e.push({livello:"ok",testo:a===t?`Tutti seduti: ${a} coperti`:`Tutti seduti: ${a} coperti per ${t} ospiti`,ids:[]})}const o=new Map(i.oggetti.map(f=>[f.id,vl(f,oa(f))])),l=ci(i.pareti);for(const f of n){const d=o.get(f.id);l.length&&Fu(d.p,l)===0&&e.push({livello:"errore",testo:`${s.get(f.id)} esce dalla parete`,ids:[f.id]})}n.forEach((f,d)=>{const g=o.get(f.id);for(const x of n.slice(d+1)){const m=o.get(x.id);if(Math.hypot(g.x-m.x,g.z-m.z)>g.r+m.r+bh)continue;const p=_l(g,m);p<.02?e.push({livello:"errore",testo:`${s.get(f.id)} e ${s.get(x.id)} si toccano`,ids:[f.id,x.id]}):p<bh-.005&&e.push({livello:"attenzione",testo:`Tra ${s.get(f.id)} e ${s.get(x.id)} restano ${r(p)}`,ids:[f.id,x.id]})}for(const x of i.oggetti){const m=ve(x.tipo).categoria;if(hn(x)||Ou.has(x.tipo)||x.tipo==="vialetto"||x.tipo==="tappeto"||m==="Sedute"||f.tipo==="sposi"&&Rv.has(x.tipo))continue;const p=o.get(x.id);Math.hypot(g.x-p.x,g.z-p.z)<=g.r+p.r&&_l(g,p)<.02&&e.push({livello:"errore",testo:`${s.get(f.id)} tocca ${ve(x.tipo).nome.toLowerCase()}`,ids:[f.id,x.id]})}});const c=new Map;for(const[f,d]of s)d!=="Sposi"&&c.set(d,[...c.get(d)??[],f]);for(const[f,d]of c)d.length>1&&e.push({livello:"attenzione",testo:`Il numero ${f} è usato da ${d.length} tavoli`,ids:d});const h={errore:0,attenzione:1,ok:2},u=new Map;for(const f of e){const d=u.get(f.testo);d?d.ids=[...new Set([...d.ids,...f.ids])]:u.set(f.testo,f)}return[...u.values()].sort((f,d)=>h[f.livello]-h[d.livello])}const Eh=i=>i==="imperiale"?Math.min(60,mo(17.4)):ve(i).sedie.max;function ku(i,t){const e=i.pareti.punti,n=i.pareti.chiusa&&e.length>2;return ci(i.pareti).filter(([s,r])=>Math.hypot(r[0]-s[0],r[1]-s[1])>.05).map(([s,r])=>{const a=Math.hypot(r[0]-s[0],r[1]-s[1]);let o=[(r[1]-s[1])/a,-(r[0]-s[0])/a];const l=[(s[0]+r[0])/2,(s[1]+r[1])/2];n&&ri([l[0]+o[0]*.05,l[1]+o[1]*.05],e)&&(o=[-o[0],-o[1]]);let c=Math.atan2(r[1]-s[1],r[0]-s[0])*180/Math.PI;c>90.01&&(c-=180),c<=-89.99&&(c+=180),Math.abs(c-90)<.02&&(c=-90);const h=u=>[u[0]+o[0]*t,u[1]+o[1]*t];return{a:h(s),b:h(r),n:o,misura:a,angolo:c}})}function Nv(i,t){const e=ci(i.pareti),n=Uu(t,oa(t)),s=n.map(d=>d[0]),r=n.map(d=>d[1]),[a,o,l,c]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],h=(a+o)/2,u=(l+c)/2,f=[];for(const[d,g]of[[[a,u],[-1,0]],[[o,u],[1,0]],[[h,l],[0,-1]],[[h,c],[0,1]]]){let x=1/0;for(const[m,p]of e){const y=p[0]-m[0],M=p[1]-m[1],v=g[0]*M-g[1]*y;if(Math.abs(v)<1e-9)continue;const C=((m[0]-d[0])*M-(m[1]-d[1])*y)/v,b=((m[0]-d[0])*g[1]-(m[1]-d[1])*g[0])/v;C>0&&b>=0&&b<=1&&(x=Math.min(x,C))}Number.isFinite(x)&&f.push({da:d,a:[d[0]+g[0]*x,d[1]+g[1]*x],misura:x})}return f}const Th=["tondo_180","tondo_150","rettangolare","quadrato","imperiale"],Iv=[{valore:.45,etichetta:"Stretto · 45 cm"},{valore:.6,etichetta:"Normale · 60 cm"},{valore:.9,etichetta:"Comodo · 90 cm"}];function Uv({allestimento:i,ospiti:t,daPreventivo:e,controlli:n,onOspiti:s,onDisponi:r,onSeleziona:a,onRinumera:o,onStile:l,onPdf:c}){var R,z,k,B;const h=i.oggetti.find(U=>Bu(U)&&Th.includes(U.tipo)),[u,f]=Tt.useState((h==null?void 0:h.tipo)??"tondo_180"),[d,g]=Tt.useState((h==null?void 0:h.sedie)||ve(u).sedie.iniziali),[x,m]=Tt.useState(.6),[p,y]=Tt.useState(t?String(t):""),[M,v]=Tt.useState(!1),C=Eh(u),b=Number(p),E=Number.isInteger(b)&&b>0&&b<=5e3,D=i.oggetti.filter(U=>ve(U.tipo).categoria==="Tavoli"&&ve(U.tipo).sedie).length,_=n.filter(U=>U.livello!=="ok");async function S(U){v(!0);try{await c(U)}finally{v(!1)}}return w.jsxs("div",{className:"space-y-6",children:[w.jsxs("form",{className:"space-y-3",onSubmit:U=>{U.preventDefault(),E&&r({ospiti:b,tipo:u,posti:Math.min(d,C),passaggio:x})},children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Disponi i tavoli da soli"}),w.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[w.jsx(Qn,{testo:"Ospiti",children:w.jsx(as,{inputMode:"numeric",value:p,onChange:U=>y(U.target.value.replace(/\D/g,"")),onBlur:()=>{p===""?s(void 0):E&&b!==t&&s(b)},"aria-describedby":"nota-ospiti"})}),w.jsx(Qn,{testo:"Posti per tavolo",children:w.jsx(as,{inputMode:"numeric",value:d||"",onChange:U=>g(Number(U.target.value.replace(/\D/g,""))),onBlur:()=>g(U=>Math.min(C,Math.max(1,U)))})})]}),e&&t&&p===String(t)&&w.jsxs("p",{id:"nota-ospiti",className:"text-xs text-slate-500",children:[t," ospiti dal preventivo collegato."]}),w.jsx(Qn,{testo:"Tavolo",children:w.jsx(kn,{value:u,onChange:U=>{const H=U.target.value;f(H),g(H==="imperiale"?20:ve(H).sedie.iniziali)},children:Th.map(U=>w.jsxs("option",{value:U,children:[ve(U).nome," · max ",Eh(U)]},U))})}),w.jsx(Qn,{testo:"Passaggio minimo tra le sedie",children:w.jsx(kn,{value:x,onChange:U=>m(Number(U.target.value)),children:Iv.map(U=>w.jsx("option",{value:U.valore,children:U.etichetta},U.valore))})}),w.jsx(Ie,{type:"submit",className:"w-full",disabled:!E||!d,children:"Disponi i tavoli"}),w.jsx("p",{className:"text-xs text-slate-500",children:"Evita palco, pista, bar e muri. Sostituisce i tavoli attuali tranne quello degli sposi e quelli bloccati."})]}),w.jsxs("section",{className:"space-y-2","aria-live":"polite",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Controlli"}),n.length===0&&w.jsx("p",{className:"text-sm text-slate-600",children:D?"Nessun problema: i tavoli stanno in sala e chi serve riesce a passare.":"Ancora nessun tavolo in sala."}),w.jsx("ul",{className:"space-y-1.5",children:n.slice(0,12).map((U,H)=>{const et=U.livello==="errore"?"bg-red-50 text-red-800":U.livello==="attenzione"?"bg-amber-50 text-amber-900":"bg-emerald-50 text-emerald-900";return w.jsx("li",{children:U.ids.length?w.jsxs("button",{className:`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm ${et}`,onClick:()=>a(U.ids[0]),children:[U.testo,w.jsx("span",{className:"shrink-0 text-xs font-medium",children:"Mostra"})]}):w.jsx("p",{className:`rounded-xl px-3 py-2.5 text-sm ${et}`,children:U.testo})},H)})}),n.length>12&&w.jsxs("p",{className:"text-xs text-slate-500",children:["e altri ",n.length-12]}),D>0&&!_.length&&n.length>0&&w.jsx("p",{className:"text-xs text-slate-500",children:"Nessun tavolo si tocca e i passaggi sono liberi."})]}),D>0&&w.jsxs("section",{className:"space-y-2",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Pianta da stampare"}),w.jsx("p",{className:"text-xs text-slate-500",children:"In scala, con quote, numeri dei tavoli, posti e legenda."}),w.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[w.jsx(Ie,{variante:"secondario",className:"px-2 text-sm",disabled:M,onClick:()=>void S("a4"),children:"PDF A4"}),w.jsx(Ie,{variante:"secondario",className:"px-2 text-sm",disabled:M,onClick:()=>void S("a3"),children:"PDF A3"})]}),w.jsx(Ie,{variante:"fantasma",className:"w-full text-sm",onClick:o,children:"Rinumera i tavoli in ordine"})]}),w.jsxs("section",{className:"space-y-3",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Apparecchiatura"}),w.jsx(Qn,{testo:"Piatti",children:w.jsx(kn,{value:((R=i.stile)==null?void 0:R.piatti)??"bianco",onChange:U=>l({piatti:U.target.value}),children:go.map(U=>w.jsx("option",{value:U.valore,children:U.etichetta},U.valore))})}),w.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[w.jsx(Qn,{testo:"Posate",children:w.jsx(kn,{value:((z=i.stile)==null?void 0:z.posate)??"acciaio",onChange:U=>l({posate:U.target.value}),children:xo.map(U=>w.jsx("option",{value:U.valore,children:U.etichetta},U.valore))})}),w.jsx(Qn,{testo:"Calici",children:w.jsx(kn,{value:((k=i.stile)==null?void 0:k.bicchieri)??2,onChange:U=>l({bicchieri:Number(U.target.value)}),children:[1,2,3].map(U=>w.jsxs("option",{value:U,children:[U," a testa"]},U))})})]}),w.jsx(Qn,{testo:"Centrotavola",children:w.jsx(kn,{value:((B=i.stile)==null?void 0:B.centrotavola)??"fiori",onChange:U=>l({centrotavola:U.target.value}),children:ff.map(U=>w.jsx("option",{value:U.valore,children:U.etichetta},U.valore))})}),w.jsx("p",{className:"text-xs text-slate-500",children:"Tovaglie e sedie si scelgono nella scheda Sala."})]})]})}function Qn({testo:i,children:t}){return w.jsxs("label",{className:"block min-w-0",children:[w.jsx("span",{className:"mb-1 block text-xs text-slate-600",children:i}),t]})}const wh=.25,Ml=new Set(["giardino","vialetto","gazebo","tappeto","pista"]),zv={giardino:"#dcebd3",vialetto:"#e7e0d3",gazebo:"#f8f8f6",tappeto:"#f3efe8",pista:"#e2e3e8",siepe:"#a9c79c",albero:"#bcd8ae",pianta:"#bcd8ae",palco:"#cfd2d8",palco_americana:"#cfd2d8"},Vu=i=>`${i.toFixed(2).replace(".",",")} m`;function Fv({allestimento:i,selezionato:t,problemi:e,aggancio:n,numeri:s,urlPlanimetria:r,inquadra:a,onSeleziona:o,onSposta:l}){const c=Tt.useRef(null),[h,u]=Tt.useState({w:0,h:0}),[f,d]=Tt.useState(null),[g,x]=Tt.useState(null),[m,p]=Tt.useState(0),y=Tt.useRef(new Map),M=Tt.useRef(null);Tt.useEffect(()=>{const I=c.current,G=new ResizeObserver(()=>u({w:I.clientWidth,h:I.clientHeight}));return G.observe(I),()=>G.disconnect()},[]),Tt.useEffect(()=>{if(p(0),!r)return;const I=new Image;return I.onload=()=>p(I.height/I.width),I.src=r,()=>{I.onload=null}},[r]);const v=Tt.useRef(i);v.current=i;const C=Tt.useCallback((I,G)=>{const[$,xt,At,It]=Ti(v.current),j=At-$,rt=It-xt,St=I<600?160:120,Pt=45,bt=Math.max(j/Math.max(60,I-110),rt/Math.max(60,G-St-Pt));return{x:($+At)/2-I*bt/2,z:(xt+It)/2-(G+St-Pt)/2*bt,l:I*bt,p:G*bt}},[]);Tt.useEffect(()=>{h.w&&h.h&&d(C(h.w,h.h))},[h,a,C]);const b=f??{x:-10,z:-10,l:20,p:20},E=b.l/(h.w||400),D=Tt.useMemo(()=>[...g?i.oggetti.map(G=>G.id===g.id?{...G,x:g.x,z:g.z}:G):i.oggetti].sort((G,$)=>(Ml.has(G.tipo)?0:1)-(Ml.has($.tipo)?0:1)),[i.oggetti,g]),_=Tt.useMemo(()=>Yl(i.oggetti),[i.oggetti]),S=ci(i.pareti),R=D.find(I=>I.id===t),z=(Xs.find(I=>{var G;return I.valore===((G=i.stile)==null?void 0:G.tovaglia)})??Xs[0]).colore,k=(Ys.find(I=>{var G;return I.valore===((G=i.stile)==null?void 0:G.sedie)})??Ys[0]).colore,B=(I,G)=>{const $=c.current.getBoundingClientRect();return[b.x+(I-$.left)/$.width*b.l,b.z+(G-$.top)/$.height*b.p]},U=Tt.useCallback((I,G,$)=>{const xt=c.current.getBoundingClientRect(),At=G===void 0?.5:(G-xt.left)/xt.width,It=$===void 0?.5:($-xt.top)/xt.height;d(j=>{if(!j)return j;const rt=Math.min(400,Math.max(2,j.l*I)),St=rt/j.l;return{x:j.x+At*j.l*(1-St),z:j.z+It*j.p*(1-St),l:rt,p:j.p*St}})},[]);Tt.useEffect(()=>{const I=c.current,G=$=>{$.preventDefault(),U(Math.exp($.deltaY*.0012),$.clientX,$.clientY)};return I.addEventListener("wheel",G,{passive:!1}),()=>I.removeEventListener("wheel",G)},[U]);function H(I){var It;if(c.current.setPointerCapture(I.pointerId),y.current.set(I.pointerId,{x:I.clientX,y:I.clientY}),y.current.size>1){M.current=null,x(null);return}const G=((It=I.target.closest("[data-arredo]"))==null?void 0:It.getAttribute("data-arredo"))??null,$=i.oggetti.find(j=>j.id===G),[xt,At]=B(I.clientX,I.clientY);M.current={id:$&&!$.bloccato?$.id:null,dx:$?$.x-xt:0,dz:$?$.z-At:0,x0:I.clientX,y0:I.clientY,spostato:!1},$&&!$.bloccato&&$.id!==t&&o($.id)}function et(I){const G=y.current.get(I.pointerId);if(!G)return;const $=y.current;if($.size===2){const xt=[...$].find(([j])=>j!==I.pointerId)[1],At=Math.hypot(G.x-xt.x,G.y-xt.y),It=Math.hypot(I.clientX-xt.x,I.clientY-xt.y);It>10&&U(At/It,(I.clientX+xt.x)/2,(I.clientY+xt.y)/2)}else if(M.current){const xt=M.current;if(!xt.spostato&&Math.hypot(I.clientX-xt.x0,I.clientY-xt.y0)<5)return;if(xt.spostato=!0,xt.id){const[At,It]=B(I.clientX,I.clientY),j=n?wh:.01;x({id:xt.id,x:Math.round((At+xt.dx)/j)*j,z:Math.round((It+xt.dz)/j)*j})}else{const At=(I.clientX-G.x)*E,It=(I.clientY-G.y)*E;d(j=>j&&{...j,x:j.x-At,z:j.z-It})}}$.set(I.pointerId,{x:I.clientX,y:I.clientY})}function q(I){var $,xt;y.current.delete(I.pointerId);const G=M.current;if(M.current=null,I.type==="pointercancel")return x(null);if(g)l(g.id,Math.round(g.x*100)/100,Math.round(g.z*100)/100),x(null);else if(G&&!G.spostato){const At=(xt=($=document.elementFromPoint(I.clientX,I.clientY))==null?void 0:$.closest("[data-arredo]"))==null?void 0:xt.getAttribute("data-arredo");o(At??null)}}const O=Tt.useCallback((I,G)=>{if(I.key==="Enter"||I.key===" ")return I.preventDefault(),o(G.id);const $={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[I.key];if(!$||G.bloccato)return;I.preventDefault();const xt=I.shiftKey?.05:wh;o(G.id),l(G.id,Math.round((G.x+$[0]*xt)*100)/100,Math.round((G.z+$[1]*xt)*100)/100)},[o,l]);return w.jsxs("div",{className:"absolute inset-0 bg-[#eceef1]",children:[w.jsxs("svg",{ref:c,viewBox:`${b.x} ${b.z} ${b.l} ${b.p}`,className:"h-full w-full touch-none select-none",style:{letterSpacing:0},role:"group","aria-label":"Pianta della sala in scala",onPointerDown:H,onPointerMove:et,onPointerUp:q,onPointerCancel:q,children:[i.pareti.chiusa&&i.pareti.punti.length>2&&w.jsx("polygon",{points:i.pareti.punti.map(I=>I.join(",")).join(" "),fill:"#fff"}),i.planimetria&&r&&m>0&&w.jsx("image",{href:r,x:i.planimetria.x-i.planimetria.larghezza/2,y:i.planimetria.z-i.planimetria.larghezza*m/2,width:i.planimetria.larghezza,height:i.planimetria.larghezza*m,opacity:i.planimetria.opacita*.7}),n&&w.jsx(Ov,{v:b,u:E}),S.map(([I,G],$)=>w.jsx("line",{x1:I[0],y1:I[1],x2:G[0],y2:G[1],stroke:"#2b2f36",strokeWidth:Math.max(.14,3*E),strokeLinecap:"square"},$)),w.jsx(Bv,{a:i,u:E}),D.map(I=>w.jsx(Vv,{o:I,nome:_.get(I.id),u:E,scelto:I.id===t,problema:e.has(I.id),numeri:s,tovaglia:z,sedia:k,onTasto:O},I.id)),R&&w.jsx(kv,{a:i,o:R,u:E})]}),w.jsxs("div",{className:"absolute right-3 bottom-3 flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200",children:[w.jsx("button",{className:"h-11 w-11 text-xl text-slate-700 hover:bg-slate-50",onClick:()=>U(.75),"aria-label":"Ingrandisci",children:"+"}),w.jsx("button",{className:"h-11 w-11 border-t border-slate-200 text-xl text-slate-700 hover:bg-slate-50",onClick:()=>U(1.33),"aria-label":"Riduci",children:"−"})]})]})}function Ov({v:i,u:t}){const e=t>.12?10:t>.06?5:1;return w.jsxs(w.Fragment,{children:[w.jsx("defs",{children:w.jsx("pattern",{id:"pianta-griglia",width:e,height:e,patternUnits:"userSpaceOnUse",children:w.jsx("path",{d:`M${e} 0H0V${e}`,fill:"none",stroke:"#1f2937",strokeOpacity:.1,strokeWidth:t})})}),w.jsx("rect",{x:i.x,y:i.z,width:i.l,height:i.p,fill:"url(#pianta-griglia)",pointerEvents:"none"})]})}function Bv({a:i,u:t}){return w.jsx("g",{pointerEvents:"none",stroke:"#5b6472",strokeWidth:t,fill:"#3d4552",children:ku(i,26*t).map((e,n)=>w.jsxs("g",{children:[w.jsx("line",{x1:e.a[0],y1:e.a[1],x2:e.b[0],y2:e.b[1]}),[e.a,e.b].map((s,r)=>w.jsx("line",{x1:s[0]-e.n[0]*5*t,y1:s[1]-e.n[1]*5*t,x2:s[0]+e.n[0]*5*t,y2:s[1]+e.n[1]*5*t},r)),e.misura>34*t&&w.jsx("text",{transform:`translate(${(e.a[0]+e.b[0])/2+e.n[0]*9*t} ${(e.a[1]+e.b[1])/2+e.n[1]*9*t}) rotate(${e.angolo})`,textAnchor:"middle",dominantBaseline:"central",fontSize:12*t,fontWeight:600,stroke:"none",children:Vu(e.misura)})]},n))})}function kv({a:i,o:t,u:e}){return w.jsx("g",{pointerEvents:"none",children:Nv(i,t).map(({da:n,a:s,misura:r},a)=>{const o=[(n[0]+s[0])/2,(n[1]+s[1])/2];return w.jsxs("g",{children:[w.jsx("line",{x1:n[0],y1:n[1],x2:s[0],y2:s[1],stroke:"#8A2339",strokeWidth:1.5*e,strokeDasharray:`${5*e} ${4*e}`}),r>.2&&w.jsxs(w.Fragment,{children:[w.jsx("rect",{x:o[0]-25*e,y:o[1]-9*e,width:50*e,height:18*e,rx:4*e,fill:"#8A2339"}),w.jsx("text",{x:o[0],y:o[1],textAnchor:"middle",dominantBaseline:"central",fontSize:11*e,fontWeight:600,fill:"#fff",children:Vu(r)})]})]},a)})})}const Vv=Tt.memo(function({o:t,nome:e,u:n,scelto:s,problema:r,numeri:a,tovaglia:o,sedia:l,onTasto:c}){const h=ve(t.tipo),u=ga(t),f=hn(t),d=Iu(t),g=Ml.has(t.tipo),x=s?"#8A2339":r?"#c62828":g?"#b8bec8":"#4a5260",m={fill:r?"#fde3e1":f?o:zv[t.tipo]??"#eef0f3",stroke:x,strokeWidth:(s||r?2.5:1.2)*n},[p,y]=u.tipo==="cerchio"?[u.r*2,u.r*2]:[u.x1-u.x0,u.z1-u.z0],v=Math.abs(Math.sin(t.rot*Math.PI/180))>.7?y:p,C=f?e:h.nome.split(" / ")[0],b=f&&9*n<Math.min(p,y)*.26,E=f?Math.min(Math.min(p,y)*(b?.32:.52),15*n,p*1.5/C.length):10.5*n,D=f||t.tipo!=="fila"&&C.length*E*.55<Math.max(v,0)&&E<Math.min(p,y)*1.1,[_,S]=u.tipo==="cerchio"?[0,0]:[(u.x0+u.x1)/2,(u.z0+u.z1)/2],R=f&&!r&&Hv(o)<.45;return w.jsxs("g",{"data-arredo":t.id,transform:`translate(${t.x} ${t.z}) rotate(${t.rot})`,tabIndex:g?-1:0,role:"button","aria-pressed":s,"aria-label":f?`${e==="Sposi"?"Tavolo sposi":`Tavolo ${e}`}, ${us(t)} posti`:h.nome,onKeyDown:z=>c(z,t),className:`${t.bloccato?"cursor-pointer":"cursor-grab active:cursor-grabbing"} outline-none focus-visible:[&>*:first-child]:stroke-[#8A2339]`,children:[u.tipo==="cerchio"?w.jsx("circle",{r:u.r,...m}):w.jsx("rect",{x:u.x0,y:u.z0,width:p,height:y,rx:g?0:.04,...m}),!g&&Math.min(p,y)<40*n&&w.jsx("circle",{r:20*n,fill:"transparent"}),d.map(([z,k],B)=>w.jsx("circle",{cx:z,cy:k,r:.21,fill:l,stroke:x,strokeWidth:.8*n},B)),D&&(f?a:!0)&&w.jsxs("g",{transform:`translate(${_} ${S}) rotate(${-t.rot})`,pointerEvents:"none",textAnchor:"middle",fill:R?"#fff":"#1d1d1f",children:[w.jsx("text",{dominantBaseline:"central",y:b?-E*.35:0,fontSize:E,fontWeight:f?700:500,children:C}),b&&w.jsxs("text",{dominantBaseline:"central",y:E*.65,fontSize:E*.66,children:[us(t)," posti"]})]})]})});function Hv(i){const t=parseInt(i.slice(1),16);return(.299*(t>>16)+.587*(t>>8&255)+.114*(t&255))/255}function K(i,t,e,n={}){const s=ve(i),r={id:crypto.randomUUID().slice(0,8),tipo:i,x:t,z:e,rot:0};return s.sedie&&(r.sedie=s.sedie.iniziali),s.lunghezza&&(r.lunghezza=s.lunghezza.iniziale),{...r,...n}}const li=(i,t,e)=>t.flatMap(n=>i.map(s=>e(s,n)));function Gv(){const i=[K("sposi",0,-7.4,{lunghezza:3.6,sedie:2}),K("photobooth",0,-8.75,{bloccato:!0}),K("pianta",-2.8,-8.2),K("pianta",2.8,-8.2),K("torta",0,-5.2),...li([-9.4,-4.6,4.6,9.4],[-3.6,.4,4.4],(e,n)=>K("tondo_180",e,n,{sedie:10})),K("pista",0,.4,{lunghezza:5}),K("dj",0,4.4),K("cassa",-2.4,4.4),K("cassa",2.4,4.4),K("buffet",-12.2,.4,{rot:90,lunghezza:4.8}),K("bar",11.6,.4,{rot:270,lunghezza:4}),K("confettata",-10.6,7.2),K("tableau",-3.8,7.6),K("lounge",9.8,7.8),K("lounge",10.4,-7.9,{rot:180}),K("pianta",-12.3,-8.3),K("pianta",12.3,-8.3),K("pianta",-12.3,8.3),K("pianta",12.3,8.3),K("porta",0,9)],t=[K("giardino",0,22.5,{lunghezza:36,bloccato:!0}),K("vialetto",0,13,{rot:90,lunghezza:8,bloccato:!0}),K("gazebo",-10.5,14,{lunghezza:6}),K("buffet",-10.5,14,{lunghezza:3.6}),K("bar",10.5,12.6,{lunghezza:4}),...li([-5,5],[12,15],(e,n)=>K("cocktail",e,n)),K("cocktail",-3.5,18),K("cocktail",3.5,18),K("lounge",12,17,{rot:270}),K("photobooth",15,22,{rot:90}),K("tappeto",0,26.3,{rot:90,lunghezza:10,bloccato:!0}),...[21.8,23,24.2,25.4,26.6,27.8,29].flatMap(e=>[K("fila",-2.9,e,{rot:180,sedie:7}),K("fila",2.9,e,{rot:180,sedie:7})]),K("arco",0,31.8),K("pianta",-2,32),K("pianta",2,32),...[21.5,24,26.5,29].flatMap(e=>[K("lanterna",-.8,e),K("lanterna",.8,e)]),K("albero",-16,12),K("albero",16,11.5),K("albero",-16,31),K("albero",16,31),K("albero",-8,33.5),K("albero",8,33.5),K("siepe",-17.6,22.5,{rot:90,lunghezza:20}),K("siepe",17.6,22.5,{rot:90,lunghezza:20})];return{versione:1,pareti:{punti:hi(26,18),chiusa:!0,altezza:4.5},pavimento:"marmo",planimetria:null,foto_pareti:{},oggetti:[...i,...t]}}function Wv(){return{versione:1,pareti:{punti:hi(22,14),chiusa:!0,altezza:5},pavimento:"moquette",planimetria:null,foto_pareti:{},oggetti:[K("palco",0,-4.6,{rot:180,lunghezza:6}),K("cassa",-3.6,-5.6),K("cassa",3.6,-5.6),K("imperiale",0,-1.05,{lunghezza:6,sedie:20}),...li([-7.6,-4,4,7.6],[1.8,5.25],(i,t)=>K("tondo_180",i,t,{sedie:10})),K("tondo_180",-7.6,-2.4,{sedie:10}),K("tondo_180",7.6,-2.4,{sedie:10}),K("tondo_180",0,5.25,{sedie:10}),K("bar",9.9,0,{rot:270,lunghezza:4}),K("buffet",-10.2,0,{rot:90,lunghezza:4.8}),K("pianta",-10.3,-6.3),K("pianta",10.3,-6.3),K("pianta",-10.3,6.3),K("pianta",10.3,6.3),K("porta",0,7)]}}function jv(){return{versione:1,pareti:{punti:hi(16,12),chiusa:!0,altezza:3.5},pavimento:"parquet",planimetria:null,foto_pareti:{},oggetti:[K("torta",0,-4.3),K("arco_palloncini",0,-5.5,{lunghezza:3.2}),...li([-4.6,4.6],[-2.4,1.6],(i,t)=>K("tondo_150",i,t,{sedie:10})),K("pista",0,.3,{lunghezza:4}),K("dj",0,3.2),K("cassa",-1.7,3.2),K("cassa",1.7,3.2),K("buffet",-7.3,-.4,{rot:90,lunghezza:3.6}),K("bar",7,-.4,{rot:270,lunghezza:3}),K("cocktail",-3,5),K("cocktail",3,5),K("regali",-5.6,4.9),K("photobooth",5.6,5.6,{rot:180}),K("palloncini",-6.9,-4.9),K("palloncini",6.9,-4.9),K("palloncini",-1.6,-5.2),K("palloncini",1.6,-5.2),K("palloncini",-7.2,5.2),K("palloncini",3.9,5.4),K("porta",0,6)]}}function Xv(){return{versione:1,pareti:{punti:hi(14,10),chiusa:!0,altezza:4},pavimento:"marmo",planimetria:null,foto_pareti:{},oggetti:[K("sposi",0,-3.9,{lunghezza:2.4,sedie:2}),K("arco",0,-4.75),K("torta",2.7,-3.9),K("pianoforte",-5,-3.4,{rot:180}),...li([-4.6,0,4.6],[-.5,3],(i,t)=>K("tondo_150",i,t,{sedie:8})),K("confettata",5.6,-3.8),...[-6.5,6.5].flatMap(i=>[-1.6,1.2,4.2].map(t=>K("lanterna",i,t))),K("pianta",-6.4,-4.4),K("pianta",6.4,4.4),K("pianta",-6.4,4.4),K("porta",0,5)]}}function Yv(){return{versione:1,pareti:{punti:hi(24,14),chiusa:!0,altezza:4},pavimento:"cemento",planimetria:null,foto_pareti:{},oggetti:[K("schermo",0,-6.4,{lunghezza:4.5}),K("leggio",3.4,-5,{rot:180}),K("rollup",-4.6,-6.3),K("rollup",5.6,-6.3),K("cassa",-3.4,-6.2),K("cassa",7,-6.2),...[-3.4,-2.4,-1.4,-.4,.6,1.6].flatMap(i=>[K("fila",-3.4,i,{sedie:10}),K("fila",3.4,i,{sedie:10})]),K("coffee",-6,6.3,{lunghezza:4.8}),K("coffee",6,6.3,{lunghezza:4.8}),...[-9,-4.5,0,4.5,9].map(i=>K("cocktail",i,3.9)),K("pianta",-11.3,-6.3),K("pianta",11.3,-6.3),K("pianta",-11.3,6.3),K("pianta",11.3,6.3),K("porta",12,4.2,{rot:90})]}}function qv(){return{versione:1,pareti:{punti:hi(18,12),chiusa:!0,altezza:3.5},pavimento:"parquet",planimetria:null,foto_pareti:{},oggetti:[K("bar",-1,-5.2,{lunghezza:5}),K("buffet",-8.2,0,{rot:90,lunghezza:4.8}),...li([-4.5,-1.5,1.5,4.5],[-1.5,1.5],(i,t)=>K("cocktail",i,t)),K("leggio",6,-3.4,{rot:180}),K("rollup",4.6,-5.3),K("rollup",7.4,-5.3),K("cassa",-8.2,-5.2),K("cassa",8.2,5.2),K("lounge",-5,5.1),K("lounge",2,5.1),K("pianta",-8.3,5.3),K("pianta",8.3,-5.3),K("pianta",5.2,5.3),K("porta",-9,3.4,{rot:90})]}}function $v(){return{versione:1,pareti:{punti:hi(24,16),chiusa:!0,altezza:5},pavimento:"moquette",planimetria:null,foto_pareti:{},oggetti:[K("palco",0,-5.6,{rot:180,lunghezza:6}),K("schermo",0,-7.6,{lunghezza:5}),K("cassa",-3.6,-7.3),K("cassa",3.6,-7.3),K("rollup",-5.2,-7.3),K("rollup",5.2,-7.3),K("leggio",4.2,-4,{rot:180}),...li([-9.2,-4.6,0,4.6,9.2],[-1.2,2.4,6],(i,t)=>K("tondo_180",i,t,{sedie:10})),K("bar",-9.5,-6.4,{lunghezza:3}),K("pianoforte",9,-5.6,{rot:180}),K("pianta",-11.3,7.3),K("pianta",11.3,7.3),K("porta",0,8)]}}function Zv(){return{versione:1,pareti:{punti:[],chiusa:!1,altezza:3.5},pavimento:"prato",planimetria:null,foto_pareti:{},oggetti:[K("gazebo",-7,-4,{lunghezza:6}),K("buffet",-7,-4,{lunghezza:3.6}),K("gazebo",7,-4,{lunghezza:6}),K("bar",7,-4,{lunghezza:4}),K("pista",0,4,{lunghezza:6}),K("dj",0,7.8),K("cassa",-3.4,7.6),K("cassa",3.4,7.6),...li([-3,0,3],[-6,-3],(i,t)=>K("cocktail",i,t)),K("lounge",-9,4,{rot:90}),K("lounge",9,4,{rot:270}),K("photobooth",-11,8,{rot:225}),...[-9,-4.5,0,4.5,9].map(i=>K("lanterna",i,9.5)),K("albero",-13,-9),K("albero",13,-9),K("albero",-13,9),K("albero",13,9)]}}const Kv=[{chiave:"matrimonio",gruppo:"Feste private",nome:"Matrimonio in villa",descrizione:"Sala con 12 tavoli tondi e tavolo sposi, pista, buffet, bar, confettata e tableau; giardino con aperitivo sotto il gazebo e cerimonia all’aperto con arco, navata e 98 posti.",crea:Gv},{chiave:"compleanno",gruppo:"Feste private",nome:"Festa di compleanno",descrizione:"Sala 16×12 con torta sotto l’arco di palloncini, 4 tavoli da 10, pista con DJ, buffet, bar, tavolo regali e photo booth.",crea:jv},{chiave:"anniversario",gruppo:"Feste private",nome:"Anniversario",descrizione:"Cena raccolta per 50: tavolo della coppia sotto l’arco floreale, 6 tavoli da 8, pianoforte, torta, confettata e lanterne.",crea:Xv},{chiave:"festa",gruppo:"Feste private",nome:"Festa in giardino",descrizione:"Prato con due gazebo (buffet e bar), pista con DJ, tavoli alti, lounge e photo booth.",crea:Zv},{chiave:"coffee",gruppo:"Eventi aziendali",nome:"Convention con coffee break",descrizione:"Platea da 120 posti davanti allo schermo con leggio e roll-up; in fondo due coffee station e tavoli alti per la pausa.",crea:Yv},{chiave:"aperitivo",gruppo:"Eventi aziendali",nome:"Aperitivo aziendale",descrizione:"Bar da 5 m, buffet, 8 tavoli alti, angolo per il saluto con leggio e roll-up, lounge e casse.",crea:qv},{chiave:"gala_aziendale",gruppo:"Eventi aziendali",nome:"Cena di gala aziendale",descrizione:"Palco con schermo, leggio e roll-up, 15 tavoli tondi da 10 (150 coperti), bar e pianoforte.",crea:$v},{chiave:"gala",gruppo:"Eventi aziendali",nome:"Cena di gala",descrizione:"Sala 22×14 con palco, tavolo d’onore da 20, 11 tavoli tondi da 10, bar e buffet: 130 coperti.",crea:Wv}],Hu=i=>(i??"").replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/[^\n\x20-\xff€]/g,"").trim(),Jv=[20,25,50,75,100,125,150,200,250,300,400,500,750,1e3],so=new Set(["giardino","vialetto","gazebo","tappeto","pista"]),Qv={a4:[297,210],a3:[420,297]};async function t_(i,t){const{jsPDF:e}=await Oh(async()=>{const{jsPDF:O}=await import("./jspdf.es.min-Gi1V7bhd.js").then(I=>I.j);return{jsPDF:O}},__vite__mapDeps([0,1,2])),[n,s]=Qv[t.formato],r=new e({unit:"mm",format:t.formato,orientation:"landscape"}),a=12,o=58,l={x:a,y:30,l:n-2*a-o-6,h:s-30-a-8},c=Yl(i.oggetti),h=Bh(i),u=h.area?`${Math.round(h.area)} m²`:"",f=(O,I,G,$={})=>{r.setFont("helvetica",$.bold?"bold":"normal"),r.setFontSize($.size??9),r.setTextColor($.colore??25),r.text(Hu(O),I,G,{align:$.align??"left",angle:$.angle})};f(t.titolo,a,17,{size:16,bold:!0}),f(["Pianta della sala",`sopralluogo del ${ca(t.data,{day:"numeric",month:"long",year:"numeric"})}`,h.coperti?`${h.coperti} coperti`:"",u].filter(Boolean).join(" · "),a,23.5,{size:10,colore:90});const[d,g,x,m]=Ti(i),p=11,y=Math.max((x-d)/(l.l-2*p),(m-g)/(l.h-2*p))*1e3,M=Jv.find(O=>O>=y)??Math.ceil(y/100)*100,v=1e3/M,C=l.x+l.l/2-(d+x)/2*v,b=l.y+l.h/2-(g+m)/2*v,E=([O,I])=>[C+O*v,b+I*v],D=(O,I)=>r.line(...E(O),...E(I)),_=(O,I)=>{const G=O.map(E);r.lines(G.slice(1).map(($,xt)=>[$[0]-G[xt][0],$[1]-G[xt][1]]),G[0][0],G[0][1],[1,1],I,!0)},S=O=>{const I=ga(O),G=hn(O);r.setDrawColor(G?40:110),r.setLineWidth(G?.25:.18),G?r.setFillColor(255,255,255):O.tipo==="giardino"?r.setFillColor(236,243,231):["albero","siepe","pianta"].includes(O.tipo)?r.setFillColor(214,229,206):r.setFillColor(so.has(O.tipo)?"#f6f6f6":"#e8e8e8");for(const $ of Iu(O))r.circle(...E(gl(O,$)),.2*v,"S");O.tipo!=="fila"&&(I.tipo==="cerchio"?r.circle(...E([O.x,O.z]),I.r*v,"FD"):_([[I.x0,I.z0],[I.x1,I.z0],[I.x1,I.z1],[I.x0,I.z1]].map($=>gl(O,$)),"FD"))},R=[...i.oggetti].sort((O,I)=>(so.has(O.tipo)?0:1)-(so.has(I.tipo)?0:1));R.forEach(S),r.setDrawColor(25),r.setLineWidth(.7),i.pareti.chiusa&&i.pareti.punti.length>2?_(i.pareti.punti,"S"):i.pareti.punti.slice(1).forEach((O,I)=>D(i.pareti.punti[I],O)),r.setLineWidth(.15);for(const O of ku(i,5/v)){r.setDrawColor(90),D(O.a,O.b);for(const It of[O.a,O.b])D([It[0]-O.n[0]*1.2/v,It[1]-O.n[1]*1.2/v],[It[0]+O.n[0]*1.2/v,It[1]+O.n[1]*1.2/v]);if(O.misura*v<9)continue;const I=`${O.misura.toFixed(2).replace(".",",")} m`;r.setFont("helvetica","normal"),r.setFontSize(7.5);const G=r.getTextWidth(I),$=O.angolo*Math.PI/180,[xt,At]=E([(O.a[0]+O.b[0])/2+O.n[0]*2.4/v,(O.a[1]+O.b[1])/2+O.n[1]*2.4/v]);f(I,xt-Math.cos($)*G/2-Math.sin($)*.95,At-Math.sin($)*G/2+Math.cos($)*.95,{size:7.5,colore:60,angle:-O.angolo})}const z=new Map;for(const O of R){const[I,G]=E([O.x,O.z]);if(hn(O)){const $=Math.min(11,Math.max(5,.36*v*2.83));f(c.get(O.id),I,G+$*.05,{size:$,bold:!0,align:"center"}),f(String(us(O)),I,G+$*.36,{size:Math.max(4.5,$*.62),colore:90,align:"center"})}else if(!["pianta","albero","sedia","lanterna","fila","colonna","cassa"].includes(O.tipo)){const $=ve(O.tipo).nome;z.has($)||z.set($,z.size+1),r.setFillColor("#3c3c3c"),r.circle(I,G,1.9,"F"),r.setFont("helvetica","bold"),r.setFontSize(6.5),r.setTextColor(255),r.text(String(z.get($)),I,G+.8,{align:"center"})}}const k=n-a-o;let B=34;const U=O=>{f(O,k,B,{size:10,bold:!0}),B+=5},H=(O,I)=>{f(O,k,B,{size:8.5}),f(I,n-a,B,{size:8.5,align:"right"}),B+=4.3};if(U("Riepilogo"),t.ospiti&&H("Ospiti previsti",String(t.ospiti)),H("Coperti in pianta",String(h.coperti)),H("Tavoli",String(h.tavoli)),h.cerimonia&&H("Posti cerimonia o platea",String(h.cerimonia)),u&&H("Superficie",u),u&&h.coperti&&H("Spazio per ospite",`${(h.area/h.coperti).toFixed(2).replace(".",",")} m²`),z.size){B+=3,U("Legenda");for(const[O,I]of z)f(`${I}`,k,B,{size:8.5,bold:!0}),f(O,k+6,B,{size:8.5}),B+=4.3}const et=i.oggetti.filter(hn);if(et.length){B+=3,U("Tavoli");const O=et.map($=>`${c.get($.id)}  ${us($)} posti`),I=Math.floor((s-a-8-B)/4.3);O.slice(0,I*2).forEach(($,xt)=>f($,k+xt%2*(o/2),B+Math.floor(xt/2)*4.3,{size:8.5}));const G=O.slice(I*2);if(q(),G.length){r.addPage(),f(`${t.titolo} - elenco tavoli`,a,17,{size:13,bold:!0});const $=Math.floor((s-45)/5);G.forEach((xt,At)=>f(xt,a+Math.floor(At/$)*38,28+At%$*5,{size:9}))}}else q();function q(){const O=s-a+2;f(`Scala 1:${M} su foglio ${t.formato.toUpperCase()} (stampa al 100%)`,a,O,{size:8,colore:90});const I=M>=200?10:5,G=a+92;r.setDrawColor(40),r.setLineWidth(.4),r.line(G,O-1,G+I*v,O-1);for(const $ of[0,I*v])r.line(G+$,O-2.2,G+$,O+.2);f(`${I} m`,G+I*v+2,O,{size:8,colore:90})}return r}async function e_(i,t){(await t_(i,t)).save(`${Hu(t.titolo).replace(/[/\\:*?"<>|]/g,"-")} - pianta ${t.formato.toUpperCase()}.pdf`)}const n_=i=>new Promise((t,e)=>{const n=new FileReader;n.onload=()=>t(n.result),n.onerror=()=>e(n.error),n.readAsDataURL(i)});async function i_(i,t,e,n){const s=d=>d.replace(/[’‘]/g,"'");i=s(i),n=n.map(d=>({...d,titolo:s(d.titolo)})),e=e.map(s);const{jsPDF:r}=await Oh(async()=>{const{jsPDF:d}=await import("./jspdf.es.min-Gi1V7bhd.js").then(g=>g.j);return{jsPDF:d}},__vite__mapDeps([0,1,2])),a=new r({unit:"mm",format:"a4",orientation:"landscape"}),o=297,l=210,c=12,h=await Promise.all(n.map(d=>n_(d.blob)));a.setFont("helvetica","bold"),a.setFontSize(22),a.text(i,c,20),a.setFont("helvetica","normal"),a.setFontSize(11),a.setTextColor(90),a.text(`Progetto di allestimento · sopralluogo del ${ca(t,{day:"numeric",month:"long",year:"numeric"})}`,c,27);const u=(d,g,x,m,p)=>{const{width:y,height:M}=a.getImageProperties(d),v=Math.min(m/y,p/M);a.addImage(d,"JPEG",g,x,y*v,M*v)};h[0]&&u(h[0],c,34,190,160),a.setTextColor(20),a.setFontSize(10);let f=40;for(const d of e)a.text(d,210,f),f+=6;n.forEach((d,g)=>{g!==0&&(a.addPage(),a.setFont("helvetica","bold"),a.setFontSize(14),a.setTextColor(20),a.text(d.titolo,c,14),u(h[g],c,19,o-2*c,l-32),a.setFont("helvetica","normal"),a.setFontSize(8),a.setTextColor(120),a.text(`${i} · ${g+1}/${n.length}`,o-c,l-6,{align:"right"}))}),a.save(`${i} - rendering.pdf`)}const Ah={type:"change"},ql={type:"start"},Gu={type:"end"},Br=new fa,Ch=new Vn,s_=Math.cos(70*ll.DEG2RAD),Re=new N,Ye=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ro=1e-6;class r_ extends Fp{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new _n,this._lastTargetPosition=new N,this._quat=new _n().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kc,this._sphericalDelta=new Kc,this._scale=1,this._panOffset=new N,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new N,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o_.bind(this),this._onPointerDown=a_.bind(this),this._onPointerUp=l_.bind(this),this._onContextMenu=m_.bind(this),this._onMouseWheel=u_.bind(this),this._onKeyDown=f_.bind(this),this._onTouchStart=d_.bind(this),this._onTouchMove=p_.bind(this),this._onMouseDown=c_.bind(this),this._onMouseMove=h_.bind(this),this._interceptControlDown=g_.bind(this),this._interceptControlUp=x_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ah),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Re.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Br.origin.copy(this.object.position),Br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Br.direction))<s_?this.object.lookAt(this.target):(Ch.setFromNormalAndCoplanarPoint(this.object.up,this.target),Br.intersectPlane(Ch,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ro||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ro||this._lastTargetPosition.distanceToSquared(this.target)>ro?(this.dispatchEvent(Ah),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Re.copy(s).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function a_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function o_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function l_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gu),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function c_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(ql)}function h_(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function u_(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(ql),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gu))}function f_(i){this.enabled!==!1&&this._handleKeyDown(i)}function d_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(ql)}function p_(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function m_(i){this.enabled!==!1&&i.preventDefault()}function g_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v_(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Rh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const g=Rh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Rh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new tn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}class __ extends fu{constructor(){super();const t=new cn;t.deleteAttribute("uv");const e=new bn({side:We}),n=new bn,s=new fl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new zd(t,n,6),o=new Te;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new oe(t,ts(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new oe(t,ts(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new oe(t,ts(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new oe(t,ts(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new oe(t,ts(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new oe(t,ts(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ts(i){return new Sp({color:0,emissive:16777215,emissiveIntensity:i})}const wi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Di{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const M_=new jl(-1,1,1,-1,0,1);class S_ extends we{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const y_=new S_;class xa{constructor(t){this._mesh=new oe(y_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,M_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class b_ extends Di{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wn.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ph extends Di{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class E_ extends Di{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class T_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new b_(wi),this.copyPass.material.blending=Ne,this.clock=new Np}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ph!==void 0&&(a instanceof Ph?n=!0:a instanceof E_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const kr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new it},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ie},cameraProjectionMatrixInverse:{value:new ie},cameraWorldMatrix:{value:new ie},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Vr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ao={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function w_(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=A_(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=e[a],l=2*Math.PI*o/n,c=new N(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Ul(s,t,t);return r.wrapS=oi,r.wrapT=oi,r.needsUpdate=!0,r}function A_(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}const Hr={defines:{SAMPLES:16,SAMPLE_VECTORS:Wu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new it},cameraProjectionMatrixInverse:{value:new ie},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Wu(i,t,e){const n=C_(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function C_(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new N(Math.cos(r),Math.sin(r),a))}return n}class R_{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,g=t-f,x=e-d;let m,p;g>x?(m=1,p=0):(m=0,p=1);const y=g-m+h,M=x-p+h,v=g-1+2*h,C=x-1+2*h,b=l&255,E=c&255,D=this.perm[b+this.perm[E]]%12,_=this.perm[b+m+this.perm[E+p]]%12,S=this.perm[b+1+this.perm[E+1]]%12;let R=.5-g*g-x*x;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[D],g,x));let z=.5-y*y-M*M;z<0?s=0:(z*=z,s=z*z*this._dot(this.grad3[_],y,M));let k=.5-v*v-C*C;return k<0?r=0:(k*=k,r=k*k*this._dot(this.grad3[S],v,C)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,g=(h+u+f)*d,x=h-g,m=u-g,p=f-g,y=t-x,M=e-m,v=n-p;let C,b,E,D,_,S;y>=M?M>=v?(C=1,b=0,E=0,D=1,_=1,S=0):y>=v?(C=1,b=0,E=0,D=1,_=0,S=1):(C=0,b=0,E=1,D=1,_=0,S=1):M<v?(C=0,b=0,E=1,D=0,_=1,S=1):y<v?(C=0,b=1,E=0,D=0,_=1,S=1):(C=0,b=1,E=0,D=1,_=1,S=0);const R=y-C+d,z=M-b+d,k=v-E+d,B=y-D+2*d,U=M-_+2*d,H=v-S+2*d,et=y-1+3*d,q=M-1+3*d,O=v-1+3*d,I=h&255,G=u&255,$=f&255,xt=this.perm[I+this.perm[G+this.perm[$]]]%12,At=this.perm[I+C+this.perm[G+b+this.perm[$+E]]]%12,It=this.perm[I+D+this.perm[G+_+this.perm[$+S]]]%12,j=this.perm[I+1+this.perm[G+1+this.perm[$+1]]]%12;let rt=.6-y*y-M*M-v*v;rt<0?s=0:(rt*=rt,s=rt*rt*this._dot3(this.grad3[xt],y,M,v));let St=.6-R*R-z*z-k*k;St<0?r=0:(St*=St,r=St*St*this._dot3(this.grad3[At],R,z,k));let Pt=.6-B*B-U*U-H*H;Pt<0?a=0:(Pt*=Pt,a=Pt*Pt*this._dot3(this.grad3[It],B,U,H));let bt=.6-et*et-q*q-O*O;return bt<0?o=0:(bt*=bt,o=bt*bt*this._dot3(this.grad3[j],et,q,O)),32*(s+r+a+o)}noise4d(t,e,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,g;const x=(t+e+n+s)*l,m=Math.floor(t+x),p=Math.floor(e+x),y=Math.floor(n+x),M=Math.floor(s+x),v=(m+p+y+M)*c,C=m-v,b=p-v,E=y-v,D=M-v,_=t-C,S=e-b,R=n-E,z=s-D,k=_>S?32:0,B=_>R?16:0,U=S>R?8:0,H=_>z?4:0,et=S>z?2:0,q=R>z?1:0,O=k+B+U+H+et+q,I=a[O][0]>=3?1:0,G=a[O][1]>=3?1:0,$=a[O][2]>=3?1:0,xt=a[O][3]>=3?1:0,At=a[O][0]>=2?1:0,It=a[O][1]>=2?1:0,j=a[O][2]>=2?1:0,rt=a[O][3]>=2?1:0,St=a[O][0]>=1?1:0,Pt=a[O][1]>=1?1:0,bt=a[O][2]>=1?1:0,Yt=a[O][3]>=1?1:0,ee=_-I+c,L=S-G+c,ht=R-$+c,lt=z-xt+c,at=_-At+2*c,ot=S-It+2*c,Mt=R-j+2*c,pt=z-rt+2*c,yt=_-St+3*c,jt=S-Pt+3*c,Gt=R-bt+3*c,P=z-Yt+3*c,T=_-1+4*c,X=S-1+4*c,Q=R-1+4*c,dt=z-1+4*c,nt=m&255,Ut=p&255,vt=y&255,zt=M&255,Dt=o[nt+o[Ut+o[vt+o[zt]]]]%32,ft=o[nt+I+o[Ut+G+o[vt+$+o[zt+xt]]]]%32,Ct=o[nt+At+o[Ut+It+o[vt+j+o[zt+rt]]]]%32,V=o[nt+St+o[Ut+Pt+o[vt+bt+o[zt+Yt]]]]%32,Z=o[nt+1+o[Ut+1+o[vt+1+o[zt+1]]]]%32;let st=.6-_*_-S*S-R*R-z*z;st<0?h=0:(st*=st,h=st*st*this._dot4(r[Dt],_,S,R,z));let Et=.6-ee*ee-L*L-ht*ht-lt*lt;Et<0?u=0:(Et*=Et,u=Et*Et*this._dot4(r[ft],ee,L,ht,lt));let F=.6-at*at-ot*ot-Mt*Mt-pt*pt;F<0?f=0:(F*=F,f=F*F*this._dot4(r[Ct],at,ot,Mt,pt));let ut=.6-yt*yt-jt*jt-Gt*Gt-P*P;ut<0?d=0:(ut*=ut,d=ut*ut*this._dot4(r[V],yt,jt,Gt,P));let mt=.6-T*T-X*X-Q*Q-dt*dt;return mt<0?g=0:(mt*=mt,g=mt*mt*this._dot4(r[Z],T,X,Q,dt)),27*(h+u+f+d+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}}class yn extends Di{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=w_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Qe(this.width,this.height,{type:xn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ce({defines:Object.assign({},kr.defines),uniforms:wn.clone(kr.uniforms),vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader,blending:Ne,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Mp,this.normalMaterial.blending=Ne,this.pdMaterial=new Ce({defines:Object.assign({},Hr.defines),uniforms:wn.clone(Hr.uniforms),vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ce({defines:Object.assign({},Vr.defines),uniforms:wn.clone(Vr.uniforms),vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,blending:Ne}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ce({uniforms:wn.clone(wi.uniforms),vertexShader:wi.vertexShader,fragmentShader:wi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:yo,blendDst:Os,blendEquation:mn,blendSrcAlpha:So,blendDstAlpha:Os,blendEquationAlpha:mn}),this.blendMaterial=new Ce({uniforms:wn.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Hh,blendSrc:yo,blendDst:Os,blendEquation:mn,blendSrcAlpha:So,blendDstAlpha:Os,blendEquationAlpha:mn}),this._fsQuad=new xa(null),this._originalClearColor=new $t,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ol,this.depthTexture.format=gs,this.depthTexture.type=ms,this.normalRenderTarget=new Qe(this.width,this.height,{minFilter:je,magFilter:je,type:xn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Wu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case yn.OUTPUT.Off:break;case yn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ne,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case yn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ne,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case yn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ne,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case yn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case yn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ne,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case yn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ne,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new R_,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const r=new Ul(s,t,t,ln,vn);return r.wrapS=oi,r.wrapT=oi,r.needsUpdate=!0,r}}yn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Gr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class P_ extends Di{constructor(){super(),this.uniforms=wn.clone(Gr.uniforms),this.material=new _p({name:Gr.name,uniforms:this.uniforms,vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader}),this._fsQuad=new xa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class D_ extends Di{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $t}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const L_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ss extends Di{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Qe(r,a,{type:xn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Qe(r,a,{type:xn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=L_;this.highPassUniforms=wn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wn.clone(wi.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:wi.vertexShader,fragmentShader:wi.fragmentShader,blending:vo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new cs,this._fsQuad=new xa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ss.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ss.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ss.BlurDirectionX=new it(1,0);Ss.BlurDirectionY=new it(0,1);const N_={giorno:{sfumatura:["#7fb2e5","#cfe2f3","#eef2f4"],nebbia:"#e4ecf2",sole:2.6,coloreSole:"#ffffff",coloreCielo:"#ffffff",ambiente:1,lampade:1,candele:1},tramonto:{sfumatura:["#5a6c9c","#e8a987","#f6d3a8"],nebbia:"#e6c3a6",sole:2.4,coloreSole:"#ffb072",coloreCielo:"#ffe0cc",ambiente:.8,lampade:.9,candele:1.6},sera:{sfumatura:["#070b18","#141c33","#26304a"],nebbia:"#161c2c",sole:.25,coloreSole:"#9db4e6",coloreCielo:"#8fa3d6",ambiente:.28,lampade:.75,candele:3}},Dh=.15,Wr=.25,ne=(i,t=.8,e=0,n={})=>new bn({color:i,roughness:t,metalness:e,...n});function Hn(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);const n=new mu(e);return n.colorSpace=Be,n.wrapS=n.wrapT=oi,n}function I_(){const i=Hn(256,(t,e)=>{t.fillStyle="#6b4a24",t.fillRect(0,0,e,e);const n=e/4;t.lineCap="round";for(const[s,r]of[["#b98d4f",7],["#e9c98c",4]]){t.strokeStyle=s,t.lineWidth=r;for(let a=-4;a<=8;a++)for(const[o,l,c,h]of[[a*n,0,a*n,e],[0,a*n,e,a*n],[a*n,0,a*n+e,e],[a*n,0,a*n-e,e]])t.beginPath(),t.moveTo(o,l),t.lineTo(c,h),t.stroke()}});return i.repeat.set(1/.06,1/.06),i.anisotropy=4,i}function U_(){return Hn(256,(i,t)=>{i.fillStyle="#d99a4b",i.fillRect(0,0,t,t);let e=7;const n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<70;s++){const r=n()*t;i.strokeStyle=n()<.3?"rgba(120,70,20,.35)":n()<.6?"rgba(240,190,110,.35)":"rgba(170,105,40,.25)",i.lineWidth=.5+n()*2,i.beginPath(),i.moveTo(0,r);for(let a=0;a<=t;a+=16)i.lineTo(a,r+Math.sin(a/40+s)*2);i.stroke()}})}const rs=(i,t,e,n,s=2)=>{for(let r=0;r<e;r++)i.fillStyle=n[r%n.length],i.fillRect(Math.random()*t,Math.random()*t,1+Math.random()*s,1+Math.random()*s)},ju={parquet:(i,t)=>{const n=t/16;for(let s=0;s<16;s++){let r=-Math.random()*200;for(;r<t;){const a=100+Math.random()*100,o=150+Math.random()*35;i.fillStyle=`rgb(${o+30}, ${o-5}, ${o-55})`,i.fillRect(r,s*n,a,n),i.strokeStyle="rgba(70,45,20,.4)",i.lineWidth=1,i.strokeRect(r+.5,s*n+.5,a,n-.5),r+=a}}for(let s=0;s<600;s++){i.strokeStyle=`rgba(90,55,25,${Math.random()*.12})`;const r=Math.random()*t;i.beginPath(),i.moveTo(Math.random()*t,r),i.lineTo(Math.random()*t,r+(Math.random()-.5)*2),i.stroke()}},marmo:(i,t)=>{i.fillStyle="#ece9e4",i.fillRect(0,0,t,t);for(let e=0;e<14;e++){i.strokeStyle=`rgba(120,115,110,${.08+Math.random()*.15})`,i.lineWidth=.5+Math.random()*1.5,i.beginPath();let n=Math.random()*t,s=Math.random()*t;i.moveTo(n,s);for(let r=0;r<8;r++)i.lineTo(n+=(Math.random()-.3)*60,s+=(Math.random()-.5)*60);i.stroke()}i.strokeStyle="rgba(90,90,90,.35)";for(let e=0;e<=2;e++)i.strokeRect(0,e*t/2,t,.01),i.strokeRect(e*t/2,0,.01,t)},cotto:(i,t)=>{const n=t/6;for(let s=0;s<6;s++)for(let r=0;r<6;r++){const a=170+Math.random()*30;i.fillStyle=`rgb(${a}, ${a*.5}, ${a*.33})`,i.fillRect(s*n+1.5,r*n+1.5,n-3,n-3)}i.globalCompositeOperation="destination-over",i.fillStyle="#d9cbb5",i.fillRect(0,0,t,t),i.globalCompositeOperation="source-over",rs(i,t,3e3,["rgba(90,40,20,.15)","rgba(255,220,180,.1)"])},cemento:(i,t)=>{i.fillStyle="#b9b8b3",i.fillRect(0,0,t,t),rs(i,t,12e3,["rgba(80,80,80,.12)","rgba(255,255,255,.12)"],3)},moquette:(i,t)=>{i.fillStyle="#5a2430",i.fillRect(0,0,t,t),i.strokeStyle="rgba(214,170,90,.35)",i.lineWidth=2;for(let e=0;e<4;e++)for(let n=0;n<4;n++)i.beginPath(),i.arc((e+.5)*(t/4),(n+.5)*(t/4),t/12,0,Math.PI*2),i.stroke();rs(i,t,9e3,["rgba(0,0,0,.15)","rgba(255,255,255,.05)"])},prato:(i,t)=>{i.fillStyle="#5d8a3a",i.fillRect(0,0,t,t),rs(i,t,16e3,["#4f7a30","#6e9c45","#7aa84f","#47702a"],3)}},z_=(i,t)=>{i.fillStyle="#cfc6b4",i.fillRect(0,0,t,t),rs(i,t,14e3,["#b8ae9a","#e2dbcc","#a39883","#d8cfbd"],4)},Lh=6,F_=20,ae=(i,t=0,e=0,n=0,s=0,r=0,a=0)=>((r||s||a)&&i.applyMatrix4(new ie().makeRotationFromEuler(new un(r,s,a))),i.translate(t,e,n)),Nt=(i,t,e,n=0,s=0,r=0,a=0)=>ae(new cn(i,t,e),n,s,r,a),Zt=(i,t,e,n=0,s=0,r=0,a=24)=>ae(new Oe(i,t,e,a),n,s,r);function kt(i){const t=i.map(n=>{const s=n.index?n.toNonIndexed():n;return s.getAttribute("uv")||s.setAttribute("uv",new se(new Float32Array(s.getAttribute("position").count*2),2)),s}),e=v_(t);return i.forEach(n=>n.dispose()),e}function O_(i,t,e,n=e,s=6){const r=t.clone().sub(i),a=new Oe(n,e,r.length(),s);return a.applyQuaternion(new _n().setFromUnitVectors(new N(0,1,0),r.normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)}function B_(i,t,e,n){const s=t.clone().sub(i),r=new cn(e,s.length(),n);return r.applyQuaternion(new _n().setFromUnitVectors(new N(0,1,0),s.normalize())),r.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)}const Nh=(i,t,e=10,n=5)=>new pa(new xu(i),e,t,n),oo=(i,t,e,n,s=8,r=5)=>new pa(new Hl(i,t,e),s,n,r);function lo(i,t,e){const n=new _s,s=i/2,r=t/2;return n.moveTo(-s+e,-r),n.lineTo(s-e,-r),n.quadraticCurveTo(s,-r,s,-r+e),n.lineTo(s,r-e),n.quadraticCurveTo(s,r,s-e,r),n.lineTo(-s+e,r),n.quadraticCurveTo(-s,r,-s,r-e),n.lineTo(-s,-r+e),n.quadraticCurveTo(-s,-r,-s+e,-r),n}function Ih(i,t,e,n=0,s=3){return new nr(i,{depth:t-n*2,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:2,curveSegments:s}).rotateX(Math.PI/2).translate(0,e-n,0)}function k_(i){const t=i.getAttribute("uv");for(let e=0;e<t.count;e++)t.setXY(e,t.getY(e),t.getX(e));return i}function V_(i=!1){const t=(f,d,g)=>new N(f,d,g),e=i?12:5,n=.46,s=[],r=[],a=(f,d,g,x)=>{const m=new Oe(.007,.007,.004,10);m.applyQuaternion(new _n().setFromUnitVectors(new N(0,1,0),x)),r.push(m.translate(f,d,g))},o=lo(.45,.43,.08);o.holes.push(lo(.37,.35,.045)),s.push(Ih(o,.05,n,i?.006:0,i?8:3));const l=Ih(lo(.375,.355,.045),.012,n-.007,0,i?8:3),c=f=>[t(f*.2,0,.27),t(f*.197,.25,.22),t(f*.195,n,.19),t(f*.19,.68,.215),t(f*.185,.875,.265)];for(const f of[-1,1])s.push(Nh(c(f),.018,i?28:10,e)),i&&s.push(new An(.018,e,6,0,Math.PI*2,0,Math.PI/2).translate(f*.185,.875,.265)),s.push(O_(t(f*.205,0,-.215),t(f*.19,n-.03,-.17),.015,.019,e)),s.push(oo(t(f*.2,.2,-.195),t(f*.2,.5,.01),t(f*.198,.2,.225),.013,i?20:8,i?8:5));s.push(oo(t(-.2,.2,-.2),t(0,.5,-.2),t(.2,.2,-.2),.013,i?20:8,i?8:5)),s.push(oo(t(-.197,.22,.215),t(0,.5,.21),t(.197,.22,.215),.013,i?20:8,i?8:5));const h=Nh([t(-.215,0,0),t(-.11,0,.022),t(0,0,.03),t(.11,0,.022),t(.215,0,0)],.021,i?24:8,e);if(s.push(h.scale(1,1.75,.6).translate(0,.855,.262)),i)for(const f of[-1,1])s.push(new An(.021,e,8).scale(.6,1.75,.6).translate(f*.215,.855,.262));const u=[[t(-.17,.83,.258),t(.18,n+.035,.196)],[t(.17,.83,.266),t(-.18,n+.035,.204)]];for(const[f,d]of u){const g=B_(f,d,.032,.013);s.push(i?k_(g):g)}if(i){for(const f of[-1,1])a(f*.185,.87,.24,t(0,0,-1));return a(0,.655,.222,t(0,-.28,-1).normalize()),[[kt(s),"frassinoFine"],[l,"pagliaFine"],[kt(r),"metallo"]]}return[[kt(s),"frassino"],[l,"paglia"]]}function $l(i){if(!i.length)return[];const t=[];for(const[e,n]of[[!1,"lontano"],[!0,"vicino"]])for(const[s,r]of V_(e))t.push([kt(i.map(a=>s.clone().applyMatrix4(a))),r,n]),s.dispose();return t}function H_(){return[[kt([Zt(.2,.2,.02,0,.01,0),Zt(.025,.025,.72,0,.37,0,10),ae(new hs(.17,.012,6,20),0,.3,0,0,Math.PI/2)]),"metallo"],[Zt(.19,.17,.06,0,.76,0),"cuscino"]]}function Uh(i,t,e){if(i==="tondo_150"||i==="tondo_180"||i==="torta"){const u=(i==="tondo_150"?.75:.9)+.32;return Array.from({length:t},(f,d)=>{const g=d/t*Math.PI*2;return{x:Math.sin(g)*u,z:Math.cos(g)*u}})}const[n,s]=Xu(i,e),r=Math.max(1,Math.floor(n/.6)),a=Math.min(2,Math.max(0,t-2*r)),o=t-a,l=Math.ceil(o/2),c=Math.floor(o/2),h=[];for(const[u,f]of[[l,s/2+.3],[c,-s/2-.3]])for(let d=0;d<u;d++)h.push({x:-n/2+(d+.5)*n/u,z:f});return a>=1&&h.push({x:n/2+.3,z:0}),a>=2&&h.push({x:-n/2-.3,z:0}),h}function Xu(i,t){return i==="rettangolare"?[1.8,.8]:i==="quadrato"?[.8,.8]:[t,1.2]}const G_=[[.032,0],[.03,.004],[.004,.01],[.004,.085],[.024,.105],[.035,.14],[.034,.17],[.028,.2]].map(([i,t])=>new it(i,t));function co(i,t,e,n=.6){if(!i.length)return[];const s=[],r=[],a=[],o=[],l=[],c=!!(e!=null&&e.piatti)&&e.piatti!=="bianco",h=Math.min(3,Math.max(1,Math.round((e==null?void 0:e.bicchieri)??2)));for(const{x:u,z:f,ux:d,uz:g}of i){const x=(M,v)=>[u+g*M-d*v,f-d*M-g*v],m=Math.atan2(d,g);c&&r.push(Zt(.155,.15,.008,u,t+.004,f,28));const p=t+(c?.008:0);s.push(Zt(.13,.1,.014,u,p+.007,f,28)),l.push(Nt(.075,.012,.15,u,p+.02,f,m));const y=n<.45?[[-.16,.016,.19],[.16,.014,.2]]:[[-.185,.018,.2],[-.215,.018,.18],[.185,.014,.21],[.212,.02,.19]];for(const[M,v,C]of y){const[b,E]=x(M,0);a.push(Nt(v,.005,C,b,t+.004,E,m))}for(let M=0;M<h;M++){const[v,C]=x(.17-M*.08,.17+(M===1?.045:0)),b=1-M*.12;o.push(new da(G_,12).scale(b,b,b).translate(v,t,C))}}return[[kt(s),"stoviglia"],[kt(l),"tovagliolo"],[kt(a),"posate"],[kt(o),"cristallo"],...r.length?[[kt(r),"sottopiatto"]]:[]]}function ho(i){return $l(i.map(t=>new ie().makeRotationY(Math.atan2(t.ux??t.x,t.uz??t.z)).setPosition(t.x,0,t.z)))}function Fs(i=0,t=0,e="fiori"){if(e==="nessuno")return[];if(e==="candele"){const n=[[0,0,.2],[.13,.05,.13],[-.1,.1,.16],[-.03,-.13,.11]];return[[kt(n.map(([s,r,a])=>Zt(.035,.035,a,i+s,.765+a/2,t+r,14))),"fioriBianchi"],[kt(n.map(([s,r,a])=>ae(new An(.014,8,6).scale(1,1.9,1),i+s,.765+a+.03,t+r))),"candela"],[kt(n.map(([s,r])=>Zt(.055,.05,.012,i+s,.771,t+r,16))),"oro"]]}if(e==="alto"){const n=[[0,1.5,0],[.15,1.44,.06],[-.14,1.45,.08],[.05,1.43,-.16],[-.08,1.4,-.1],[.09,1.4,.16],[0,1.6,.03]];return[[kt([Zt(.012,.012,.6,i,1.065,t,8),Zt(.09,.1,.015,i,.772,t,20),Zt(.07,.03,.08,i,1.36,t,14)]),"oro"],...is(n.map(([s,r,a])=>[i+s,r,t+a]),.12)]}return[[Zt(.06,.05,.22,i,.87,t,12),"piatto"],[ae(new an(.13,1),i,1.02,t),"fiori"]]}function W_(i,t,e){var a;const n=ve(i.tipo),s=n.sedie?Math.min(i.sedie??n.sedie.iniziali,i.tipo==="imperiale"?200:n.sedie.max):0,r=i.lunghezza??((a=n.lunghezza)==null?void 0:a.iniziale)??1;switch(i.tipo){case"tondo_150":case"tondo_180":{const o=i.tipo==="tondo_150"?.75:.9,l=Uh(i.tipo,s,0);return[[kt([Zt(o+.03,o+.1,.76,0,.38,0,48)]),"tovaglia"],...co(l.map(c=>{const h=c.x/(o+.32),u=c.z/(o+.32);return{x:h*(o-.19),z:u*(o-.19),ux:h,uz:u}}),.765,e,2*Math.PI*(o-.19)/s),...Fs(0,0,e==null?void 0:e.centrotavola),...ho(l)]}case"rettangolare":case"quadrato":case"imperiale":{const[o,l]=Xu(i.tipo,r),c=Uh(i.tipo,s,r),h=c.map(d=>{const g=Math.abs(d.x)>o/2,x=g?Math.sign(d.x):0,m=g?0:Math.sign(d.z);return{x:g?x*(o/2-.2):d.x,z:g?0:m*(l/2-.2),ux:x,uz:m}}),u=[],f=Math.max(1,Math.round(o/1.8));for(let d=0;d<f;d++)u.push(...Fs(-o/2+(d+.5)*o/f,0,e==null?void 0:e.centrotavola));return[[Nt(o+.06,.76,l+.06,0,.38,0),"tovaglia"],...co(h,.765,e),...u,...ho(c.map((d,g)=>({...d,ux:h[g].ux,uz:h[g].uz})))]}case"cocktail":{const o=[[.3,0],[.24,.05],[.1,.55],[.3,1.07],[.32,1.1],[0,1.1]].map(([l,c])=>new it(l,c));return[[new da(o,32),"tovaglia"],...Fs().map(([l,c])=>[l.translate(0,.25,0),c])]}case"sedia":return $l([new ie]);case"sgabello":return H_();case"lounge":return[[kt([Nt(2,.38,.8,0,.19,0),Nt(2,.45,.18,0,.6,.31),Nt(.16,.3,.8,-.92,.53,0),Nt(.16,.3,.8,.92,.53,0)]),"tessuto"],[kt([-.56,0,.56].map(o=>Nt(.54,.12,.6,o,.44,-.06))),"cuscino"]];case"buffet":{const o=[],l=Math.max(1,Math.floor(r/.6));for(let c=0;c<l;c++){const h=-r/2+(c+.5)*r/l;o.push(Nt(.5,.08,.32,h,.82,-.05),ae(new Oe(.16,.16,.5,16,1,!1,0,Math.PI),h,.86,-.05,0,0,Math.PI/2))}return[[Nt(r,.78,.8,0,.39,0),"tovaglia"],[kt(o),"metallo"]]}case"bar":return[[kt([Nt(r,1.05,.6,0,.525,0),Nt(r,.08,.5,0,.04,.6)]),"legno"],[Nt(r+.1,.05,.75,0,1.075,-.05),"legnoScuro"],[kt(Array.from({length:Math.floor(r/.25)},(o,l)=>Zt(.035,.035,.28,-r/2+.15+l*.25,1.24,.1,10))),"foglie"]];case"guardaroba":{const o=r,l=[],c=[],h=[];for(const u of[-.35,-.95]){h.push(Nt(o-.1,.03,.03,0,1.75,u));for(const d of[-o/2+.1,o/2-.1])h.push(Zt(.02,.02,1.75,d,.875,u,8),Nt(.04,.03,.5,d,.015,u));const f=Math.floor((o-.3)/.12);for(let d=0;d<f;d++)(d%3?l:c).push(Nt(.06,.95-d%4*.08,.48,-o/2+.2+d*.12,1.22-(.95-d%4*.08)/2+.5,u))}return[[Nt(o,1.05,.55,0,.525,.45),"legno"],[Nt(o+.06,.04,.65,0,1.07,.43),"legnoScuro"],[kt(h),"metallo"],...l.length?[[kt(l),"tessuto"]]:[],...c.length?[[kt(c),"nero"]]:[]]}case"sbarazzo":{const o=r,l=Math.min(1.8,o/2-.1),c=[],h=[],u=[];for(const f of[-o/4,o/4]){for(let d=0;d<3;d++){const g=f-l/2+.3+d*((l-.6)/2);for(let x=0;x<2;x++)c.push(Nt(.5,.1,.5,g,.81+x*.11,.05));for(let x=0;x<9;x++)h.push(Zt(.035,.03,.12,g-.15+x%3*.15,1.08,.05-.15+Math.floor(x/3)*.15,8))}for(let d=0;d<2;d++)for(let g=0;g<8;g++)u.push(Zt(.13,.11,.018,f+(d?.35:-.35),.775+g*.02,.3,16))}return[[kt([-o/4,o/4].map(f=>Nt(l,.76,.8,f,.38,.05))),"tovaglia"],[kt(c),"tessuto"],[kt(h),"vetro"],[kt(u),"piatto"],[Zt(.3,.27,.9,-.8,.45,-.75),"giallo"],[Zt(.3,.27,.9,0,.45,-.75),"blu"],[Zt(.3,.27,.9,.8,.45,-.75),"metallo"]]}case"tenda":{const o=Math.min(5,t),l=[],c=Math.max(2,Math.round(r/.22));for(let h=0;h<c;h++)l.push(ae(new Oe(.07,.07,o-.05,8,1,!1,0,Math.PI),-r/2+(h+.5)*r/c,(o-.05)/2,0,h%2?Math.PI:0));return[[kt([Nt(r,o-.05,.03,0,(o-.05)/2,0),...l]),"velluto"],[Nt(r+.1,.05,.08,0,o,0),"metallo"]]}case"torta":return[[Zt(.42,.48,.76,0,.38,0,32),"tovaglia"],[kt([Zt(.2,.2,.14,0,.83,0),Zt(.15,.15,.13,0,.965,0),Zt(.1,.1,.12,0,1.09,0)]),"torta"],[ae(new an(.05,1),0,1.18,0),"fiori"]];case"palco":{const o=Math.max(2,r*.75);return[[Nt(r,.36,o,0,.18,0),"nero"],[Nt(r,.04,o,0,.38,0),"palco"],[Nt(1,.2,.4,0,.1,-o/2-.2),"nero"]]}case"palco_americana":{const o=r,l=o*1.07,c=Math.min(7,t-.6),h=[],u=Math.max(8,Math.round(l*3));for(let g=0;g<u;g++){const x=g/u*Math.PI*2;h.push(Nt(.3,.38,.3,Math.cos(x)*l,c-.45,Math.sin(x)*l))}const f=g=>ae(new hs(l,.05,8,96),0,g,0,0,Math.PI/2),d=Array.from({length:48},(g,x)=>{const m=x/48*Math.PI*2;return Nt(.03,.42,.03,Math.cos(m)*l,c,Math.sin(m)*l,-m+(x%2?.6:-.6))});return[[Nt(o,.56,o,0,.28,0),"nero"],[Nt(o,.04,o,0,.58,0),"palco"],[Nt(1.4,.28,.5,0,.14,o/2+.25),"nero"],[kt([f(c-.2),f(c+.2),...d,...h]),"nero"]]}case"pista":{const o=Nt(r,.03,r,0,.015,0),l=o.getAttribute("uv");for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*r*2,l.getY(c)*r*2);return[[o,"pista"]]}case"dj":return[[kt([Nt(1.6,.9,.7,0,.45,0)]),"nero"],[Nt(1.62,.5,.02,0,.55,-.36),"piatto"],[kt([Nt(.35,.06,.3,-.5,.93,.05),Nt(.35,.06,.3,.5,.93,.05),Nt(.45,.04,.32,0,.92,.05)]),"metallo"]];case"cassa":{const o=[0,1,2].map(l=>ae(new Oe(.012,.012,.9,6),Math.sin(l*2*Math.PI/3)*.2,.4,Math.cos(l*2*Math.PI/3)*.2,0,Math.cos(l*2*Math.PI/3)*.45,-Math.sin(l*2*Math.PI/3)*.45));return[[kt([...o,Zt(.018,.018,1.2,0,1.05,0,8)]),"metallo"],[Nt(.38,.6,.35,0,1.8,0),"nero"]]}case"pianta":return[[Zt(.24,.17,.45,0,.225,0),"vaso"],[kt([ae(new an(.38,1),0,.85,0),ae(new an(.3,1),.12,1.2,.05),ae(new an(.22,1),-.08,1.45,-.05)]),"foglie"]];case"colonna":return[[Nt(.4,t,.4,0,t/2,0),"intonaco"]];case"sposi":{const l=Array.from({length:s},(h,u)=>({x:-r/2+(u+.5)*r/s,z:-.7})),c=[];for(let h=-r/2+.1;h<=r/2-.1;h+=.22)c.push([h,.62+Math.sin(h*3)*.08,.8/2+.06]);return[[Nt(r+.06,.76,.8+.06,0,.38,0),"tovaglia"],...co(l.map(h=>({x:h.x,z:-.8/2+.2,ux:0,uz:-1})),.765,e),...is(c,.09),...Fs(0,.1),...ho(l.map(h=>({...h,ux:0,uz:-1})))]}case"fila":return j_(s);case"arco":{const o=[];for(const l of[.15,.35,.55,.8,2.3,2.55,2.8,3])o.push([Math.cos(l)*1.2,2.4+Math.sin(l)*1.2,0]);for(const l of[-1.2,1.2])for(const c of[.15,.4,.7])o.push([l,c,.08]);return[[kt([Zt(.05,.05,2.4,-1.2,1.2,0,10),Zt(.05,.05,2.4,1.2,1.2,0,10),ae(new hs(1.2,.05,8,40,Math.PI),0,2.4,0)]),"piatto"],...is(o,.16)]}case"tappeto":{const o=[];for(let l=-r/2+.3;l<r/2;l+=.9)o.push([l,.06,-.68],[l+.45,.06,.68]);return[[jr(Nt(r,.02,1.2,0,.025,0),1,1),"tovaglia"],...is(o,.06).slice(0,-1)]}case"lanterna":return[[Nt(.24,.36,.24,0,.2,0),"vetro"],[kt([Nt(.28,.03,.28,0,.015,0),ae(new sa(.2,.14,4),0,.45,0,Math.PI/4),ae(new hs(.05,.01,6,12),0,.56,0)]),"nero"],[Zt(.04,.04,.12,0,.09,0,12),"candela"]];case"tableau":return[[kt([ae(new Oe(.02,.02,1.9,6),-.35,.93,.1,0,-.12,0),ae(new Oe(.02,.02,1.9,6),.35,.93,.1,0,-.12,0),ae(new Oe(.02,.02,1.9,6),0,.93,-.25,0,.25,0)]),"legno"],[ae(new cn(1,1.4,.04),0,1.25,.03,0,-.12,0),"piatto"],[ae(new cn(1.06,.06,.05),0,1.93,-.06,0,-.12,0),"oro"],...is([[-.45,1.95,0],[.45,1.95,0],[0,.6,.15]],.1)];case"confettata":{const o=[];for(let l=0;l<7;l++)o.push(Zt(.06,.06,.18+l%3*.06,Math.cos(l)*.38,.86+l%3*.03,Math.sin(l)*.38,12));return[[Zt(.6,.66,.76,0,.38,0,40),"tovaglia"],[kt(o),"vetro"],[kt(Array.from({length:7},(l,c)=>Zt(.05,.05,.1,Math.cos(c)*.38,.82,Math.sin(c)*.38,10))),"fioriBianchi"],...Fs()]}case"photobooth":{const o=[];for(let l=0;l<36;l++)o.push([-1.05+l%6*.42+(l/6%2?.2:0),.35+Math.floor(l/6)*.38,.1]);return[[Nt(2.4,2.4,.1,0,1.3,0),"siepe"],[Nt(2.6,.1,.6,0,.05,.1),"legno"],...is(o,.1)]}case"porta":return[[kt([Nt(.12,2.9,.26,-1.16,1.45,0),Nt(.12,2.9,.26,1.16,1.45,0),Nt(2.44,.14,.26,0,2.93,0),Nt(.06,2.8,.06,0,1.4,0),Nt(2.2,.06,.06,0,2.1,0)]),"legnoScuro"],[Nt(2.2,2.8,.03,0,1.4,0),"vetro"]];case"gazebo":{const o=r/2,l=[[-o,-o],[o,-o],[o,o],[-o,o]].map(([c,h])=>Zt(.06,.06,2.6,c,1.3,h,10));return[[kt(l),"piatto"],[kt([ae(new sa(o*Math.SQRT2*1.02,1.5,4,1,!0),0,3.35,0,Math.PI/4),Nt(r,.3,.02,0,2.45,-o),Nt(r,.3,.02,0,2.45,o),Nt(.02,.3,r,-o,2.45,0),Nt(.02,.3,r,o,2.45,0)]),"telo"]]}case"albero":return[[Zt(.14,.22,2.4,0,1.2,0,10),"corteccia"],[kt([ae(new an(1.6,1),0,3.3,0),ae(new an(1.2,1),.7,4.1,.3),ae(new an(1.1,1),-.7,3.8,-.4)]),"foglie"]];case"siepe":return[[jr(Nt(r,1.2,.8,0,.6,0),r/2,.6),"siepe"]];case"giardino":{const o=Math.round(r*.7*10)/10;return[[jr(Nt(r,.02,o,0,.01,0),r,o),"prato"]]}case"vialetto":return[[jr(Nt(r,.03,2,0,.015,0),r,2),"ghiaia"]];case"palloncini":{const o=["fiori","oro","fioriBianchi","blu","fiori","giallo","fioriBianchi"],l=[[Zt(.08,.1,.12,0,.06,0,12),"oro"]],c=[];return o.forEach((h,u)=>{const f=u*2.4,d=u?.28:0,g=Math.cos(f)*d,x=Math.sin(f)*d,m=1.75+u%3*.22;l.push([ae(new An(.17,16,12).scale(1,1.18,1),g,m,x),h]);const p=new N(g,m-.2,x),y=new Oe(.003,.003,p.length(),4).translate(0,p.length()/2,0);y.applyMatrix4(new ie().makeRotationFromQuaternion(new _n().setFromUnitVectors(new N(0,1,0),p.clone().normalize()))),c.push(y.translate(0,.1,0))}),[...l,[kt(c),"fioriBianchi"]]}case"arco_palloncini":{const o=r/2,l=Math.max(12,Math.round(Math.PI*(o+2.4)/2/.22)),c={fiori:[],fioriBianchi:[],oro:[]},h=Object.keys(c);for(let u=0;u<=l;u++){const f=u/l*Math.PI,d=Math.cos(f)*o,g=.15+Math.sin(f)*2.25;c[h[u%3]].push(ae(new An(.16,12,10),d,g,.06*(u%2*2-1))),c[h[(u+1)%3]].push(ae(new An(.12,10,8),d*.97,g+.06,-.12))}return h.map(u=>[kt(c[u]),u])}case"regali":{const o={fiori:[],blu:[],oro:[]};return[[-.38,.12,-.1,.24],[-.1,.09,.08,.18],[.18,.14,-.08,.28],[.42,.08,.1,.16],[.05,.07,-.18,.14],[.18,.31,-.08,.16]].forEach(([c,h,u,f],d)=>o[Object.keys(o)[d%3]].push(Nt(f,h*2,f,c,.77+h,u))),[[Nt(1.26,.76,.66,0,.38,0),"tovaglia"],...Object.entries(o).map(([c,h])=>[kt(h),c])]}case"coffee":{const o=[],l=[],c=[],h=Math.max(1,Math.floor(r/.8));for(let u=0;u<h;u++){const f=-r/2+(u+.5)*r/h;o.push(Zt(.08,.08,.34,f-.18,.95,-.2,14),Zt(.03,.03,.06,f-.18,1.15,-.2,8));for(let d=0;d<6;d++)l.push(Zt(.04,.035,.07,f+.05+d%3*.1,.815,-.22+Math.floor(d/3)*.1,10));c.push(Zt(.17,.17,.02,f+.1,.79,.15,20));for(let d=0;d<5;d++)c.push(ae(new An(.04,8,6).scale(1.4,.7,1),f+.1+Math.cos(d*1.3)*.09,.82,.15+Math.sin(d*1.3)*.09))}return[[Nt(r,.78,.8,0,.39,0),"tovaglia"],[kt(o),"metallo"],[kt(l),"piatto"],[kt(c),"torta"]]}case"pianoforte":{const o=new _s;o.moveTo(-.75,0),o.lineTo(.75,0),o.lineTo(.75,.55),o.bezierCurveTo(.75,1,.1,1,0,1.5),o.bezierCurveTo(-.15,1.85,-.5,1.9,-.75,1.9),o.lineTo(-.75,0);const l=new nr(o,{depth:.3,bevelEnabled:!1,curveSegments:16}).rotateX(Math.PI/2).translate(0,1,-.55),c=new nr(o,{depth:.02,bevelEnabled:!1,curveSegments:16}).rotateX(Math.PI/2);return c.translate(.75,0,0).rotateZ(.7).translate(-.75,1.02,-.55),[[kt([l,c,Zt(.05,.04,.7,-.65,.35,-.45,10),Zt(.05,.04,.7,.65,.35,-.45,10),Zt(.05,.04,.7,-.5,.35,1.2,10),Nt(.9,.06,.35,0,.47,-.95),...[-.4,.4].map(h=>Zt(.03,.03,.45,h,.225,-.95,8))]),"laccato"],[Nt(1.4,.04,.16,0,.74,-.62),"piatto"]]}case"schermo":{const o=r*9/16,l=.9;return[[Nt(r,o,.03,0,l+o/2,0),"schermo"],[kt([Nt(r+.08,.06,.05,0,l+o+.03,-.01),Nt(r+.08,.06,.05,0,l-.03,-.01),...[-r/2-.04,r/2+.04].flatMap(c=>[Zt(.025,.025,l+o+.1,c,(l+o+.1)/2,.02,8),Nt(.06,.03,.7,c,.015,.02)])]),"nero"]]}case"leggio":return[[kt([Nt(.6,1,.42,0,.5,0),ae(new cn(.66,.04,.5),0,1.05,.02,0,-.25,0)]),"legnoScuro"],[kt([ae(new Oe(.006,.006,.35,6),.18,1.2,.05,0,-.5,0),ae(new An(.025,10,8),.18,1.36,.13)]),"nero"],[Nt(.4,.2,.01,0,.62,-.215),"oro"]];case"rollup":return[[Nt(.85,2,.02,0,1.08,0),"rollup"],[kt([Nt(.9,.08,.2,0,.04,.02),Zt(.012,.012,2.1,0,1.05,.03,6)]),"metallo"]]}}function jr(i,t,e){const n=i.getAttribute("uv");for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return i}function j_(i,t=.55){return $l(Array.from({length:i},(e,n)=>new ie().makeTranslation((n-(i-1)/2)*t,0,0)))}function is(i,t=.12){const e=[],n=[],s=[];return i.forEach(([r,a,o],l)=>{(l%3===0?n:e).push(ae(new an(t,1),r,a,o)),s.push(ae(new an(t*.9,0),r+t*.8,a-t*.3,o+(l%2?t:-t)*.6))}),[...e.length?[[kt(e),"fiori"]]:[],...n.length?[[kt(n),"fioriBianchi"]]:[],[kt(s),"foglie"]]}const X_=i=>`${i!=null&&i.piatti&&i.piatti!=="bianco"?"s":""}${(i==null?void 0:i.bicchieri)??2}${(i==null?void 0:i.centrotavola)??"fiori"}`,Y_=(i,t,e)=>`${ve(i.tipo).categoria==="Tavoli"?X_(e):""}|${i.tipo}|${i.sedie??""}|${i.lunghezza??""}|${["colonna","tenda","palco_americana"].includes(i.tipo)?t:""}`;function q_(){const t={tovaglia:ne("#fbfaf7",.95),oro:ne("#c8a24f",.35,.7),cuscino:ne("#f1ece2",.9),legno:ne("#8a5a35",.6),legnoScuro:ne("#3b2a1e",.4),nero:ne("#1f2328",.6),metallo:ne("#c9ccd1",.25,.9),piatto:ne("#ffffff",.3),stoviglia:ne("#ffffff",.18),sottopiatto:ne("#c8a24f",.35,.6),posate:ne("#c9ccd1",.25,.9),cristallo:ne("#dfe9ee",.05,.1,{transparent:!0,opacity:.45,depthWrite:!1}),tovagliolo:ne("#f4f1ea",.95),foglie:ne("#3f7a3a",.8,0,{flatShading:!0}),vaso:ne("#b5643c",.8),fiori:ne("#e8a3b5",.7,0,{flatShading:!0}),intonaco:ne("#ece7df",.95),torta:ne("#fff4ec",.6),tessuto:ne("#55606e",.95),frassino:ne("#d89b4c",.5),paglia:ne("#d7b06f",.9),frassinoFine:new bn({roughness:.45,map:U_()}),pagliaFine:new bn({roughness:.85,map:I_()}),pista:new bn({roughness:.25,metalness:.2,map:Hn(128,(e,n)=>{e.fillStyle="#16181c",e.fillRect(0,0,n,n),e.fillStyle="#e9e5dc",e.fillRect(0,0,n/2,n/2),e.fillRect(n/2,n/2,n/2,n/2)})}),palco:ne("#2b2f36",.5),prato:new bn({roughness:1,map:Hn(256,ju.prato)}),ghiaia:new bn({roughness:1,map:Hn(256,z_)}),telo:ne("#fbfaf7",.9,0,{side:Tn,transparent:!0,opacity:.88}),vetro:ne("#b9d7e8",.1,.1,{transparent:!0,opacity:.4}),candela:ne("#fff2d0",.6,0,{emissive:"#ffb347",emissiveIntensity:1.6}),corteccia:ne("#6b4a32",.9),siepe:ne("#2f5e2c",1,0,{map:Hn(128,(e,n)=>{e.fillStyle="#2f5e2c",e.fillRect(0,0,n,n),rs(e,n,3e3,["#24501f","#3f7a3a","#4a8a42"],4)})}),fioriBianchi:ne("#fbf7f0",.7,0,{flatShading:!0}),laccato:ne("#0d0f12",.12,.2),velluto:ne("#101012",1),schermo:ne("#eef4fb",.5,0,{emissive:"#dbeafe",emissiveIntensity:.35}),rollup:new bn({roughness:.6,map:Hn(256,(e,n)=>{e.fillStyle="#0f172a",e.fillRect(0,0,n,n),e.fillStyle="#0ea5e9",e.fillRect(0,n*.62,n,n*.38),e.fillStyle="#ffffff",e.beginPath(),e.arc(n/2,n*.24,n*.12,0,Math.PI*2),e.fill(),e.fillRect(n*.2,n*.44,n*.6,n*.04),e.fillRect(n*.28,n*.52,n*.44,n*.025)})}),blu:ne("#7cc4ea",.5),giallo:ne("#f5cf5b",.5)};for(const e of[t.pista,t.prato,t.ghiaia,t.siepe])e.map.repeat.set(.5,.5);return t.siepe.color.set("#ffffff"),t}class $_{constructor(t,e){Ht(this,"renderer");Ht(this,"scena",new fu);Ht(this,"camera",new Ge(45,1,.05,500));Ht(this,"controlli");Ht(this,"sole",new Dp("#fff6e8",2.2));Ht(this,"cielo",new Cp("#ffffff","#b8a68e",1.4));Ht(this,"sala",new Je);Ht(this,"arredi",new Je);Ht(this,"aiuti",new Je);Ht(this,"griglia",null);Ht(this,"evidenzia",new oe(new ni(1,1).rotateX(-Math.PI/2),new cs({color:"#0ea5e9",transparent:!0,opacity:.35,depthWrite:!1})));Ht(this,"materiali");Ht(this,"cacheParti",new Map);Ht(this,"oggetti",new Map);Ht(this,"textures",new Map);Ht(this,"texturePavimento",new Map);Ht(this,"caricatore",new Ap);Ht(this,"raycaster",new Ip);Ht(this,"pianoTerra",new Vn(new N(0,1,0),0));Ht(this,"osservatore");Ht(this,"pareti",[]);Ht(this,"firmaSala","");Ht(this,"allestimento",null);Ht(this,"selezionato",null);Ht(this,"vista","3d");Ht(this,"modo","sposta");Ht(this,"aggancio",!0);Ht(this,"numeri",!0);Ht(this,"etichette",new Je);Ht(this,"anteprima");Ht(this,"trascinamento",null);Ht(this,"inizioTocco",null);Ht(this,"marcatoriExtra",[]);Ht(this,"serata",!1);Ht(this,"terreno");Ht(this,"soffittoSerata",null);Ht(this,"nascosti",new Set);Ht(this,"pianoPlanimetria",null);Ht(this,"planimetriaVisibile",!0);Ht(this,"volo",null);Ht(this,"firmaStile","");Ht(this,"renderRichiesto",!1);Ht(this,"distrutta",!1);Ht(this,"contenitore");Ht(this,"eventi");Ht(this,"legnoSedie",null);Ht(this,"firmaEstensione","");Ht(this,"giu",t=>{var r,a;if(!t.isPrimary||this.serata||(this.inizioTocco={x:t.clientX,y:t.clientY},this.modo!=="sposta"))return;const e=this.oggettoSotto(t);if(!e||(a=(r=this.allestimento)==null?void 0:r.oggetti.find(o=>o.id===e))!=null&&a.bloccato)return;const n=this.oggetti.get(e),s=this.puntoPavimento(t);!n||!s||(this.controlli.enabled=!1,this.trascinamento={id:e,dx:n.gruppo.position.x-s.x,dz:n.gruppo.position.z-s.z,pointerId:t.pointerId},this.renderer.domElement.setPointerCapture(t.pointerId),this.selezionato!==e&&(this.seleziona(e),this.eventi.onSeleziona(e)))});Ht(this,"muovi",t=>{var e,n;if(this.trascinamento&&t.pointerId===this.trascinamento.pointerId){const s=this.puntoPavimento(t),r=this.oggetti.get(this.trascinamento.id);if(!s||!r)return;let a=s.x+this.trascinamento.dx,o=s.z+this.trascinamento.dz;this.aggancio&&(a=Math.round(a/Wr)*Wr,o=Math.round(o/Wr)*Wr),r.gruppo.position.set(a,0,o);const l=this.etichette.children.find(c=>c.userData.id===this.trascinamento.id);l==null||l.position.set(a,1.5,o),this.richiedi();return}if(this.modo==="pareti"&&t.pointerType==="mouse"){const s=((e=this.allestimento)==null?void 0:e.pareti.punti)??[],r=s[s.length-1],a=this.puntoPavimento(t);if(!r||!a||(n=this.allestimento)!=null&&n.pareti.chiusa)return;const[o,l]=this.puntoParete(a);this.anteprima.geometry.setFromPoints([new N(r[0],.06,r[1]),new N(o,.06,l)]),this.anteprima.visible=!0,this.richiedi()}});Ht(this,"su",t=>{if(!t.isPrimary||this.serata)return;const e=this.trascinamento;if(e&&t.pointerId===e.pointerId){this.trascinamento=null,this.inizioTocco=null,this.controlli.enabled=!0;const o=this.oggetti.get(e.id);o&&this.eventi.onSposta(e.id,Math.round(o.gruppo.position.x*100)/100,Math.round(o.gruppo.position.z*100)/100);return}const n=this.inizioTocco;if(this.inizioTocco=null,!n||Math.hypot(t.clientX-n.x,t.clientY-n.y)>6||t.type==="pointercancel")return;if(this.modo==="sposta"){const o=this.oggettoSotto(t);this.seleziona(o),this.eventi.onSeleziona(o);return}const s=this.puntoPavimento(t);if(!s)return;const[r,a]=this.modo==="pareti"?this.puntoParete(s):[Math.round(s.x*100)/100,Math.round(s.z*100)/100];this.anteprima.visible=!1,this.eventi.onPunto(r,a)});Ht(this,"richiedi",()=>{this.renderRichiesto||this.distrutta||(this.renderRichiesto=!0,requestAnimationFrame(()=>{this.renderRichiesto=!1,this.distrutta||this.disegna()}))});this.contenitore=t,this.eventi=e,this.renderer=new Mv({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Be,this.renderer.toneMapping=bl,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Vh;const n=this.renderer.domElement;n.style.touchAction="none",n.style.display="block",t.appendChild(n),n.addEventListener("pointerdown",this.giu),n.addEventListener("pointermove",this.muovi),n.addEventListener("pointerup",this.su),n.addEventListener("pointercancel",this.su),this.controlli=new r_(this.camera,n),this.controlli.addEventListener("change",this.richiedi),this.controlli.addEventListener("start",()=>{this.volo=null}),this.controlli.maxDistance=150,this.controlli.minDistance=1,this.caricatore.setCrossOrigin("anonymous"),this.scena.background=new $t("#e8edf2"),this.scena.fog=new Il("#e8edf2",60,160),this.scena.add(this.cielo),this.sole.position.set(10,22,8),this.sole.castShadow=!0,this.sole.shadow.mapSize.set(4096,4096),this.sole.shadow.bias=-4e-4,this.sole.shadow.normalBias=.03,this.scena.add(this.sole,this.sole.target);const s=new oe(new ni(400,400).rotateX(-Math.PI/2),ne("#d9dfe5",1));this.terreno=s,s.position.y=-.02,s.receiveShadow=!0,this.scena.add(s,this.sala,this.arredi,this.aiuti,this.etichette),this.materiali=q_(),this.evidenzia.position.y=.012,this.evidenzia.renderOrder=2,this.evidenzia.visible=!1,this.anteprima=new cl(new we().setFromPoints([new N,new N]),new Fl({color:"#0ea5e9",depthTest:!1})),this.anteprima.renderOrder=5,this.anteprima.visible=!1,this.scena.add(this.anteprima),this.osservatore=new ResizeObserver(()=>this.ridimensiona()),this.osservatore.observe(t),this.ridimensiona(),this.impostaVista("3d")}aggiorna(t,e){const n=this.allestimento;this.allestimento=t;const s=JSON.stringify([t.pareti,t.pavimento,t.planimetria,t.foto_pareti,[...e.keys()].sort()]);s!==this.firmaSala&&(this.firmaSala=s,this.costruisciSala(t,e),n||this.inquadra(),this.serata&&this.aggiornaSoffittoSerata()),this.applicaStile(t.stile),this.costruisciArredi(t),this.adattaEstensione(t),this.aggiornaAiuti(),this.richiedi()}seleziona(t){this.selezionato=t,this.posizionaEvidenzia(),this.richiedi()}impostaVista(t){this.vista=t;const e=this.controlli;t==="pianta"?(e.enableRotate=!1,e.minPolarAngle=0,e.maxPolarAngle=0,e.mouseButtons.LEFT=ii.PAN,e.touches.ONE=ei.PAN,e.screenSpacePanning=!0):(e.enableRotate=!0,e.minPolarAngle=0,e.maxPolarAngle=Math.PI/2-.04,e.mouseButtons.LEFT=ii.ROTATE,e.touches.ONE=ei.ROTATE,e.screenSpacePanning=!1),this.inquadra()}impostaModo(t){this.modo=t,this.anteprima.visible=!1,this.aggiornaAiuti(),this.richiedi()}impostaAggancio(t){this.aggancio=t,this.griglia&&(this.griglia.visible=t),this.richiedi()}impostaNumeri(t){this.numeri=t,this.etichette.visible=t,this.richiedi()}impostaSerata(t){if(t===this.serata)return;this.serata=t;const e=this.scena.fog;this.scena.background=new $t(t?"#0d0d0f":"#e8edf2"),e.color.set(t?"#0d0d0f":"#e8edf2"),this.terreno.material.color.set(t?"#141416":"#d9dfe5"),this.cielo.intensity=t?.9:1.4,this.sole.intensity=t?1.4:2.2,this.renderer.toneMappingExposure=t?.95:1.05;for(const n of[this.aiuti,this.evidenzia])n.visible=!t&&(n!==this.evidenzia||!!this.selezionato);this.griglia&&(this.griglia.visible=!t&&this.aggancio),this.aggiornaSoffittoSerata(),this.richiedi()}nascondi(t){this.nascosti=new Set(t),this.allestimento&&this.costruisciArredi(this.allestimento),this.richiedi()}impostaPlanimetria(t){this.planimetriaVisibile=t,this.pianoPlanimetria&&this.pianoPlanimetria.material.map&&(this.pianoPlanimetria.visible=t),this.richiedi()}vola(t,e,n=1400){var r;const s=[new N(...t),new N(...e)];if((r=window.matchMedia)!=null&&r.call(window,"(prefers-reduced-motion: reduce)").matches&&(n=0),n<=0){this.volo=null,this.camera.position.copy(s[0]),this.controlli.target.copy(s[1]),this.controlli.update(),this.richiedi();return}this.volo={da:[this.camera.position.clone(),this.controlli.target.clone()],a:s,inizio:performance.now(),durata:n},this.richiedi()}marcatori(t){this.marcatoriExtra=t,this.aggiornaAiuti(),this.richiedi()}centro(){const t=this.controlli.target;return[t.x,t.z]}inquadra(){const[t,e,n,s]=this.allestimento?Ti(this.allestimento):[-6,-5,6,5],r=new Up(new it(t,e),new it(n,s)),a=r.getCenter(new it),o=r.getSize(new it),l=Math.max(this.camera.aspect,.3),h=Math.max(o.y,o.x/l,4)/2/Math.tan(ll.degToRad(this.camera.fov/2))*(this.vista==="pianta"?1.1:1.3);this.controlli.target.set(a.x,0,a.y),this.vista==="pianta"?this.camera.position.set(a.x,h,a.y+.001):this.camera.position.set(a.x+h*.35,h*.75,a.y+h*.75),this.controlli.update(),this.richiedi()}scattoCorrente(){const t=this.camera.position,e=this.controlli.target,n=this.allestimento,s=!!n&&n.pareti.chiusa&&n.pareti.punti.length>2&&t.y<n.pareti.altezza&&ri([t.x,t.z],n.pareti.punti);return{titolo:"Vista personalizzata",posizione:[t.x,t.y,t.z],obiettivo:[e.x,e.y,e.z],fov:this.camera.fov,interno:s,casaDiBambola:this.vista==="3d"&&!s}}async rendering(t,e,n,s=Lu,r="giorno"){const a=N_[r],o=Math.round(e/s),l=[this.evidenzia,this.aiuti,this.anteprima,this.griglia,this.etichette,this.soffittoSerata].filter(U=>!!U&&U.visible);l.forEach(U=>U.visible=!1);const c=[];this.arredi.traverse(U=>U instanceof Nc&&c.push(U)),c.forEach(U=>U.levels[1].distance=F_);const h=this.renderer.getPixelRatio(),u=this.scena.background,f=this.scena.fog,d=f.color.clone(),[g,x]=[this.cielo.intensity,this.sole.intensity],m=new pl(this.renderer),p=m.fromScene(new __,.04).texture;this.scena.environment=p,this.scena.environmentIntensity=.45;const y=Hn(256,(U,H)=>{const et=U.createLinearGradient(0,0,0,H);a.sfumatura.forEach((q,O)=>et.addColorStop([0,.55,1][O],q)),U.fillStyle=et,U.fillRect(0,0,H,H)});this.scena.background=y,f.color.set(a.nebbia);const[M,v,C]=[this.sole.color.clone(),this.cielo.color.clone(),this.sole.position.clone()],b=this.terreno.material.color.clone();r!=="giorno"&&(this.terreno.material.color.set(a.nebbia),this.sole.color.set(a.coloreSole),this.cielo.color.set(a.coloreCielo),r==="tramonto"&&(this.sole.position.y=this.sole.target.position.y+(this.sole.position.y-this.sole.target.position.y)*.4));const E=this.materiali.candela,D=E.emissiveIntensity;E.emissiveIntensity=D*a.candele,this.sole.intensity=a.sole;const _=this.allestimento?this.costruisciSoffitto(this.allestimento,16,a.lampade):null;_&&this.scena.add(_);const S=this.allestimento&&r==="sera"?this.costruisciLuciSera(this.allestimento):null;S&&this.scena.add(S),this.renderer.setPixelRatio(1),this.renderer.setSize(e,o,!1);const R=new Ge(55,s,.05,600),z=new T_(this.renderer);z.setPixelRatio(1),z.setSize(e,o),z.addPass(new D_(this.scena,R));const k=new yn(this.scena,R,e,o);k.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1,scale:1.3,samples:16}),z.addPass(k),z.addPass(new Ss(new it(e,o),.35,.4,3)),z.addPass(new P_);const B=[];try{for(const[U,H]of t.entries()){R.fov=H.fov,R.position.set(...H.posizione),R.lookAt(...H.obiettivo),R.updateProjectionMatrix(),_&&(_.visible=H.interno),this.cielo.intensity=(H.interno?.45:.55)*a.ambiente,this.scena.environmentIntensity=(H.interno?.5:.45)*a.ambiente,this.renderer.toneMappingExposure=H.interno?.82:1.05,S&&(S.visible=!H.interno);const et=R.position.distanceTo(new N(...H.obiettivo));f.near=et*2.5+20,f.far=et*6+120,this.aggiornaPareti(R.position,H.casaDiBambola,!0),z.render();const q=this.renderer.domElement.toDataURL("image/jpeg",.92),O=await(await fetch(q)).blob();if(B.push(O),n(U+1,O),await new Promise(I=>setTimeout(I,0)),this.distrutta)break}}finally{z.dispose(),k.dispose(),m.dispose(),p.dispose(),y.dispose(),_&&(this.scena.remove(_),_.traverse(U=>{U instanceof oe&&(U.geometry.dispose(),U.material.dispose())})),S&&(this.scena.remove(S),S.traverse(U=>U instanceof oe&&U.geometry.dispose())),E.emissiveIntensity=D,this.terreno.material.color.copy(b),this.sole.color.copy(M),this.sole.position.copy(C),this.cielo.color.copy(v),this.scena.environment=null,this.scena.background=u,f.color.copy(d),this.cielo.intensity=g,this.renderer.toneMappingExposure=this.serata?.95:1.05,this.sole.intensity=x,l.forEach(U=>U.visible=!0),c.forEach(U=>U.levels[1].distance=Lh);for(const U of this.pareti)U.visible=!0;this.renderer.setPixelRatio(h),this.ridimensiona(),this.richiedi()}return B}costruisciLuciSera(t){const e=new Je,[n,s,r,a]=Ti(t),o=Math.max(3.5,Math.sqrt((r-n)*(a-s)/14)),l=new Map;for(const c of t.oggetti){if(["giardino","siepe","albero","vialetto","tenda","colonna","pianta"].includes(c.tipo))continue;const h=`${Math.floor((c.x-n)/o)}|${Math.floor((c.z-s)/o)}`,u=l.get(h)??{x:0,z:0,n:0};l.set(h,{x:u.x+c.x,z:u.z+c.z,n:u.n+1})}for(const{x:c,z:h,n:u}of[...l.values()].sort((f,d)=>d.n-f.n).slice(0,14)){const f=new fl("#ffc98a",o*o*1.6,o*3.5,2);f.position.set(c/u,3,h/u),e.add(f)}return e}costruisciSoffitto(t,e=16,n=1){const{punti:s,chiusa:r,altezza:a}=t.pareti;if(!r||s.length<3)return null;const o=new Je,l=new oe(new aa(new _s(s.map(([M,v])=>new it(M,v)))).rotateX(Math.PI/2).translate(0,a,0),ne("#f6f3ee",.95));l.castShadow=!0,o.add(l);const c=s.map(M=>M[0]),h=s.map(M=>M[1]),[u,f,d,g]=[Math.min(...c),Math.max(...c),Math.min(...h),Math.max(...h)];let x=3.5;const m=()=>{const M=[];for(let v=u+x/2;v<f;v+=x)for(let C=d+x/2;C<g;C+=x)ri([v,C],s)&&M.push([v,C]);return M};let p=m();for(;p.length>e;)x*=1.2,p=m();const y=ne("#fff6e0",.4,0,{emissive:"#ffd59a",emissiveIntensity:3});for(const[M,v]of p){const C=new fl("#ffd9a8",a*a*.55*(x/3.5)**2*n,0,2);C.position.set(M,a-.6,v),o.add(C);const b=new oe(new Oe(.28,.32,.08,24),y);b.position.set(M,a-.04,v),o.add(b)}return o}applicaStile(t){const e=JSON.stringify(t??{});if(e===this.firmaStile)return;this.firmaStile=e;const n=this.materiali,s=Xs.find(c=>c.valore===(t==null?void 0:t.tovaglia))??Xs[0];n.tovaglia.color.set(s.colore),n.tovaglia.roughness=s.raso?.35:.95,n.tovaglia.metalness=s.raso?.15:0;const r=go.find(c=>c.valore===(t==null?void 0:t.piatti))??go[0];n.sottopiatto.color.set(r.colore),n.sottopiatto.metalness=r.valore==="oro"||r.valore==="argento"?.6:0,n.sottopiatto.roughness=n.sottopiatto.metalness?.35:.75;const a=xo.find(c=>c.valore===(t==null?void 0:t.posate))??xo[0];n.posate.color.set(a.colore),n.posate.metalness=a.valore==="nero"?.2:.85,n.tovagliolo.color.set(["bianco","avorio"].includes(s.valore)?"#d9cdb8":"#f6f3ec");const o=Ys.find(c=>c.valore===(t==null?void 0:t.sedie))??Ys[0],l=o.valore==="naturale";this.legnoSedie||(this.legnoSedie={map:n.frassinoFine.map,paglia:n.pagliaFine.map}),n.frassino.color.set(o.colore),n.frassinoFine.map=l?this.legnoSedie.map:null,n.frassinoFine.color.set(l?"#ffffff":o.colore),n.paglia.color.set(l?"#d7b06f":"#f1ece2"),n.pagliaFine.map=l?this.legnoSedie.paglia:null,n.pagliaFine.color.set(l?"#ffffff":"#f1ece2");for(const c of[n.frassino,n.frassinoFine,n.paglia,n.pagliaFine])c.metalness=o.valore==="oro"?.6:0,c.roughness=o.valore==="oro"?.35:o.valore==="naturale"?.5:.4,c.needsUpdate=!0;n.paglia.roughness=n.pagliaFine.roughness=l?.85:.9,n.tovaglia.needsUpdate=!0}aggiornaSoffittoSerata(){this.soffittoSerata&&(this.scena.remove(this.soffittoSerata),this.soffittoSerata.traverse(t=>{t instanceof oe&&(t.geometry.dispose(),t.material.dispose())}),this.soffittoSerata=null),!(!this.serata||!this.allestimento)&&(this.soffittoSerata=this.costruisciSoffitto(this.allestimento,9,.22),this.soffittoSerata&&this.scena.add(this.soffittoSerata))}distruggi(){this.distrutta=!0,this.osservatore.disconnect(),this.controlli.dispose();const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.giu),t.removeEventListener("pointermove",this.muovi),t.removeEventListener("pointerup",this.su),t.removeEventListener("pointercancel",this.su),this.scena.traverse(e=>{var n;if(e instanceof oe||e instanceof cl||e instanceof Dc){(n=e.geometry)==null||n.dispose();const s=e.material;(Array.isArray(s)?s:[s]).forEach(r=>r.dispose())}}),this.cacheParti.forEach(e=>e.forEach(([n])=>n.dispose())),Object.values(this.materiali).forEach(e=>e.dispose()),this.textures.forEach(e=>e.dispose()),this.texturePavimento.forEach(e=>e.dispose()),this.renderer.dispose(),t.remove()}costruisciSala(t,e){for(const g of[...this.sala.children])this.sala.remove(g),g.traverse(x=>{x instanceof oe&&(x.geometry.dispose(),(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>m.dispose()))});this.pareti=[],this.pianoPlanimetria=null;const{punti:n,chiusa:s,altezza:r}=t.pareti,a=this.pavimento(t.pavimento);let o;if(s&&n.length>2){const g=new _s(n.map(([x,m])=>new it(x,-m)));o=new aa(g).rotateX(-Math.PI/2)}else{o=new ni(30,30).rotateX(-Math.PI/2);const g=o.getAttribute("uv");for(let x=0;x<g.count;x++)g.setXY(x,g.getX(x)*30,g.getY(x)*30)}const l=new oe(o,new bn({map:a,roughness:t.pavimento==="marmo"?.35:.85}));l.receiveShadow=!0,this.sala.add(l);const c=t.planimetria,h=c&&e.get(c.file_path);if(c&&h){const g=new cs({transparent:!0,opacity:c.opacita,depthWrite:!1,toneMapped:!1}),x=new oe(new ni(1,1).rotateX(-Math.PI/2),g);x.position.set(c.x,.004,c.z),x.renderOrder=1,x.visible=!1,this.pianoPlanimetria=x,this.texture(h,m=>{const p=m.image;x.scale.set(c.larghezza,1,c.larghezza*p.height/p.width),g.map=m,g.needsUpdate=!0,x.visible=this.planimetriaVisibile,this.richiedi()}),this.sala.add(x)}const u=ci(t.pareti);let f=0;for(let g=0;g<n.length;g++){const[x,m]=n[g],[p,y]=n[(g+1)%n.length];f+=x*y-p*m}const d=n.reduce((g,[x,m])=>[g[0]+x/n.length,g[1]+m/n.length],[0,0]);u.forEach(([[g,x],[m,p]],y)=>{const M=m-g,v=p-x,C=Math.hypot(M,v);if(C<.01)return;const b=(g+m)/2,E=(x+p)/2;let D=-v/C,_=M/C;const S=s&&n.length>2?Math.sign(f):Math.sign(D*(d[0]-b)+_*(d[1]-E))||1;D*=S,_*=S;const R=()=>ne("#ece7df",.95,0,{transparent:!0}),z=ne("#4b5563",.9,0,{transparent:!0}),k=R(),B=[R(),R(),z,R(),S>0?k:R(),S>0?R():k],U=t.foto_pareti[String(y)],H=U&&e.get(U);H&&this.texture(H,q=>{k.map=q,k.color.set("#ffffff"),k.needsUpdate=!0,this.richiedi()});const et=new oe(new cn(C+Dh,r,Dh),B);et.position.set(b,r/2,E),et.rotation.y=Math.atan2(-v,M),et.receiveShadow=!0,et.userData={normale:new N(D,0,_),centro:new N(b,r/2,E)},this.pareti.push(et),this.sala.add(et)})}adattaEstensione(t){const[e,n,s,r]=Ti(t).map(u=>Math.round(u)),a=[e,n,s,r].join();if(a===this.firmaEstensione)return;this.firmaEstensione=a;const o=new it((e+s)/2,(n+r)/2),l=Math.ceil(Math.max(s-e,r-n))+4;this.griglia&&(this.scena.remove(this.griglia),this.griglia.dispose()),this.griglia=new zp(l,l,"#64748b","#94a3b8"),this.griglia.material.transparent=!0,this.griglia.material.opacity=.25,this.griglia.material.depthWrite=!1,this.griglia.position.set(Math.round(o.x),.006,Math.round(o.y)),this.griglia.visible=this.aggancio,this.scena.add(this.griglia);const c=this.sole.shadow.camera,h=l/2+2;c.left=-h,c.right=h,c.top=h,c.bottom=-h,c.near=1,c.far=120,c.updateProjectionMatrix(),this.sole.target.position.set(o.x,0,o.y),this.sole.position.set(o.x+4,30,o.y+3)}costruisciArredi(t){var n;const e=new Set(t.oggetti.map(s=>s.id));for(const[s,{gruppo:r}]of this.oggetti)e.has(s)||(this.arredi.remove(r),this.oggetti.delete(s));for(const s of t.oggetti){const r=Y_(s,t.pareti.altezza,t.stile);let a=this.oggetti.get(s.id);if(!a||a.chiave!==r){a&&this.arredi.remove(a.gruppo);let o=this.cacheParti.get(r);o||(o=W_(s,t.pareti.altezza,t.stile),this.cacheParti.set(r,o));const l=new Je,c={vicino:new Je,lontano:new Je};for(const[u,f,d]of o){const g=new oe(u,this.materiali[f]);g.castShadow=!["pista","prato","ghiaia","vetro"].includes(f),g.receiveShadow=!0,(d?c[d]:l).add(g)}if(c.lontano.children.length){const u=new Nc;u.addLevel(c.vicino,0),u.addLevel(c.lontano,Lh),l.add(u)}const h=new ui().setFromObject(l);l.userData={id:s.id,impronta:{cx:(h.min.x+h.max.x)/2,cz:(h.min.z+h.max.z)/2,l:h.max.x-h.min.x,p:h.max.z-h.min.z},altezza:h.max.y},a={gruppo:l,chiave:r},this.oggetti.set(s.id,a),this.arredi.add(l)}a.gruppo.visible=!this.nascosti.has(s.id),((n=this.trascinamento)==null?void 0:n.id)!==s.id&&a.gruppo.position.set(s.x,0,s.z),a.gruppo.rotation.y=ll.degToRad(-s.rot)}this.costruisciEtichette(t),this.posizionaEvidenzia()}costruisciEtichette(t){var n;for(const s of[...this.etichette.children])this.etichette.remove(s),(n=s.material.map)==null||n.dispose(),s.material.dispose();let e=0;for(const s of t.oggetti){const r=ve(s.tipo);if(!r.sedie||r.categoria!=="Tavoli"||(e++,this.nascosti.has(s.id)))continue;const a=s.tipo==="sposi"?"Sposi":`T${s.numero??e}`,o=document.createElement("canvas");o.width=128,o.height=64;const l=o.getContext("2d");l.fillStyle="rgba(15,23,42,.85)",l.beginPath(),l.roundRect(4,4,120,56,28),l.fill(),l.fillStyle="#fff",l.font="bold 34px system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.font=`bold ${a.length>3?26:34}px system-ui, sans-serif`,l.fillText(a,64,34);const c=new mu(o);c.colorSpace=Be;const h=new Dc(new du({map:c,depthTest:!1,toneMapped:!1}));h.scale.set(.7,.35,1),h.position.set(s.x,1.5,s.z),h.renderOrder=10,h.userData.id=s.id,this.etichette.add(h)}this.etichette.visible=this.numeri}posizionaEvidenzia(){const t=this.selezionato?this.oggetti.get(this.selezionato):null;if(!t){this.evidenzia.removeFromParent(),this.evidenzia.visible=!1;return}const{cx:e,cz:n,l:s,p:r}=t.gruppo.userData.impronta;this.evidenzia.scale.set(s+.2,1,r+.2),this.evidenzia.position.set(e,.012,n),this.evidenzia.visible=!0,t.gruppo.add(this.evidenzia)}aggiornaAiuti(){for(const e of[...this.aiuti.children])this.aiuti.remove(e),e.geometry.dispose(),e.material.dispose();const t=this.marcatoriExtra.map(e=>({p:e,colore:"#f97316"}));this.modo==="pareti"&&this.allestimento&&this.allestimento.pareti.punti.forEach((e,n)=>t.push({p:e,colore:n===0?"#16a34a":"#0ea5e9"}));for(const{p:e,colore:n}of t){const s=new oe(new Oe(.15,.15,.05,20),new cs({color:n,depthTest:!1}));s.position.set(e[0],.05,e[1]),s.renderOrder=6,this.aiuti.add(s)}}pavimento(t){let e=this.texturePavimento.get(t);return e||(e=Hn(512,ju[t]),e.repeat.set(.5,.5),e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),this.texturePavimento.set(t,e)),e}texture(t,e){const n=this.textures.get(t);if(n)return e(n);this.caricatore.load(t,s=>{if(this.distrutta)return s.dispose();s.colorSpace=Be,s.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),this.textures.set(t,s),e(s)})}puntoPavimento(t){const e=this.renderer.domElement.getBoundingClientRect();return this.raycaster.setFromCamera(new it((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.camera),this.raycaster.ray.intersectPlane(this.pianoTerra,new N)}oggettoSotto(t){this.puntoPavimento(t);const e=this.raycaster.intersectObjects([...this.arredi.children,...this.numeri?this.etichette.children:[]],!0);for(const n of e){let s=n.object;for(;s&&!s.userData.id;)s=s.parent;if(s)return s.userData.id}return null}puntoParete(t){var o;const e=((o=this.allestimento)==null?void 0:o.pareti.punti)??[];let n=Math.round(t.x*10)/10,s=Math.round(t.z*10)/10;const r=e[0],a=e[e.length-1];return r&&e.length>2&&Math.hypot(n-r[0],s-r[1])<.4?r:(a&&(Math.abs(s-a[1])<Math.abs(n-a[0])*.14?s=a[1]:Math.abs(n-a[0])<Math.abs(s-a[1])*.14&&(n=a[0])),[n,s])}ridimensiona(){const t=this.contenitore.clientWidth,e=this.contenitore.clientHeight;!t||!e||(this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.richiedi())}disegna(){if(this.volo){const{da:n,a:s,inizio:r,durata:a}=this.volo,o=Math.min(1,(performance.now()-r)/a),l=o<.5?4*o*o*o:1-(-2*o+2)**3/2;this.camera.position.lerpVectors(n[0],s[0],l),this.controlli.target.lerpVectors(n[1],s[1],l),this.controlli.update(),o<1?this.richiedi():this.volo=null}if(this.soffittoSerata&&this.allestimento){const n=this.camera.position,{punti:s,altezza:r}=this.allestimento.pareti;this.soffittoSerata.visible=n.y<r&&ri([n.x,n.z],s)}const t=this.scena.fog,e=this.camera.position.distanceTo(this.controlli.target);t.near=e*1.6,t.far=e*4+40,this.aggiornaPareti(this.camera.position,this.vista==="3d"),this.renderer.render(this.scena,this.camera)}aggiornaPareti(t,e,n=!1){for(const s of this.pareti){const{normale:r,centro:a}=s.userData,o=e&&t.clone().sub(a).dot(r)<0;s.visible=!(o&&n);for(const l of s.material)l.opacity=o&&!n?.12:1,l.depthWrite=!o||n}}}const Z_=[{id:"tavoli",nome:"Tavoli e sedute",colore:"#d9c29c"},{id:"palco",nome:"Palco e spettacolo",colore:"#d4202f"},{id:"schermi",nome:"Schermi e regia",colore:"#9aa0a6"},{id:"cocktail",nome:"Tavoli alti",colore:"#f2a654"},{id:"servizio",nome:"Bar e servizio",colore:"#c07a3a"},{id:"cerimonia",nome:"Cerimonia",colore:"#e8a3b5"},{id:"decoro",nome:"Decoro e struttura",colore:"#6fb7ff"},{id:"esterno",nome:"Esterno",colore:"#3f7a3a"}],K_=["dj","schermo","leggio","rollup"];function Yu(i){if(i.tipo==="cocktail")return"cocktail";if(K_.includes(i.tipo))return"schermi";switch(ve(i.tipo).categoria){case"Tavoli":case"Sedute":return"tavoli";case"Intrattenimento":return i.tipo==="photobooth"?"decoro":"palco";case"Aziendale":return"schermi";case"Servizio":return"servizio";case"Cerimonia":return"cerimonia";case"Esterno":return"esterno";default:return"decoro"}}function J_(i){const t=new Map;for(const e of i.oggetti){const n=Yu(e);t.set(n,[...t.get(n)??[],e])}return Z_.filter(e=>t.has(e.id)).map(e=>{const n=t.get(e.id);let s;if(e.id==="tavoli"){const r=n.filter(o=>ve(o.tipo).categoria==="Tavoli").length,a=n.reduce((o,l)=>o+us(l),0);s=`${r} tavoli · ${a} posti`}else{const r=new Map;for(const a of n)r.set(a.tipo,(r.get(a.tipo)??0)+1);s=[...r].sort((a,o)=>o[1]-a[1]).slice(0,2).map(([a,o])=>`${o} ${Q_(a,o)}`).join(" · ")}return{...e,riassunto:s}})}function Q_(i,t){const n={cocktail:["tavolo alto","tavoli alti"],schermo:["schermo","schermi"],dj:["regia","regie"],palco:["palco","palchi"],palco_americana:["palco","palchi"],bar:["bancone","banconi"],buffet:["buffet","buffet"],colonna:["pilastro","pilastri"],pianta:["pianta","piante"],tenda:["tenda","tende"],guardaroba:["guardaroba","guardaroba"],sbarazzo:["sbarazzo","sbarazzi"],photobooth:["photo booth","photo booth"],cassa:["cassa","casse"],pista:["pista","piste"]}[i]??[ve(i).nome.toLowerCase(),ve(i).nome.toLowerCase()];return t===1?n[0]:n[1]}const tM=["palco_americana","palco","pista"],Sn=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z);function Mi(i,t,e){const n=Sn(i,t)||1;return{x:i.x+(t.x-i.x)/n*e,z:i.z+(t.z-i.z)/n*e}}function eM(i){const[t,e,n,s]=Ti(i),r=Math.max(n-t,s-e,6),a=i.oggetti.filter(m=>ve(m.tipo).categoria==="Tavoli"&&m.tipo!=="cocktail"),o=i.oggetti.find(m=>tM.includes(m.tipo)),l=a.length?{x:a.reduce((m,p)=>m+p.x,0)/a.length,z:a.reduce((m,p)=>m+p.z,0)/a.length}:{x:(t+n)/2,z:(e+s)/2},c=o??l,h=[],u=(m,p,y,M,v,C)=>h.push({id:m,nome:p,posizione:[y.x,M,y.z],obiettivo:[v.x,C,v.z]}),f=a.length?Math.max(...a.map(m=>Sn(m,l)))+4:r/2;u("panoramica","Panoramica",{x:l.x-f*.9,z:l.z+f*1.5},f*1.15,l,0),u("pianta","Pianta",{x:(t+n)/2,z:(e+s)/2+.01},r*1.15,{x:(t+n)/2,z:(e+s)/2},0);const d=i.oggetti.filter(m=>m.tipo==="schermo");if(o){const m=o.tipo==="pista"?1.6:2.2,p=a.length?a.reduce((v,C)=>Sn(C,o)>Sn(v,o)?C:v):l,y=d[0]??(Sn(l,o)>3?l:p);if(u("dal_palco","Dal palco",Mi(o,y,-.6),m,y,d[0]?2.5:1),a.filter(v=>(v.x-o.x)*(y.x-o.x)+(v.z-o.z)*(y.z-o.z)<0).length>2){const v=d[1]??Mi(o,y,-10);u("dal_palco_dietro","Dal palco, dietro",Mi(o,v,-.6),m,v,d[1]?2.5:1)}a.length&&u("verso_palco","Verso il palco",Mi(p,o,-1.4),1.6,o,1.2)}if(a.length>=2){const m=[...a].sort((v,C)=>Sn(v,c)-Sn(C,c)),p=m[Math.floor(m.length*.7)],y=a.filter(v=>v!==p).reduce((v,C)=>Sn(C,p)<Sn(v,p)?C:v),M={x:(p.x+y.x)/2,z:(p.z+y.z)/2};u("tra_tavoli","Tra i tavoli",Mi(M,c,-1.2),1.7,c,1.4)}if(d.length){const m=d[0],p=m.rot*Math.PI/180,y={x:m.x-Math.sin(p)*18,z:m.z+Math.cos(p)*18},M=(m.lunghezza??3)*9/16;u("schermo","Verso lo schermo",y,1.8,m,.9+M/2)}const g=i.oggetti.find(m=>m.tipo==="dj");g&&o&&Sn(g,o)>4&&u("regia","Dalla regia",Mi(g,o,-.8),3,o,1.2);const x=i.oggetti.find(m=>m.tipo==="bar")??i.oggetti.find(m=>m.tipo==="buffet");return x&&u("bar",x.tipo==="bar"?"Dal bar":"Dal buffet",Mi(x,l,1.4),1.7,l,1),h}const nM=4500;function iM({allestimento:i,titolo:t,scena:e,numeri:n,onNumeri:s,onEsci:r}){var b;const a=Tt.useMemo(()=>eM(i),[i]),o=Tt.useMemo(()=>J_(i),[i]),[l,c]=Tt.useState(((b=a[0])==null?void 0:b.id)??""),[h,u]=Tt.useState(!1),[f,d]=Tt.useState(new Set),[g,x]=Tt.useState(!1),[m,p]=Tt.useState(!1),y=Tt.useRef(0),M=Tt.useMemo(()=>{var E;return(E=o.find(D=>D.id==="tavoli"))==null?void 0:E.riassunto},[o]);function v(E){const D=a.find(_=>_.id===E);!D||!e||(c(E),e.vola(D.posizione,D.obiettivo))}Tt.useEffect(()=>{if(!e)return;e.impostaSerata(!0),e.impostaPlanimetria(!1);const E=a[0];return E&&e.vola(E.posizione,E.obiettivo,0),()=>{e.impostaSerata(!1),e.impostaPlanimetria(!0),e.nascondi([]),e.inquadra()}},[e]),Tt.useEffect(()=>e==null?void 0:e.impostaPlanimetria(g),[e,g]),Tt.useEffect(()=>e==null?void 0:e.nascondi(i.oggetti.filter(E=>f.has(Yu(E))).map(E=>E.id)),[e,i,f]),Tt.useEffect(()=>{if(!h||!a.length)return;const E=()=>{y.current=(y.current+1)%a.length,v(a[y.current].id)};E();const D=setInterval(E,nM);return()=>clearInterval(D)},[h,a]),Tt.useEffect(()=>{const E=D=>{D.key==="Escape"&&r()};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[r]);const C="flex-none h-10 rounded-full border border-white/15 px-4 text-sm font-semibold backdrop-blur";return w.jsxs("div",{className:"pointer-events-none absolute inset-0 z-10 text-[#f1efe9]",children:[w.jsxs("header",{className:"pointer-events-none flex flex-wrap items-end gap-x-4 gap-y-2 p-3 sm:p-4",children:[w.jsxs("div",{className:"pointer-events-auto min-w-0 [text-shadow:0_2px_12px_#000]",children:[w.jsx("h1",{className:"truncate text-2xl leading-tight font-bold tracking-tight sm:text-3xl",children:t}),M&&w.jsx("p",{className:"text-sm text-[#a8a49b]",children:M})]}),w.jsxs("nav",{className:"pointer-events-auto flex max-w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]","aria-label":"Inquadrature",children:[a.map(E=>w.jsx("button",{"aria-pressed":l===E.id,onClick:()=>{u(!1),v(E.id)},className:`${C} ${l===E.id?"border-[#f1efe9] bg-[#f1efe9] text-[#111]":"bg-[rgba(20,21,24,.86)]"}`,children:E.nome},E.id)),w.jsx("button",{"aria-pressed":h,onClick:()=>u(E=>!E),className:`${C} ${h?"border-[#d4202f] bg-[#d4202f] text-white":"bg-[rgba(20,21,24,.86)]"}`,children:h?"■ Ferma":"▶ Tour"})]})]}),w.jsxs("aside",{className:`pointer-events-auto absolute right-0 bottom-0 left-0 max-h-[45%] overflow-auto rounded-t-2xl border border-white/10 bg-[rgba(20,21,24,.9)] p-4 backdrop-blur transition-transform md:top-32 md:right-4 md:bottom-auto md:left-auto md:max-h-[calc(100%-9rem)] md:w-80 md:translate-y-0 md:rounded-2xl ${m?"translate-y-0":"translate-y-[calc(100%-3.25rem)]"}`,children:[w.jsxs("button",{className:"-mt-2 mb-1 flex h-10 w-full items-center justify-between text-left text-lg font-bold md:hidden","aria-expanded":m,onClick:()=>p(E=>!E),children:["Allestimento ",w.jsx("span",{"aria-hidden":!0,children:m?"▾":"▴"})]}),w.jsx("h2",{className:"mb-2 hidden text-lg font-bold md:block",children:"Allestimento"}),o.map(E=>w.jsxs("label",{className:"flex cursor-pointer items-center gap-3 border-t border-white/10 py-2 first-of-type:border-t-0",children:[w.jsx("input",{type:"checkbox",className:"h-5 w-5 accent-[#d4202f]",checked:!f.has(E.id),onChange:D=>d(_=>{const S=new Set(_);return D.target.checked?S.delete(E.id):S.add(E.id),S})}),w.jsx("span",{className:"h-2.5 w-2.5 flex-none rounded-full",style:{background:E.colore}}),w.jsx("span",{className:"flex-1 text-sm",children:E.nome}),w.jsx("span",{className:"text-right text-xs whitespace-nowrap text-[#a8a49b]",children:E.riassunto})]},E.id)),w.jsxs("label",{className:"flex cursor-pointer items-center gap-3 border-t border-white/10 py-2",children:[w.jsx("input",{type:"checkbox",className:"h-5 w-5 accent-[#d4202f]",checked:n,onChange:E=>s(E.target.checked)}),w.jsx("span",{className:"flex-1 text-sm",children:"Numeri dei tavoli"})]}),i.planimetria&&w.jsxs("label",{className:"flex cursor-pointer items-center gap-3 border-t border-white/10 py-2",children:[w.jsx("input",{type:"checkbox",className:"h-5 w-5 accent-[#d4202f]",checked:g,onChange:E=>x(E.target.checked)}),w.jsx("span",{className:"flex-1 text-sm",children:"Planimetria sul pavimento"})]}),w.jsx("p",{className:"mt-2 text-xs text-[#a8a49b]",children:"Trascina per ruotare, pizzica o usa la rotellina per lo zoom, due dita o tasto destro per spostarti."}),w.jsx("button",{onClick:r,className:"mt-3 h-10 w-full rounded-full border border-white/15 text-sm font-semibold hover:bg-white/10",children:"Chiudi presentazione"})]})]})}const sM=[{valore:"3d",etichetta:"3D"},{valore:"pianta",etichetta:"Pianta"},{valore:"affiancate",etichetta:"Insieme"}],rM=["Tavoli","Sedute","Cerimonia","Servizio","Intrattenimento","Aziendale","Decoro","Esterno"],uo=()=>crypto.randomUUID().slice(0,8),Gn=i=>Math.round(i*100)/100,aM=i=>!i.file_path.endsWith(".pdf");function vM(){const{id:i}=nf(),{dati:t,errore:e,caricamento:n,ricarica:s}=sf(async()=>{const[r,a]=await Promise.all([Vs.from("sopralluoghi").select("id, titolo, data, misure, evento_id, allestimento").eq("id",i).single(),Vs.from("sopralluogo_file").select("*").eq("sopralluogo_id",i).order("created_at")]),o=nc(r),{data:l}=o.evento_id?await Vs.from("preventivi").select("ospiti, stato").eq("evento_id",o.evento_id).not("ospiti","is",null).order("created_at",{ascending:!1}):{data:[]},c=(l==null?void 0:l.find(u=>u.stato==="accettato"))??(l==null?void 0:l.find(u=>u.stato!=="rifiutato")),h=nc(a).filter(aM);return{s:o,ospitiPreventivo:(c==null?void 0:c.ospiti)??null,file:h,url:await af("sopralluoghi",h.map(u=>u.file_path))}},[i]);return n&&!t?w.jsx(rf,{}):t?w.jsx(oM,{...t,ricarica:s},t.s.id):w.jsx(Xr,{children:e||"Sopralluogo non trovato"})}function oM({s:i,ospitiPreventivo:t,file:e,url:n,ricarica:s}){const[r,a]=Tt.useState(()=>df(i.allestimento,i.misure)),[o,l]=Tt.useState([]),[c,h]=Tt.useState(!1),[u,f]=Tt.useState(null),[d,g]=Tt.useState(()=>window.matchMedia("(min-width: 1200px)").matches?"affiancate":"3d"),[x,m]=Tt.useState(0),[p,y]=Tt.useState("giorno"),[M,v]=Tt.useState("sposta"),[C,b]=Tt.useState(!0),[E,D]=Tt.useState(!0),[_,S]=Tt.useState(!1),[R,z]=Tt.useState("arredi"),[k,B]=Tt.useState(!0),[U,H]=Tt.useState([]),[et,q]=Tt.useState(!1),[O,I]=Tt.useState(null),[G,$]=Tt.useState(null),xt=Tt.useRef(null),At=Tt.useRef(null),It=Tt.useRef({allestimento:r,modo:M,calibrazione:U,storia:o});It.current={allestimento:r,modo:M,calibrazione:U,storia:o};const j=Tt.useCallback(V=>{const Z=It.current.allestimento,st=V(Z);st!==Z&&(l(Et=>[...Et.slice(-59),Z]),a(st),h(!0))},[]),rt=Tt.useCallback((V,Z)=>{j(st=>({...st,oggetti:st.oggetti.map(Et=>Et.id===V?{...Et,...Z}:Et)}))},[j]),St=Tt.useCallback(()=>{const V=It.current.storia;V.length&&(a(V[V.length-1]),l(V.slice(0,-1)),h(!0))},[]);Tt.useEffect(()=>{const V=new $_(xt.current,{onSeleziona:f,onSposta:(Z,st,Et)=>{const F=It.current.allestimento.oggetti.find(ut=>ut.id===Z);F&&(F.x!==st||F.z!==Et)&&rt(Z,{x:st,z:Et})},onPunto:(Z,st)=>{const{modo:Et,allestimento:F,calibrazione:ut}=It.current;if(Et==="pareti"){const mt=F.pareti.punti;if(F.pareti.chiusa)return;if(mt.length>2&&mt[0][0]===Z&&mt[0][1]===st){j(wt=>({...wt,pareti:{...wt.pareti,chiusa:!0}})),v("sposta"),$({tipo:"successo",testo:"Stanza chiusa. Ora puoi aggiungere gli arredi."});return}j(wt=>({...wt,pareti:{...wt.pareti,punti:[...wt.pareti.punti,[Z,st]]}}))}else if(Et==="calibra"){if(ut.length===0)return H([[Z,st]]);const mt=Math.hypot(Z-ut[0][0],st-ut[0][1]);H([]),v("sposta");const wt=prompt("Distanza reale tra i due punti, in metri (es. 12,5)"),gt=Number((wt??"").replace(",","."));if(!F.planimetria||!(gt>0)||mt<.05)return $({tipo:"info",testo:"Calibrazione annullata."});const ct=gt/mt;j(Ft=>Ft.planimetria?{...Ft,planimetria:{...Ft.planimetria,larghezza:Gn(Ft.planimetria.larghezza*ct),x:Gn(ut[0][0]+(Ft.planimetria.x-ut[0][0])*ct),z:Gn(ut[0][1]+(Ft.planimetria.z-ut[0][1])*ct)}}:Ft),$({tipo:"successo",testo:`Planimetria in scala: larghezza ${Gn(F.planimetria.larghezza*ct)} m.`})}}});return At.current=V,()=>{V.distruggi(),At.current=null}},[j,rt]);const Pt=Tt.useRef(!1);Tt.useEffect(()=>{var V,Z;(V=At.current)==null||V.aggiorna(r,n),Pt.current&&(Pt.current=!1,(Z=At.current)==null||Z.inquadra(),m(st=>st+1))},[r,n]),Tt.useEffect(()=>{var V;return(V=At.current)==null?void 0:V.seleziona(u)},[u]);const bt=M!=="sposta",Yt=!bt&&!_&&d!=="3d",ee=Yt&&d==="affiancate";Tt.useEffect(()=>{var V;return(V=At.current)==null?void 0:V.impostaVista(bt?"pianta":"3d")},[bt]),Tt.useEffect(()=>{const V=requestAnimationFrame(()=>{var Z;return(Z=At.current)==null?void 0:Z.inquadra()});return()=>cancelAnimationFrame(V)},[ee]),Tt.useEffect(()=>{var V;return(V=At.current)==null?void 0:V.impostaModo(M)},[M]),Tt.useEffect(()=>{var V;return(V=At.current)==null?void 0:V.impostaAggancio(C)},[C]),Tt.useEffect(()=>{var V;return(V=At.current)==null?void 0:V.impostaNumeri(E)},[E]),Tt.useEffect(()=>{var V;return(V=At.current)==null?void 0:V.marcatori(U)},[U]),Tt.useEffect(()=>{if((G==null?void 0:G.tipo)!=="successo")return;const V=setTimeout(()=>$(null),5e3);return()=>clearTimeout(V)},[G]),Tt.useEffect(()=>{if(!c)return;const V=Z=>Z.preventDefault();return window.addEventListener("beforeunload",V),()=>window.removeEventListener("beforeunload",V)},[c]);const L=r.oggetti.find(V=>V.id===u)??null;function ht(V){var wt,gt;const Z=ve(V),[st,Et]=((wt=At.current)==null?void 0:wt.centro())??[0,0],[F,ut]=rc(r.oggetti,{tipo:V,lunghezza:(gt=Z.lunghezza)==null?void 0:gt.iniziale},st,Et),mt={id:uo(),tipo:V,x:F,z:ut,rot:0};Z.sedie&&(mt.sedie=Z.sedie.iniziali),Z.lunghezza&&(mt.lunghezza=Z.lunghezza.iniziale),j(ct=>({...ct,oggetti:[...ct.oggetti,mt]})),f(mt.id),window.matchMedia("(max-width: 767px)").matches&&B(!1)}function lt(){if(!L)return;const[V,Z]=rc(r.oggetti,L,L.x,L.z),st={...L,id:uo(),x:V,z:Z};j(Et=>({...Et,oggetti:[...Et.oggetti,st]})),f(st.id)}const at=Tt.useCallback(()=>{u&&(j(V=>({...V,oggetti:V.oggetti.filter(Z=>Z.id!==u)})),f(null))},[j,u]),ot=Tt.useCallback(V=>{const Z=It.current.allestimento.oggetti.find(st=>st.id===u);Z&&rt(Z.id,{rot:((Z.rot+V)%360+360)%360})},[rt,u]);Tt.useEffect(()=>{const V=Z=>{Z.target.closest("input, select, textarea")||((Z.ctrlKey||Z.metaKey)&&Z.key.toLowerCase()==="z"?(Z.preventDefault(),St()):Z.key==="Delete"||Z.key==="Backspace"?at():Z.key.toLowerCase()==="r"?ot(Z.shiftKey?-15:15):Z.key==="Escape"&&(f(null),v("sposta"),H([])))};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[St,at,ot]);const Mt=r.ospiti??t,pt=Tt.useMemo(()=>Lv(r,Mt),[r,Mt]),yt=Tt.useMemo(()=>new Set(pt.filter(V=>V.livello==="errore").flatMap(V=>V.ids)),[pt]),jt=Tt.useCallback((V,Z,st)=>rt(V,{x:Z,z:st}),[rt]);function Gt(V){try{const Z=Dv(r,V,uo);if(!Z.tavoli&&Z.mancano)return $({tipo:"errore",testo:"Nessun tavolo ci sta: libera spazio, scegli un tavolo più piccolo o un passaggio più stretto."});j(Et=>({...Et,ospiti:V.ospiti,oggetti:Z.oggetti})),f(null),d==="3d"&&g("pianta");const st=`${Math.round(Z.passaggio*100)} cm di passaggio`;$(Z.mancano?{tipo:"errore",testo:`In questa sala ci stanno ${Z.seduti} ospiti: ne restano fuori ${Z.mancano}. Prova più posti per tavolo o un passaggio più stretto.`}:{tipo:"successo",testo:`${Z.seduti} ospiti seduti in ${Z.oggetti.filter(hn).length} tavoli, almeno ${st}.`})}catch(Z){$({tipo:"errore",testo:Ts(Z)})}}function P(){const V=r.oggetti.filter(st=>hn(st)&&st.tipo!=="sposi").sort((st,Et)=>Math.round(st.z-Et.z)||st.x-Et.x),Z=new Map(V.map((st,Et)=>[st.id,Et+1]));j(st=>({...st,oggetti:st.oggetti.map(Et=>Z.has(Et.id)?{...Et,numero:Z.get(Et.id)}:Et)})),$({tipo:"successo",testo:`${V.length} tavoli rinumerati.`})}function T(V){r.oggetti.length&&!confirm(`Caricare “${V.nome}”? Pareti e arredi attuali vengono sostituiti (puoi sempre annullare).`)||(j(()=>V.crea()),Pt.current=!0,f(null),v("sposta"),$({tipo:"successo",testo:`${V.nome}: trascina, ruota o elimina gli arredi per adattarlo alla tua location.`}),window.matchMedia("(max-width: 767px)").matches&&B(!1))}async function X(){q(!0),$(null);const{error:V}=await Vs.from("sopralluoghi").update({allestimento:r}).eq("id",i.id);if(q(!1),V)return $({tipo:"errore",testo:Ts(V)});h(!1),$({tipo:"successo",testo:"Allestimento salvato."})}async function Q(){const V=At.current;if(!V||!xt.current)return;f(null);const{clientWidth:Z,clientHeight:st}=xt.current;await nt([V.scattoCorrente()],Math.round(Math.max(1600,Z*2)),Z/st)}function dt(){f(null),v("sposta");const V=Tv(r);y("giorno"),I({fase:"scelta",scatti:V,scelti:V.map(()=>!0),qualita:window.matchMedia("(max-width: 767px)").matches?1280:1920,foto:[],aperta:null,salvataggio:!1})}async function nt(V,Z,st){const Et=At.current;if(!(!Et||!V.length)){I(F=>({...F??{scelti:[],qualita:Z,aperta:null,salvataggio:!1},fase:"in_corso",scatti:V,foto:[]})),await new Promise(F=>requestAnimationFrame(()=>setTimeout(F,0)));try{await Et.rendering(V,Z,(F,ut)=>{const mt={titolo:V[F-1].titolo,blob:ut,url:URL.createObjectURL(ut)};I(wt=>wt&&{...wt,foto:[...wt.foto,mt]})},st,p),I(F=>F&&{...F,fase:"pronta"})}catch(F){I(ut=>ut&&{...ut,fase:"pronta"}),$({tipo:"errore",testo:`Rendering interrotto: ${Ts(F)}`})}}}function Ut(){O==null||O.foto.forEach(V=>URL.revokeObjectURL(V.url)),I(null)}async function vt(){if(O!=null&&O.foto.length){I({...O,salvataggio:!0});try{const V=new Date().toISOString().slice(0,16).replace(/[:T]/g,"-");for(const[Z,st]of O.foto.entries()){const Et=await uf("sopralluoghi",i.id,new File([st.blob],`render-${V}-${Z+1}.jpg`,{type:"image/jpeg"}),15728640),{error:F}=await Vs.from("sopralluogo_file").insert({sopralluogo_id:i.id,file_path:Et,tipo:"foto",didascalia:`Render · ${st.titolo}`});if(F)throw F}$({tipo:"successo",testo:`${O.foto.length===1?"Render salvato":`${O.foto.length} render salvati`} tra le foto del sopralluogo.`}),Ut(),await s()}catch(V){I(Z=>Z&&{...Z,salvataggio:!1}),$({tipo:"errore",testo:Ts(V)})}}}async function zt(){if(!(O!=null&&O.foto.length))return;const V=[Dt.coperti?`${Dt.coperti} coperti · ${Dt.tavoli} tavoli`:"",Dt.cerimonia?`${Dt.cerimonia} posti in platea o cerimonia`:"",Dt.area?`Superficie sala ${Math.round(Dt.area)} m²`:"",...Dt.righe.slice(0,14).map(({voce:Z,quantita:st})=>`${st} × ${Z.nome}`)].filter(Boolean);await i_(i.titolo,i.data,V,O.foto)}const Dt=Tt.useMemo(()=>Bh(r),[r]),ft=L?ve(L.tipo):null,Ct=L&&(ft!=null&&ft.sedie)?L.tipo==="imperiale"?mo(L.lunghezza??4.8):ft.sedie.max:0;return w.jsxs("div",{className:`fixed inset-0 z-40 flex flex-col md:flex-row ${_?"bg-[#0d0d0f]":"bg-slate-100"}`,children:[w.jsxs("div",{className:"relative min-h-0 flex-1",children:[w.jsx("div",{ref:xt,className:`absolute inset-y-0 right-0 ${ee?"left-0 md:left-1/2":"left-0"}`}),Yt&&w.jsx("div",{className:`absolute inset-y-0 left-0 ${ee?"right-0 border-slate-300 md:right-1/2 md:border-r":"right-0"}`,children:w.jsx(Fv,{allestimento:r,selezionato:u,problemi:yt,aggancio:C,numeri:E,urlPlanimetria:r.planimetria?n.get(r.planimetria.file_path):void 0,inquadra:x,onSeleziona:f,onSposta:jt})}),_&&w.jsx(iM,{allestimento:r,titolo:i.titolo,scena:At.current,numeri:E,onNumeri:D,onEsci:()=>S(!1)}),!_&&w.jsxs(w.Fragment,{children:[w.jsxs("div",{className:"pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 max-sm:flex-wrap",children:[w.jsxs("div",{className:"pointer-events-auto flex min-w-0 items-center gap-2 max-sm:w-full rounded-2xl bg-white/90 px-3 py-2 shadow-sm ring-1 ring-slate-200 backdrop-blur",children:[w.jsx(of,{to:`/sopralluoghi/${i.id}`,onClick:V=>{c&&!confirm("Uscire senza salvare le modifiche?")&&V.preventDefault()},className:"text-sm text-slate-500 hover:text-slate-800","aria-label":"Torna al sopralluogo",children:"←"}),w.jsxs("div",{className:"min-w-0",children:[w.jsx("p",{className:"truncate text-sm font-semibold",children:i.titolo}),w.jsxs("p",{className:"truncate text-xs text-slate-500",children:[Dt.coperti?`${Dt.coperti} coperti`:"Allestimento"," · ",ca(i.data)]})]})]}),w.jsxs("div",{className:"pointer-events-auto ml-auto flex gap-2",children:[w.jsx("span",{className:"hidden sm:block",children:w.jsx(es,{onClick:St,disabled:!o.length,etichetta:"Annulla (Ctrl+Z)",children:"↶"})}),w.jsxs(Ie,{variante:"secondario",className:"min-h-10 px-3 text-sm shadow-sm","aria-label":"Presenta al cliente",title:"Presenta al cliente: viste pronte, tour e livelli",disabled:!r.oggetti.length,onClick:()=>{f(null),v("sposta"),g("3d"),S(!0)},children:["▶",w.jsx("span",{className:"hidden sm:inline",children:" Presenta"})]}),w.jsxs(Ie,{variante:"secondario",className:"min-h-10 px-3 text-sm shadow-sm","aria-label":"Rendering finale",title:"Rendering finale",onClick:dt,disabled:!r.oggetti.length&&!r.pareti.punti.length,children:[w.jsx(ic,{nome:"scintille",className:"h-4 w-4"}),w.jsx("span",{className:"hidden sm:inline",children:" Rendering"})]}),w.jsx(Ie,{className:"min-h-10 px-3 text-sm shadow-sm",caricamento:et,disabled:!c,onClick:()=>void X(),children:c?"Salva":"Salvato"})]})]}),w.jsxs("div",{className:"absolute top-[72px] left-3 flex flex-col items-start gap-2 sm:top-20",children:[w.jsx("div",{className:"flex overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200",children:sM.map(V=>w.jsx("button",{"aria-pressed":d===V.valore,onClick:()=>{g(V.valore),v("sposta")},className:`min-h-10 px-3 text-sm font-medium ${V.valore==="affiancate"?"hidden md:block":""} ${d===V.valore?"bg-slate-900 text-white":"text-slate-700"}`,children:V.etichetta},V.valore))}),w.jsx("span",{className:"contents sm:hidden",children:w.jsx(es,{onClick:St,disabled:!o.length,etichetta:"Annulla l'ultima modifica",children:"↶"})}),w.jsx(es,{onClick:()=>{var V;(V=At.current)==null||V.inquadra(),m(Z=>Z+1)},etichetta:"Inquadra la sala",children:"⤢"}),w.jsx(es,{onClick:()=>b(V=>!V),attivo:C,etichetta:"Griglia e aggancio a 25 cm",children:"#"}),w.jsx(es,{onClick:()=>D(V=>!V),attivo:E,etichetta:"Numeri dei tavoli",children:"T1"}),(!Yt||ee)&&w.jsx(es,{onClick:()=>void Q(),etichetta:"Render realistico della vista 3D",children:w.jsx(ic,{nome:"fotocamera",className:"h-5 w-5"})})]}),w.jsx("div",{className:"pointer-events-none absolute top-32 right-3 left-16 flex sm:top-20 sm:left-36 justify-center",children:w.jsxs("div",{className:"pointer-events-auto w-full max-w-sm space-y-2",children:[M==="pareti"&&w.jsxs(Xr,{tipo:"info",children:["Tocca il pavimento per aggiungere gli angoli della sala. Tocca il punto verde per chiuderla."," ",w.jsx("button",{className:"font-semibold underline",onClick:()=>v("sposta"),children:"Fine"})]}),M==="calibra"&&w.jsxs(Xr,{tipo:"info",children:[U.length?"Ora tocca il secondo punto.":"Tocca due punti della planimetria di cui conosci la distanza (es. i due lati di una parete)."," ",w.jsx("button",{className:"font-semibold underline",onClick:()=>{v("sposta"),H([])},children:"Annulla"})]}),G&&w.jsx("div",{onClick:()=>$(null),children:w.jsx(Xr,{tipo:G.tipo,children:G.testo})})]})}),L&&ft&&w.jsxs("div",{className:"absolute inset-x-3 bottom-3 mx-auto max-w-xl rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-slate-200 backdrop-blur",children:[w.jsxs("div",{className:"mb-2 flex items-center justify-between gap-2",children:[w.jsxs("p",{className:"truncate text-sm font-semibold",children:[ft.nome,ft.sedie&&w.jsxs("span",{className:"font-normal text-slate-500",children:[" · ",us(L)," posti"]})]}),w.jsx("button",{className:"text-sm text-slate-500",onClick:()=>f(null),"aria-label":"Deseleziona",children:"✕"})]}),w.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[w.jsx(ns,{onClick:()=>ot(-15),etichetta:"Ruota a sinistra",children:"⟲ 15°"}),w.jsx(ns,{onClick:()=>ot(15),etichetta:"Ruota a destra",children:"⟳ 15°"}),w.jsx(ns,{onClick:()=>ot(90),etichetta:"Ruota di 90°",children:"90°"}),ft.sedie&&w.jsx(Fh,{etichetta:"Sedie",valore:L.sedie??ft.sedie.iniziali,min:0,max:Ct,onChange:V=>rt(L.id,{sedie:V})}),ft.categoria==="Tavoli"&&ft.sedie&&L.tipo!=="sposi"&&w.jsxs("label",{className:"flex items-center gap-1 text-xs text-slate-600",children:["N°",w.jsx("input",{inputMode:"numeric",className:"h-9 w-14 rounded-lg border border-slate-300 px-2 text-sm",placeholder:"auto",defaultValue:L.numero??"","aria-label":"Numero del tavolo come sulla planimetria",onBlur:V=>{const Z=Number(V.target.value),st=V.target.value.trim()&&Number.isInteger(Z)&&Z>0&&Z<1e3?Z:void 0;st!==L.numero&&rt(L.id,{numero:st})}},L.id)]}),ft.lunghezza&&w.jsx(Fh,{etichetta:"Lungh.",valore:L.lunghezza??ft.lunghezza.iniziale,min:ft.lunghezza.min,max:ft.lunghezza.max,passo:L.tipo==="imperiale"?.6:.5,unita:" m",onChange:V=>{const Z={lunghezza:Gn(V)};L.tipo==="imperiale"&&(Z.sedie=Math.min(mo(V),Math.max(0,(L.sedie??0)+Math.round((V-(L.lunghezza??V))/.6)*2))),rt(L.id,Z)}}),w.jsxs("div",{className:"ml-auto flex gap-2",children:[w.jsx(ns,{onClick:()=>rt(L.id,{bloccato:!L.bloccato}),etichetta:L.bloccato?"Sblocca":"Blocca",children:L.bloccato?"Sblocca":"Blocca"}),w.jsx(ns,{onClick:lt,etichetta:"Duplica",children:"Duplica"}),w.jsx(ns,{onClick:at,etichetta:"Elimina",pericolo:!0,children:"Elimina"})]})]})]})]})]}),w.jsxs("aside",{className:`${_?"hidden":"flex"} flex-col border-slate-200 bg-white md:h-full md:w-80 md:border-l ${k?"max-h-[45vh] md:max-h-none":""} border-t md:border-t-0`,children:[w.jsxs("div",{className:"flex items-center border-b border-slate-200",children:[["tavoli","arredi","modelli","stanza","riepilogo"].map(V=>w.jsx("button",{onClick:()=>{z(V),B(!0)},className:`min-h-11 flex-1 text-sm font-medium capitalize ${R===V&&k?"border-b-2 border-slate-900 text-slate-900":"text-slate-500"}`,children:V==="riepilogo"?"Totale":V==="stanza"?"Sala":V},V)),w.jsx("button",{className:"min-h-11 px-3 text-slate-500 md:hidden",onClick:()=>B(V=>!V),"aria-label":k?"Chiudi pannello":"Apri pannello",children:k?"▾":"▴"})]}),k&&w.jsxs("div",{className:"min-h-0 flex-1 overflow-y-auto p-3",children:[R==="tavoli"&&w.jsx(Uv,{allestimento:r,ospiti:Mt,daPreventivo:r.ospiti===void 0,controlli:pt,onOspiti:V=>j(Z=>({...Z,ospiti:V})),onDisponi:Gt,onSeleziona:V=>{f(V),d==="3d"&&g("pianta")},onRinumera:P,onStile:V=>j(Z=>({...Z,stile:{...Z.stile,...V}})),onPdf:async V=>{try{await e_(r,{titolo:i.titolo,data:i.data,ospiti:Mt,formato:V})}catch(Z){$({tipo:"errore",testo:`PDF non creato: ${Ts(Z)}`})}}}),R==="arredi"&&w.jsx(fM,{onAggiungi:ht,vuoto:!r.oggetti.length,onModelli:()=>z("modelli")}),R==="modelli"&&w.jsx(uM,{onScegli:T}),R==="stanza"&&w.jsx(dM,{allestimento:r,file:e,url:n,misure:i.misure,modo:M,modifica:j,onDisegna:()=>{j(V=>({...V,pareti:{...V.pareti,punti:[],chiusa:!1},foto_pareti:{}})),v("pareti"),f(null)},onContinua:()=>v("pareti"),onCalibra:()=>{v("calibra"),H([]),f(null)}}),R==="riepilogo"&&w.jsx(pM,{r:Dt})]})]}),O&&w.jsx(hM,{galleria:O,titolo:i.titolo,atmosfera:p,onAtmosfera:y,onCambia:I,onAvvia:()=>void nt(O.scatti.filter((V,Z)=>O.scelti[Z]),O.qualita),onPdf:()=>void zt(),onSalva:()=>void vt(),onChiudi:Ut})]})}const lM=[{valore:1280,etichetta:"Standard · 1280×720",nota:"veloce, adatta al telefono"},{valore:1920,etichetta:"Alta · Full HD",nota:"per presentazioni e PDF"},{valore:2560,etichetta:"Massima · 2560×1440",nota:"più lenta"}],cM=[{valore:"giorno",etichetta:"Giorno"},{valore:"tramonto",etichetta:"Tramonto"},{valore:"sera",etichetta:"Sera"}];function hM({galleria:i,titolo:t,atmosfera:e,onAtmosfera:n,onCambia:s,onAvvia:r,onPdf:a,onSalva:o,onChiudi:l}){var u;const c=i.scelti.filter(Boolean).length,h=i.aperta!==null?i.foto[i.aperta]:null;return w.jsxs("div",{ref:lf,className:"fixed inset-0 z-50 flex flex-col bg-slate-950 text-white",role:"dialog","aria-modal":"true","aria-label":"Rendering finale",children:[w.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-white/10 p-3",children:[w.jsxs("div",{className:"min-w-0",children:[w.jsxs("p",{className:"truncate font-semibold",children:["Rendering finale · ",t]}),w.jsxs("p",{className:"text-xs text-slate-400",children:[i.fase==="scelta"&&`${c} inquadrature scelte`,i.fase==="in_corso"&&`Scatto ${Math.min(i.foto.length+1,i.scatti.length)} di ${i.scatti.length}: ${((u=i.scatti[i.foto.length])==null?void 0:u.titolo)??""}…`,i.fase==="pronta"&&`${i.foto.length} immagini pronte`]})]}),w.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.fase==="scelta"&&w.jsx(Ie,{variante:"secondario",className:"min-h-10 text-sm",disabled:!c,onClick:r,children:"Avvia rendering"}),i.fase==="pronta"&&i.foto.length>0&&w.jsxs(w.Fragment,{children:[w.jsx(Ie,{variante:"secondario",className:"min-h-10 text-sm",onClick:a,children:"Scarica PDF"}),w.jsx(Ie,{variante:"secondario",className:"min-h-10 text-sm",caricamento:i.salvataggio,onClick:o,children:"Salva nel sopralluogo"})]}),w.jsx(Ie,{variante:"fantasma",className:"min-h-10 text-sm text-white hover:bg-white/10",disabled:i.fase==="in_corso",onClick:l,children:"Chiudi"})]})]}),i.fase==="in_corso"&&w.jsx("div",{className:"h-1 bg-white/10",children:w.jsx("div",{className:"h-1 bg-brand-500 transition-all",style:{width:`${i.foto.length/i.scatti.length*100}%`}})}),w.jsx("div",{className:"min-h-0 flex-1 overflow-y-auto p-3",children:i.fase==="scelta"?w.jsxs("div",{className:"mx-auto max-w-xl space-y-4",children:[w.jsx("p",{className:"text-sm text-slate-300",children:"Le inquadrature sono calcolate dalla tua sala: vista d’insieme, pianta, viste ad altezza d’occhio dall’ingresso e per ogni zona. Il rendering aggiunge soffitto con luci calde, riflessi, ombre morbide e cielo. Qui sotto scegli anche l’ora del giorno."}),w.jsx("ul",{className:"divide-y divide-white/10 rounded-xl ring-1 ring-white/10",children:i.scatti.map((f,d)=>w.jsx("li",{children:w.jsxs("label",{className:"flex min-h-11 items-center gap-3 px-3",children:[w.jsx("input",{type:"checkbox",className:"h-5 w-5",checked:i.scelti[d],onChange:g=>s({...i,scelti:i.scelti.map((x,m)=>m===d?g.target.checked:x)})}),w.jsx("span",{className:"text-sm",children:f.titolo}),w.jsx("span",{className:"ml-auto text-xs text-slate-400",children:f.casaDiBambola||f.posizione[1]>4?"dall’alto":"altezza occhi"})]})},d))}),w.jsxs("fieldset",{children:[w.jsx("legend",{className:"mb-2 text-sm font-medium",children:"Luce"}),w.jsx("div",{className:"grid grid-cols-3 gap-2",children:cM.map(f=>w.jsxs("label",{className:`flex min-h-11 cursor-pointer items-center justify-center rounded-xl text-sm font-medium has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white ${e===f.valore?"bg-white text-slate-900":"bg-white/10"}`,children:[w.jsx("input",{type:"radio",name:"luce",className:"sr-only",checked:e===f.valore,onChange:()=>n(f.valore)}),f.etichetta]},f.valore))})]}),w.jsxs("fieldset",{className:"space-y-2",children:[w.jsx("legend",{className:"mb-1 text-sm font-medium",children:"Qualità"}),lM.map(f=>w.jsxs("label",{className:"flex items-center gap-3 text-sm",children:[w.jsx("input",{type:"radio",name:"qualita",className:"h-4 w-4",checked:i.qualita===f.valore,onChange:()=>s({...i,qualita:f.valore})}),f.etichetta," ",w.jsx("span",{className:"text-xs text-slate-400",children:f.nota})]},f.valore))]})]}):w.jsxs("ul",{className:"grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",children:[i.foto.map((f,d)=>w.jsx("li",{ref:cf,children:w.jsxs("button",{className:"block w-full overflow-hidden rounded-xl bg-black text-left ring-1 ring-white/10",onClick:()=>s({...i,aperta:d}),children:[w.jsx("img",{src:f.url,alt:f.titolo,className:"aspect-video w-full object-cover"}),w.jsx("span",{className:"block px-3 py-2 text-sm",children:f.titolo})]})},d)),i.fase==="in_corso"&&i.scatti.slice(i.foto.length).map((f,d)=>w.jsx("li",{className:"flex aspect-video items-center justify-center rounded-xl text-sm text-slate-500 ring-1 ring-white/10",children:d===0?"In corso…":f.titolo},`attesa-${d}`))]})}),h&&i.aperta!==null&&w.jsxs("div",{className:"fixed inset-0 z-50 flex flex-col bg-black p-3",role:"dialog","aria-modal":"true","aria-label":h.titolo,children:[w.jsxs("div",{className:"mb-2 flex items-center justify-between gap-2",children:[w.jsxs("p",{className:"truncate text-sm font-medium",children:[h.titolo," · ",i.aperta+1,"/",i.foto.length]}),w.jsxs("div",{className:"flex gap-2",children:[w.jsx("a",{href:h.url,download:`${t} - ${h.titolo}.jpg`,className:"inline-flex min-h-10 items-center rounded-xl bg-white px-3 text-sm font-medium text-slate-900",children:"Scarica"}),w.jsx(Ie,{variante:"fantasma",className:"min-h-10 text-sm text-white hover:bg-white/10",onClick:()=>s({...i,aperta:null}),children:"Chiudi"})]})]}),w.jsxs("div",{className:"relative flex min-h-0 flex-1 items-center justify-center",children:[w.jsx("img",{ref:hf,src:h.url,alt:h.titolo,className:"max-h-full max-w-full object-contain"},i.aperta),i.aperta>0&&w.jsx("button",{className:"absolute left-1 h-12 w-12 rounded-full bg-white/15 text-2xl",onClick:()=>s({...i,aperta:i.aperta-1}),"aria-label":"Precedente",children:"‹"}),i.aperta<i.foto.length-1&&w.jsx("button",{className:"absolute right-1 h-12 w-12 rounded-full bg-white/15 text-2xl",onClick:()=>s({...i,aperta:i.aperta+1}),"aria-label":"Successiva",children:"›"})]})]})]})}function uM({onScegli:i}){return w.jsxs("div",{className:"space-y-2",children:[w.jsx("p",{className:"text-xs text-slate-500",children:"Location complete già allestite: caricane una e adattala trascinando, ruotando o eliminando gli arredi."}),["Feste private","Eventi aziendali"].map(t=>w.jsxs("section",{className:"space-y-2 pt-1",children:[w.jsx("h3",{className:"text-xs font-medium text-slate-500",children:t}),Kv.filter(e=>e.gruppo===t).map(e=>w.jsxs("button",{onClick:()=>i(e),className:"block w-full rounded-xl p-3 text-left ring-1 ring-slate-200 hover:bg-slate-50 active:bg-slate-100",children:[w.jsx("span",{className:"block text-sm font-semibold",children:e.nome}),w.jsx("span",{className:"mt-0.5 block text-xs leading-snug text-slate-500",children:e.descrizione})]},e.chiave))]},t))]})}function fM({onAggiungi:i,vuoto:t,onModelli:e}){return w.jsxs("div",{className:"space-y-4",children:[w.jsx("p",{className:"text-xs text-slate-500",children:"Tocca un arredo per aggiungerlo al centro della vista, poi trascinalo nella sala."}),t&&w.jsxs("button",{onClick:e,className:"block w-full rounded-xl bg-slate-900 p-3 text-left text-white",children:[w.jsx("span",{className:"block text-sm font-semibold",children:"Parti da una location completa →"}),w.jsx("span",{className:"block text-xs text-slate-300",children:"Matrimonio, compleanno, anniversario, convention, aperitivo, cena di gala"})]}),rM.map(n=>w.jsxs("section",{children:[w.jsx("h3",{className:"mb-1.5 text-xs font-medium text-slate-500",children:n}),w.jsx("div",{className:"grid grid-cols-2 gap-2",children:pf.filter(s=>s.categoria===n).map(s=>w.jsxs("button",{onClick:()=>i(s.tipo),className:"rounded-xl p-2 text-left ring-1 ring-slate-200 hover:bg-slate-50 active:bg-slate-100",children:[w.jsx("span",{className:"block text-sm leading-tight font-medium",children:s.nome}),w.jsx("span",{className:"block text-[11px] leading-tight text-slate-500",children:s.dettaglio})]},s.tipo))})]},n))]})}function dM({allestimento:i,file:t,url:e,misure:n,modo:s,modifica:r,onDisegna:a,onContinua:o,onCalibra:l}){var M,v,C;const c=i.pareti.punti.map(b=>b[0]),h=i.pareti.punti.map(b=>b[1]),[u,f]=Tt.useState(String(c.length?Gn(Math.max(...c)-Math.min(...c)):mf(n).pareti.punti[1][0]*2)),[d,g]=Tt.useState(String(h.length?Gn(Math.max(...h)-Math.min(...h)):10)),x=ci(i.pareti),m=[...t].sort((b,E)=>(b.tipo==="planimetria"?0:1)-(E.tipo==="planimetria"?0:1)),p=t.filter(b=>b.tipo==="foto"),y=b=>Number(b.replace(",","."));return w.jsxs("div",{className:"space-y-5",children:[w.jsxs("section",{className:"space-y-2",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Pareti"}),w.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[w.jsx(Jr,{etichetta:"Larghezza m",children:w.jsx(as,{inputMode:"decimal",className:"min-h-10",value:u,onChange:b=>f(b.target.value)})}),w.jsx(Jr,{etichetta:"Profondità m",children:w.jsx(as,{inputMode:"decimal",className:"min-h-10",value:d,onChange:b=>g(b.target.value)})}),w.jsx(Jr,{etichetta:"Altezza m",children:w.jsx(as,{inputMode:"decimal",className:"min-h-10",defaultValue:i.pareti.altezza,onBlur:b=>{const E=y(b.target.value);E>=2&&E<=20&&E!==i.pareti.altezza&&r(D=>({...D,pareti:{...D.pareti,altezza:E}}))}})})]}),w.jsxs(Ie,{variante:"secondario",className:"min-h-10 w-full text-sm",onClick:()=>{const b=y(u),E=y(d);if(!(b>=1&&b<=200&&E>=1&&E<=200))return alert("Inserisci larghezza e profondità tra 1 e 200 m");r(D=>({...D,pareti:{...D.pareti,punti:hi(b,E),chiusa:!0},foto_pareti:{}}))},children:["Sala rettangolare ",u,"×",d," m"]}),w.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[w.jsx(Ie,{variante:"secondario",className:"min-h-10 text-sm",onClick:a,children:"Disegna a mano"}),!i.pareti.chiusa&&i.pareti.punti.length>0&&s!=="pareti"?w.jsx(Ie,{variante:"secondario",className:"min-h-10 text-sm",onClick:o,children:"Continua"}):w.jsx(Ie,{variante:"secondario",className:"min-h-10 text-sm",disabled:!i.pareti.punti.length,onClick:()=>r(b=>({...b,pareti:{...b.pareti,punti:b.pareti.chiusa?b.pareti.punti:b.pareti.punti.slice(0,-1),chiusa:!1}})),children:i.pareti.chiusa?"Apri un lato":"Togli ultimo punto"})]}),w.jsx("p",{className:"text-xs text-slate-500",children:"Per sale non rettangolari usa “Disegna a mano” sopra la planimetria: gli angoli si agganciano ogni 10 cm e alle linee dritte."})]}),w.jsxs("section",{className:"space-y-2",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Pavimento"}),w.jsx(kn,{className:"min-h-10",value:i.pavimento,onChange:b=>r(E=>({...E,pavimento:b.target.value})),children:gf.map(b=>w.jsx("option",{value:b.valore,children:b.etichetta},b.valore))})]}),w.jsxs("section",{className:"space-y-2",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Tovaglie e sedie"}),w.jsx(zh,{etichetta:"Tovaglie",voci:Xs,valore:((M=i.stile)==null?void 0:M.tovaglia)??"bianco",onChange:b=>r(E=>({...E,stile:{...E.stile,tovaglia:b}}))}),w.jsx(zh,{etichetta:"Sedie",voci:Ys,valore:((v=i.stile)==null?void 0:v.sedie)??"naturale",onChange:b=>r(E=>({...E,stile:{...E.stile,sedie:b}}))})]}),w.jsxs("section",{className:"space-y-2",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Planimetria sul pavimento"}),t.length===0?w.jsx("p",{className:"text-xs text-slate-500",children:"Carica la planimetria o una foto dall’alto nella scheda del sopralluogo."}):w.jsxs(w.Fragment,{children:[w.jsxs(kn,{className:"min-h-10",value:((C=i.planimetria)==null?void 0:C.file_path)??"",onChange:b=>{const E=b.target.value;r(D=>{var _,S,R,z;return{...D,planimetria:E?{file_path:E,larghezza:((_=D.planimetria)==null?void 0:_.larghezza)??20,x:((S=D.planimetria)==null?void 0:S.x)??0,z:((R=D.planimetria)==null?void 0:R.z)??0,opacita:((z=D.planimetria)==null?void 0:z.opacita)??.7}:null}})},children:[w.jsx("option",{value:"",children:"Nessuna"}),m.map((b,E)=>w.jsxs("option",{value:b.file_path,children:[b.tipo==="planimetria"?"Planimetria":"Foto"," ",E+1," · ",ca(b.created_at.slice(0,10))]},b.id))]}),i.planimetria&&w.jsxs(w.Fragment,{children:[w.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[w.jsx(fo,{etichetta:"Larghezza m",valore:i.planimetria.larghezza,min:1,onChange:b=>r(E=>E.planimetria?{...E,planimetria:{...E.planimetria,larghezza:b}}:E)}),w.jsx(fo,{etichetta:"Sposta X",valore:i.planimetria.x,onChange:b=>r(E=>E.planimetria?{...E,planimetria:{...E.planimetria,x:b}}:E)}),w.jsx(fo,{etichetta:"Sposta Z",valore:i.planimetria.z,onChange:b=>r(E=>E.planimetria?{...E,planimetria:{...E.planimetria,z:b}}:E)})]}),w.jsxs("label",{className:"block text-xs text-slate-600",children:["Trasparenza",w.jsx("input",{type:"range",min:.2,max:1,step:.05,value:i.planimetria.opacita,onChange:b=>r(E=>E.planimetria?{...E,planimetria:{...E.planimetria,opacita:Number(b.target.value)}}:E),className:"block w-full"})]}),w.jsx(Ie,{variante:"secondario",className:"min-h-10 w-full text-sm",onClick:l,children:"Metti in scala con due punti"})]})]})]}),w.jsxs("section",{className:"space-y-2",children:[w.jsx("h3",{className:"text-sm font-semibold",children:"Foto sulle pareti"}),p.length===0?w.jsx("p",{className:"text-xs text-slate-500",children:"Scatta una foto frontale di ogni parete durante il sopralluogo: qui la applichi al lato interno della parete corrispondente."}):x.length===0?w.jsx("p",{className:"text-xs text-slate-500",children:"Prima crea le pareti."}):w.jsx("ul",{className:"space-y-2",children:x.map((b,E)=>{const D=i.foto_pareti[String(E)]??"";return w.jsxs("li",{className:"flex items-center gap-2",children:[w.jsx("span",{className:"relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200",children:D&&e.get(D)&&w.jsx("img",{src:e.get(D),alt:"",className:"h-full w-full object-cover"})}),w.jsxs(kn,{className:"min-h-10 text-sm","aria-label":`Foto della parete ${E+1}`,value:D,onChange:_=>{const S=_.target.value;r(R=>{const z={...R.foto_pareti};return S?z[String(E)]=S:delete z[String(E)],{...R,foto_pareti:z}})},children:[w.jsxs("option",{value:"",children:["Parete ",E+1," · ",xf(b).toFixed(1)," m · intonaco"]}),p.map((_,S)=>w.jsxs("option",{value:_.file_path,children:["Parete ",E+1," · foto ",S+1,_.didascalia?` (${_.didascalia})`:""]},_.id))]})]},E)})})]})]})}function pM({r:i}){return w.jsxs("div",{className:"space-y-4",children:[w.jsxs("div",{className:"grid grid-cols-3 gap-2 text-center",children:[w.jsx(po,{valore:i.coperti,etichetta:"coperti"}),w.jsx(po,{valore:i.tavoli,etichetta:"tavoli"}),w.jsx(po,{valore:i.area?`${Math.round(i.area)} m²`:"—",etichetta:"superficie"})]}),i.area>0&&i.coperti>0&&w.jsxs("p",{className:"text-sm text-slate-600",children:[(i.area/i.coperti).toFixed(2)," m² per ospite seduto",i.area/i.coperti<1.2&&w.jsx("span",{className:"text-amber-700",children:" · sala affollata (per una cena servita si consigliano 1,4–1,8 m²)"})]}),i.righe.length===0?w.jsx("p",{className:"text-sm text-slate-500",children:"Nessun arredo: aggiungili dalla scheda Arredi."}):w.jsx("table",{className:"w-full text-sm",children:w.jsxs("tbody",{children:[i.righe.map(({voce:t,quantita:e})=>w.jsxs("tr",{className:"border-b border-slate-100",children:[w.jsx("td",{className:"py-1.5",children:t.nome}),w.jsx("td",{className:"py-1.5 text-right font-medium tabular-nums",children:e})]},t.tipo)),i.appoggio>0&&w.jsxs("tr",{className:"border-b border-slate-100",children:[w.jsx("td",{className:"py-1.5",children:"Posti lounge e sgabelli"}),w.jsx("td",{className:"py-1.5 text-right font-medium tabular-nums",children:i.appoggio})]}),i.cerimonia>0&&w.jsxs("tr",{className:"border-b border-slate-100",children:[w.jsx("td",{className:"py-1.5",children:"Posti in platea o cerimonia"}),w.jsx("td",{className:"py-1.5 text-right font-medium tabular-nums",children:i.cerimonia})]}),i.sedie>0&&w.jsxs("tr",{children:[w.jsx("td",{className:"py-1.5",children:"Sedie totali"}),w.jsx("td",{className:"py-1.5 text-right font-medium tabular-nums",children:i.sedie})]})]})})]})}function zh({etichetta:i,voci:t,valore:e,onChange:n}){var s;return w.jsxs("div",{role:"radiogroup","aria-label":i,children:[w.jsxs("p",{className:"mb-1 text-xs text-slate-600",children:[i," · ",(s=t.find(r=>r.valore===e))==null?void 0:s.etichetta]}),w.jsx("div",{className:"flex flex-wrap gap-2",children:t.map(r=>w.jsx("button",{role:"radio","aria-checked":r.valore===e,"aria-label":r.etichetta,title:r.etichetta,onClick:()=>n(r.valore),className:`h-9 w-9 rounded-full ring-1 ring-slate-300 ${r.valore===e?"outline-2 outline-offset-2 outline-slate-900":""}`,style:{background:r.colore}},r.valore))})]})}function es({children:i,onClick:t,attivo:e,disabled:n,etichetta:s}){return w.jsx("button",{onClick:t,disabled:n,title:s,"aria-label":s,"aria-pressed":e,className:`flex h-10 min-w-10 items-center justify-center rounded-xl px-2 text-sm font-semibold shadow-sm ring-1 ring-slate-200 disabled:opacity-40 ${e?"bg-slate-900 text-white":"bg-white text-slate-700"}`,children:i})}function ns({children:i,onClick:t,etichetta:e,pericolo:n}){return w.jsx("button",{onClick:t,"aria-label":e,className:`min-h-10 rounded-xl px-3 text-sm font-medium ring-1 ${n?"text-red-700 ring-red-200":"text-slate-700 ring-slate-300"}`,children:i})}function Fh({etichetta:i,valore:t,min:e,max:n,passo:s=1,unita:r="",onChange:a}){const o=l=>a(Math.min(n,Math.max(e,Gn(t+l))));return w.jsxs("div",{className:"flex items-center rounded-xl ring-1 ring-slate-300",children:[w.jsx("button",{className:"min-h-10 px-3 text-lg disabled:opacity-30",disabled:t<=e,onClick:()=>o(-s),"aria-label":`${i}: meno`,children:"−"}),w.jsxs("span",{className:"min-w-16 text-center text-xs text-slate-500",children:[i,w.jsx("br",{}),w.jsxs("b",{className:"text-sm text-slate-900",children:[s<1?t.toFixed(1):t,r]})]}),w.jsx("button",{className:"min-h-10 px-3 text-lg disabled:opacity-30",disabled:t>=n,onClick:()=>o(s),"aria-label":`${i}: più`,children:"+"})]})}function Jr({etichetta:i,children:t}){return w.jsxs("label",{className:"block",children:[w.jsx("span",{className:"mb-0.5 block text-[11px] text-slate-500",children:i}),t]})}function fo({etichetta:i,valore:t,min:e,onChange:n}){return w.jsx(Jr,{etichetta:i,children:w.jsx(as,{inputMode:"decimal",className:"min-h-10",defaultValue:t,onBlur:s=>{const r=Number(s.target.value.replace(",","."));Number.isFinite(r)&&(e===void 0||r>=e)&&r!==t&&n(Gn(r))}},t)})}function po({valore:i,etichetta:t}){return w.jsxs("div",{className:"rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200",children:[w.jsx("p",{className:"text-lg font-semibold tabular-nums",children:i}),w.jsx("p",{className:"text-xs text-slate-500",children:t})]})}export{vM as default};
