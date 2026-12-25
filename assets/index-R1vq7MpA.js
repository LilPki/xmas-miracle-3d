var td=Object.defineProperty;var ed=(i,t,e)=>t in i?td(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var nt=(i,t,e)=>ed(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="175",nd=0,Vc=1,id=2,zh=1,kh=2,wn=3,qn=0,Oe=1,Fe=2,Cn=0,Vi=1,Ge=2,Hc=3,Gc=4,sd=5,ai=100,rd=101,ad=102,od=103,cd=104,ld=200,hd=201,ud=202,dd=203,lo=204,ho=205,fd=206,pd=207,md=208,gd=209,vd=210,_d=211,xd=212,Md=213,yd=214,uo=0,fo=1,po=2,Zi=3,mo=4,go=5,vo=6,_o=7,Vh=0,Sd=1,wd=2,Yn=0,Hh=1,Gh=2,Wh=3,lc=4,Xh=5,Yh=6,qh=7,$h=300,ji=301,Ji=302,xo=303,Mo=304,Gr=306,cn=1e3,bn=1001,yo=1002,We=1003,Td=1004,Hs=1005,pn=1006,Zr=1007,ci=1008,Dn=1009,Kh=1010,Zh=1011,Rs=1012,hc=1013,ui=1014,mn=1015,hn=1016,uc=1017,dc=1018,Ps=1020,jh=35902,Jh=1021,Qh=1022,ln=1023,tu=1024,eu=1025,Ls=1026,Ds=1027,fc=1028,pc=1029,nu=1030,mc=1031,gc=1033,yr=33776,Sr=33777,wr=33778,Tr=33779,So=35840,wo=35841,To=35842,bo=35843,Eo=36196,Ao=37492,Co=37496,Ro=37808,Po=37809,Lo=37810,Do=37811,Io=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Vo=37820,Ho=37821,br=36492,Go=36494,Wo=36495,iu=36283,Xo=36284,Yo=36285,qo=36286,bd=3200,Ed=3201,su=0,Ad=1,Gn="",Me="srgb",$n="srgb-linear",Lr="linear",ce="srgb",xi=7680,Wc=519,Cd=512,Rd=513,Pd=514,ru=515,Ld=516,Dd=517,Id=518,Nd=519,$o=35044,Xc="300 es",En=2e3,Dr=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const Hi=Math.PI/180,Is=180/Math.PI;function Rn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function vc(i,t){return(i%t+t)%t}function Ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function bs(i,t,e){return(1-e)*i+e*t}function Od(i,t,e,n){return bs(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(vc(i,t*2)-t)}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hd(i,t){return i+Math.random()*(t-i)}function Gd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Yc=i);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*Hi}function Yd(i){return i*Is}function qd(i){return(i&i-1)===0&&i!==0}function $d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wt={DEG2RAD:Hi,RAD2DEG:Is,generateUUID:Rn,clamp:jt,euclideanModulo:vc,mapLinear:Ud,inverseLerp:Fd,lerp:bs,damp:Od,pingpong:Bd,smoothstep:zd,smootherstep:kd,randInt:Vd,randFloat:Hd,randFloatSpread:Gd,seededRandom:Wd,degToRad:Xd,radToDeg:Yd,isPowerOfTwo:qd,ceilPowerOfTwo:$d,floorPowerOfTwo:Kd,setQuaternionFromProperEuler:Zd,normalize:le,denormalize:on};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,r,a,o,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],S=s[4],_=s[7],L=s[2],T=s[5],A=s[8];return r[0]=a*v+o*y+c*L,r[3]=a*m+o*S+c*T,r[6]=a*p+o*_+c*A,r[1]=l*v+h*y+u*L,r[4]=l*m+h*S+u*T,r[7]=l*p+h*_+u*A,r[2]=f*v+d*y+g*L,r[5]=f*m+d*S+g*T,r[8]=f*p+d*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(jr.makeScale(t,e)),this}rotate(t){return this.premultiply(jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jr=new Kt;function au(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){const i=Ir("canvas");return i.style.display="block",i}const qc={};function Er(i){i in qc||(qc[i]=!0,console.warn(i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $c=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Lr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:$c,fromXYZ:Kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:$c,fromXYZ:Kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}const ne=ef();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mi;class nf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=Ir("canvas")),Mi.width=t.width,Mi.height=t.height;const s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sf=0;class _c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jr(s[a].image)):r.push(Jr(s[a]))}else r=Jr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rf=0;class Pe extends ns{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=bn,s=bn,r=pn,a=ci,o=ln,c=Dn,l=Pe.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Rn(),this.name="",this.source=new _c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cn:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cn:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=$h;Pe.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(d+1)/2,L=(p+1)/2,T=(h+f)/4,A=(u+v)/4,E=(g+m)/4;return S>_&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=A/n):_>L?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=E/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new _c(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ze extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ou extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class of extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*v,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),T=Math.atan2(L,p*y);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const _=o*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new R,Zc=new is;class fi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Ws.subVectors(this.max,hs),yi.subVectors(t.a,hs),Si.subVectors(t.b,hs),wi.subVectors(t.c,hs),Nn.subVectors(Si,yi),Un.subVectors(wi,Si),Jn.subVectors(yi,wi);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Jn.z,Jn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Jn.z,0,-Jn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Jn.y,Jn.x,0];return!ta(e,yi,Si,wi,Ws)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,yi,Si,wi,Ws))?!1:(Xs.crossVectors(Nn,Un),e=[Xs.x,Xs.y,Xs.z],ta(e,yi,Si,wi,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _n=[new R,new R,new R,new R,new R,new R,new R,new R],en=new R,Gs=new fi,yi=new R,Si=new R,wi=new R,Nn=new R,Un=new R,Jn=new R,hs=new R,Ws=new R,Xs=new R,Qn=new R;function ta(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);const o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),c=t.dot(Qn),l=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const cf=new fi,us=new R,ea=new R;class ss{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(ea)),this.expandByPoint(us.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xn=new R,na=new R,Ys=new R,Fn=new R,ia=new R,qs=new R,sa=new R;class xc{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){na.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(na);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ys),o=Fn.dot(this.direction),c=-Fn.dot(Ys),l=Fn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(na).addScaledVector(Ys,f),d}intersectSphere(t,e){xn.subVectors(t.center,this.origin);const n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,s,r){ia.subVectors(e,t),qs.subVectors(n,t),sa.crossVectors(ia,qs);let a=this.direction.dot(sa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,t);const c=o*this.direction.dot(qs.crossVectors(Fn,qs));if(c<0)return null;const l=o*this.direction.dot(ia.cross(Fn));if(l<0||c+l>a)return null;const h=-o*Fn.dot(sa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,hf)}lookAt(t,e,n){const s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),On.crossVectors(n,Ve),On.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),On.crossVectors(n,Ve)),On.normalize(),$s.crossVectors(Ve,On),s[0]=On.x,s[4]=$s.x,s[8]=Ve.x,s[1]=On.y,s[5]=$s.y,s[9]=Ve.y,s[2]=On.z,s[6]=$s.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],S=n[7],_=n[11],L=n[15],T=s[0],A=s[4],E=s[8],M=s[12],x=s[1],b=s[5],I=s[9],N=s[13],U=s[2],H=s[6],G=s[10],K=s[14],W=s[3],it=s[7],at=s[11],rt=s[15];return r[0]=a*T+o*x+c*U+l*W,r[4]=a*A+o*b+c*H+l*it,r[8]=a*E+o*I+c*G+l*at,r[12]=a*M+o*N+c*K+l*rt,r[1]=h*T+u*x+f*U+d*W,r[5]=h*A+u*b+f*H+d*it,r[9]=h*E+u*I+f*G+d*at,r[13]=h*M+u*N+f*K+d*rt,r[2]=g*T+v*x+m*U+p*W,r[6]=g*A+v*b+m*H+p*it,r[10]=g*E+v*I+m*G+p*at,r[14]=g*M+v*N+m*K+p*rt,r[3]=y*T+S*x+_*U+L*W,r[7]=y*A+S*b+_*H+L*it,r[11]=y*E+S*I+_*G+L*at,r[15]=y*M+S*N+_*K+L*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*l-v*f*l+v*c*d-o*m*d-u*c*p+o*f*p,S=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*v*l-g*u*l+g*o*d-a*v*d-h*o*p+a*u*p,L=g*u*c-h*v*c-g*o*f+a*v*f+h*o*m-a*u*m,T=e*y+n*S+s*_+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*A,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*A,t[4]=S*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=_*A,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*A,t[12]=L*A,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*A,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,y=c*l,S=c*h,_=c*u,L=n.x,T=n.y,A=n.z;return s[0]=(1-(v+p))*L,s[1]=(d+_)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+S)*A,s[9]=(m-y)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ti.set(s[0],s[1],s[2]).length();const a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);const l=1/r,h=1/a,u=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(o===En)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Dr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let g,v;if(o===En)g=(a+r)*u,v=-2*u;else if(o===Dr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new R,nn=new Jt,lf=new R(0,0,0),hf=new R(1,1,1),On=new R,$s=new R,Ve=new R,jc=new Jt,Jc=new is;class un{constructor(t=0,e=0,n=0,s=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uf=0;const Qc=new R,bi=new is,Mn=new Jt,Ks=new R,ds=new R,df=new R,ff=new is,tl=new R(1,0,0),el=new R(0,1,0),nl=new R(0,0,1),il={type:"added"},pf={type:"removed"},Ei={type:"childadded",child:null},ra={type:"childremoved",child:null};class ve extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new R,e=new un,n=new is,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Kt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(tl,t)}rotateY(t){return this.rotateOnAxis(el,t)}rotateZ(t){return this.rotateOnAxis(nl,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tl,t)}translateY(t){return this.translateOnAxis(el,t)}translateZ(t){return this.translateOnAxis(nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(ds,Ks,this.up):Mn.lookAt(Ks,ds,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Mn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(il),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pf),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(il),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new R,yn=new R,aa=new R,Sn=new R,Ai=new R,Ci=new R,sl=new R,oa=new R,ca=new R,la=new R,ha=new ue,ua=new ue,da=new ue;class $e{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),yn.subVectors(n,e),aa.subVectors(t,e);const a=sn.dot(sn),o=sn.dot(yn),c=sn.dot(aa),l=yn.dot(yn),h=yn.dot(aa),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(a,Sn.y),c.addScaledVector(o,Sn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ha.setScalar(0),ua.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,n),da.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ha,r.x),a.addScaledVector(ua,r.y),a.addScaledVector(da,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),yn.subVectors(t,e),sn.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),sn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $e.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return $e.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return $e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ai.subVectors(s,n),Ci.subVectors(r,n),oa.subVectors(t,n);const c=Ai.dot(oa),l=Ci.dot(oa);if(c<=0&&l<=0)return e.copy(n);ca.subVectors(t,s);const h=Ai.dot(ca),u=Ci.dot(ca);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ai,a);la.subVectors(t,r);const d=Ai.dot(la),g=Ci.dot(la);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ci,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sl.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(sl,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=vc(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fa(a,r,t+1/3),this.g=fa(a,r,t),this.b=fa(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ne.fromWorkingColorSpace(Re.copy(this),t),Math.round(jt(Re.r*255,0,255))*65536+Math.round(jt(Re.g*255,0,255))*256+Math.round(jt(Re.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Me){ne.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,s=Re.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Zs);const n=bs(Bn.h,Zs.h,e),s=bs(Bn.s,Zs.s,e),r=bs(Bn.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new ft;ft.NAMES=cu;let mf=0;class pi extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Vi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=ho,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new R,js=new ut;let gf=0;class he{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$o,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$o&&(t.usage=this.usage),t}}class lu extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hu extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}let vf=0;const qe=new Jt,pa=new ve,Ri=new R,He=new fi,fs=new fi,we=new R;class ae extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?hu:lu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(He.min,fs.min),He.expandByPoint(we),we.addVectors(He.max,fs.max),He.expandByPoint(we)):(He.expandByPoint(fs.min),He.expandByPoint(fs.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)we.fromBufferAttribute(o,l),c&&(Ri.fromBufferAttribute(t,l),we.add(Ri)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new R,c[E]=new R;const l=new R,h=new R,u=new R,f=new ut,d=new ut,g=new ut,v=new R,m=new R;function p(E,M,x){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),o[E].add(v),o[M].add(v),o[x].add(v),c[E].add(m),c[M].add(m),c[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,M=y.length;E<M;++E){const x=y[E],b=x.start,I=x.count;for(let N=b,U=b+I;N<U;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const S=new R,_=new R,L=new R,T=new R;function A(E){L.fromBufferAttribute(s,E),T.copy(L);const M=o[E];S.copy(M),S.sub(L.multiplyScalar(L.dot(M))).normalize(),_.crossVectors(T,M);const b=_.dot(c[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,b)}for(let E=0,M=y.length;E<M;++E){const x=y[E],b=x.start,I=x.count;for(let N=b,U=b+I;N<U;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new he(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rl=new Jt,ti=new xc,Js=new ss,al=new R,Qs=new R,tr=new R,er=new R,ma=new R,nr=new R,ol=new R,ir=new R;class Xt extends ve{constructor(t=new ae,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ma.fromBufferAttribute(u,t),a?nr.addScaledVector(ma,h):nr.addScaledVector(ma.sub(e),h))}e.add(nr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Js.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Js,al)===null||ti.origin.distanceToSquared(al)>(t.far-t.near)**2))&&(rl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(rl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,L=S;_<L;_+=3){const T=o.getX(_),A=o.getX(_+1),E=o.getX(_+2);s=sr(this,p,t,n,l,h,u,T,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=sr(this,a,t,n,l,h,u,y,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,L=S;_<L;_+=3){const T=_,A=_+1,E=_+2;s=sr(this,p,t,n,l,h,u,T,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,S=m+1,_=m+2;s=sr(this,a,t,n,l,h,u,y,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function _f(i,t,e,n,s,r,a,o){let c;if(t.side===Oe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===qn,o),c===null)return null;ir.copy(o),ir.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ir);return l<e.near||l>e.far?null:{distance:l,point:ir.clone(),object:i}}function sr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Qs),i.getVertexPosition(c,tr),i.getVertexPosition(l,er);const h=_f(i,t,e,n,Qs,tr,er,ol);if(h){const u=new R;$e.getBarycoord(ol,Qs,tr,er,u),s&&(h.uv=$e.getInterpolatedAttribute(s,o,c,l,u,new ut)),r&&(h.uv1=$e.getInterpolatedAttribute(r,o,c,l,u,new ut)),a&&(h.normal=$e.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new R,materialIndex:0};$e.getNormal(Qs,tr,er,f.normal),h.face=f,h.barycoord=u}return h}class gn extends ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(v,m,p,y,S,_,L,T,A,E,M){const x=_/A,b=L/E,I=_/2,N=L/2,U=T/2,H=A+1,G=E+1;let K=0,W=0;const it=new R;for(let at=0;at<G;at++){const rt=at*b-N;for(let bt=0;bt<H;bt++){const Nt=bt*x-I;it[v]=Nt*y,it[m]=rt*S,it[p]=U,l.push(it.x,it.y,it.z),it[v]=0,it[m]=0,it[p]=T>0?1:-1,h.push(it.x,it.y,it.z),u.push(bt/A),u.push(1-at/E),K+=1}}for(let at=0;at<E;at++)for(let rt=0;rt<A;rt++){const bt=f+rt+H*at,Nt=f+rt+H*(at+1),F=f+(rt+1)+H*(at+1),Z=f+(rt+1)+H*at;c.push(bt,Nt,Z),c.push(Nt,F,Z),W+=6}o.addGroup(d,W,M),d+=W,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function xf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Ns={clone:Qi,merge:Ne};var Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fe extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class du extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new R,cl=new ut,ll=new ut;class Ue extends du{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Hi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,cl,ll),e.subVectors(ll,cl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Li=1;class Sf extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ue(Pi,Li,t,e);s.layers=this.layers,this.add(s);const r=new Ue(Pi,Li,t,e);r.layers=this.layers,this.add(r);const a=new Ue(Pi,Li,t,e);a.layers=this.layers,this.add(a);const o=new Ue(Pi,Li,t,e);o.layers=this.layers,this.add(o);const c=new Ue(Pi,Li,t,e);c.layers=this.layers,this.add(c);const l=new Ue(Pi,Li,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class fu extends Pe{constructor(t=[],e=ji,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wf extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Cn});r.uniforms.tEquirect.value=e;const a=new Xt(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=pn),new Sf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ee extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tf={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(t),this.density=e}clone(){return new Nr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pu extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$o,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new R;class Ur{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ur(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fr extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Di;const ps=new R,Ii=new R,Ni=new R,Ui=new ut,ms=new ut,mu=new Jt,rr=new R,gs=new R,ar=new R,hl=new ut,va=new ut,ul=new ut;class Ko extends ve{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bf(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Ur(n,3,0,!1)),Di.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Ni.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;or(rr.set(-.5,-.5,0),Ni,a,Ii,s,r),or(gs.set(.5,-.5,0),Ni,a,Ii,s,r),or(ar.set(.5,.5,0),Ni,a,Ii,s,r),hl.set(0,0),va.set(1,0),ul.set(1,1);let o=t.ray.intersectTriangle(rr,gs,ar,!1,ps);if(o===null&&(or(gs.set(-.5,.5,0),Ni,a,Ii,s,r),va.set(0,1),o=t.ray.intersectTriangle(rr,ar,gs,!1,ps),o===null))return;const c=t.ray.origin.distanceTo(ps);c<t.near||c>t.far||e.push({distance:c,point:ps.clone(),uv:$e.getInterpolation(ps,rr,gs,ar,hl,va,ul,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function or(i,t,e,n,s,r){Ui.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ms.x=r*Ui.x-s*Ui.y,ms.y=s*Ui.x+r*Ui.y):ms.copy(Ui),i.copy(t),i.x+=ms.x,i.y+=ms.y,i.applyMatrix4(mu)}class Ef extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=We,h=We,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ke extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fi=new Jt,dl=new Jt,cr=[],fl=new fi,Af=new Jt,vs=new Xt,_s=new ss;class Xn extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ke(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),fl.copy(t.boundingBox).applyMatrix4(Fi),this.boundingBox.union(fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),_s.copy(t.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fi),dl.multiplyMatrices(n,Fi),vs.matrixWorld=dl,vs.raycast(t,cr);for(let a=0,o=cr.length;a<o;a++){const c=cr[a];c.instanceId=r,c.object=this,e.push(c)}cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ef(new Float32Array(s*this.count),s,this.count,fc,mn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _a=new R,Cf=new R,Rf=new Kt;class Vn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=_a.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(_a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new ss,lr=new R;class yc{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],S=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+a,f+h,m+g,_+y).normalize(),n[3].setComponents(c-a,f-h,m-g,_-y).normalize(),n[4].setComponents(c-o,f-u,m-v,_-S).normalize(),e===En)n[5].setComponents(c+o,f+u,m+v,_+S).normalize();else if(e===Dr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gu extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pl=new Jt,Zo=new xc,hr=new ss,ur=new R;class Or extends ve{constructor(t=new ae,e=new gu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;pl.copy(s).invert(),Zo.copy(t.ray).applyMatrix4(pl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);ur.fromBufferAttribute(u,m),ml(ur,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)ur.fromBufferAttribute(u,g),ml(ur,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ml(i,t,e,n,s,r,a){const o=Zo.distanceSqToPoint(i);if(o<e){const c=new R;Zo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ze extends Pe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vu extends Pe{constructor(t,e,n=ui,s,r,a,o=We,c=We,l,h=Ls){if(h!==Ls&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,s=[],r=[],a=[],o=new R,c=new Jt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _u extends In{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pf extends _u{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const dr=new R,xa=new Sc,Ma=new Sc,ya=new Sc;class rs extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(dr.subVectors(s[0],s[1]).add(s[0]),l=dr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),xa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),Ma.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),ya.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ma.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ya.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(xa.calc(c),Ma.calc(c),ya.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Lf(i,t){const e=1-i;return e*e*t}function Df(i,t){return 2*(1-i)*i*t}function If(i,t){return i*i*t}function Es(i,t,e,n){return Lf(i,t)+Df(i,e)+If(i,n)}function Nf(i,t){const e=1-i;return e*e*e*t}function Uf(i,t){const e=1-i;return 3*e*e*i*t}function Ff(i,t){return 3*(1-i)*i*i*t}function Of(i,t){return i*i*i*t}function As(i,t,e,n,s){return Nf(i,t)+Uf(i,e)+Ff(i,n)+Of(i,s)}class Bf extends In{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(As(t,s.x,r.x,a.x,o.x),As(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zf extends In{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(As(t,s.x,r.x,a.x,o.x),As(t,s.y,r.y,a.y,o.y),As(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kf extends In{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vf extends In{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends In{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wc extends In{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y),Es(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(gl(o,c.x,l.x,h.x,u.x),gl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var Wf=Object.freeze({__proto__:null,ArcCurve:Pf,CatmullRomCurve3:rs,CubicBezierCurve:Bf,CubicBezierCurve3:zf,EllipseCurve:_u,LineCurve:kf,LineCurve3:Vf,QuadraticBezierCurve:Hf,QuadraticBezierCurve3:wc,SplineCurve:Gf});class Tc extends ae{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new R,f=new ut,d=new R,g=new R,v=new R;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=e;y++){const S=n+y*h*s,_=Math.sin(S),L=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*L,a.push(u.x,u.y,u.z),f.x=y/e,f.y=T/(t.length-1),o.push(f.x,f.y);const A=c[3*T+0]*_,E=c[3*T+1],M=c[3*T+0]*L;l.push(A,E,M)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const _=S+y*t.length,L=_,T=_+t.length,A=_+t.length+1,E=_+1;r.push(L,T,E),r.push(A,E,T)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.points,t.segments,t.phiStart,t.phiLength)}}class Us extends ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new R,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fs extends ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function y(){const _=new R,L=new R;let T=0;const A=(e-t)/n;for(let E=0;E<=r;E++){const M=[],x=E/r,b=x*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,U=N*c+o,H=Math.sin(U),G=Math.cos(U);L.x=b*H,L.y=-x*n+m,L.z=b*G,u.push(L.x,L.y,L.z),_.set(H,A,G).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-x),M.push(g++)}v.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){const x=v[M][E],b=v[M+1][E],I=v[M+1][E+1],N=v[M][E+1];(t>0||M!==0)&&(h.push(x,b,N),T+=3),(e>0||M!==r-1)&&(h.push(b,I,N),T+=3)}l.addGroup(p,T,0),p+=T}function S(_){const L=g,T=new ut,A=new R;let E=0;const M=_===!0?t:e,x=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;const b=g;for(let I=0;I<=s;I++){const U=I/s*c+o,H=Math.cos(U),G=Math.sin(U);A.x=M*G,A.y=m*x,A.z=M*H,u.push(A.x,A.y,A.z),f.push(0,x,0),T.x=H*.5+.5,T.y=G*.5*x+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){const N=L+I,U=b+I;_===!0?h.push(U,U+1,N):h.push(U+1,U,N),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wr extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const S=new R,_=new R,L=new R;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],_),d(e[T+2],L),c(S,_,L,y)}function c(y,S,_,L){const T=L+1,A=[];for(let E=0;E<=T;E++){A[E]=[];const M=y.clone().lerp(_,E/T),x=S.clone().lerp(_,E/T),b=T-E;for(let I=0;I<=b;I++)I===0&&E===T?A[E][I]=M:A[E][I]=M.clone().lerp(x,I/b)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){const x=Math.floor(M/2);M%2===0?(f(A[E][x+1]),f(A[E+1][x]),f(A[E][x])):(f(A[E][x+1]),f(A[E+1][x+1]),f(A[E+1][x]))}}function l(y){const S=new R;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const y=new R;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const _=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(_,1-L)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const S=a[y+0],_=a[y+2],L=a[y+4],T=Math.max(S,_,L),A=Math.min(S,_,L);T>.9&&A<.1&&(S<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){const _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const y=new R,S=new R,_=new R,L=new R,T=new ut,A=new ut,E=new ut;for(let M=0,x=0;M<r.length;M+=9,x+=6){y.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),E.set(a[x+4],a[x+5]),L.copy(y).add(S).add(_).divideScalar(3);const b=m(L);v(T,x+0,y,b),v(A,x+2,S,b),v(E,x+4,_,b)}}function v(y,S,_,L){L<0&&y.x===1&&(a[S]=y.x-1),_.x===0&&_.z===0&&(a[S]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.vertices,t.indices,t.radius,t.details)}}class bc extends Wr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bc(t.radius,t.detail)}}class Ec extends Wr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ec(t.radius,t.detail)}}class mi extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*f-a;for(let S=0;S<l;S++){const _=S*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const S=y+l*p,_=y+l*(p+1),L=y+1+l*(p+1),T=y+1+l*p;d.push(S,_,T),d.push(_,L,T)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Kn extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new R,f=new R,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],S=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+_,1-S),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const S=h[p][y+1],_=h[p][y],L=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&d.push(S,_,T),(p!==n-1||c<Math.PI)&&d.push(_,L,T)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Br extends ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bs extends ae{constructor(t=new wc(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,c=new R,l=new ut;let h=new R;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),p()}function m(S){h=t.getPointAt(S/e,h);const _=a.normals[S],L=a.binormals[S];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,E=Math.sin(A),M=-Math.cos(A);c.x=M*_.x+E*L.x,c.y=M*_.y+E*L.y,c.z=M*_.z+E*L.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){const L=(s+1)*(S-1)+(_-1),T=(s+1)*S+(_-1),A=(s+1)*S+_,E=(s+1)*(S-1)+_;g.push(L,T,E),g.push(T,A,E)}}function y(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)l.x=S/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bs(new Wf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Xf extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class je extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class An extends je{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Yf extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qf extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ac extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $f extends Ac{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sa=new Jt,vl=new R,_l=new R;class xu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vl.setFromMatrixPosition(t.matrixWorld),e.position.copy(vl),_l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_l),e.updateMatrixWorld(),Sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xl=new Jt,xs=new R,wa=new R;class Kf extends xu{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),wa.copy(n.position),wa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wa),n.updateMatrixWorld(),s.makeTranslation(-xs.x,-xs.y,-xs.z),xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl)}}class Cs extends Ac{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cc extends du{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zf extends xu{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ml extends Ac{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Zf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jf extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const yl=new Jt,Sl=new Jt,ni=new Jt;class Jf{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ue,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ue,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ni.copy(t.projectionMatrix);const s=e.eyeSep/2,r=s*e.near/e.focus,a=e.near*Math.tan(Hi*e.fov*.5)/e.zoom;let o,c;Sl.elements[12]=-s,yl.elements[12]=s,o=-a*e.aspect+r,c=a*e.aspect+r,ni.elements[0]=2*e.near/(c-o),ni.elements[8]=(c+o)/(c-o),this.cameraL.projectionMatrix.copy(ni),o=-a*e.aspect-r,c=a*e.aspect-r,ni.elements[0]=2*e.near/(c-o),ni.elements[8]=(c+o)/(c-o),this.cameraR.projectionMatrix.copy(ni)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Sl),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(yl)}}class Qf extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Mu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wl(){return performance.now()}const Tl=new Jt;class tp{constructor(t,e,n=0,s=1/0){this.ray=new xc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tl),this}intersectObject(t,e=!0,n=[]){return jo(t,this,n,e),n.sort(bl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jo(t[s],this,n,e);return n.sort(bl),n}}function bl(i,t){return i.distance-t.distance}function jo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)jo(r[a],t,e,!0)}}function El(i,t,e,n){const s=ep(n);switch(e){case Jh:return i*t;case tu:return i*t;case eu:return i*t*2;case fc:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case nu:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case yr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case So:case To:return Math.max(i,8)*Math.max(t,8)/2;case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case br:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case iu:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(i){switch(i){case Dn:case Kh:return{byteLength:1,components:1};case Rs:case Zh:case hn:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case ui:case hc:case mn:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function np(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,R0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:cp,aomap_fragment:lp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:vp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:yp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ip,colorspace_pars_fragment:Np,envmap_fragment:Up,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Kp,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Vp,fog_fragment:Hp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:qp,lights_pars_begin:$p,lights_toon_fragment:Zp,lights_toon_pars_fragment:jp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:cm,map_fragment:lm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:vm,morphtarget_pars_vertex:_m,morphtarget_vertex:xm,normal_fragment_begin:Mm,normal_fragment_maps:ym,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Im,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:Ym,specularmap_pars_fragment:qm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:Zm,transmission_pars_fragment:jm,uv_pars_fragment:Jm,uv_pars_vertex:Qm,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:o0,depth_vert:c0,depth_frag:l0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:v0,meshlambert_vert:_0,meshlambert_frag:x0,meshmatcap_vert:M0,meshmatcap_frag:y0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:T0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:A0,meshtoon_vert:C0,meshtoon_frag:R0,points_vert:P0,points_frag:L0,shadow_vert:D0,shadow_frag:I0,sprite_vert:N0,sprite_frag:U0},xt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},fn={basic:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ne([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ne([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ne([xt.points,xt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ne([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ne([xt.common,xt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ne([xt.sprite,xt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ne([xt.common,xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ne([xt.lights,xt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};fn.physical={uniforms:Ne([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const fr={r:0,b:0,g:0},ii=new un,F0=new Jt;function O0(i,t,e,n,s,r,a){const o=new ft(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const L=g(S);L===null?p(o,c):L&&L.isColor&&(p(L,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,_){const L=g(_);L&&(L.isCubeTexture||L.mapping===Gr)?(h===void 0&&(h=new Xt(new gn(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Qi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(_.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(ii)),h.material.toneMapped=ne.getTransfer(L.colorSpace)!==ce,(u!==L||f!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new Xt(new mi(2,2),new fe({name:"BackgroundMaterial",uniforms:Qi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ne.getTransfer(L.colorSpace)!==ce,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=L,f=L.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(fr,uu(i)),n.buffers.color.setClear(fr.r,fr.g,fr.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:v,addToRenderList:m,dispose:y}}function B0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,b,I,N,U){let H=!1;const G=u(N,I,b);r!==G&&(r=G,l(r.object)),H=d(x,N,I,U),H&&g(x,N,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(x,b,I,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,b,I){const N=I.wireframe===!0;let U=n[x.id];U===void 0&&(U={},n[x.id]=U);let H=U[b.id];H===void 0&&(H={},U[b.id]=H);let G=H[N];return G===void 0&&(G=f(c()),H[N]=G),G}function f(x){const b=[],I=[],N=[];for(let U=0;U<e;U++)b[U]=0,I[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:N,object:x,attributes:{},index:null}}function d(x,b,I,N){const U=r.attributes,H=b.attributes;let G=0;const K=I.getAttributes();for(const W in K)if(K[W].location>=0){const at=U[W];let rt=H[W];if(rt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),at===void 0||at.attribute!==rt||rt&&at.data!==rt.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(x,b,I,N){const U={},H=b.attributes;let G=0;const K=I.getAttributes();for(const W in K)if(K[W].location>=0){let at=H[W];at===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(at=x.instanceColor));const rt={};rt.attribute=at,at&&at.data&&(rt.data=at.data),U[W]=rt,G++}r.attributes=U,r.attributesNum=G,r.index=N}function v(){const x=r.newAttributes;for(let b=0,I=x.length;b<I;b++)x[b]=0}function m(x){p(x,0)}function p(x,b){const I=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;I[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),U[x]!==b&&(i.vertexAttribDivisor(x,b),U[x]=b)}function y(){const x=r.newAttributes,b=r.enabledAttributes;for(let I=0,N=b.length;I<N;I++)b[I]!==x[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function S(x,b,I,N,U,H,G){G===!0?i.vertexAttribIPointer(x,b,I,U,H):i.vertexAttribPointer(x,b,I,N,U,H)}function _(x,b,I,N){v();const U=N.attributes,H=I.getAttributes(),G=b.defaultAttributeValues;for(const K in H){const W=H[K];if(W.location>=0){let it=U[K];if(it===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),it!==void 0){const at=it.normalized,rt=it.itemSize,bt=t.get(it);if(bt===void 0)continue;const Nt=bt.buffer,F=bt.type,Z=bt.bytesPerElement,ct=F===i.INT||F===i.UNSIGNED_INT||it.gpuType===hc;if(it.isInterleavedBufferAttribute){const et=it.data,pt=et.stride,Et=it.offset;if(et.isInstancedInterleavedBuffer){for(let dt=0;dt<W.locationSize;dt++)p(W.location+dt,et.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let dt=0;dt<W.locationSize;dt++)S(W.location+dt,rt/W.locationSize,F,at,pt*Z,(Et+rt/W.locationSize*dt)*Z,ct)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)p(W.location+et,it.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<W.locationSize;et++)m(W.location+et);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let et=0;et<W.locationSize;et++)S(W.location+et,rt/W.locationSize,F,at,rt*Z,rt/W.locationSize*et*Z,ct)}}else if(G!==void 0){const at=G[K];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}y()}function L(){E();for(const x in n){const b=n[x];for(const I in b){const N=b[I];for(const U in N)h(N[U].object),delete N[U];delete b[I]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const b=n[x.id];for(const I in b){const N=b[I];for(const U in N)h(N[U].object),delete N[U];delete b[I]}delete n[x.id]}function A(x){for(const b in n){const I=n[b];if(I[x.id]===void 0)continue;const N=I[x.id];for(const U in N)h(N[U].object),delete N[U];delete I[x.id]}}function E(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function z0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function k0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const E=A===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==mn&&!E)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function V0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Vn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,S=y*4;let _=p.clippingState||null;c.value=_,_=h(g,f,S,d);for(let L=0;L!==S;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function H0(i){let t=new WeakMap;function e(a,o){return o===xo?a.mapping=ji:o===Mo&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xo||o===Mo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new wf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const zi=4,Al=[.125,.215,.35,.446,.526,.582],oi=20,Ta=new Cc,Cl=new ft;let ba=null,Ea=0,Aa=0,Ca=!1;const ri=(1+Math.sqrt(5))/2,Oi=1/ri,Rl=[new R(-ri,Oi,0),new R(ri,Oi,0),new R(-Oi,0,ri),new R(Oi,0,ri),new R(0,ri,-Oi),new R(0,ri,Oi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],G0=new R;class Jo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=G0}=r;ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ba,Ea,Aa),this._renderer.xr.enabled=Ca,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ba=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:hn,format:ln,colorSpace:$n,depthBuffer:!1},s=Pl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(r)),this._blurMaterial=X0(r,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,n,s,r){const c=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Cl),u.toneMapping=Yn,u.autoClear=!1;const g=new di({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),v=new Xt(new gn,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Cl),m=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):S===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const _=this._cubeSize;pr(s,S*_,y>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ji||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;pr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rl[(s-r-1)%Rl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*oi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):oi;m>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);const p=[];let y=0;for(let A=0;A<oi;++A){const E=A/v,M=Math.exp(-E*E/2);p.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const _=this._sizeLods[s],L=3*_*(s>S-zi?s-S+zi:0),T=4*(this._cubeSize-_);pr(e,L,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Ta)}}function W0(i){const t=[],e=[],n=[];let s=i;const r=i-zi+1+Al.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-zi?c=Al[a-i+zi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),S=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,E=T>2?0:-1,M=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(M,v*g*T),S.set(f,m*g*T);const x=[T,T,T,T,T,T];_.set(x,p*g*T)}const L=new ae;L.setAttribute("position",new he(y,v)),L.setAttribute("uv",new he(S,m)),L.setAttribute("faceIndex",new he(_,p)),t.push(L),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pl(i,t,e){const n=new ze(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function X0(i,t,e){const n=new Float32Array(oi),s=new R(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ll(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Dl(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function Y0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===xo||c===Mo,h=c===ji||c===Ji;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Jo(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jo(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $0(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let S=0,_=y.length;S<_;S+=3){const L=y[S+0],T=y[S+1],A=y[S+2];f.push(L,T,T,A,A,L)}}else if(g!==void 0){const y=g.array;v=g.version;for(let S=0,_=y.length/3-1;S<_;S+=3){const L=S+0,T=S+1,A=S+2;f.push(L,T,T,A,A,L)}}else return;const m=new(au(f)?hu:lu)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function K0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j0(i,t,e){const n=new WeakMap,s=new ue;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let L=o.attributes.position.count*_,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*T*4*u),E=new ou(A,L,T,u);E.type=mn,E.needsUpdate=!0;const M=_*4;for(let b=0;b<u;b++){const I=p[b],N=y[b],U=S[b],H=L*T*4*b;for(let G=0;G<I.count;G++){const K=G*M;g===!0&&(s.fromBufferAttribute(I,G),A[H+K+0]=s.x,A[H+K+1]=s.y,A[H+K+2]=s.z,A[H+K+3]=0),v===!0&&(s.fromBufferAttribute(N,G),A[H+K+4]=s.x,A[H+K+5]=s.y,A[H+K+6]=s.z,A[H+K+7]=0),m===!0&&(s.fromBufferAttribute(U,G),A[H+K+8]=s.x,A[H+K+9]=s.y,A[H+K+10]=s.z,A[H+K+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ut(L,T)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function J0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Su=new Pe,Il=new vu(1,1),wu=new ou,Tu=new of,bu=new fu,Nl=[],Ul=[],Fl=new Float32Array(16),Ol=new Float32Array(9),Bl=new Float32Array(4);function as(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Nl[s];if(r===void 0&&(r=new Float32Array(s),Nl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Bl.set(n),i.uniformMatrix2fv(this.addr,!1,Bl),Se(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Ol.set(n),i.uniformMatrix3fv(this.addr,!1,Ol),Se(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Fl.set(n),i.uniformMatrix4fv(this.addr,!1,Fl),Se(e,n)}}function ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Il.compareFunction=ru,r=Il):r=Su,e.setTexture2D(t||r,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bu,s)}function vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function _g(i){switch(i){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}function xg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){const e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function yg(i,t){const e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function Sg(i,t){const e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){const e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tg(i,t){const e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){const e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eg(i,t){i.uniform1iv(this.addr,t)}function Ag(i,t){i.uniform2iv(this.addr,t)}function Cg(i,t){i.uniform3iv(this.addr,t)}function Rg(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function Dg(i,t){i.uniform3uiv(this.addr,t)}function Ig(i,t){i.uniform4uiv(this.addr,t)}function Ng(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Su,r[a])}function Ug(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tu,r[a])}function Fg(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bu,r[a])}function Og(i,t,e){const n=this.cache,s=t.length,r=Xr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wu,r[a])}function Bg(i){switch(i){case 5126:return xg;case 35664:return Mg;case 35665:return yg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}}class Vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function zl(i,t){i.seq.push(t),i.map[t.id]=t}function Hg(i,t,e){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),a=Ra.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zl(e,l===void 0?new zg(o,i,t):new kg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Vg(o),zl(e,u)),e=u}}}class Ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function kl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Gg=37297;let Wg=0;function Xg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Vl=new Kt;function Yg(i){ne._getMatrix(Vl,ne.workingColorSpace,i);const t=`mat3( ${Vl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xg(i.getShaderSource(t),a)}else return s}function qg(i,t){const e=Yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $g(i,t){let e;switch(t){case Hh:e="Linear";break;case Gh:e="Reinhard";break;case Wh:e="Cineon";break;case lc:e="ACESFilmic";break;case Yh:e="AgX";break;case qh:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new R;function Kg(){ne.getLuminanceCoefficients(mr);const i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function jg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function Gl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(Qg,ev)}const tv=new Map;function ev(i,t){let e=Zt[t];if(e===void 0){const n=tv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qo(e)}const nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(i){return i.replace(nv,iv)}function iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Ji:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function av(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function ov(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function cv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=sv(e),l=rv(e),h=av(e),u=ov(e),f=cv(e),d=Zg(e),g=jg(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Qo(a),a=Gl(a,e),a=Wl(a,e),o=Qo(o),o=Gl(o,e),o=Wl(o,e),a=Xl(a),o=Xl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+m+a,_=y+p+o,L=kl(s,s.VERTEX_SHADER,S),T=kl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,L),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(b){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(L).trim(),U=s.getShaderInfoLog(T).trim();let H=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,T);else{const K=Hl(s,L,"vertex"),W=Hl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+K+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||U==="")&&(G=!1);G&&(b.diagnostics={runnable:H,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(L),s.deleteShader(T),E=new Ar(s,v),M=Jg(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Gg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let hv=0;class uv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dv(t),e.set(t,n)),n}}class dv{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}}function fv(i,t,e,n,s,r,a){const o=new Mc,c=new uv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,b,I,N){const U=I.fog,H=N.geometry,G=M.isMeshStandardMaterial?I.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),W=K&&K.mapping===Gr?K.image.height:null,it=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,rt=at!==void 0?at.length:0;let bt=0;H.morphAttributes.position!==void 0&&(bt=1),H.morphAttributes.normal!==void 0&&(bt=2),H.morphAttributes.color!==void 0&&(bt=3);let Nt,F,Z,ct;if(it){const oe=fn[it];Nt=oe.vertexShader,F=oe.fragmentShader}else Nt=M.vertexShader,F=M.fragmentShader,c.update(M),Z=c.getVertexShaderID(M),ct=c.getFragmentShaderID(M);const et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,St=!!M.map,B=!!M.matcap,tt=!!K,D=!!M.aoMap,Pt=!!M.lightMap,Mt=!!M.bumpMap,Lt=!!M.normalMap,gt=!!M.displacementMap,Ht=!!M.emissiveMap,yt=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,q=M.dispersion>0,Q=M.iridescence>0,J=M.sheen>0,Ct=M.transmission>0,lt=w&&!!M.anisotropyMap,$=V&&!!M.clearcoatMap,zt=V&&!!M.clearcoatNormalMap,ot=V&&!!M.clearcoatRoughnessMap,vt=Q&&!!M.iridescenceMap,Ut=Q&&!!M.iridescenceThicknessMap,Ft=J&&!!M.sheenColorMap,mt=J&&!!M.sheenRoughnessMap,qt=!!M.specularMap,kt=!!M.specularColorMap,te=!!M.specularIntensityMap,O=Ct&&!!M.transmissionMap,_t=Ct&&!!M.thicknessMap,j=!!M.gradientMap,st=!!M.alphaMap,At=M.alphaTest>0,Tt=!!M.alphaHash,$t=!!M.extensions;let pe=Yn;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ae={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:Nt,fragmentShader:F,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:$n,alphaToCoverage:!!M.alphaToCoverage,map:St,matcap:B,envMap:tt,envMapMode:tt&&K.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Pt,bumpMap:Mt,normalMap:Lt,displacementMap:f&&gt,emissiveMap:Ht,normalMapObjectSpace:Lt&&M.normalMapType===Ad,normalMapTangentSpace:Lt&&M.normalMapType===su,metalnessMap:yt,roughnessMap:P,anisotropy:w,anisotropyMap:lt,clearcoat:V,clearcoatMap:$,clearcoatNormalMap:zt,clearcoatRoughnessMap:ot,dispersion:q,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Ut,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:mt,specularMap:qt,specularColorMap:kt,specularIntensityMap:te,transmission:Ct,transmissionMap:O,thicknessMap:_t,gradientMap:j,opaque:M.transparent===!1&&M.blending===Vi&&M.alphaToCoverage===!1,alphaMap:st,alphaTest:At,alphaHash:Tt,combine:M.combine,mapUv:St&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:Pt&&v(M.lightMap.channel),bumpMapUv:Mt&&v(M.bumpMap.channel),normalMapUv:Lt&&v(M.normalMap.channel),displacementMapUv:gt&&v(M.displacementMap.channel),emissiveMapUv:Ht&&v(M.emissiveMap.channel),metalnessMapUv:yt&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:lt&&v(M.anisotropyMap.channel),clearcoatMapUv:$&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(M.sheenRoughnessMap.channel),specularMapUv:qt&&v(M.specularMap.channel),specularColorMapUv:kt&&v(M.specularColorMap.channel),specularIntensityMapUv:te&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:_t&&v(M.thicknessMap.channel),alphaMapUv:st&&v(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Lt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(St||st),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:St&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ce,decodeVideoTextureEmissive:Ht&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fe,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)x.push(b),x.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(y(x,M),S(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){const x=g[M.type];let b;if(x){const I=fn[x];b=Ns.clone(I.uniforms)}else b=M.uniforms;return b}function L(M,x){let b;for(let I=0,N=h.length;I<N;I++){const U=h[I];if(U.cacheKey===x){b=U,++b.usedTimes;break}}return b===void 0&&(b=new lv(i,x,M,r),h.push(b)),b}function T(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:E}}function pv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ql(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $l(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||mv),n.length>1&&n.sort(f||ql),s.length>1&&s.sort(f||ql)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function gv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new $l,i.set(n,[a])):s>=r.length?(a=new $l,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new ft};break;case"SpotLight":e={position:new R,direction:new R,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function _v(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xv=0;function Mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yv(i){const t=new vv,e=_v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,r=new Jt,a=new Jt;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,S=0,_=0,L=0,T=0,A=0;l.sort(Mv);for(let M=0,x=l.length;M<x;M++){const b=l[M],I=b.color,N=b.intensity,U=b.distance,H=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=I.r*N,u+=I.g*N,f+=I.b*N;else if(b.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(b.sh.coefficients[G],N);A++}else if(b.isDirectionalLight){const G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const K=b.shadow,W=e.get(b);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=b.shadow.matrix,y++}n.directional[d]=G,d++}else if(b.isSpotLight){const G=t.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(I).multiplyScalar(N),G.distance=U,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,n.spot[v]=G;const K=b.shadow;if(b.map&&(n.spotLightMap[L]=b.map,L++,K.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[v]=K.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=H,_++}v++}else if(b.isRectAreaLight){const G=t.get(b);G.color.copy(I).multiplyScalar(N),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=G,m++}else if(b.isPointLight){const G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){const K=b.shadow,W=e.get(b);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=b.shadow.matrix,S++}n.point[g]=G,g++}else if(b.isHemisphereLight){const G=t.get(b);G.skyColor.copy(b.color).multiplyScalar(N),G.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==L||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=L,E.numLightProbes=A,n.version=xv++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Kl(i){const t=new yv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Kl(i),t.set(s,[o])):r>=a.length?(o=new Kl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function bv(i,t,e){let n=new yc;const s=new ut,r=new ut,a=new ue,o=new Yf({depthPacking:Ed}),c=new qf,l={},h=e.maxTextureSize,u={[qn]:Oe,[Oe]:qn,[Fe]:Fe},f=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ae;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let p=this.type;this.render=function(T,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Cn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==wn&&this.type===wn,U=p===wn&&this.type!==wn;for(let H=0,G=T.length;H<G;H++){const K=T[H],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const it=W.getFrameExtents();if(s.multiply(it),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||N===!0||U===!0){const rt=this.type!==wn?{minFilter:We,magFilter:We}:{};W.map!==null&&W.map.dispose(),W.map=new ze(s.x,s.y,rt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const at=W.getViewportCount();for(let rt=0;rt<at;rt++){const bt=W.getViewport(rt);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),I.viewport(a),W.updateMatrices(K,rt),n=W.getFrustum(),_(A,E,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===wn&&y(W,E),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,b)};function y(T,A){const E=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ze(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,E,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,E,d,v,null)}function S(T,A,E,M){let x=null;const b=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)x=b;else if(x=E.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=x.uuid,N=A.uuid;let U=l[I];U===void 0&&(U={},l[I]=U);let H=U[N];H===void 0&&(H=x.clone(),U[N]=H,A.addEventListener("dispose",L)),x=H}if(x.visible=A.visible,x.wireframe=A.wireframe,M===wn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,E.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=i.properties.get(x);I.light=E}return x}function _(T,A,E,M,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const N=t.update(T),U=T.material;if(Array.isArray(U)){const H=N.groups;for(let G=0,K=H.length;G<K;G++){const W=H[G],it=U[W.materialIndex];if(it&&it.visible){const at=S(T,it,M,x);T.onBeforeShadow(i,T,A,E,N,at,W),i.renderBufferDirect(E,null,N,at,T,W),T.onAfterShadow(i,T,A,E,N,at,W)}}}else if(U.visible){const H=S(T,U,M,x);T.onBeforeShadow(i,T,A,E,N,H,null),i.renderBufferDirect(E,null,N,H,T,null),T.onAfterShadow(i,T,A,E,N,H,null)}}const I=T.children;for(let N=0,U=I.length;N<U;N++)_(I[N],A,E,M,x)}function L(T){T.target.removeEventListener("dispose",L);for(const E in l){const M=l[E],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Ev={[uo]:fo,[po]:vo,[mo]:_o,[Zi]:go,[fo]:uo,[vo]:po,[_o]:mo,[go]:Zi};function Av(i,t){function e(){let O=!1;const _t=new ue;let j=null;const st=new ue(0,0,0,0);return{setMask:function(At){j!==At&&!O&&(i.colorMask(At,At,At,At),j=At)},setLocked:function(At){O=At},setClear:function(At,Tt,$t,pe,Ae){Ae===!0&&(At*=pe,Tt*=pe,$t*=pe),_t.set(At,Tt,$t,pe),st.equals(_t)===!1&&(i.clearColor(At,Tt,$t,pe),st.copy(_t))},reset:function(){O=!1,j=null,st.set(-1,0,0,0)}}}function n(){let O=!1,_t=!1,j=null,st=null,At=null;return{setReversed:function(Tt){if(_t!==Tt){const $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),_t=Tt;const pe=At;At=null,this.setClear(pe)}},getReversed:function(){return _t},setTest:function(Tt){Tt?et(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Tt){j!==Tt&&!O&&(i.depthMask(Tt),j=Tt)},setFunc:function(Tt){if(_t&&(Tt=Ev[Tt]),st!==Tt){switch(Tt){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Tt}},setLocked:function(Tt){O=Tt},setClear:function(Tt){At!==Tt&&(_t&&(Tt=1-Tt),i.clearDepth(Tt),At=Tt)},reset:function(){O=!1,j=null,st=null,At=null,_t=!1}}}function s(){let O=!1,_t=null,j=null,st=null,At=null,Tt=null,$t=null,pe=null,Ae=null;return{setTest:function(oe){O||(oe?et(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(oe){_t!==oe&&!O&&(i.stencilMask(oe),_t=oe)},setFunc:function(oe,Qe,vn){(j!==oe||st!==Qe||At!==vn)&&(i.stencilFunc(oe,Qe,vn),j=oe,st=Qe,At=vn)},setOp:function(oe,Qe,vn){(Tt!==oe||$t!==Qe||pe!==vn)&&(i.stencilOp(oe,Qe,vn),Tt=oe,$t=Qe,pe=vn)},setLocked:function(oe){O=oe},setClear:function(oe){Ae!==oe&&(i.clearStencil(oe),Ae=oe)},reset:function(){O=!1,_t=null,j=null,st=null,At=null,Tt=null,$t=null,pe=null,Ae=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,S=null,_=null,L=null,T=null,A=new ft(0,0,0),E=0,M=!1,x=null,b=null,I=null,N=null,U=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=K>=2);let it=null,at={};const rt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Nt=new ue().fromArray(rt),F=new ue().fromArray(bt);function Z(O,_t,j,st){const At=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(O,Tt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<j;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(_t+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Tt}const ct={};ct[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Zi),Mt(!1),Lt(Vc),et(i.CULL_FACE),D(Cn);function et(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function pt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Et(O,_t){return u[O]!==_t?(i.bindFramebuffer(O,_t),u[O]=_t,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function dt(O,_t){let j=d,st=!1;if(O){j=f.get(_t),j===void 0&&(j=[],f.set(_t,j));const At=O.textures;if(j.length!==At.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,$t=At.length;Tt<$t;Tt++)j[Tt]=i.COLOR_ATTACHMENT0+Tt;j.length=At.length,st=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,st=!0);st&&i.drawBuffers(j)}function St(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const B={[ai]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};B[od]=i.MIN,B[cd]=i.MAX;const tt={[ld]:i.ZERO,[hd]:i.ONE,[ud]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[fd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,_t,j,st,At,Tt,$t,pe,Ae,oe){if(O===Cn){v===!0&&(pt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),O!==sd){if(O!==m||oe!==M){if((p!==ai||_!==ai)&&(i.blendEquation(i.FUNC_ADD),p=ai,_=ai),oe)switch(O){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ge:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ge:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,S=null,L=null,T=null,A.set(0,0,0),E=0,m=O,M=oe}return}At=At||_t,Tt=Tt||j,$t=$t||st,(_t!==p||At!==_)&&(i.blendEquationSeparate(B[_t],B[At]),p=_t,_=At),(j!==y||st!==S||Tt!==L||$t!==T)&&(i.blendFuncSeparate(tt[j],tt[st],tt[Tt],tt[$t]),y=j,S=st,L=Tt,T=$t),(pe.equals(A)===!1||Ae!==E)&&(i.blendColor(pe.r,pe.g,pe.b,Ae),A.copy(pe),E=Ae),m=O,M=!1}function Pt(O,_t){O.side===Fe?pt(i.CULL_FACE):et(i.CULL_FACE);let j=O.side===Oe;_t&&(j=!j),Mt(j),O.blending===Vi&&O.transparent===!1?D(Cn):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const st=O.stencilWrite;o.setTest(st),st&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){x!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),x=O)}function Lt(O){O!==nd?(et(i.CULL_FACE),O!==b&&(O===Vc?i.cullFace(i.BACK):O===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),b=O}function gt(O){O!==I&&(G&&i.lineWidth(O),I=O)}function Ht(O,_t,j){O?(et(i.POLYGON_OFFSET_FILL),(N!==_t||U!==j)&&(i.polygonOffset(_t,j),N=_t,U=j)):pt(i.POLYGON_OFFSET_FILL)}function yt(O){O?et(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+H-1),it!==O&&(i.activeTexture(O),it=O)}function w(O,_t,j){j===void 0&&(it===null?j=i.TEXTURE0+H-1:j=it);let st=at[j];st===void 0&&(st={type:void 0,texture:void 0},at[j]=st),(st.type!==O||st.texture!==_t)&&(it!==j&&(i.activeTexture(j),it=j),i.bindTexture(O,_t||ct[O]),st.type=O,st.texture=_t)}function V(){const O=at[it];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){Nt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Nt.copy(O))}function mt(O){F.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),F.copy(O))}function qt(O,_t){let j=l.get(_t);j===void 0&&(j=new WeakMap,l.set(_t,j));let st=j.get(O);st===void 0&&(st=i.getUniformBlockIndex(_t,O.name),j.set(O,st))}function kt(O,_t){const st=l.get(_t).get(O);c.get(_t)!==st&&(i.uniformBlockBinding(_t,st,O.__bindingPointIndex),c.set(_t,st))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,at={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,S=null,_=null,L=null,T=null,A=new ft(0,0,0),E=0,M=!1,x=null,b=null,I=null,N=null,U=null,Nt.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:pt,bindFramebuffer:Et,drawBuffers:dt,useProgram:St,setBlending:D,setMaterial:Pt,setFlipSided:Mt,setCullFace:Lt,setLineWidth:gt,setPolygonOffset:Ht,setScissorTest:yt,activeTexture:P,bindTexture:w,unbindTexture:V,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Ut,updateUBOMapping:qt,uniformBlockBinding:kt,texStorage2D:zt,texStorage3D:ot,texSubImage2D:J,texSubImage3D:Ct,compressedTexSubImage2D:lt,compressedTexSubImage3D:$,scissor:Ft,viewport:mt,reset:te}}function Cv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):Ir("canvas")}function v(P,w,V){let q=1;const Q=yt(P);if((Q.width>V||Q.height>V)&&(q=V/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const J=Math.floor(q*Q.width),Ct=Math.floor(q*Q.height);u===void 0&&(u=g(J,Ct));const lt=w?g(J,Ct):u;return lt.width=J,lt.height=Ct,lt.getContext("2d").drawImage(P,0,0,J,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+Ct+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,w,V,q,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),w===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){const Ct=Q?Lr:ne.getTransfer(q);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Ct===ce?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,w){let V;return P?w===null||w===ui||w===Ps?V=i.DEPTH24_STENCIL8:w===mn?V=i.DEPTH32F_STENCIL8:w===Rs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===Ps?V=i.DEPTH_COMPONENT24:w===mn?V=i.DEPTH_COMPONENT32F:w===Rs&&(V=i.DEPTH_COMPONENT16),V}function L(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){const w=P.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&h.delete(w)}function A(P){const w=P.target;w.removeEventListener("dispose",A),x(w)}function E(P){const w=n.get(P);if(w.__webglInit===void 0)return;const V=P.source,q=f.get(V);if(q){const Q=q[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(q).length===0&&f.delete(V)}n.remove(P)}function M(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const V=P.source,q=f.get(V);delete q[w.__cacheKey],a.memory.textures--}function x(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let Q=0;Q<w.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)i.deleteFramebuffer(w.__webglFramebuffer[q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=P.textures;for(let q=0,Q=V.length;q<Q;q++){const J=n.get(V[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[q])}n.remove(P)}let b=0;function I(){b=0}function N(){const P=b;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),b+=1,P}function U(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function H(P,w){const V=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(V,P,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function G(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){F(V,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function K(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){F(V,P,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function W(P,w){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Z(V,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const it={[cn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},at={[We]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Zr]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},rt={[Cd]:i.NEVER,[Nd]:i.ALWAYS,[Rd]:i.LESS,[ru]:i.LEQUAL,[Pd]:i.EQUAL,[Id]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function bt(P,w){if(w.type===mn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===pn||w.magFilter===Zr||w.magFilter===Hs||w.magFilter===ci||w.minFilter===pn||w.minFilter===Zr||w.minFilter===Hs||w.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,it[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,it[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,it[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,at[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===We||w.minFilter!==Hs&&w.minFilter!==ci||w.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Nt(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));const q=w.source;let Q=f.get(q);Q===void 0&&(Q={},f.set(q,Q));const J=U(w);if(J!==P.__cacheKey){Q[J]===void 0&&(Q[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[J].usedTimes++;const Ct=Q[P.__cacheKey];Ct!==void 0&&(Q[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&M(w)),P.__cacheKey=J,P.__webglTexture=Q[J].texture}return V}function F(P,w,V){let q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=i.TEXTURE_3D);const Q=Nt(P,w),J=w.source;e.bindTexture(q,P.__webglTexture,i.TEXTURE0+V);const Ct=n.get(J);if(J.version!==Ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const lt=ne.getPrimaries(ne.workingColorSpace),$=w.colorSpace===Gn?null:ne.getPrimaries(w.colorSpace),zt=w.colorSpace===Gn||lt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ot=v(w.image,!1,s.maxTextureSize);ot=Ht(w,ot);const vt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type);let Ft=S(w.internalFormat,vt,Ut,w.colorSpace,w.isVideoTexture);bt(q,w);let mt;const qt=w.mipmaps,kt=w.isVideoTexture!==!0,te=Ct.__version===void 0||Q===!0,O=J.dataReady,_t=L(w,ot);if(w.isDepthTexture)Ft=_(w.format===Ds,w.type),te&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ot.width,ot.height,0,vt,Ut,null));else if(w.isDataTexture)if(qt.length>0){kt&&te&&e.texStorage2D(i.TEXTURE_2D,_t,Ft,qt[0].width,qt[0].height);for(let j=0,st=qt.length;j<st;j++)mt=qt[j],kt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,mt.width,mt.height,vt,Ut,mt.data):e.texImage2D(i.TEXTURE_2D,j,Ft,mt.width,mt.height,0,vt,Ut,mt.data);w.generateMipmaps=!1}else kt?(te&&e.texStorage2D(i.TEXTURE_2D,_t,Ft,ot.width,ot.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,vt,Ut,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,ot.width,ot.height,0,vt,Ut,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){kt&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ft,qt[0].width,qt[0].height,ot.depth);for(let j=0,st=qt.length;j<st;j++)if(mt=qt[j],w.format!==ln)if(vt!==null)if(kt){if(O)if(w.layerUpdates.size>0){const At=El(mt.width,mt.height,w.format,w.type);for(const Tt of w.layerUpdates){const $t=mt.data.subarray(Tt*At/mt.data.BYTES_PER_ELEMENT,(Tt+1)*At/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Tt,mt.width,mt.height,1,vt,$t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,ot.depth,vt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Ft,mt.width,mt.height,ot.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,ot.depth,vt,Ut,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Ft,mt.width,mt.height,ot.depth,0,vt,Ut,mt.data)}else{kt&&te&&e.texStorage2D(i.TEXTURE_2D,_t,Ft,qt[0].width,qt[0].height);for(let j=0,st=qt.length;j<st;j++)mt=qt[j],w.format!==ln?vt!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,mt.width,mt.height,vt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Ft,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,mt.width,mt.height,vt,Ut,mt.data):e.texImage2D(i.TEXTURE_2D,j,Ft,mt.width,mt.height,0,vt,Ut,mt.data)}else if(w.isDataArrayTexture)if(kt){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ft,ot.width,ot.height,ot.depth),O)if(w.layerUpdates.size>0){const j=El(ot.width,ot.height,w.format,w.type);for(const st of w.layerUpdates){const At=ot.data.subarray(st*j/ot.data.BYTES_PER_ELEMENT,(st+1)*j/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,vt,Ut,At)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ut,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,vt,Ut,ot.data);else if(w.isData3DTexture)kt?(te&&e.texStorage3D(i.TEXTURE_3D,_t,Ft,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ut,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,vt,Ut,ot.data);else if(w.isFramebufferTexture){if(te)if(kt)e.texStorage2D(i.TEXTURE_2D,_t,Ft,ot.width,ot.height);else{let j=ot.width,st=ot.height;for(let At=0;At<_t;At++)e.texImage2D(i.TEXTURE_2D,At,Ft,j,st,0,vt,Ut,null),j>>=1,st>>=1}}else if(qt.length>0){if(kt&&te){const j=yt(qt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Ft,j.width,j.height)}for(let j=0,st=qt.length;j<st;j++)mt=qt[j],kt?O&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,vt,Ut,mt):e.texImage2D(i.TEXTURE_2D,j,Ft,vt,Ut,mt);w.generateMipmaps=!1}else if(kt){if(te){const j=yt(ot);e.texStorage2D(i.TEXTURE_2D,_t,Ft,j.width,j.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ut,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ft,vt,Ut,ot);m(w)&&p(q),Ct.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Z(P,w,V){if(w.image.length!==6)return;const q=Nt(P,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const J=n.get(Q);if(Q.version!==J.__version||q===!0){e.activeTexture(i.TEXTURE0+V);const Ct=ne.getPrimaries(ne.workingColorSpace),lt=w.colorSpace===Gn?null:ne.getPrimaries(w.colorSpace),$=w.colorSpace===Gn||Ct===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const zt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let st=0;st<6;st++)!zt&&!ot?vt[st]=v(w.image[st],!0,s.maxCubemapSize):vt[st]=ot?w.image[st].image:w.image[st],vt[st]=Ht(w,vt[st]);const Ut=vt[0],Ft=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),qt=S(w.internalFormat,Ft,mt,w.colorSpace),kt=w.isVideoTexture!==!0,te=J.__version===void 0||q===!0,O=Q.dataReady;let _t=L(w,Ut);bt(i.TEXTURE_CUBE_MAP,w);let j;if(zt){kt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,qt,Ut.width,Ut.height);for(let st=0;st<6;st++){j=vt[st].mipmaps;for(let At=0;At<j.length;At++){const Tt=j[At];w.format!==ln?Ft!==null?kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,0,0,Tt.width,Tt.height,Ft,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,qt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,0,0,Tt.width,Tt.height,Ft,mt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At,qt,Tt.width,Tt.height,0,Ft,mt,Tt.data)}}}else{if(j=w.mipmaps,kt&&te){j.length>0&&_t++;const st=yt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,qt,st.width,st.height)}for(let st=0;st<6;st++)if(ot){kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,vt[st].width,vt[st].height,Ft,mt,vt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,vt[st].width,vt[st].height,0,Ft,mt,vt[st].data);for(let At=0;At<j.length;At++){const $t=j[At].image[st].image;kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,0,0,$t.width,$t.height,Ft,mt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,qt,$t.width,$t.height,0,Ft,mt,$t.data)}}else{kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ft,mt,vt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,Ft,mt,vt[st]);for(let At=0;At<j.length;At++){const Tt=j[At];kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,0,0,Ft,mt,Tt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,At+1,qt,Ft,mt,Tt.image[st])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ct(P,w,V,q,Q,J){const Ct=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),$=S(V.internalFormat,Ct,lt,V.colorSpace),zt=n.get(w),ot=n.get(V);if(ot.__renderTarget=w,!zt.__hasExternalTextures){const vt=Math.max(1,w.width>>J),Ut=Math.max(1,w.height>>J);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,J,$,vt,Ut,w.depth,0,Ct,lt,null):e.texImage2D(Q,J,$,vt,Ut,0,Ct,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,ot.__webglTexture,0,Mt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,ot.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const q=w.depthTexture,Q=q&&q.isDepthTexture?q.type:null,J=_(w.stencilBuffer,Q),Ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Mt(w);Lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,J,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,P)}else{const q=w.textures;for(let Q=0;Q<q.length;Q++){const J=q[Q],Ct=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),$=S(J.internalFormat,Ct,lt,J.colorSpace),zt=Mt(w);V&&Lt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,$,w.width,w.height):Lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const Q=q.__webglTexture,J=Mt(w);if(w.depthTexture.format===Ls)Lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Ds)Lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Et(P){const w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");pt(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=i.createRenderbuffer(),et(w.__webglDepthbuffer[q],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),et(w.__webglDepthbuffer,P,!1);else{const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,w,V){const q=n.get(P);w!==void 0&&ct(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Et(P)}function St(P){const w=P.texture,V=n.get(P),q=n.get(w);P.addEventListener("dispose",A);const Q=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=w.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let $=0;$<w.mipmaps.length;$++)V.__webglFramebuffer[lt][$]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let lt=0,$=Q.length;lt<$;lt++){const zt=n.get(Q[lt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Lt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){const $=Q[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);const zt=r.convert($.format,$.colorSpace),ot=r.convert($.type),vt=S($.internalFormat,zt,ot,$.colorSpace,P.isXRRenderTarget===!0),Ut=Mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),et(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),bt(i.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ct(V.__webglFramebuffer[lt][$],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,$);else ct(V.__webglFramebuffer[lt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let lt=0,$=Q.length;lt<$;lt++){const zt=Q[lt],ot=n.get(zt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),bt(i.TEXTURE_2D,zt),ct(V.__webglFramebuffer,P,zt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,q.__webglTexture),bt(lt,w),w.mipmaps&&w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ct(V.__webglFramebuffer[$],P,w,i.COLOR_ATTACHMENT0,lt,$);else ct(V.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,lt,0);m(w)&&p(lt),e.unbindTexture()}P.depthBuffer&&Et(P)}function B(P){const w=P.textures;for(let V=0,q=w.length;V<q;V++){const Q=w[V];if(m(Q)){const J=y(P),Ct=n.get(Q).__webglTexture;e.bindTexture(J,Ct),p(J),e.unbindTexture()}}}const tt=[],D=[];function Pt(P){if(P.samples>0){if(Lt(P)===!1){const w=P.textures,V=P.width,q=P.height;let Q=i.COLOR_BUFFER_BIT;const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(P),lt=w.length>1;if(lt)for(let $=0;$<w.length;$++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let $=0;$<w.length;$++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[$]);const zt=n.get(w[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,V,q,0,0,V,q,Q,i.NEAREST),c===!0&&(tt.length=0,D.length=0,tt.push(i.COLOR_ATTACHMENT0+$),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(J),D.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let $=0;$<w.length;$++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[$]);const zt=n.get(w[$]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function Lt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(P){const w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ht(P,w){const V=P.colorSpace,q=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==$n&&V!==Gn&&(ne.getTransfer(V)===ce?(q!==ln||Q!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=dt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Lt}function Rv(i,t){function e(n,s=Gn){let r;const a=ne.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===ln)return i.RGBA;if(n===tu)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===nu)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===yr||n===Sr||n===wr||n===Tr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===wo||n===To||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===Ao||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===Ao)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Po||n===Lo||n===Do||n===Io||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===Go||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===br)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===Xo||n===Yo||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`;class Dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fe({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends ns{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=new Dv,m=e.getContextAttributes();let p=null,y=null;const S=[],_=[],L=new ut;let T=null;const A=new Ue;A.viewport=new ue;const E=new Ue;E.viewport=new ue;const M=[A,E],x=new Qf;let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Z=S[F];return Z===void 0&&(Z=new ga,S[F]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(F){let Z=S[F];return Z===void 0&&(Z=new ga,S[F]=Z),Z.getGripSpace()},this.getHand=function(F){let Z=S[F];return Z===void 0&&(Z=new ga,S[F]=Z),Z.getHandSpace()};function N(F){const Z=_.indexOf(F.inputSource);if(Z===-1)return;const ct=S[Z];ct!==void 0&&(ct.update(F.inputSource,F.frame,l||a),ct.dispatchEvent({type:F.type,data:F.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let F=0;F<S.length;F++){const Z=_[F];Z!==null&&(_[F]=null,S[F].disconnect(Z))}b=null,I=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,et=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?Ds:Ls,et=m.stencil?Ps:ui);const Et={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ze(f.textureWidth,f.textureHeight,{format:ln,type:Dn,depthTexture:new vu(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ze(d.framebufferWidth,d.framebufferHeight,{format:ln,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(F){for(let Z=0;Z<F.removed.length;Z++){const ct=F.removed[Z],et=_.indexOf(ct);et>=0&&(_[et]=null,S[et].disconnect(ct))}for(let Z=0;Z<F.added.length;Z++){const ct=F.added[Z];let et=_.indexOf(ct);if(et===-1){for(let Et=0;Et<S.length;Et++)if(Et>=_.length){_.push(ct),et=Et;break}else if(_[Et]===null){_[Et]=ct,et=Et;break}if(et===-1)break}const pt=S[et];pt&&pt.connect(ct)}}const G=new R,K=new R;function W(F,Z,ct){G.setFromMatrixPosition(Z.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);const et=G.distanceTo(K),pt=Z.projectionMatrix.elements,Et=ct.projectionMatrix.elements,dt=pt[14]/(pt[10]-1),St=pt[14]/(pt[10]+1),B=(pt[9]+1)/pt[5],tt=(pt[9]-1)/pt[5],D=(pt[8]-1)/pt[0],Pt=(Et[8]+1)/Et[0],Mt=dt*D,Lt=dt*Pt,gt=et/(-D+Pt),Ht=gt*-D;if(Z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ht),F.translateZ(gt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),pt[10]===-1)F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const yt=dt+gt,P=St+gt,w=Mt-Ht,V=Lt+(et-Ht),q=B*St/P*yt,Q=tt*St/P*yt;F.projectionMatrix.makePerspective(w,V,q,Q,yt,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function it(F,Z){Z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let Z=F.near,ct=F.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),x.near=E.near=A.near=Z,x.far=E.far=A.far=ct,(b!==x.near||I!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,I=x.far),A.layers.mask=F.layers.mask|2,E.layers.mask=F.layers.mask|4,x.layers.mask=A.layers.mask|E.layers.mask;const et=F.parent,pt=x.cameras;it(x,et);for(let Et=0;Et<pt.length;Et++)it(pt[Et],et);pt.length===2?W(x,A,E):x.projectionMatrix.copy(A.projectionMatrix),at(F,x,et)};function at(F,Z,ct){ct===null?F.matrix.copy(Z.matrixWorld):(F.matrix.copy(ct.matrixWorld),F.matrix.invert(),F.matrix.multiply(Z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Z.projectionMatrix),F.projectionMatrixInverse.copy(Z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Is*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let rt=null;function bt(F,Z){if(h=Z.getViewerPose(l||a),g=Z,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let et=!1;ct.length!==x.cameras.length&&(x.cameras.length=0,et=!0);for(let dt=0;dt<ct.length;dt++){const St=ct[dt];let B=null;if(d!==null)B=d.getViewport(St);else{const D=u.getViewSubImage(f,St);B=D.viewport,dt===0&&(t.setRenderTargetTextures(y,D.colorTexture,D.depthStencilTexture),t.setRenderTarget(y))}let tt=M[dt];tt===void 0&&(tt=new Ue,tt.layers.enable(dt),tt.viewport=new ue,M[dt]=tt),tt.matrix.fromArray(St.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(St.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(B.x,B.y,B.width,B.height),dt===0&&(x.matrix.copy(tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),et===!0&&x.cameras.push(tt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const dt=u.getDepthInformation(ct[0]);dt&&dt.isValid&&dt.texture&&v.init(t,dt,s.renderState)}}for(let ct=0;ct<S.length;ct++){const et=_[ct],pt=S[ct];et!==null&&pt!==void 0&&pt.update(et,Z,l||a)}rt&&rt(F,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Nt=new yu;Nt.setAnimationLoop(bt),this.setAnimationLoop=function(F){rt=F},this.dispose=function(){}}}const si=new un,Nv=new Jt;function Uv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,si.copy(_),si.x*=-1,si.y*=-1,si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(si)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const _=S.program;n.uniformBlockBinding(y,_)}function l(y,S){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const L=S.program;n.updateUBOMapping(y,L);const T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){const S=u();y.__bindingPointIndex=S;const _=i.createBuffer(),L=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const S=s[y.id],_=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=_.length;T<A;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,x=E.length;M<x;M++){const b=E[M];if(d(b,T,M,L)===!0){const I=b.__offset,N=Array.isArray(b.value)?b.value:[b.value];let U=0;for(let H=0;H<N.length;H++){const G=N[H],K=v(G);typeof G=="number"||typeof G=="boolean"?(b.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+U,b.__data)):G.isMatrix3?(b.__data[0]=G.elements[0],b.__data[1]=G.elements[1],b.__data[2]=G.elements[2],b.__data[3]=0,b.__data[4]=G.elements[3],b.__data[5]=G.elements[4],b.__data[6]=G.elements[5],b.__data[7]=0,b.__data[8]=G.elements[6],b.__data[9]=G.elements[7],b.__data[10]=G.elements[8],b.__data[11]=0):(G.toArray(b.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,_,L){const T=y.value,A=S+"_"+_;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const E=L[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return L[A]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(y){const S=y.uniforms;let _=0;const L=16;for(let A=0,E=S.length;A<E;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let x=0,b=M.length;x<b;x++){const I=M[x],N=Array.isArray(I.value)?I.value:[I.value];for(let U=0,H=N.length;U<H;U++){const G=N[U],K=v(G),W=_%L,it=W%K.boundary,at=W+it;_+=it,at!==0&&L-at<K.storage&&(_+=L-at),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=K.storage}}}const T=_%L;return T>0&&(_+=L-T),y.__size=_,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Ov{constructor(t={}){const{canvas:e=jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let L=!1;this._outputColorSpace=Me;let T=0,A=0,E=null,M=-1,x=null;const b=new ue,I=new ue;let N=null;const U=new ft(0);let H=0,G=e.width,K=e.height,W=1,it=null,at=null;const rt=new ue(0,0,G,K),bt=new ue(0,0,G,K);let Nt=!1;const F=new yc;let Z=!1,ct=!1;const et=new Jt,pt=new Jt,Et=new R,dt=new ue,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function tt(){return E===null?W:1}let D=n;function Pt(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cc}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),D===null){const z="webgl2";if(D=Pt(z,C),D===null)throw Pt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Mt,Lt,gt,Ht,yt,P,w,V,q,Q,J,Ct,lt,$,zt,ot,vt,Ut,Ft,mt,qt,kt,te,O;function _t(){Mt=new q0(D),Mt.init(),kt=new Rv(D,Mt),Lt=new k0(D,Mt,t,kt),gt=new Av(D,Mt),Lt.reverseDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),Ht=new Z0(D),yt=new pv,P=new Cv(D,Mt,gt,yt,Lt,kt,Ht),w=new H0(_),V=new Y0(_),q=new np(D),te=new B0(D,q),Q=new $0(D,q,Ht,te),J=new J0(D,Q,q,Ht),Ft=new j0(D,Lt,P),ot=new V0(yt),Ct=new fv(_,w,V,Mt,Lt,te,ot),lt=new Uv(_,yt),$=new gv,zt=new Sv(Mt),Ut=new O0(_,w,V,gt,J,d,c),vt=new bv(_,J,Lt),O=new Fv(D,Ht,Lt,gt),mt=new z0(D,Mt,Ht),qt=new K0(D,Mt,Ht),Ht.programs=Ct.programs,_.capabilities=Lt,_.extensions=Mt,_.properties=yt,_.renderLists=$,_.shadowMap=vt,_.state=gt,_.info=Ht}_t();const j=new Iv(_,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=Mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(G,K,!1))},this.getSize=function(C){return C.set(G,K)},this.setSize=function(C,z,X=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,K=z,e.width=Math.floor(C*W),e.height=Math.floor(z*W),X===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(G*W,K*W).floor()},this.setDrawingBufferSize=function(C,z,X){G=C,K=z,W=X,e.width=Math.floor(C*X),e.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(rt)},this.setViewport=function(C,z,X,Y){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,z,X,Y),gt.viewport(b.copy(rt).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,z,X,Y){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,z,X,Y),gt.scissor(I.copy(bt).multiplyScalar(W).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(C){gt.setScissorTest(Nt=C)},this.setOpaqueSort=function(C){it=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let Y=0;if(C){let k=!1;if(E!==null){const ht=E.texture.format;k=ht===gc||ht===mc||ht===pc}if(k){const ht=E.texture.type,wt=ht===Dn||ht===ui||ht===Rs||ht===Ps||ht===uc||ht===dc,Rt=Ut.getClearColor(),Dt=Ut.getClearAlpha(),Gt=Rt.r,Vt=Rt.g,Ot=Rt.b;wt?(g[0]=Gt,g[1]=Vt,g[2]=Ot,g[3]=Dt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Gt,v[1]=Vt,v[2]=Ot,v[3]=Dt,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}z&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ut.dispose(),$.dispose(),zt.dispose(),yt.dispose(),w.dispose(),V.dispose(),J.dispose(),te.dispose(),O.dispose(),Ct.dispose(),j.dispose(),j.removeEventListener("sessionstart",Nc),j.removeEventListener("sessionend",Uc),Zn.stop()};function st(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const C=Ht.autoReset,z=vt.enabled,X=vt.autoUpdate,Y=vt.needsUpdate,k=vt.type;_t(),Ht.autoReset=C,vt.enabled=z,vt.autoUpdate=X,vt.needsUpdate=Y,vt.type=k}function Tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const z=C.target;z.removeEventListener("dispose",$t),pe(z)}function pe(C){Ae(C),yt.remove(C)}function Ae(C){const z=yt.get(C).programs;z!==void 0&&(z.forEach(function(X){Ct.releaseProgram(X)}),C.isShaderMaterial&&Ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,Y,k,ht){z===null&&(z=St);const wt=k.isMesh&&k.matrixWorld.determinant()<0,Rt=$u(C,z,X,Y,k);gt.setMaterial(Y,wt);let Dt=X.index,Gt=1;if(Y.wireframe===!0){if(Dt=Q.getWireframeAttribute(X),Dt===void 0)return;Gt=2}const Vt=X.drawRange,Ot=X.attributes.position;let ee=Vt.start*Gt,se=(Vt.start+Vt.count)*Gt;ht!==null&&(ee=Math.max(ee,ht.start*Gt),se=Math.min(se,(ht.start+ht.count)*Gt)),Dt!==null?(ee=Math.max(ee,0),se=Math.min(se,Dt.count)):Ot!=null&&(ee=Math.max(ee,0),se=Math.min(se,Ot.count));const _e=se-ee;if(_e<0||_e===1/0)return;te.setup(k,Y,Rt,X,Dt);let me,ie=mt;if(Dt!==null&&(me=q.get(Dt),ie=qt,ie.setIndex(me)),k.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*tt()),ie.setMode(D.LINES)):ie.setMode(D.TRIANGLES);else if(k.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),gt.setLineWidth(Bt*tt()),k.isLineSegments?ie.setMode(D.LINES):k.isLineLoop?ie.setMode(D.LINE_LOOP):ie.setMode(D.LINE_STRIP)}else k.isPoints?ie.setMode(D.POINTS):k.isSprite&&ie.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))ie.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Bt=k._multiDrawStarts,be=k._multiDrawCounts,re=k._multiDrawCount,tn=Dt?q.get(Dt).bytesPerElement:1,_i=yt.get(Y).currentProgram.getUniforms();for(let ke=0;ke<re;ke++)_i.setValue(D,"_gl_DrawID",ke),ie.render(Bt[ke]/tn,be[ke])}else if(k.isInstancedMesh)ie.renderInstances(ee,_e,k.count);else if(X.isInstancedBufferGeometry){const Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,be=Math.min(X.instanceCount,Bt);ie.renderInstances(ee,_e,be)}else ie.render(ee,_e)};function oe(C,z,X){C.transparent===!0&&C.side===Fe&&C.forceSinglePass===!1?(C.side=Oe,C.needsUpdate=!0,Vs(C,z,X),C.side=qn,C.needsUpdate=!0,Vs(C,z,X),C.side=Fe):Vs(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),p=zt.get(X),p.init(z),S.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==X&&C.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){const Rt=ht[wt];oe(Rt,X,k),Y.add(Rt)}else oe(ht,X,k),Y.add(ht)}),p=S.pop(),Y},this.compileAsync=function(C,z,X=null){const Y=this.compile(C,z,X);return new Promise(k=>{function ht(){if(Y.forEach(function(wt){yt.get(wt).currentProgram.isReady()&&Y.delete(wt)}),Y.size===0){k(C);return}setTimeout(ht,10)}Mt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Qe=null;function vn(C){Qe&&Qe(C)}function Nc(){Zn.stop()}function Uc(){Zn.start()}const Zn=new yu;Zn.setAnimationLoop(vn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(C){Qe=C,j.setAnimationLoop(C),C===null?Zn.stop():Zn.start()},j.addEventListener("sessionstart",Nc),j.addEventListener("sessionend",Uc),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,E),p=zt.get(C,S.length),p.init(z),S.push(p),pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F.setFromProjectionMatrix(pt),ct=this.localClippingEnabled,Z=ot.init(this.clippingPlanes,ct),m=$.get(C,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){const ht=_.xr.getDepthSensingMesh();ht!==null&&$r(ht,z,-1/0,_.sortObjects)}$r(C,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(it,at),B=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,B&&Ut.addToRenderList(m,C),this.info.render.frame++,Z===!0&&ot.beginShadows();const X=p.state.shadowsArray;vt.render(X,C,z),Z===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ht=z.cameras;if(k.length>0)for(let wt=0,Rt=ht.length;wt<Rt;wt++){const Dt=ht[wt];Oc(Y,k,C,Dt)}B&&Ut.render(C);for(let wt=0,Rt=ht.length;wt<Rt;wt++){const Dt=ht[wt];Fc(m,C,Dt,Dt.viewport)}}else k.length>0&&Oc(Y,k,C,z),B&&Ut.render(C),Fc(m,C,z);E!==null&&A===0&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(_,C,z),te.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(p=S[S.length-1],Z===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function $r(C,z,X,Y){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||F.intersectsSprite(C)){Y&&dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);const wt=J.update(C),Rt=C.material;Rt.visible&&m.push(C,wt,Rt,X,dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||F.intersectsObject(C))){const wt=J.update(C),Rt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),dt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),dt.copy(wt.boundingSphere.center)),dt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Rt)){const Dt=wt.groups;for(let Gt=0,Vt=Dt.length;Gt<Vt;Gt++){const Ot=Dt[Gt],ee=Rt[Ot.materialIndex];ee&&ee.visible&&m.push(C,wt,ee,X,dt.z,Ot)}}else Rt.visible&&m.push(C,wt,Rt,X,dt.z,null)}}const ht=C.children;for(let wt=0,Rt=ht.length;wt<Rt;wt++)$r(ht[wt],z,X,Y)}function Fc(C,z,X,Y){const k=C.opaque,ht=C.transmissive,wt=C.transparent;p.setupLightsView(X),Z===!0&&ot.setGlobalState(_.clippingPlanes,X),Y&&gt.viewport(b.copy(Y)),k.length>0&&ks(k,z,X),ht.length>0&&ks(ht,z,X),wt.length>0&&ks(wt,z,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Oc(C,z,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ze(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?hn:Dn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ht=p.state.transmissionRenderTarget[Y.id],wt=Y.viewport||b;ht.setSize(wt.z*_.transmissionResolutionScale,wt.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),B&&Ut.render(X);const Dt=_.toneMapping;_.toneMapping=Yn;const Gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Z===!0&&ot.setGlobalState(_.clippingPlanes,Y),ks(C,X,Y),P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ot=0,ee=z.length;Ot<ee;Ot++){const se=z[Ot],_e=se.object,me=se.geometry,ie=se.material,Bt=se.group;if(ie.side===Fe&&_e.layers.test(Y.layers)){const be=ie.side;ie.side=Oe,ie.needsUpdate=!0,Bc(_e,X,Y,me,ie,Bt),ie.side=be,ie.needsUpdate=!0,Vt=!0}}Vt===!0&&(P.updateMultisampleRenderTarget(ht),P.updateRenderTargetMipmap(ht))}_.setRenderTarget(Rt),_.setClearColor(U,H),Gt!==void 0&&(Y.viewport=Gt),_.toneMapping=Dt}function ks(C,z,X){const Y=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ht=C.length;k<ht;k++){const wt=C[k],Rt=wt.object,Dt=wt.geometry,Gt=wt.group;let Vt=wt.material;Vt.allowOverride===!0&&Y!==null&&(Vt=Y),Rt.layers.test(X.layers)&&Bc(Rt,z,X,Dt,Vt,Gt)}}function Bc(C,z,X,Y,k,ht){C.onBeforeRender(_,z,X,Y,k,ht),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(_,z,X,Y,C,ht),k.transparent===!0&&k.side===Fe&&k.forceSinglePass===!1?(k.side=Oe,k.needsUpdate=!0,_.renderBufferDirect(X,z,Y,k,C,ht),k.side=qn,k.needsUpdate=!0,_.renderBufferDirect(X,z,Y,k,C,ht),k.side=Fe):_.renderBufferDirect(X,z,Y,k,C,ht),C.onAfterRender(_,z,X,Y,k,ht)}function Vs(C,z,X){z.isScene!==!0&&(z=St);const Y=yt.get(C),k=p.state.lights,ht=p.state.shadowsArray,wt=k.state.version,Rt=Ct.getParameters(C,k.state,ht,z,X),Dt=Ct.getProgramCacheKey(Rt);let Gt=Y.programs;Y.environment=C.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(C.isMeshStandardMaterial?V:w).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",$t),Gt=new Map,Y.programs=Gt);let Vt=Gt.get(Dt);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===wt)return kc(C,Rt),Vt}else Rt.uniforms=Ct.getUniforms(C),C.onBeforeCompile(Rt,_),Vt=Ct.acquireProgram(Rt,Dt),Gt.set(Dt,Vt),Y.uniforms=Rt.uniforms;const Ot=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ot.clippingPlanes=ot.uniform),kc(C,Rt),Y.needsLights=Zu(C),Y.lightsStateVersion=wt,Y.needsLights&&(Ot.ambientLightColor.value=k.state.ambient,Ot.lightProbe.value=k.state.probe,Ot.directionalLights.value=k.state.directional,Ot.directionalLightShadows.value=k.state.directionalShadow,Ot.spotLights.value=k.state.spot,Ot.spotLightShadows.value=k.state.spotShadow,Ot.rectAreaLights.value=k.state.rectArea,Ot.ltc_1.value=k.state.rectAreaLTC1,Ot.ltc_2.value=k.state.rectAreaLTC2,Ot.pointLights.value=k.state.point,Ot.pointLightShadows.value=k.state.pointShadow,Ot.hemisphereLights.value=k.state.hemi,Ot.directionalShadowMap.value=k.state.directionalShadowMap,Ot.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ot.spotShadowMap.value=k.state.spotShadowMap,Ot.spotLightMatrix.value=k.state.spotLightMatrix,Ot.spotLightMap.value=k.state.spotLightMap,Ot.pointShadowMap.value=k.state.pointShadowMap,Ot.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function zc(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Ar.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function kc(C,z){const X=yt.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function $u(C,z,X,Y,k){z.isScene!==!0&&(z=St),P.resetTextureUnits();const ht=z.fog,wt=Y.isMeshStandardMaterial?z.environment:null,Rt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:$n,Dt=(Y.isMeshStandardMaterial?V:w).get(Y.envMap||wt),Gt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ot=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,se=!!X.morphAttributes.color;let _e=Yn;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_e=_.toneMapping);const me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ie=me!==void 0?me.length:0,Bt=yt.get(Y),be=p.state.lights;if(Z===!0&&(ct===!0||C!==x)){const De=C===x&&Y.id===M;ot.setState(Y,C,De)}let re=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==be.state.version||Bt.outputColorSpace!==Rt||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==Dt||Y.fog===!0&&Bt.fog!==ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ot.numPlanes||Bt.numIntersection!==ot.numIntersection)||Bt.vertexAlphas!==Gt||Bt.vertexTangents!==Vt||Bt.morphTargets!==Ot||Bt.morphNormals!==ee||Bt.morphColors!==se||Bt.toneMapping!==_e||Bt.morphTargetsCount!==ie)&&(re=!0):(re=!0,Bt.__version=Y.version);let tn=Bt.currentProgram;re===!0&&(tn=Vs(Y,z,k));let _i=!1,ke=!1,ls=!1;const de=tn.getUniforms(),Xe=Bt.uniforms;if(gt.useProgram(tn.program)&&(_i=!0,ke=!0,ls=!0),Y.id!==M&&(M=Y.id,ke=!0),_i||x!==C){gt.buffers.depth.getReversed()?(et.copy(C.projectionMatrix),Qd(et),tf(et),de.setValue(D,"projectionMatrix",et)):de.setValue(D,"projectionMatrix",C.projectionMatrix),de.setValue(D,"viewMatrix",C.matrixWorldInverse);const Be=de.map.cameraPosition;Be!==void 0&&Be.setValue(D,Et.setFromMatrixPosition(C.matrixWorld)),Lt.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,ke=!0,ls=!0)}if(k.isSkinnedMesh){de.setOptional(D,k,"bindMatrix"),de.setOptional(D,k,"bindMatrixInverse");const De=k.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),de.setValue(D,"boneTexture",De.boneTexture,P))}k.isBatchedMesh&&(de.setOptional(D,k,"batchingTexture"),de.setValue(D,"batchingTexture",k._matricesTexture,P),de.setOptional(D,k,"batchingIdTexture"),de.setValue(D,"batchingIdTexture",k._indirectTexture,P),de.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&de.setValue(D,"batchingColorTexture",k._colorsTexture,P));const Ye=X.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&Ft.update(k,X,tn),(ke||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,de.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Xe.envMap.value=Dt,Xe.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Xe.envMapIntensity.value=z.environmentIntensity),ke&&(de.setValue(D,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Ku(Xe,ls),ht&&Y.fog===!0&&lt.refreshFogUniforms(Xe,ht),lt.refreshMaterialUniforms(Xe,Y,W,K,p.state.transmissionRenderTarget[C.id]),Ar.upload(D,zc(Bt),Xe,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ar.upload(D,zc(Bt),Xe,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(D,"center",k.center),de.setValue(D,"modelViewMatrix",k.modelViewMatrix),de.setValue(D,"normalMatrix",k.normalMatrix),de.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const De=Y.uniformsGroups;for(let Be=0,Kr=De.length;Be<Kr;Be++){const jn=De[Be];O.update(jn,tn),O.bind(jn,tn)}}return tn}function Ku(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Zu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,z,X){const Y=yt.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),yt.get(C.texture).__webglTexture=z,yt.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){const X=yt.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const ju=D.createFramebuffer();this.setRenderTarget=function(C,z=0,X=0){E=C,T=z,A=X;let Y=!0,k=null,ht=!1,wt=!1;if(C){const Dt=yt.get(C);if(Dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Dt.__hasExternalTextures)P.rebindTextures(C,yt.get(C.texture).__webglTexture,yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ot=C.depthTexture;if(Dt.__boundDepthTexture!==Ot){if(Ot!==null&&yt.has(Ot)&&(C.width!==Ot.image.width||C.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);const Vt=yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?k=Vt[z][X]:k=Vt[z],ht=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?k=yt.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?k=Vt[X]:k=Vt,b.copy(C.viewport),I.copy(C.scissor),N=C.scissorTest}else b.copy(rt).multiplyScalar(W).floor(),I.copy(bt).multiplyScalar(W).floor(),N=Nt;if(X!==0&&(k=ju),gt.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&gt.drawBuffers(C,k),gt.viewport(b),gt.scissor(I),gt.setScissorTest(N),ht){const Dt=yt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Dt.__webglTexture,X)}else if(wt){const Dt=yt.get(C.texture),Gt=z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,X,Gt)}else if(C!==null&&X!==0){const Dt=yt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(C,z,X,Y,k,ht,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){gt.bindFramebuffer(D.FRAMEBUFFER,Rt);try{const Dt=C.texture,Gt=Dt.format,Vt=Dt.type;if(!Lt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Y&&X>=0&&X<=C.height-k&&D.readPixels(z,X,Y,k,kt.convert(Gt),kt.convert(Vt),ht)}finally{const Dt=E!==null?yt.get(E).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,Y,k,ht,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(z>=0&&z<=C.width-Y&&X>=0&&X<=C.height-k){gt.bindFramebuffer(D.FRAMEBUFFER,Rt);const Dt=C.texture,Gt=Dt.format,Vt=Dt.type;if(!Lt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ot),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(z,X,Y,k,kt.convert(Gt),kt.convert(Vt),0);const ee=E!==null?yt.get(E).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,ee);const se=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Jd(D,se,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(Ot),D.deleteSync(se),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){const Y=Math.pow(2,-X),k=Math.floor(C.image.width*Y),ht=Math.floor(C.image.height*Y),wt=z!==null?z.x:0,Rt=z!==null?z.y:0;P.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,wt,Rt,k,ht),gt.unbindTexture()};const Ju=D.createFramebuffer(),Qu=D.createFramebuffer();this.copyTextureToTexture=function(C,z,X=null,Y=null,k=0,ht=null){ht===null&&(k!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let wt,Rt,Dt,Gt,Vt,Ot,ee,se,_e;const me=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(X!==null)wt=X.max.x-X.min.x,Rt=X.max.y-X.min.y,Dt=X.isBox3?X.max.z-X.min.z:1,Gt=X.min.x,Vt=X.min.y,Ot=X.isBox3?X.min.z:0;else{const Ye=Math.pow(2,-k);wt=Math.floor(me.width*Ye),Rt=Math.floor(me.height*Ye),C.isDataArrayTexture?Dt=me.depth:C.isData3DTexture?Dt=Math.floor(me.depth*Ye):Dt=1,Gt=0,Vt=0,Ot=0}Y!==null?(ee=Y.x,se=Y.y,_e=Y.z):(ee=0,se=0,_e=0);const ie=kt.convert(z.format),Bt=kt.convert(z.type);let be;z.isData3DTexture?(P.setTexture3D(z,0),be=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),be=D.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const re=D.getParameter(D.UNPACK_ROW_LENGTH),tn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_i=D.getParameter(D.UNPACK_SKIP_PIXELS),ke=D.getParameter(D.UNPACK_SKIP_ROWS),ls=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);const de=C.isDataArrayTexture||C.isData3DTexture,Xe=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){const Ye=yt.get(C),De=yt.get(z),Be=yt.get(Ye.__renderTarget),Kr=yt.get(De.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Be.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let jn=0;jn<Dt;jn++)de&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(C).__webglTexture,k,Ot+jn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(z).__webglTexture,ht,_e+jn)),D.blitFramebuffer(Gt,Vt,wt,Rt,ee,se,wt,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||yt.has(C)){const Ye=yt.get(C),De=yt.get(z);gt.bindFramebuffer(D.READ_FRAMEBUFFER,Ju),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qu);for(let Be=0;Be<Dt;Be++)de?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,k,Ot+Be):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,k),Xe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,ht,_e+Be):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,ht),k!==0?D.blitFramebuffer(Gt,Vt,wt,Rt,ee,se,wt,Rt,D.COLOR_BUFFER_BIT,D.NEAREST):Xe?D.copyTexSubImage3D(be,ht,ee,se,_e+Be,Gt,Vt,wt,Rt):D.copyTexSubImage2D(be,ht,ee,se,Gt,Vt,wt,Rt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xe?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(be,ht,ee,se,_e,wt,Rt,Dt,ie,Bt,me.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(be,ht,ee,se,_e,wt,Rt,Dt,ie,me.data):D.texSubImage3D(be,ht,ee,se,_e,wt,Rt,Dt,ie,Bt,me):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,ee,se,wt,Rt,ie,Bt,me.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,ee,se,me.width,me.height,ie,me.data):D.texSubImage2D(D.TEXTURE_2D,ht,ee,se,wt,Rt,ie,Bt,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_i),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ls),ht===0&&z.generateMipmaps&&D.generateMipmap(be),gt.unbindTexture()},this.copyTextureToTexture3D=function(C,z,X=null,Y=null,k=0){return Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,X,Y,k)},this.initRenderTarget=function(C){yt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){T=0,A=0,E=null,gt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bv=new Cc(-1,1,1,-1,0,1);class zv extends ae{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const kv=new zv;class Yr{constructor(t){this._mesh=new Xt(kv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Eu extends os{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ns.clone(t.uniforms),this.material=new fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Yr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Zl extends os{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Vv extends os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Hv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eu(Cr),this.copyPass.material.blending=Cn,this.clock=new Mu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zl!==void 0&&(a instanceof Zl?n=!0:a instanceof Vv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const gr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Gv extends os{constructor(){super(),this.uniforms=Ns.clone(gr.uniforms),this.material=new Xf({name:gr.name,uniforms:this.uniforms,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader}),this._fsQuad=new Yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Wv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ts extends os{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ze(r,a,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ze(r,a,{type:hn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ze(r,a,{type:hn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Wv;this.highPassUniforms=Ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ns.clone(Cr.uniforms),this.blendMaterial=new fe({uniforms:this.copyUniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,blending:Ge,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new di,this._fsQuad=new Yr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ts.BlurDirectionX=new ut(1,0);ts.BlurDirectionY=new ut(0,1);const Tn=i=>440*2**((i-69)/12),zr=(i,t,e)=>Math.max(t,Math.min(e,i)),rn=()=>typeof document<"u"&&document.visibilityState==="hidden",Au=.72,Xv=[[1,1,1],[2,.31,.48],[3.008,.2,.26],[4.02,.115,.15],[5.41,.132,.115]],Pa=[74,76,78,81,83,85,86,88,90,93,98],jl=[55,57,59,62,64,66,69,71,73,74,76,78,81,83,85],vr=[[74,81],[76,83],[78,86],[81,85],[83,90],[74,85]],La=.875,Jl=[{harp:[50,57,64],melody:[[.13,78,.048,2.1],[1.54,81,.037,1.5],[2.1,83,.043,1.8]]},{harp:[49,57,64],melody:[[.08,81,.046,2.3],[2.03,76,.032,1.6]]},{harp:[47,54,62],melody:[[.16,74,.042,1.9],[1.04,78,.046,1.8],[2.22,81,.035,1.5]]},{harp:[45,52],melody:[[.09,76,.039,2.4]]},{harp:[43,50,59],melody:[[.18,83,.045,2.1],[1.53,86,.046,1.6],[2.14,81,.034,1.6]]},{harp:[42,50,57],melody:[[.12,78,.044,2.2],[1.97,74,.033,1.7]]},{harp:[45,52,55],melody:[[.06,71,.036,1.6],[1.09,76,.042,1.8],[2.18,73,.031,1.6]]},{harp:[50,57],melody:[[.17,74,.042,2.15]]}];function Yv(i){const t=i.sampleRate,e=Math.round(2.4*t),n=i.createBuffer(2,e,t),s=Math.max(2,Math.round(t/5400)),r=.001**(s/e),a=[.31,-.24,.19,.14,-.11];let o=1729;for(let c=0;c<2;c++){const l=n.getChannelData(c);(c?[.014,.023,.041,.053,.077]:[.011,.027,.035,.058,.072]).forEach((f,d)=>{l[Math.round(f*t)]=a[d]});let u=1;for(let f=Math.round(.027*t);f<l.length-s-4;f+=s){o=Math.imul(o,1664525)+1013904223>>>0;const d=f+Math.floor(o/4294967296*s),g=(o&65536?.042:-.042)*u,v=.33-.21*u,m=g*v*v,p=g*v-m;l[d]+=m,l[d+1]+=p,l[d+2]+=g*(1-2*v),l[d+3]+=p,l[d+4]+=m,u*=r}}return n}function Ql(i,t){const e=i.createGain();return e.connect(t),{input:e,voices:new Set}}function qv(i){const t=i.createGain(),e=i.createConvolver();e.normalize=!1,e.buffer=Yv(i);const n=i.createGain();n.gain.value=.3;const s=i.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=12,s.ratio.value=12,s.attack.value=.003,s.release.value=.24,t.connect(s),t.connect(e),e.connect(n),n.connect(s);const r=i.createWaveShaper(),a=new Float32Array(4097);for(let g=0;g<a.length;g++){const v=2*g/(a.length-1)-1,m=Math.max(0,Math.abs(v)-.65);a[g]=m===0?v:Math.sign(v)*(.65+.3*Math.tanh(m/.3))}r.curve=a;const o=i.createGain();o.gain.value=Au,s.connect(r),r.connect(o),o.connect(i.destination);const c=i.createBuffer(1,Math.round(i.sampleRate*.012),i.sampleRate),l=c.getChannelData(0);for(let g=0;g<l.length;g++){const v=g/l.length;l[g]=(Math.random()*2-1)*Math.min(1,12*v)*(1-v)**2}const h=new Float32Array(24);for(let g=1;g<h.length;g++)h[g]=Math.sin(g*Math.PI/6)/g**1.32;const u=i.createPeriodicWave(h,new Float32Array(h.length)),f=Float32Array.of(0,1,.56,.28,.19,.09,.075,.061,.055,.03,.018),d=i.createPeriodicWave(new Float32Array(f.length),f);return{ctx:i,master:o,felt:c,string:u,cello:d,fx:Ql(i,t),music:Ql(i,t)}}function Cu(i,t,e,n){if(!i.createStereoPanner)return t.input;const s=i.createStereoPanner(),r=.65*zr(e/840,.08,1),a=n??Math.sin(e*.014)*r;return s.pan.value=Number.isFinite(a)?zr(a,-r,r):0,s.connect(t.input),s}function tc(i,t,e,n){i.voices.add(t),t.onended=()=>i.voices.delete(t),t.start(e),t.stop(e+n+.008)}function Da(i,t){for(const e of i.voices)e.stop(t+.09);i.voices.clear()}function Ru(i,t,e,n,s,r){const a=i.createGain();return a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+s),a.gain.exponentialRampToValueAtTime(n*.42,e+r*.18),a.gain.exponentialRampToValueAtTime(n*.001,e+r),a.gain.linearRampToValueAtTime(0,e+r+.006),a.connect(t),a}function Ms(i,t,e,n,s,r,a){const{ctx:o,felt:c}=i,l=Cu(o,t,e,a),h=o.createBiquadFilter();h.type="peaking",h.frequency.value=e,h.Q.value=12,h.gain.value=2.6/(1+e/1e3),h.connect(l);const u=o.createBufferSource();u.buffer=c;const f=o.createBiquadFilter();f.type="bandpass",f.frequency.value=Math.sqrt(1800*4200),f.Q.value=f.frequency.value/2400;const d=o.createGain();d.gain.value=.92*n,u.connect(f),f.connect(d),d.connect(h),tc(t,u,r,c.duration);for(const[g,v,m]of Xv){if(e*g>=o.sampleRate*.48)break;const p=o.createOscillator();p.frequency.value=e*g;const y=Math.max(.04,s*m);p.connect(Ru(o,h,r,n*v,.0045/Math.sqrt(g),y)),tc(t,p,r,y)}}function Ia(i,t,e,n,s,r,a){const{ctx:o,string:c}=i,l=Tn(e),h=Cu(o,t,l,a),u=o.createBiquadFilter();u.type="lowpass",u.Q.value=.65,u.frequency.setValueAtTime(l*1.2,r),u.frequency.exponentialRampToValueAtTime(Math.min(6200,l*9),r+.006),u.frequency.exponentialRampToValueAtTime(260+l*1.45,r+.33),u.connect(Ru(o,h,r,n*.55,.006,s));for(const f of[-2.5,2.5]){const d=o.createOscillator();d.setPeriodicWave(c),d.frequency.value=l,d.detune.value=f,d.connect(u),tc(t,d,r,s)}}function $v(i,t){const{ctx:e,fx:n}=i,s=e.createGain();s.gain.value=0,s.connect(n.input);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=250,r.Q.value=.6,r.connect(s);const a=[];for(const[o,c]of[[50,1],[57,.73],[66,.48]]){const l=e.createGain();l.gain.value=c*.5,l.connect(r);for(const h of[-3,3]){const u=e.createOscillator();h<0&&u.setPeriodicWave(i.cello),u.frequency.value=Tn(o),u.detune.value=h,u.connect(l),u.start(t),a.push(u)}}return{gain:s,filter:r,voices:a}}class Kv{constructor(){nt(this,"graph",null);nt(this,"pad",null);nt(this,"muted",!1);nt(this,"lastChargeStep",-1);nt(this,"ambientTimer",null);nt(this,"ambientActive",!1);nt(this,"sleepTimer",null);nt(this,"syncPlayback",()=>{const t=this.graph;if(!t)return;const{ctx:e,master:n}=t,s=e.currentTime;if(this.sleepTimer!==null&&(window.clearTimeout(this.sleepTimer),this.sleepTimer=null),!this.muted&&!rn()){n.gain.setTargetAtTime(Au,s,.025),this.unlock();return}n.gain.setTargetAtTime(0,s,.012),this.stopChargeSwell(),this.pauseCarol(),Da(t.fx,s),rn()&&(this.sleepTimer=window.setTimeout(()=>{this.sleepTimer=null,!(this.graph!==t||!rn()||e.state!=="running")&&e.suspend().then(()=>{this.graph===t&&!rn()&&this.unlock()}).catch(()=>{})},120))})}unlock(){if(this.muted||rn()||typeof window>"u")return;if(!this.graph){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;let n;try{n=new e,this.graph=qv(n)}catch{n?.close().catch(()=>{});return}typeof document<"u"&&document.addEventListener("visibilitychange",this.syncPlayback)}const{ctx:t}=this.graph;t.state==="running"?this.scheduleCarol():t.state!=="closed"&&t.resume().then(()=>this.scheduleCarol()).catch(()=>{})}setMuted(t){this.muted!==t&&(this.muted=t,this.syncPlayback())}isMuted(){return this.muted}playCelestaNote(t,e=.14,n=1.9,s=0,r){const a=this.graph;!a||this.muted||rn()||[t,e,n,s].every(Number.isFinite)&&(t<20||t>=a.ctx.sampleRate*.48||e<=0||n<=0||Ms(a,a.fx,t,zr(e,1e-4,1),zr(n,.08,15),a.ctx.currentTime+Math.max(0,s),r))}updateChargeSwell(t){if(this.muted||rn())return;if(!Number.isFinite(t)||t<=0){this.stopChargeSwell();return}if(this.unlock(),!this.graph)return;const e=this.graph.ctx.currentTime,n=Math.min(1,t),s=this.pad??(this.pad=$v(this.graph,e));s.gain.gain.setTargetAtTime(.012+n*.09,e,.085),s.filter.frequency.setTargetAtTime(250+n*n*2400,e,.09);const r=Math.min(Pa.length-1,Math.floor(n*Pa.length));n>.04&&r>this.lastChargeStep&&(this.lastChargeStep=r,this.playCelestaNote(Tn(Pa[r]),.048+n*.022,1.22,0,.65*Math.sin(r*1.35-1)))}stopChargeSwell(){if(this.lastChargeStep=-1,!this.graph||!this.pad)return;const t=this.graph.ctx.currentTime,e=this.muted||rn()?.012:.075;this.pad.gain.gain.setTargetAtTime(0,t,e);for(const n of this.pad.voices)n.stop(t+8*e);this.pad=null}playIgnitionFinale(){this.unlock();const t=this.graph;if(!t||this.muted||rn())return;this.stopChargeSwell();const e=t.ctx.currentTime,{fx:n}=t;jl.forEach((r,a)=>{const o=a/(jl.length-1),c=e+1.36*o*(1.28-.28*o),l=Math.sin(4.5*Math.PI*o-.9)*.65;(a<9||a%2===0)&&Ia(t,n,r,.097-.045*o,2.15,c,l),a>=4&&Ms(t,n,Tn(r),.048+.026*o,1.95,c+.009,l)});const s=e+1.45;[50,57,66].forEach((r,a)=>Ia(t,n,r,.132-a*.018,4.7,s+a*.009,-.16)),[73,76,81,86].forEach((r,a)=>Ms(t,n,Tn(r),[.055,.062,.053,.081][a],4.1,s+a*.013,[-.32,.35,-.48,.08][a])),[93,88,90,98].forEach((r,a)=>Ms(t,n,Tn(r),.037-a*.006,2.8,s+[.36,.64,1.05,1.64][a],a%2?.61:-.61))}playOrnamentChime(t){if(!Number.isFinite(t))return;this.unlock();const e=(Math.trunc(t)%vr.length+vr.length)%vr.length,[n,s]=vr[e],r=(e%2?1:-1)*(.3+e*.065);this.playCelestaNote(Tn(n),.098,2.05,0,r),this.playCelestaNote(Tn(s),.057,2.45,.085+.012*e,-r)}startAmbientCarol(){this.ambientActive=!0,this.scheduleCarol()}scheduleCarol(){const t=this.graph;if(!this.ambientActive||this.ambientTimer!==null||this.muted||rn()||!t||t.ctx.state!=="running")return;const{ctx:e,music:n}=t;let s=0,r=e.currentTime+2.8;const a=()=>{if(this.graph!==t||!this.ambientActive||this.muted||rn()||e.state!=="running"){this.ambientTimer=null;return}r=Math.max(r,e.currentTime+.012);const{harp:o,melody:c}=Jl[s];s===0&&n.input.gain.setTargetAtTime(1,e.currentTime,.025),o.forEach((l,h)=>Ia(t,n,l,[.053,.034,.026][h],2.75-h*.36,r+[0,.91,2.04][h]*La,-.19));for(const[l,h,u,f]of c)Ms(t,n,Tn(h),u,f,r+l*La,.2*Math.sin(s+l+.6));s=(s+1)%Jl.length,r+=3*La,this.ambientTimer=window.setTimeout(a,(r-e.currentTime-.16)*1e3)};this.ambientTimer=window.setTimeout(a,(r-e.currentTime-.16)*1e3)}pauseCarol(){if(this.ambientTimer!==null&&window.clearTimeout(this.ambientTimer),this.ambientTimer=null,!this.graph)return;const{music:t,ctx:e}=this.graph;t.input.gain.setTargetAtTime(0,e.currentTime,.012),Da(t,e.currentTime)}stopAmbientCarol(){this.ambientActive=!1,this.pauseCarol()}createRecordingAudioTracks(){if(this.setMuted(!1),this.unlock(),!this.graph||typeof this.graph.ctx.createMediaStreamDestination!="function")return[];try{const t=this.graph.ctx.createMediaStreamDestination();return this.graph.master.connect(t),t.stream.getAudioTracks()}catch{return[]}}dispose(){this.stopAmbientCarol(),this.stopChargeSwell(),this.sleepTimer!==null&&window.clearTimeout(this.sleepTimer),this.sleepTimer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.syncPlayback);const t=this.graph;this.graph=null,t&&(Da(t.fx,t.ctx.currentTime),t.ctx.close().catch(()=>{}))}}const th={connected:!1,calibrated:!1,wearing:!1,yaw:0,pitch:0,roll:0,yawDeg:0,pitchDeg:0,rollDeg:0,q:[0,0,0,1],hz:0,modeEvent:0,transport:"idle"};class Zv{constructor(t){nt(this,"state",{...th});nt(this,"active",!1);nt(this,"ws",null);nt(this,"es",null);nt(this,"pollTimer",null);nt(this,"retryTimer",null);nt(this,"onStatus");nt(this,"onModeButton");nt(this,"lastModeEvent",-1);nt(this,"lastStatusEmit",0);this.onStatus=t?.onStatus,this.onModeButton=t?.onModeButton}start(){this.active||(this.active=!0,this.connectWS())}stop(){this.active=!1,this.clearTimers(),this.ws?.close(),this.ws=null,this.es?.close(),this.es=null,this.state={...th},this.emitStatus(!0)}recenter(){this.ws&&this.ws.readyState===WebSocket.OPEN?this.ws.send("recenter"):fetch("http://127.0.0.1:8765/recenter",{method:"POST"}).catch(()=>{})}clearTimers(){this.pollTimer!==null&&(clearInterval(this.pollTimer),this.pollTimer=null),this.retryTimer!==null&&(clearTimeout(this.retryTimer),this.retryTimer=null)}applyPacket(t,e){const n=Number(t.modeEvent??0);this.lastModeEvent>=0&&n>this.lastModeEvent&&this.onModeButton?.(),this.lastModeEvent=n;const s=Array.isArray(t.q)&&t.q.length===4?t.q:[0,0,0,1];this.state={connected:!!t.connected,calibrated:!!t.calibrated,wearing:!!t.wearing,yaw:Number(t.yaw??0),pitch:Number(t.pitch??0),roll:Number(t.roll??0),yawDeg:Number(t.yawDeg??0),pitchDeg:Number(t.pitchDeg??0),rollDeg:Number(t.rollDeg??0),q:[Number(s[0]),Number(s[1]),Number(s[2]),Number(s[3])],hz:Number(t.hz??0),modeEvent:n,transport:e},this.emitStatus(!1)}emitStatus(t){const e=performance.now();!t&&e-this.lastStatusEmit<250||(this.lastStatusEmit=e,this.onStatus?.({...this.state}))}connectWS(){if(this.active)try{const t=new WebSocket("ws://127.0.0.1:8765/ws");this.ws=t,t.onmessage=e=>{try{const n=JSON.parse(String(e.data));this.applyPacket(n,"ws")}catch{}},t.onerror=()=>{},t.onclose=()=>{this.ws=null,this.active&&(this.state.connected=!1,this.state.transport="idle",this.emitStatus(!0),this.startSSEFallback())}}catch{this.startSSEFallback()}}startSSEFallback(){if(!(!this.active||this.es))try{const t=new EventSource("http://127.0.0.1:8765/imu/stream");this.es=t,t.onmessage=e=>{try{const n=JSON.parse(e.data);this.applyPacket(n,"sse")}catch{}},t.onerror=()=>{t.close(),this.es=null,this.active&&(this.retryTimer=window.setTimeout(()=>{this.probeOnce().finally(()=>{this.active&&this.connectWS()})},2500))}}catch{this.retryTimer=window.setTimeout(()=>this.connectWS(),3e3)}}async probeOnce(){try{const t=await fetch("http://127.0.0.1:8765/imu",{cache:"no-store"});if(!t.ok)return;const e=await t.json();this.applyPacket(e,"poll")}catch{}}}function Wn(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}const Wi=15,li=160,eh=(()=>{const i=new Float64Array(li+1);let t=0;i[0]=0;const e=r=>{const a=.42+.16*Wn(0,2.2,r)*(1-.35*Wn(11.5,15,r)),o=1.65*Math.exp(-.5*Math.pow((r-7.45)/1.05,2)),c=1-.62*Wn(13,15,r);return(a+o)*c},n=Wi/li;let s=e(0);for(let r=1;r<=li;r+=1){const a=e(r*n);t+=.5*(s+a)*n,i[r]=t,s=a}for(let r=1;r<=li;r+=1)i[r]/=t;return i})();function jv(i){const e=Math.max(0,Math.min(Wi,i))/Wi*li,n=Math.min(li-1,Math.floor(e)),s=e-n,r=eh[n],a=eh[n+1],o=Wi/li;return{s:r+(a-r)*s,dsdt:(a-r)/o}}function ys(i,t,e){const n=i.length;if(t<=i[0].s)return{val:e(i[0]),dValDs:0};if(t>=i[n-1].s)return{val:e(i[n-1]),dValDs:0};const s=new Array(n).fill(0);for(let E=0;E<n;E+=1)if(E===0)s[E]=(e(i[1])-e(i[0]))/(i[1].s-i[0].s)*.65;else if(E===n-1)s[E]=0;else{const M=(e(i[E])-e(i[E-1]))/(i[E].s-i[E-1].s),x=(e(i[E+1])-e(i[E]))/(i[E+1].s-i[E].s),b=i[E+1].s-i[E].s,I=i[E].s-i[E-1].s;s[E]=(b*M+I*x)/(b+I)}let r=0;for(let E=0;E<n-1;E+=1)if(t>=i[E].s&&t<=i[E+1].s){r=E;break}const a=i[r],o=i[r+1],c=o.s-a.s,l=(t-a.s)/c,h=l*l,u=h*l,f=e(a),d=e(o),g=s[r]*c,v=s[r+1]*c,m=2*u-3*h+1,p=u-2*h+l,y=-2*u+3*h,S=u-h,_=6*h-6*l,L=3*h-4*l+1,T=-6*h+6*l,A=3*h-2*l;return{val:m*f+p*g+y*d+S*v,dValDs:(_*f+L*g+T*d+A*v)/c}}function Jv(i,t,e){const n=Math.max(0,Math.min(Wi,i)),s=t==="9:16",r=s?1.24:1,a=e?.camRadius??(s?14.2:11.4),o=e?.camY??(s?2.7:2.66),c=e?.lookY??(s?2.02:2.06),l=e?.fov??(s?44:40),h=[{s:0,angle:-.42,radius:3.15*r,camY:1.48,lookY:1.76,fov:36},{s:.16,angle:.28,radius:2.95*r,camY:2.52,lookY:2.48,fov:34},{s:.36,angle:1.58,radius:4.45*r,camY:2.05,lookY:2.28,fov:35},{s:.78,angle:4.95,radius:Math.min(a*.86,8.8*r),camY:2.58,lookY:2.22,fov:45},{s:1,angle:Math.PI*2,radius:a,camY:o,lookY:c,fov:l}],{s:u,dsdt:f}=jv(n),d=ys(h,u,b=>b.angle),g=ys(h,u,b=>b.radius),v=ys(h,u,b=>b.camY),m=ys(h,u,b=>b.lookY),p=ys(h,u,b=>b.fov),y=d.dValDs*f,S=Wn(0,1.2,n)*(1-Wn(12.8,14.9,n)),_=Math.max(-.068,Math.min(.068,-.042*g.val*y*S));let L="closeup",T="暗夜初雪 · 静候微光",A=0,E=-1,M=0,x=!1;if(n<3)L="closeup",T="暗夜初雪 · 静候微光";else if(n<7){L="charge",T="汇聚星尘 · 掌心蓄光";const b=(n-3)/4;A=Wn(0,.98,b)}else if(n<11){L="ignite",T="螺旋点亮 · 圣诞奇迹";const b=(n-7)/4;A=Math.max(0,1-Wn(0,.46,b)),E=Math.min(1.32,b*1.48),M=Wn(.24,.82,b)}else{L="hero",T="愿你所愿 · 皆成星光";const b=(n-11)/4;M=1,E=-1,x=b>.14}return{active:!0,elapsed:n,duration:Wi,phase:L,camAngle:d.val,camRadius:g.val,camY:v.val,lookY:m.val,fov:p.val,bankRoll:_,charge:A,waveProgress:E,lit:M,showWishCard:x,caption:T}}function Qv(i){const t=new Jo(i);t.compileEquirectangularShader();const e=new pu;e.background=new ft("#090d1a");const n=new mi(1,1),s=(c,l,h,u,f)=>{const d=new ft(c).multiplyScalar(l),g=new di({color:d,side:Fe}),v=new Xt(n,g);v.position.set(h[0],h[1],h[2]),v.scale.set(f[0],f[1],1),v.lookAt(u[0],u[1],u[2]),e.add(v)};s("#ff9a42",5.2,[6.5,1.4,5],[0,2,0],[4.2,2.2]),s("#ffd58a",6.4,[6.2,1,4.7],[0,2,0],[2.2,1.1]),s("#9dc3ff",2.8,[-7,4.5,4.5],[0,2,0],[3.6,5.8]),s("#d7e7ff",3.4,[-6.8,5.2,-3.5],[0,2,0],[3,4.5]),s("#6c9be0",2.1,[.5,5.5,-8.5],[0,2,0],[7.5,4]),s("#ffe3a3",4.6,[0,8.2,2.2],[0,1.5,0],[3.8,3.8]),s("#ffbe6a",3.6,[3.2,6.8,-3.8],[0,1.5,0],[2.6,2.6]),s("#d93b55",2,[5.5,2.8,-4.5],[0,2,0],[2.6,2.6]),s("#2da878",1.6,[-4.5,1.6,-5],[0,2,0],[2.4,2.4]);const r=new di({color:new ft("#3a2719").multiplyScalar(.85),side:Fe}),a=new Xt(new Us(14,24),r);a.rotation.x=-Math.PI/2,a.position.y=-2.2,e.add(a);const o=t.fromScene(e,.035);return n.dispose(),e.traverse(c=>{if(c instanceof Xt){c.geometry.dispose();const l=c.material;Array.isArray(l)?l.forEach(h=>h.dispose()):l.dispose()}}),t.dispose(),o.texture}function cs(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function t_(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d");e.clearRect(0,0,512,512),s.fillStyle="#000000",s.fillRect(0,0,512,512),a.fillStyle="#a8a8a8",a.fillRect(0,0,512,512);const o=cs(12252026),c=(m,p,y,S,_,L,T,A)=>{const E=m+Math.cos(y)*S*.56,M=p+Math.sin(y)*S*.56-2.2,x=m+Math.cos(y)*S,b=p+Math.sin(y)*S,I=-Math.sin(y),N=Math.cos(y),U=Math.round(9+L*14+T*12),H=Math.round(38+L*46+T*34),G=Math.round(25+L*22+T*14),K=Math.round(U+15+T*20),W=Math.round(H+34+T*26),it=Math.round(G+16+T*12),at=e.createLinearGradient(m,p,x,b);at.addColorStop(0,`rgb(${U},${H},${G})`),at.addColorStop(.68,`rgb(${Math.min(255,K-6)},${Math.min(255,W-4)},${Math.min(255,it-3)})`),at.addColorStop(1,`rgb(${Math.min(255,K+8)},${Math.min(255,W+14)},${Math.min(255,it+9)})`),e.beginPath(),e.moveTo(m+I*_*.54,p+N*_*.54),e.quadraticCurveTo(E+I*_*.44,M+N*_*.44,x,b),e.quadraticCurveTo(E-I*_*.44,M-N*_*.44,m-I*_*.54,p-N*_*.54),e.closePath(),e.fillStyle=at,e.fill(),e.beginPath(),e.moveTo(m+I*_*.14,p+N*_*.14),e.quadraticCurveTo(E,M,x*.93+m*.07,b*.93+p*.07),e.strokeStyle=`rgba(148, 206, 178, ${(.14+T*.14)*(.7+A*.6)})`,e.lineWidth=Math.max(.55,_*.22),e.stroke();const rt=Math.round(110+L*130);s.beginPath(),s.moveTo(m,p),s.lineTo(x,b),s.strokeStyle=`rgb(${rt},${rt},${rt})`,s.lineWidth=Math.max(1,_*.88),s.lineCap="round",s.stroke();const bt=Math.round(78+(1-T)*68);a.beginPath(),a.moveTo(m,p),a.lineTo(x,b),a.strokeStyle=`rgb(${bt},${bt},${bt})`,a.lineWidth=Math.max(1,_*.88),a.stroke()},l=(m,p,y,S,_)=>{const L=m+Math.cos(y)*S,T=p+Math.sin(y)*S,A=Math.round(S/4.2);for(let E=0;E<2;E+=1)for(let M=0;M<=A;M+=1){const x=M/Math.max(1,A),b=m+(L-m)*x,I=p+(T-p)*x,U=(44+Math.sin(Math.pow(x,.72)*Math.PI*.94+.14)*42)*_*(.84+o()*.32),H=(2.15+o()*1.15)*_,G=E===0?.2+o()*.28:.58+o()*.42;for(const K of[-1,1]){const W=.58+(1-x)*.44+(o()-.5)*.18,it=y+K*W;c(b,I,it,U*(.85+x*.2),H,G,x,E===0?.85:.45)}E===1&&o()>.22&&c(b,I,y+(o()-.5)*.42,U*.76,H*.9,G*1.06,x,.55)}e.beginPath(),e.moveTo(m,p),e.lineTo(L,T),e.strokeStyle="#3b2619",e.lineWidth=5.6*_,e.lineCap="round",e.stroke(),e.beginPath(),e.moveTo(m,p),e.lineTo(L,T),e.strokeStyle="#5e3f2a",e.lineWidth=2.1*_,e.stroke()},h=512*.5,u=512*.96,f=-Math.PI/2;l(h,u-34,f-.64,215,.88),l(h,u-34,f+.64,215,.88),l(h,u-125,f-.52,185,.84),l(h,u-125,f+.52,185,.84),l(h,u-215,f-.38,130,.74),l(h,u-215,f+.38,130,.74),l(h,u,f,418,1);const d=new Ze(t);d.colorSpace=Me,d.anisotropy=4;const g=new Ze(n);g.anisotropy=2;const v=new Ze(r);return v.anisotropy=2,{map:d,bumpMap:g,roughnessMap:v}}function e_(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=256,s.height=512;const r=s.getContext("2d");n.fillStyle="#332219",n.fillRect(0,0,256,512),r.fillStyle="#404040",r.fillRect(0,0,256,512);const a=cs(4242);for(let l=0;l<420;l+=1){const h=a()*256,u=a()*512,f=3+a()*14,d=30+a()*120,g=Math.round(32+a()*44);n.fillStyle=`rgb(${g+14}, ${g}, ${Math.round(g*.7)})`,n.fillRect(h,u,f,d);const v=Math.round(60+a()*165);r.fillStyle=`rgb(${v},${v},${v})`,r.fillRect(h,u,f*.85,d)}for(let l=0;l<160;l+=1)n.fillStyle=`rgba(18,10,6,${.45+a()*.35})`,n.fillRect(a()*256,a()*512,1.5+a()*2.5,25+a()*85);const o=new Ze(e);o.wrapS=cn,o.wrapT=cn,o.repeat.set(2,4),o.colorSpace=Me;const c=new Ze(s);return c.wrapS=cn,c.wrapT=cn,c.repeat.set(2,4),{map:o,bumpMap:c}}function n_(){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=128;const r=s.getContext("2d");n.clearRect(0,0,512,128);const a=n.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(255, 236, 178, 0.98)"),a.addColorStop(.09,"rgba(242, 206, 128, 0.92)"),a.addColorStop(.2,"rgba(214, 168, 86, 0.62)"),a.addColorStop(.5,"rgba(238, 198, 118, 0.52)"),a.addColorStop(.8,"rgba(214, 168, 86, 0.62)"),a.addColorStop(.91,"rgba(242, 206, 128, 0.92)"),a.addColorStop(1,"rgba(255, 236, 178, 0.98)"),n.fillStyle=a,n.fillRect(0,0,512,128),r.fillStyle="#484848",r.fillRect(0,0,512,128),n.strokeStyle="rgba(255, 245, 210, 0.16)",n.lineWidth=1;for(let h=10;h<118;h+=4)n.beginPath(),n.moveTo(0,h),n.lineTo(512,h),n.stroke();n.strokeStyle="rgba(255, 242, 198, 0.11)";for(let h=0;h<512;h+=6)n.beginPath(),n.moveTo(h,8),n.lineTo(h+14,120),n.stroke();const o=cs(9901);for(let h=0;h<480;h+=1){const u=o()*512,f=10+o()*108,d=.16+o()*.42;n.fillStyle=`rgba(255, 250, 226, ${d})`,n.fillRect(u,f,1.4,1.4),r.fillStyle="#202020",r.fillRect(u,f,1.6,1.6)}n.fillStyle="rgba(255, 246, 208, 0.98)",n.fillRect(0,1,512,6),n.fillRect(0,121,512,6),r.fillStyle="#1c1c1c",r.fillRect(0,0,512,9),r.fillRect(0,119,512,9);const c=new Ze(e);c.wrapS=cn,c.wrapT=bn,c.repeat.set(12,1),c.colorSpace=Me,c.anisotropy=4;const l=new Ze(s);return l.wrapS=cn,l.wrapT=bn,l.repeat.set(12,1),{map:c,roughnessMap:l}}function i_(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=e.createRadialGradient(512/2,512/2,20,512/2,512/2,512*.5);r.addColorStop(0,"#2a344c"),r.addColorStop(.28,"#1e273c"),r.addColorStop(.65,"#111829"),r.addColorStop(1,"#070a14"),e.fillStyle=r,e.fillRect(0,0,512,512),s.fillStyle="#d4d4d4",s.fillRect(0,0,512,512);const a=cs(202612);for(let l=0;l<360;l+=1){const h=a()*512,u=a()*512,f=18+a()*52,d=e.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,`rgba(170, 198, 232, ${.018+a()*.025})`),d.addColorStop(1,"rgba(170, 198, 232, 0)"),e.fillStyle=d,e.beginPath(),e.arc(h,u,f,0,Math.PI*2),e.fill()}for(let l=0;l<900;l+=1){const h=a()*512,u=a()*512;e.fillStyle=`rgba(235, 245, 255, ${.14+a()*.25})`,e.fillRect(h,u,1.2,1.2)}const o=new Ze(t);o.colorSpace=Me;const c=new Ze(n);return{map:o,roughnessMap:c}}function s_(i=1.92,t=[]){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=512/2,a=s.createRadialGradient(r,r,16,r,r,r);a.addColorStop(0,"rgba(46, 8, 16, 1)"),a.addColorStop(.58,"rgba(84, 15, 28, 1)"),a.addColorStop(.76,"rgba(68, 12, 23, 0.94)"),a.addColorStop(.84,"rgba(128, 76, 38, 0.42)"),a.addColorStop(.88,"rgba(176, 134, 64, 0.28)"),a.addColorStop(.94,"rgba(92, 46, 26, 0.10)"),a.addColorStop(1,"rgba(28, 6, 12, 0)"),s.fillStyle=a,s.fillRect(0,0,512,512);const o=cs(7312);for(let h=0;h<1800;h+=1){const u=o()*Math.PI*2,f=Math.sqrt(o())*r*.9,d=r+Math.cos(u)*f,g=r+Math.sin(u)*f;s.fillStyle=o()>.5?"rgba(135, 32, 52, 0.08)":"rgba(22, 3, 8, 0.10)",s.fillRect(d,g,1.5,1.5)}s.save(),s.translate(r,r),s.strokeStyle="rgba(196, 154, 82, 0.26)",s.lineWidth=1.4,s.beginPath(),s.arc(0,0,r*.84,0,Math.PI*2),s.stroke();for(let h=0;h<24;h+=1){const u=h/24*Math.PI*2;s.save(),s.rotate(u),s.beginPath(),s.moveTo(r*.72,0),s.lineTo(r*.82,0),s.stroke(),s.beginPath(),s.arc(r*.84,0,2.2,0,Math.PI*2),s.fillStyle="rgba(214, 174, 98, 0.30)",s.fill(),s.restore()}s.restore();const c=s.createRadialGradient(r,r,4,r,r,r*.22);c.addColorStop(0,"rgba(6, 2, 4, 0.82)"),c.addColorStop(1,"rgba(6, 2, 4, 0)"),s.fillStyle=c,s.beginPath(),s.arc(r,r,r*.22,0,Math.PI*2),s.fill();for(const h of t){const u=(.5+h.x/(2*i))*512,f=(.5+h.z/(2*i))*512,d=h.w/(2*i)*512*1.42,g=h.d/(2*i)*512*1.42,v=Math.max(d,g,4);s.save(),s.translate(u,f),s.rotate(-h.rotY),s.scale(d/v,g/v);const m=s.createRadialGradient(0,0,v*.18,0,0,v);m.addColorStop(0,"rgba(5, 2, 4, 0.78)"),m.addColorStop(.62,"rgba(8, 3, 6, 0.48)"),m.addColorStop(1,"rgba(8, 3, 6, 0)"),s.fillStyle=m,s.beginPath(),s.arc(0,0,v,0,Math.PI*2),s.fill(),s.restore()}const l=new Ze(n);return l.colorSpace=Me,l}function r_(i,t){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256);const r=cs(i.charCodeAt(1)*137+19);for(let c=0;c<900;c+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)",s.fillRect(r()*256,r()*256,1.5,1.5);s.strokeStyle=t,s.globalAlpha=.38,s.lineWidth=1.15;const a=32;for(let c=-256;c<256*2;c+=a)s.beginPath(),s.moveTo(c,0),s.lineTo(c+256,256),s.stroke(),s.beginPath(),s.moveTo(c+256,0),s.lineTo(c,256),s.stroke();s.globalAlpha=.58,s.fillStyle=t;for(let c=a/2;c<256;c+=a)for(let l=a/2;l<256;l+=a)s.beginPath(),s.moveTo(l,c-4.2),s.lineTo(l+1.3,c-1.3),s.lineTo(l+4.2,c),s.lineTo(l+1.3,c+1.3),s.lineTo(l,c+4.2),s.lineTo(l-1.3,c+1.3),s.lineTo(l-4.2,c),s.lineTo(l-1.3,c-1.3),s.closePath(),s.fill();s.globalAlpha=1;const o=new Ze(n);return o.colorSpace=Me,o.wrapS=cn,o.wrapT=cn,o.repeat.set(2,2),o}function Pu(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),s=n.data;for(let a=0;a<256;a+=1)for(let o=0;o<256;o+=1){const c=(o+.5)/256-.5,l=(a+.5)/256-.5,h=Math.hypot(c,l);if(h>=.48)continue;const u=Math.max(0,1-h/.48),f=u*u*(3-2*u),d=Math.exp(-h*18.5)*.92,g=Math.pow(Math.max(0,1-Math.abs(c)/.47),2.35),v=Math.pow(Math.max(0,1-Math.abs(l)/.47),2.35),m=g*Math.exp(-Math.abs(l)*165)*.88,p=v*Math.exp(-Math.abs(c)*165)*.82,y=(c+l)*.70710678,S=(c-l)*.70710678,_=Math.pow(Math.max(0,1-Math.abs(y)/.34),2.5),L=Math.pow(Math.max(0,1-Math.abs(S)/.34),2.5),T=_*Math.exp(-Math.abs(S)*195)*.4,A=L*Math.exp(-Math.abs(y)*195)*.4,E=Math.min(1,(d+m+p+T+A)*f),M=Math.round(E*255);if(M<=0)continue;const x=(a*256+o)*4,b=Math.min(1,d*1.1+(m+p)*.45);s[x]=255,s[x+1]=Math.round(216+b*36),s[x+2]=Math.round(146+b*94),s[x+3]=M}e.putImageData(n,0,0);const r=new Ze(t);return r.colorSpace=Me,r}const Hn=`
vec3 evalBoughDisplacement(vec3 treePos, float tierNorm, float time, vec2 windTreeXZ, float treeOmega) {
  float r = length(treePos.xz);
  float maxR = max(0.18, 1.85 * (1.0 - tierNorm * 0.88));
  float rNorm = clamp(r / maxR, 0.0, 1.25);
  // Euler-Bernoulli cantilever deflection profile phi(s) = 0.5 * s^2 * (3 - s)
  float beamFlex = rNorm * rNorm * (1.5 - 0.5 * min(rNorm, 1.0));
  vec2 radialDir = r > 0.001 ? treePos.xz / r : vec2(1.0, 0.0);
  // Air-drag lag opposes Three.js +rotation.y tangential motion
  vec2 lagDir = vec2(-radialDir.y, radialDir.x);

  float gustPhase = dot(treePos.xz, vec2(0.85, 0.52)) * 1.35 + treePos.y * 0.9 - time * 1.35;
  float ambientHeave = (sin(gustPhase) * 0.65 + sin(gustPhase * 2.1 + 1.3) * 0.35) * 0.025 * (0.45 + 0.55 * tierNorm);
  vec2 horizOffset = windTreeXZ * (0.046 * (0.35 + 0.65 * tierNorm) * beamFlex)
                   + lagDir * (clamp(treeOmega, -4.5, 4.5) * 0.022 * r * beamFlex);
  float windMag = length(windTreeXZ);
  vec2 windDir = windMag > 0.001 ? windTreeXZ / windMag : vec2(1.0, 0.0);
  float vertOffset = (ambientHeave - windMag * 0.013 * dot(radialDir, windDir)) * beamFlex;
  return vec3(horizOffset.x, vertOffset, horizOffset.y);
}
`;function a_(i,t,e,n,s,r,a){const o=Math.hypot(i.x,i.z),c=Math.max(.18,1.85*(1-t*.88)),l=Wt.clamp(o/c,0,1.25),h=l*l*(1.5-.5*Math.min(l,1)),u=o>.001?i.x/o:1,f=o>.001?i.z/o:0,d=-f,g=u,v=(i.x*.85+i.z*.52)*1.35+i.y*.9-e*1.35,m=(Math.sin(v)*.65+Math.sin(v*2.1+1.3)*.35)*.025*(.45+.55*t),p=.046*(.35+.65*t)*h,S=Wt.clamp(r,-4.5,4.5)*.022*o*h,_=n*p+d*S,L=s*p+g*S,T=Math.hypot(n,s),A=T>.001?n/T:1,E=T>.001?s/T:0,M=(m-T*.013*(u*A+f*E))*h;return a.set(_,M,L)}const Rr=`
vec2 evalHelixWave(vec3 pTree, float uWave, float treeHeight) {
  if (uWave < 0.0) return vec2(0.0, 0.0);
  float hNorm = clamp((pTree.y - 0.22) / max(1.0, treeHeight - 0.12), 0.0, 1.0);
  float azimuth = atan(pTree.z, pTree.x);
  float targetAng = hNorm * 16.3362818; // 2.6 * 2pi ascending spiral
  float dTheta = mod(targetAng - azimuth + 3.14159265, 6.2831853) - 3.14159265;
  float helixCoord = clamp(hNorm - dTheta * 0.028, 0.0, 1.08);
  float waveOn = smoothstep(uWave + 0.04, uWave - 0.10, helixCoord);
  float flash = exp(-pow((helixCoord - uWave) * 12.0, 2.0)) * smoothstep(1.32, 1.02, uWave);
  return vec2(waveOn, flash);
}
`;function o_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xi(i){return i<=0?1.85:i>=1?.08:1.82*Math.pow(1-i*.94,.88)+Math.sin(i*Math.PI*5.2)*.05*(1-i)}function c_(){const i=(l,h,u,f)=>{const d=new mi(u,f,2,3);d.translate(0,f*.45,0);const g=d.attributes.position;for(let y=0;y<g.count;y+=1){const S=g.getX(y),L=g.getY(y)/f,T=-L*L*.1+S*S*.34;g.setZ(y,T)}d.rotateX(h),d.rotateY(l),d.computeVertexNormals();const v=d.attributes.normal,m=new R,p=new R;for(let y=0;y<g.count;y+=1)m.fromBufferAttribute(v,y),p.set(g.getX(y)*1.35,g.getY(y)*.55+.22,g.getZ(y)*1.35+.24).normalize(),m.lerp(p,.65).normalize(),v.setXYZ(y,m.x,m.y,m.z);return d},t=[i(0,-.18,.34,.4),i(Math.PI*.38,.14,.29,.36),i(-Math.PI*.38,.2,.28,.35)],e=t.reduce((l,h)=>l+h.attributes.position.count,0),n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),a=[];let o=0;for(const l of t){const h=l.attributes.position.count;n.set(l.attributes.position.array,o*3),s.set(l.attributes.normal.array,o*3),r.set(l.attributes.uv.array,o*2);for(const u of Array.from(l.index.array))a.push(u+o);o+=h,l.dispose()}const c=new ae;return c.setAttribute("position",new he(n,3)),c.setAttribute("normal",new he(s,3)),c.setAttribute("uv",new he(r,2)),c.setIndex(a),c}function nh(i,t,e,n=.011){const s=new gn(i,t,e,3,3,3),r=s.attributes.position,a=Math.max(.001,i*.5-n),o=Math.max(.001,t*.5-n),c=Math.max(.001,e*.5-n),l=new R,h=new R;for(let u=0;u<r.count;u+=1){const f=r.getX(u),d=r.getY(u),g=r.getZ(u);l.set(Wt.clamp(f,-a,a),Wt.clamp(d,-o,o),Wt.clamp(g,-c,c)),h.set(f-l.x,d-l.y,g-l.z);const v=h.length();v>1e-5&&(h.multiplyScalar(n/v),r.setXYZ(u,l.x+h.x,l.y+h.y,l.z+h.z))}return s.computeVertexNormals(),s}function l_(){const i=new rs([new R(0,0,0),new R(.038,.044,.016),new R(.082,.036,0),new R(.072,.006,-.014),new R(.004,.002,0)]),t=22,e=[],n=[],s=new R(0,0,1);for(let a=0;a<=t;a+=1){const o=a/t,c=i.getPoint(o),l=i.getTangent(o).normalize(),h=new R().crossVectors(l,s).normalize(),f=.017*(.25+.75*Math.sin(o*Math.PI));if(e.push(c.x,c.y,c.z-f+h.z*.002,c.x,c.y,c.z+f+h.z*.002),a<t){const d=a*2;n.push(d,d+1,d+2,d+1,d+3,d+2)}}const r=new ae;return r.setAttribute("position",new Yt(e,3)),r.setIndex(n),r.computeVertexNormals(),r}function ih(i,t){const e=new rs([new R(0,.006,0),new R(i*.45,.012,.015),new R(i*.85,-t*.35,.025),new R(i,-t,.032)]),n=14,s=[],r=[];for(let o=0;o<=n;o+=1){const c=o/n,l=e.getPoint(c),h=.014*(.75+.35*c);if(s.push(l.x,l.y,l.z-h,l.x,l.y,l.z+h),o<n){const u=o*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const a=new ae;return a.setAttribute("position",new Yt(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function h_(i=1.92){const s=[],r=[],a=[];for(let l=0;l<=14;l+=1){const h=l/14;for(let u=0;u<=72;u+=1){const f=u/72*Math.PI*2,d=1+.014*Math.cos(f*13)*Math.pow(h,1.5),g=Wt.lerp(.09,i,h)*d,v=Math.cos(f)*g,m=Math.sin(f)*g,p=Math.sin(f*13+Math.sin(h*4.5)*.42)*.013*Math.sin(h*Math.PI),y=.008+.036*Math.pow(1-h,1.35)+p;s.push(v,y,m),r.push(.5+v/(2*i),.5-m/(2*i))}}const o=73;for(let l=0;l<14;l+=1)for(let h=0;h<72;h+=1){const u=l*o+h,f=u+1,d=(l+1)*o+h,g=d+1;a.push(u,d,f,f,d,g)}const c=new ae;return c.setAttribute("position",new Yt(s,3)),c.setAttribute("uv",new Yt(r,2)),c.setIndex(a),c.computeVertexNormals(),c}const u_=[{pos:[.92,.7],size:[.54,.35,.46],rotY:.38,wrap:"#7d1424",stripe:"#d45a6c",ribbon:"#ecc878",metalness:.22},{pos:[-.8,.84],size:[.45,.46,.45],rotY:-.46,wrap:"#173a31",stripe:"#468c76",ribbon:"#f2d082",metalness:.25},{pos:[.16,1.04],size:[.42,.24,.38],rotY:.14,wrap:"#c5a268",stripe:"#efe0b4",ribbon:"#8c1527",metalness:.46},{pos:[-1.14,.24],size:[.5,.33,.42],rotY:.82,wrap:"#efe8dd",stripe:"#cab89e",ribbon:"#a51d30",metalness:.15},{pos:[1.1,-.24],size:[.44,.4,.44],rotY:-.75,wrap:"#1f3052",stripe:"#5678b2",ribbon:"#f3d48c",metalness:.32},{pos:[-.45,-.94],size:[.48,.31,.4],rotY:.22,wrap:"#8d1b2d",stripe:"#d66072",ribbon:"#f5dfa0",metalness:.22},{pos:[.52,-.9],size:[.38,.27,.36],rotY:-.35,wrap:"#d5bb86",stripe:"#f2e3bd",ribbon:"#1c4d3e",metalness:.44}];function d_(){const i=new Ee,t=[],e=[],n=l_(),s=new Kn(.022,10,8),r=ih(.11,.065),a=ih(-.095,.058);t.push(n,s,r,a);for(const o of u_){const[c,l,h]=o.size;e.push({x:o.pos[0],z:o.pos[1],w:c,d:h,rotY:o.rotY});const u=r_(o.wrap,o.stripe);t.push(u);const f=new je({map:u,roughness:.4,metalness:o.metalness}),d=new An({color:o.ribbon,metalness:.68,roughness:.22,clearcoat:.65,clearcoatRoughness:.14,side:Fe});t.push(f,d);const g=new Ee,v=Math.min(c,h)*.135,m=nh(c,l*.88,h,.011),p=nh(c*1.045,l*.18,h*1.045,.009),y=new gn(c*1.018,l*.86,v),S=new gn(v,l*.86,h*1.018),_=new gn(c*1.062,l*.194,v*1.04),L=new gn(v*1.02,l*.2,h*1.062);t.push(m,p,y,S,_,L);const T=new Xt(m,f);T.position.y=l*.44,T.castShadow=!0,T.receiveShadow=!0;const A=new Xt(p,f);A.position.y=l*.94,A.castShadow=!0,A.receiveShadow=!0;const E=new Xt(y,d);E.position.y=l*.435;const M=new Xt(S,d);M.position.y=l*.435;const x=new Xt(_,d);x.position.y=l*.942;const b=new Xt(L,d);b.position.y=l*.942;const I=new Ee;I.position.y=l*1.044;for(let G=0;G<6;G+=1){const K=new Xt(n,d);K.rotation.y=G/6*Math.PI*2+.25,K.rotation.z=G%2===0?.08:.24;const W=G%2===0?1.05:.86;K.scale.setScalar(W),I.add(K)}const N=new Xt(s,d);N.scale.set(1.2,.72,1.2),N.position.y=.012;const U=new Xt(r,d);U.rotation.y=.42;const H=new Xt(a,d);H.rotation.y=.15,I.add(N,U,H),g.add(T,A,E,M,x,b,I),g.position.set(o.pos[0],.016,o.pos[1]),g.rotation.y=o.rotY,i.add(g)}return{group:i,footprints:e,disposables:t}}function f_(){const i=o_(25122026),t=new Ee;t.name="nordmann-fir-root";const e=4.72,n=.66,s=[],r={uTime:{value:0},uLit:{value:0},uWaveY:{value:-1.2},uWave:{value:-1},uTreeHeight:{value:e},uGustVel:{value:0},uWindTree:{value:new ut(0,0)},uTreeOmega:{value:0},uRayNeo:{value:0}},a=e_();s.push(a.map,a.bumpMap);const o=new je({map:a.map,bumpMap:a.bumpMap,bumpScale:.04,roughness:.92,metalness:.02});s.push(o);const c=new Fs(.038,.175,e-.15,16,12);c.translate(0,(e-.15)/2+.06,0);const l=c.attributes.position;for(let F=0;F<l.count;F+=1){const Z=l.getY(F),ct=Math.sin(Z*1.15)*.028*(Z/e),et=Math.cos(Z*.9)*.022*(Z/e);l.setX(F,l.getX(F)+ct),l.setZ(F,l.getZ(F)+et)}c.computeVertexNormals(),s.push(c);const h=new Xt(c,o);h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=new Ee,f=d_(),d=1.92,g=s_(d,f.footprints);s.push(g);const v=h_(d),m=new An({map:g,color:new ft("#8c1d34"),roughness:.86,metalness:.05,sheen:1,sheenRoughness:.36,sheenColor:new ft("#cf3e58"),transparent:!0,depthWrite:!1});s.push(v,m);const p=new Xt(v,m);p.receiveShadow=!0,u.add(p),u.add(f.group),s.push(...f.disposables);const y=new Cs("#ffbd72",.04,4.6,1.5);y.position.set(-1.35,.72,1.45);const S=new Cs("#ffaa58",.04,4.6,1.5);S.position.set(1.42,.68,1.32);const _=new Cs("#ffd296",.03,4.2,1.5);_.position.set(0,.56,-1.65),u.add(y,S,_),t.add(u);const L=[],T=[],A=[],E=[],M=[],x=[],b=new ve,I=new R(0,1,0),N=19;for(let F=0;F<N;F+=1){const Z=F/(N-1),ct=n+Z*(e-n-.18),et=Xi(Z),pt=Math.max(4,Math.round(13-Z*8.5)),Et=F*2.39996+(i()-.5)*.28;for(let dt=0;dt<pt;dt+=1){const St=Et+dt/pt*Math.PI*2+(i()-.5)*.24,B=et*(.86+i()*.28),tt=(.34-Z*.28)*B*(.8+i()*.35),D=Math.cos(St),Pt=Math.sin(St),Mt=new R(0,ct,0),Lt=new R(D*B*.56,ct-tt*.65,Pt*B*.56),gt=new R(D*B,ct-tt*.42+(Z>.72?.08:0),Pt*B),Ht=new wc(Mt,Lt,gt);for(let q=0;q<3;q+=1){const Q=Ht.getPoint(q/3),J=Ht.getPoint((q+1)/3),Ct=Q.clone().add(J).multiplyScalar(.5),lt=J.clone().sub(Q),$=lt.length();b.position.copy(Ct),b.quaternion.setFromUnitVectors(I,lt.clone().normalize());const zt=(1-q*.26)*(.028-Z*.015);b.scale.set(zt,$*1.04,zt),b.updateMatrix(),M.push(b.matrix.clone()),x.push(Z)}const yt=Ht.getPoint(.92);yt.x+=D*.07,yt.z+=Pt*.07,yt.y-=.028;const P={position:yt.clone(),tierNorm:Z,tierIndex:F,angle:St,radius:B*.95+.07};A.push(P),(dt%2===0||B>.92)&&L.push(P);const w=Ht.getPoint(.45+i()*.34);T.push({position:w,tierNorm:Z,tierIndex:F,angle:St,radius:B*.55});const V=Math.max(7,Math.round(14+B*10));for(let q=0;q<V;q+=1){const Q=.18+q/Math.max(1,V-1)*.84,J=Ht.getPoint(Math.min(1,Q)),Ct=Ht.getTangent(Math.min(1,Q)).normalize(),lt=new R(-Pt,0,D),$=q%3===0?0:q%2===0?1:-1,zt=$*(.07+Q*.22*(1-Z*.35))*(.55+i()*.6),ot=J.clone().addScaledVector(lt,zt).add(new R((i()-.5)*.07,(i()-.42)*.09,(i()-.5)*.07)),vt=Ct.clone().addScaledVector(lt,$*(.38+i()*.35)).add(new R(0,.22+(i()-.35)*.36+Z*.28,0)).normalize();b.position.copy(ot),b.quaternion.setFromUnitVectors(I,vt),b.rotateY((i()-.5)*1.15);const Ut=(.64+(1-Z)*.34)*(.76+Q*.28)*(.8+i()*.34);b.scale.set(Ut*(.9+i()*.25),Ut*(.92+i()*.25),Ut),b.updateMatrix();const Ft=Wt.clamp((Q-.15)*.95,0,1),mt=new ft().setRGB(.54+Ft*.44+(i()-.5)*.08,.62+Ft*.42+(i()-.5)*.1,.58+Ft*.32+(i()-.5)*.08),qt=Wt.smoothstep(Q,.5,.96)*(.55+.45*Z);E.push({matrix:b.matrix.clone(),tint:mt,tierNorm:Wt.clamp(ot.y/e,0,1),seed:i(),frostExposure:qt})}}}for(let F=0;F<42;F+=1){const Z=F/42,ct=F*2.39996,et=(1-Z)*.26,pt=e-.72+Z*.62;b.position.set(Math.cos(ct)*et,pt,Math.sin(ct)*et);const Et=new R(Math.cos(ct)*(.65-Z*.4),.75+Z*.35,Math.sin(ct)*(.65-Z*.4)).normalize();b.quaternion.setFromUnitVectors(I,Et);const dt=.66-Z*.22+i()*.14;b.scale.set(dt,dt,dt),b.updateMatrix(),E.push({matrix:b.matrix.clone(),tint:new ft(.82,.96,.86),tierNorm:Wt.clamp(pt/e,0,1),seed:i(),frostExposure:.72})}for(let F=0;F<480;F+=1){const Z=Math.pow(i(),.86)*.9,ct=n+.1+Z*(e-n-.55),et=Xi(Z)*.46,pt=i()*Math.PI*2,Et=et*(.28+i()*.72);b.position.set(Math.cos(pt)*Et,ct,Math.sin(pt)*Et);const dt=new R(Math.cos(pt)*.85,.35+(i()-.4)*.3,Math.sin(pt)*.85).normalize();b.quaternion.setFromUnitVectors(I,dt);const St=.85+(1-Z)*.48;b.scale.set(St,St*.88,St),b.updateMatrix(),E.push({matrix:b.matrix.clone(),tint:new ft(.38,.49,.43),tierNorm:Z,seed:i(),frostExposure:0})}const U=new Fs(.65,1,1,6);U.setAttribute("aTier",new Ke(new Float32Array(x),1));const H=new je({color:"#3c291d",roughness:.9,metalness:.04});H.onBeforeCompile=F=>{F.uniforms.uTime=r.uTime,F.uniforms.uWindTree=r.uWindTree,F.uniforms.uTreeOmega=r.uTreeOmega,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        ${Hn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`)};const G=new Xn(U,H,M.length);M.forEach((F,Z)=>G.setMatrixAt(Z,F)),G.instanceMatrix.needsUpdate=!0,G.castShadow=!1,G.receiveShadow=!0,t.add(G),s.push(U,H);const K=t_();s.push(K.map,K.bumpMap,K.roughnessMap);const W=c_(),it=new Float32Array(E.length),at=new Float32Array(E.length),rt=new Float32Array(E.length);for(let F=0;F<E.length;F+=1)it[F]=E[F].tierNorm,at[F]=E[F].seed,rt[F]=E[F].frostExposure;W.setAttribute("aTier",new Ke(it,1)),W.setAttribute("aSeed",new Ke(at,1)),W.setAttribute("aFrostExposure",new Ke(rt,1)),s.push(W);const bt=new je({map:K.map,bumpMap:K.bumpMap,bumpScale:.026,roughnessMap:K.roughnessMap,roughness:.6,metalness:.04,alphaTest:.38,envMapIntensity:.34,side:Fe});bt.onBeforeCompile=F=>{F.uniforms.uTime=r.uTime,F.uniforms.uLit=r.uLit,F.uniforms.uWaveY=r.uWaveY,F.uniforms.uWave=r.uWave,F.uniforms.uTreeHeight=r.uTreeHeight,F.uniforms.uGustVel=r.uGustVel,F.uniforms.uWindTree=r.uWindTree,F.uniforms.uTreeOmega=r.uTreeOmega,F.uniforms.uRayNeo=r.uRayNeo,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        attribute float aSeed;
        attribute float aFrostExposure;
        uniform float uTime;
        uniform float uGustVel;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        varying vec3 vTreePos;
        varying vec3 vTreeNormal;
        varying vec2 vSprayUv;
        varying float vSeed;
        varying float vTier;
        varying float vFrostExposure;
        ${Hn}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        // Secondary high-frequency needle-tip flutter (~2.1 Hz) layered atop primary bough heave
        float tipFlex = smoothstep(0.05, 0.40, transformed.y);
        float flutter = sin(uTime * 13.0 + aSeed * 19.0 + aTier * 7.0) * (0.004 + abs(uGustVel) * 0.006) * tipFlex;
        transformed.x += flutter;
        transformed.z += cos(uTime * 10.5 + aSeed * 15.0) * 0.003 * tipFlex;`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        vec3 xmasLocalN = objectNormal;
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          xmasLocalN = mat3(instanceMatrix) * xmasLocalN;
        #endif
        vec3 xmasDisp = evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition.xyz += xmasDisp;
        vTreePos = mvPosition.xyz;
        // Subtle normal tilt during bough heave so moonlight & golden speculars ripple naturally
        vTreeNormal = normalize(xmasLocalN + vec3(-xmasDisp.x * 0.85, 0.0, -xmasDisp.z * 0.85));
        vSeed = aSeed;
        vTier = aTier;
        vFrostExposure = aFrostExposure;
        vSprayUv = uv;
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uLit;
        uniform float uWaveY;
        uniform float uWave;
        uniform float uTreeHeight;
        uniform float uRayNeo;
        varying vec3 vTreePos;
        varying vec3 vTreeNormal;
        varying vec2 vSprayUv;
        varying float vSeed;
        varying float vTier;
        varying float vFrostExposure;
        ${Rr}`).replace("#include <color_fragment>",`#include <color_fragment>
        // Procedural outer-tip snow frosting AFTER instanceColor so snow stays crisp winter white (never dyed muddy green!)
        vec2 xmasHelix = evalHelixWave(vTreePos, uWave, uTreeHeight);
        float xmasLitState = max(uLit, xmasHelix.x * 0.95);
        float upFacing = smoothstep(-0.06, 0.58, normalize(vTreeNormal).y);
        float tipMask = vFrostExposure * smoothstep(0.30, 0.88, vSprayUv.y) * upFacing;
        float frostHash = fract(sin(dot(floor(vSprayUv * 108.0), vec2(12.9898, 78.233))) * 43758.5453);
        float xmasFrost = smoothstep(0.24, 0.66, tipMask + (frostHash - 0.44) * 0.24);
        vec3 coolSnow = vec3(0.86, 0.93, 1.0);
        vec3 warmSnow = vec3(1.0, 0.93, 0.82);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(coolSnow, warmSnow, xmasLitState * 0.46), xmasFrost * 0.88);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.25, xmasFrost);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float viewDot = clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0);
        float fresnelRim = pow(1.0 - viewDot, 2.2);

        // Cool silver moonlight frost rim when dark
        vec3 moonRim = vec3(0.052, 0.092, 0.175) * fresnelRim * (1.0 - xmasLitState * 0.78) * (1.0 - uRayNeo * 0.45);
        // Subtle diamond-dust ice crystal micro-glints on frosted outer bough tips
        float glintSpark = step(0.965, fract(sin(dot(floor(vSprayUv * 140.0 + vSeed * 13.0), vec2(39.346, 11.135))) * 95112.1));
        vec3 frostGlint = mix(vec3(0.35, 0.55, 0.85), vec3(1.0, 0.85, 0.52), xmasLitState) * xmasFrost * glintSpark * fresnelRim * 0.42;

        // Warm subsurface emerald-amber bounce inside lit pine shoots
        float warmTwinkle = 0.88 + 0.12 * sin(uTime * 2.2 + vSeed * 25.0);
        vec3 innerGlow = mix(vec3(0.02, 0.085, 0.038), vec3(0.42, 0.24, 0.06), fresnelRim) * xmasLitState * 0.28 * warmTwinkle;
        // 2.6-turn helical golden ignition crest sweeping around each azimuth!
        vec3 crestGlow = vec3(1.55, 0.92, 0.30) * xmasHelix.y * (0.55 + fresnelRim * 0.85);
        totalEmissiveRadiance += moonRim + frostGlint + innerGlow + crestGlow;`)},s.push(bt);const Nt=new Xn(W,bt,E.length);Nt.name="nordmann-fir-needles";for(let F=0;F<E.length;F+=1)Nt.setMatrixAt(F,E[F].matrix),Nt.setColorAt(F,E[F].tint);return Nt.instanceMatrix.needsUpdate=!0,Nt.instanceColor&&(Nt.instanceColor.needsUpdate=!0),Nt.castShadow=!0,Nt.receiveShadow=!0,t.add(Nt),{group:t,baseDecorGroup:u,uniforms:r,outerAnchors:L,innerAnchors:T,allBoughTips:A,treeHeight:e,updateBaseLights:(F,Z)=>{const ct=Wt.smoothstep(Z-.55,-.35,.45),et=Math.max(F,ct);y.intensity=.04+1.65*et,S.intensity=.04+1.55*et,_.intensity=.03+1.2*et},dispose:()=>{s.forEach(F=>F.dispose())}}}function p_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function m_(i,t,e,n,s){const a=[-1,-.5,0,.5,1],o=[],c=[],l=[],h=[],u=[];for(let d=0;d<=e;d+=1){const g=d/e,v=i.getPoint(g),m=i.getTangent(g).normalize(),p=Math.hypot(v.x,v.z),y=p>1e-4?new R(v.x/p,0,v.z/p):new R(1,0,0),S=new R(y.x*.55,.835,y.z*.55).normalize(),_=S.clone().addScaledVector(m,-S.dot(m)).normalize(),L=Math.sin(g*Math.PI*15+n)*.48+Math.cos(g*Math.PI*6)*.18;_.applyAxisAngle(m,L).normalize();const T=new R().crossVectors(m,_).normalize();T.dot(y)<0&&T.negate();const A=t*(.86+.18*Math.sin(g*Math.PI*14+n)),E=Wt.clamp((v.y-.55)/Math.max(1,s-.7),0,1);for(let M=0;M<5;M+=1){const x=a[M],b=(1-x*x)*.0042,I=v.x+_.x*(x*A)+T.x*b,N=v.y+_.y*(x*A)+T.y*b,U=v.z+_.z*(x*A)+T.z*b;o.push(I,N,U),c.push(g*2.4,(x+1)*.5),l.push(m.x,m.y,m.z),h.push(E)}if(d<e){const M=d*5,x=(d+1)*5;for(let b=0;b<4;b+=1)u.push(M+b,M+b+1,x+b),u.push(M+b+1,x+b+1,x+b)}}const f=new ae;return f.setAttribute("position",new Yt(o,3)),f.setAttribute("uv",new Yt(c,2)),f.setAttribute("aTangent",new Yt(l,3)),f.setAttribute("aTier",new Yt(h,1)),f.setIndex(u),f.computeVertexNormals(),f}function sh(i,t,e,n,s,r,a,o){const c=[];for(let u=0;u<=t;u+=1){const f=u/t,d=s+f*r,g=.62+d*(i-.86),v=n+f*Math.PI*2*e,m=u%3===1?o*.955:o,p=Xi(d)*m+.036;c.push({t:d,ang:v,r:p,y:g})}const l=[],h=5;for(let u=0;u<t;u+=1){const f=c[u],d=c[u+1],g=u===t-1?h:h-1;for(let v=0;v<=g;v+=1){const m=v/h,p=Wt.lerp(f.t,d.t,m),y=Wt.lerp(f.ang,d.ang,m),S=4*m*(1-m),_=a*(1-p*.54),L=Wt.lerp(f.y,d.y,m)-_*S,T=Wt.lerp(f.r,d.r,m)-.022*S;l.push(new R(Math.cos(y)*T,L,Math.sin(y)*T))}}return new rs(l,!1,"centripetal",.38)}function g_(i,t){const n=[],s=[],r=[],a=[];let o=0;const c=new R(0,1,0);for(const h of i){const u=h.pts;if(!(u.length<2)){for(let f=0;f<u.length;f+=1){const d=u[f],g=u[Math.max(0,f-1)],m=u[Math.min(u.length-1,f+1)].clone().sub(g).normalize();let p=new R().crossVectors(m,c);p.lengthSq()<1e-5&&(p=new R(1,0,0)),p.normalize();const y=new R().crossVectors(p,m).normalize();for(let S=0;S<4;S+=1){const _=S/4*Math.PI*2,L=p.x*Math.cos(_)+y.x*Math.sin(_),T=p.y*Math.cos(_)+y.y*Math.sin(_),A=p.z*Math.cos(_)+y.z*Math.sin(_);n.push(d.x+L*t,d.y+T*t,d.z+A*t),s.push(L,T,A),r.push(h.tierNorm)}}for(let f=0;f<u.length-1;f+=1){const d=o+f*4,g=o+(f+1)*4;for(let v=0;v<4;v+=1){const m=(v+1)%4;a.push(d+v,g+v,d+m),a.push(d+m,g+v,g+m)}}o+=u.length*4}}const l=new ae;return l.setAttribute("position",new Yt(n,3)),l.setAttribute("normal",new Yt(s,3)),l.setAttribute("aTier",new Yt(r,1)),l.setIndex(a),l}function v_(i,t=[]){const e=p_(771225),n=new Ee;n.name="garlands-and-lights";const s=[],r={uTime:{value:0},uLit:{value:0},uWaveY:{value:-1.2},uWave:{value:-1},uTreeHeight:{value:i},uWindTree:{value:new ut(0,0)},uTreeOmega:{value:0}},a=n_();s.push(a.map,a.roughnessMap);const o=new An({map:a.map,roughnessMap:a.roughnessMap,color:new ft("#fde6ae"),emissive:new ft("#8f631e"),emissiveIntensity:.08,metalness:.44,roughness:.28,clearcoat:.75,clearcoatRoughness:.16,envMapIntensity:1.8,transparent:!0,opacity:.92,depthWrite:!1,side:Fe});o.onBeforeCompile=B=>{B.uniforms.uTime=r.uTime,B.uniforms.uLit=r.uLit,B.uniforms.uWave=r.uWave,B.uniforms.uTreeHeight=r.uTreeHeight,B.uniforms.uWindTree=r.uWindTree,B.uniforms.uTreeOmega=r.uTreeOmega,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aTangent;
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        varying vec3 vTreePos;
        varying vec3 vRibTangentView;
        ${Hn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        vTreePos = mvPosition.xyz;
        vRibTangentView = normalize(normalMatrix * aTangent);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uLit;
        uniform float uWave;
        uniform float uTreeHeight;
        varying vec3 vTreePos;
        varying vec3 vRibTangentView;
        ${Rr}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec2 ribHelix = evalHelixWave(vTreePos, uWave, uTreeHeight);
        float ribLit = max(uLit, ribHelix.x);
        // Longitudinal Kajiya-Kay anisotropic spun-gold silk organza sheen
        vec3 viewDir = normalize(vViewPosition);
        vec3 lightDir = normalize(vec3(0.35, 0.82, 0.45));
        vec3 halfDir = normalize(viewDir + lightDir);
        vec3 T = normalize(vRibTangentView);
        float tDotH = clamp(dot(T, halfDir), -1.0, 1.0);
        float sinTH = sqrt(max(0.0, 1.0 - tDotH * tDotH));
        float anisoSpec = pow(sinTH, 26.0);

        float ndv = clamp(abs(dot(normalize(vNormal), viewDir)), 0.0, 1.0);
        float fresnelRim = pow(1.0 - ndv, 2.0);
        float selvedgeMask = smoothstep(0.34, 0.48, abs(vMapUv.y - 0.5));
        diffuseColor.a = clamp(mix(0.58, 0.96, max(selvedgeMask, fresnelRim * 0.72)), 0.0, 1.0);

        vec3 silkSheen = vec3(1.0, 0.88, 0.56) * anisoSpec * (0.14 + ribLit * 0.46);
        totalEmissiveRadiance += silkSheen
          + vec3(0.36, 0.24, 0.08) * (0.04 + ribLit * 0.34)
          + vec3(1.25, 0.84, 0.32) * ribHelix.y;`)},s.push(o);const c=[{halfW:.026,pins:16,turns:2.95,phase:.35,tStart:.05,tSpan:.82,sag:.095,radScale:1.025},{halfW:.016,pins:15,turns:2.85,phase:.35+Math.PI,tStart:.07,tSpan:.8,sag:.082,radScale:1.015}];for(const B of c){const tt=sh(i,B.pins,B.turns,B.phase,B.tStart,B.tSpan,B.sag,B.radScale),D=m_(tt,B.halfW,240,B.phase,i),Pt=new Xt(D,o);n.add(Pt),s.push(D)}const l=sh(i,20,3.85,1.65,.06,.81,.078,1.02),h=new Bs(l,260,.0023,5,!1),u=h.attributes.position,f=new Float32Array(u.count);for(let B=0;B<u.count;B+=1)f[B]=Wt.clamp((u.getY(B)-.55)/Math.max(1,i-.7),0,1);h.setAttribute("aTier",new he(f,1));const d=new je({color:"#e7c272",metalness:.88,roughness:.24});d.onBeforeCompile=B=>{B.uniforms.uTime=r.uTime,B.uniforms.uWindTree=r.uWindTree,B.uniforms.uTreeOmega=r.uTreeOmega,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        ${Hn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`)};const g=new Xt(h,d);n.add(g),s.push(h,d);const v=380,m=new ve,p=new ft("#fbf4e6"),y=new ft("#f2deb0"),S=new ft("#e5ba60"),_=[],L=[],T=new Float32Array(v);for(let B=0;B<v;B+=1){const tt=B/(v-1),D=l.getPoint(tt);m.position.copy(D);const Pt=B%6;let Mt=.0102,Lt=p;Pt===0?(Mt=.0168,Lt=y):Pt===1||Pt===5?(Mt=.0076,Lt=S):Pt===3&&(Mt=.0126,Lt=p),m.scale.setScalar(Mt),m.updateMatrix(),_.push(m.matrix.clone()),L.push(Lt),T[B]=Wt.clamp((D.y-.55)/Math.max(1,i-.7),0,1)}const A=new Kn(1,10,8);A.setAttribute("aTier",new Ke(T,1));const E=new An({color:"#ffffff",metalness:.48,roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2.1});E.onBeforeCompile=B=>{B.uniforms.uTime=r.uTime,B.uniforms.uWindTree=r.uWindTree,B.uniforms.uTreeOmega=r.uTreeOmega,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        ${Hn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`)};const M=new Xn(A,E,v);_.forEach((B,tt)=>{M.setMatrixAt(tt,B),M.setColorAt(tt,L[tt])}),M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),n.add(M),s.push(A,E);const x=Math.PI*2,b=[...t].filter(B=>B.tierNorm<=.94).sort((B,tt)=>{if(B.tierIndex!==tt.tierIndex)return B.tierIndex-tt.tierIndex;const D=(B.angle%x+x)%x,Pt=(tt.angle%x+x)%x;return D-Pt}),I=[];for(let B=0;B<b.length;B+=1){const tt=b[B];if(tt.tierNorm>.88&&B%3!==0)continue;const D=.92+e()*.11;I.push({pos:new R(tt.position.x*D,tt.position.y+.012,tt.position.z*D),tierNorm:tt.tierNorm,tierIndex:tt.tierIndex})}const N=[],U=[],H=1.65,G=Math.cosh(H)-1;for(let B=0;B<I.length-1;B+=1){const tt=I[B],D=I[B+1],Pt=tt.pos.distanceTo(D.pos);if(Pt>1.85||Math.abs(D.tierIndex-tt.tierIndex)>1)continue;const Mt=.048+.078*Pt,Lt=[],gt=6;for(let P=0;P<=gt;P+=1){const w=P/gt,V=new R().lerpVectors(tt.pos,D.pos,w),q=Mt*(Math.cosh(H)-Math.cosh(H*(2*w-1)))/G;V.y-=q;const Q=1-.032*(4*w*(1-w));V.x*=Q,V.z*=Q,Lt.push(V)}const Ht=.5*(tt.tierNorm+D.tierNorm);U.push({pts:Lt,tierNorm:Ht});const yt=Ht>.86?1:Math.max(2,Math.min(4,Math.round(Pt*3.3)));for(let P=0;P<yt;P+=1){const w=(P+.4+(e()-.5)*.22)/yt,V=Wt.clamp(w,.06,.94),q=new R().lerpVectors(tt.pos,D.pos,V),Q=Mt*(Math.cosh(H)-Math.cosh(H*(2*V-1)))/G;q.y-=Q+.006;const J=.98+(e()-.5)*.09;q.x*=J,q.z*=J,N.push({pos:q,scale:.86+e()*.32,tierNorm:Ht,isInner:!1})}}const K=128;for(let B=0;B<K;B+=1){const tt=B/(K-1),D=Math.pow(tt,.92)*.86+.03,Pt=.68+D*(i-.88)+(e()-.5)*.08,Mt=Xi(D)*(.46+e()*.22),Lt=B*2.39996+(e()-.5)*.35;N.push({pos:new R(Math.cos(Lt)*Mt,Pt,Math.sin(Lt)*Mt),scale:1.14+e()*.26,tierNorm:D,isInner:!0})}if(N.length===0)for(let B=0;B<320;B+=1){const tt=B/320*.88+.03,D=.68+tt*(i-.88),Pt=Xi(tt)*.84,Mt=B*2.39996;N.push({pos:new R(Math.cos(Mt)*Pt,D,Math.sin(Mt)*Pt),scale:.9,tierNorm:tt,isInner:!1})}if(U.length>0){const B=g_(U,.0028),tt=new je({color:"#112218",roughness:.78,metalness:.12});tt.onBeforeCompile=Pt=>{Pt.uniforms.uTime=r.uTime,Pt.uniforms.uWindTree=r.uWindTree,Pt.uniforms.uTreeOmega=r.uTreeOmega,Pt.vertexShader=Pt.vertexShader.replace("#include <common>",`#include <common>
          attribute float aTier;
          uniform float uTime;
          uniform vec2 uWindTree;
          uniform float uTreeOmega;
          ${Hn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
          mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
          mvPosition = modelViewMatrix * mvPosition;
          gl_Position = projectionMatrix * mvPosition;`)};const D=new Xt(B,tt);D.name="fairy-catenary-wires",n.add(D),s.push(B,tt)}const W=N.length,it=new Kn(.012,10,8);it.scale(.72,1.36,.72);const at=new Float32Array(W),rt=new Float32Array(W),bt=new Float32Array(W*2),Nt=new Float32Array(W*3),F=[];for(let B=0;B<W;B+=1){const tt=N[B];Nt[B*3]=tt.pos.x,Nt[B*3+1]=tt.pos.y,Nt[B*3+2]=tt.pos.z,m.position.copy(tt.pos),m.rotation.set((e()-.5)*.25,e()*Math.PI*2,(e()-.5)*.25),m.scale.setScalar(tt.scale),m.updateMatrix(),F.push(m.matrix.clone()),at[B]=tt.tierNorm,rt[B]=e()*Math.PI*2,bt[B*2]=e(),bt[B*2+1]=tt.isInner?.35+e()*.35:e()}m.rotation.set(0,0,0),it.setAttribute("aTier",new Ke(at,1)),it.setAttribute("aPhase",new Ke(rt,1)),it.setAttribute("aSeed",new Ke(bt,2));const Z=new fe({uniforms:r,toneMapped:!1,vertexShader:`
      attribute float aTier;
      attribute float aPhase;
      attribute vec2 aSeed;
      uniform float uTime;
      uniform float uLit;
      uniform float uWave;
      uniform float uTreeHeight;
      uniform vec2 uWindTree;
      uniform float uTreeOmega;
      varying float vLitVal;
      varying float vTwinkle;
      varying float vFlash;
      varying float vWarmSeed;
      varying vec3 vViewNormal;
      varying vec3 vViewDir;
      ${Hn}
      ${Rr}

      void main() {
        vec3 instCenter = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        vec3 boughDisp = evalBoughDisplacement(instCenter, aTier, uTime, uWindTree, uTreeOmega);

        vec2 hWave = evalHelixWave(instCenter, uWave, uTreeHeight);
        float litVal = max(uLit, hWave.x);
        float flash = hWave.y;

        // Irrational 3-harmonic quasi-periodic filament breath + slow helical spatial shimmer
        float azimuth = atan(instCenter.z, instCenter.x);
        float spatialWave = sin(uTime * 1.05 - aTier * 5.2 + azimuth * 2.0);
        float h1 = sin(uTime * (0.85 + aSeed.x * 0.65) + aPhase);
        float h2 = sin(uTime * (2.15 + aSeed.x * 0.95) * 1.61803 + aPhase * 2.37);
        float h3 = cos(uTime * (3.70 + aSeed.y * 1.10) * 0.70711 - aPhase * 1.13);
        float wave = 0.5 + 0.5 * (0.50 * h1 + 0.24 * h2 + 0.10 * h3 + 0.16 * spatialWave);
        // Thermal incandescent inertia: gentle warm lingering ember -> crisp crest
        vTwinkle = 0.36 + 0.72 * pow(clamp(wave, 0.0, 1.0), 1.48);
        vLitVal = litVal;
        vFlash = flash;
        vWarmSeed = aSeed.x;

        float popScale = 0.76 + litVal * 0.28 + flash * 0.85;
        vec4 treeVert = instanceMatrix * vec4(position * popScale, 1.0);
        treeVert.xyz += boughDisp;
        vec4 mvPos = modelViewMatrix * treeVert;
        vViewNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying float vLitVal;
      varying float vTwinkle;
      varying float vFlash;
      varying float vWarmSeed;
      varying vec3 vViewNormal;
      varying vec3 vViewDir;

      void main() {
        float ndv = clamp(abs(dot(normalize(vViewNormal), normalize(vViewDir))), 0.0, 1.0);
        // Central view-aligned filament core reaches HDR 2.45; outer glass envelope stays below 0.88 bloom threshold!
        float filamentCore = pow(ndv, 5.5);

        // Planckian blackbody shift: 1850K deep ember <-> 2200K honey tungsten <-> 2650K champagne ivory
        vec3 ember1850K     = vec3(1.00, 0.39, 0.07);
        vec3 tungsten2200K  = vec3(1.00, 0.68, 0.25);
        vec3 champagne2650K = vec3(1.00, 0.93, 0.74);

        float tempT = clamp((vTwinkle - 0.36) / 0.72 * (0.62 + 0.38 * vWarmSeed) + vFlash * 0.65, 0.0, 1.0);
        vec3 envCol = tempT < 0.55
          ? mix(ember1850K, tungsten2200K, tempT / 0.55)
          : mix(tungsten2200K, champagne2650K, (tempT - 0.55) / 0.45);
        vec3 finalCol = mix(envCol, champagne2650K, clamp(filamentCore * 0.75 + vFlash * 0.5, 0.0, 1.0));

        float glassRadiance = 0.48 * vTwinkle;
        float coreRadiance  = 2.05 * filamentCore * vTwinkle;
        float activeHdr = (glassRadiance + coreRadiance) * vLitVal + vFlash * 2.8;
        float hdr = mix(0.035, activeHdr, step(0.001, vLitVal + vFlash));
        gl_FragColor = vec4(finalCol * hdr, 1.0);
      }
    `}),ct=new Xn(it,Z,W);ct.name="fairy-lights-2200k",F.forEach((B,tt)=>ct.setMatrixAt(tt,B)),ct.instanceMatrix.needsUpdate=!0,n.add(ct),s.push(it,Z);const et=new ae;et.setAttribute("position",new he(Nt,3)),et.setAttribute("aTier",new he(at,1)),et.setAttribute("aPhase",new he(rt,1)),et.setAttribute("aSeed",new he(bt,2));const pt=new fe({uniforms:{uTime:r.uTime,uLit:r.uLit,uWave:r.uWave,uTreeHeight:r.uTreeHeight,uWindTree:r.uWindTree,uTreeOmega:r.uTreeOmega,uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,depthWrite:!1,blending:Ge,toneMapped:!1,vertexShader:`
      attribute float aTier;
      attribute float aPhase;
      attribute vec2 aSeed;
      uniform float uTime;
      uniform float uLit;
      uniform float uWave;
      uniform float uTreeHeight;
      uniform vec2 uWindTree;
      uniform float uTreeOmega;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vTwinkle;
      varying float vGlintStrength;
      varying float vGlintRot;
      ${Hn}
      ${Rr}

      void main() {
        vec3 pTree = position + evalBoughDisplacement(position, aTier, uTime, uWindTree, uTreeOmega);
        vec2 hWave = evalHelixWave(position, uWave, uTreeHeight);
        float litVal = max(uLit, hWave.x);
        float flash = hWave.y;

        float azimuth = atan(position.z, position.x);
        float spatialWave = sin(uTime * 1.05 - aTier * 5.2 + azimuth * 2.0);
        float h1 = sin(uTime * (0.85 + aSeed.x * 0.65) + aPhase);
        float h2 = sin(uTime * (2.15 + aSeed.x * 0.95) * 1.61803 + aPhase * 2.37);
        float h3 = cos(uTime * (3.70 + aSeed.y * 1.10) * 0.70711 - aPhase * 1.13);
        float wave = 0.5 + 0.5 * (0.50 * h1 + 0.24 * h2 + 0.10 * h3 + 0.16 * spatialWave);
        vTwinkle = 0.34 + 0.74 * pow(clamp(wave, 0.0, 1.0), 1.48);

        float heroPow = pow(aSeed.y, 1.9);
        vGlintStrength = smoothstep(0.64, 1.04, vTwinkle + flash * 0.5) * (0.38 + 0.68 * heroPow);
        vGlintRot = (aSeed.x - 0.5) * 0.34;
        vAlpha = clamp(litVal * (0.42 + 0.56 * vTwinkle) + flash * 1.15, 0.0, 1.35);

        vec4 mvPos = modelViewMatrix * vec4(pTree, 1.0);
        gl_Position = projectionMatrix * mvPos;
        float px = (62.0 + 88.0 * heroPow * vTwinkle + flash * 96.0) * uPixelRatio;
        gl_PointSize = clamp(px / max(1.8, -mvPos.z), 3.4, 28.0);
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vTwinkle;
      varying float vGlintStrength;
      varying float vGlintRot;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv) * 2.0;
        if (d > 1.0 || vAlpha <= 0.002) discard;

        float c = cos(vGlintRot);
        float s = sin(vGlintRot);
        vec2 q = mat2(c, -s, s, c) * uv;

        float pinpoint  = exp(-d * d * 46.0);
        float amberAura = exp(-d * d * 7.2) * pow(1.0 - d, 1.6) * 0.30;
        float rayH = exp(-abs(q.y) * 35.0) * exp(-abs(q.x) * 4.8);
        float rayV = exp(-abs(q.x) * 39.0) * exp(-abs(q.y) * 5.6) * 0.82;
        float glint = (rayH + rayV) * (1.0 - smoothstep(0.55, 1.0, d)) * vGlintStrength;

        vec3 deepEmber = vec3(1.0, 0.38, 0.07);
        vec3 honeyGold = vec3(1.0, 0.68, 0.24);
        vec3 ivoryHot  = vec3(1.0, 0.93, 0.76);
        vec3 bodyCol = mix(deepEmber, honeyGold, smoothstep(0.25, 0.96, vTwinkle));
        vec3 col = mix(bodyCol, ivoryHot, clamp(pinpoint * 0.85 + glint * 0.38, 0.0, 1.0));

        float lum = (pinpoint * 0.92 + amberAura + glint * 0.64) * vAlpha;
        gl_FragColor = vec4(col * lum, clamp(lum, 0.0, 1.0));
      }
    `}),Et=new Or(et,pt);Et.name="fairy-lights-halo",n.add(Et),s.push(et,pt);const dt=[.9,1.65,2.45,3.25,4.02],St=[];for(let B=0;B<dt.length;B+=1){const tt=dt[B],D=B*1.9,Pt=Math.max(.28,Xi(tt/i)*.36),Mt=new Cs("#ffaa52",0,5.8,1.65);Mt.position.set(Math.cos(D)*Pt,tt,Math.sin(D)*Pt),n.add(Mt),St.push(Mt)}return{group:n,update:(B,tt,D,Pt,Mt,Lt,gt)=>{r.uTime.value=B,r.uLit.value=tt,r.uWaveY.value=D,r.uWave.value=Pt,r.uWindTree.value.copy(Mt),r.uTreeOmega.value=Lt;const Ht=gt?1.15:1;for(let yt=0;yt<St.length;yt+=1){const P=St[yt].position.y,w=Wt.smoothstep(D-P+.25,-.35,.55),V=Math.exp(-Math.pow((P-D)*1.9,2))*(D>-.5&&D<5.2?1:0),q=Math.max(tt,w),Q=.92+.08*Math.sin(B*2+yt*1.3);St[yt].intensity=(q*2.25*Q+V*5.6)*Ht}},dispose:()=>{s.forEach(B=>B.dispose())}}}const Pc=[{id:0,title:"初雪许愿球",to:"此刻抬头的你",message:"这一年辛苦啦。愿所有未竟的奔赴都在年末落下温柔句点，而你的心里永远亮着一盏不熄的暖灯。",from:"掌心圣诞 · 12.25",colorName:"香槟金珀",accentHex:"#f4c76e"},{id:1,title:"微醺红丝绒",to:"热爱生活的旅人",message:"圣诞老人说你今年的勇气值拉满了，所以特批一份：少一点内耗，多一点刚好凑巧的好运。",from:"北极特派邮差",colorName:"宝石绯红",accentHex:"#e24f63"},{id:2,title:"极光松语",to:"永远保持好奇的你",message:"雪落在松枝上很轻，风吹过远山很慢。愿你新岁有风可追、有梦可栖，也有随时停下来的底气。",from:"雪夜守树人",colorName:"祖母绿璃",accentHex:"#43c995"},{id:3,title:"珍珠星屑",to:"闪闪发光的旧友",message:"哪怕相隔千里、各自忙碌，只要抬头看看同一片冬夜，这份烫金色的祝福就能准时降落。",from:"穿越时区的问候",colorName:"月白珍珠",accentHex:"#e8edf8"},{id:4,title:"琥珀壁炉",to:"怕冷的浪漫派",message:"壁炉柴火噼啪作响，热红酒刚好微温。祝你今晚吃好喝好睡个好觉，明天醒来全世界都温柔。",from:"冬夜小酒馆",colorName:"琥珀古铜",accentHex:"#ea9b52"},{id:5,title:"平流层星航",to:"逆风飞行的追梦者",message:"飞越所有颠簸与积雨云之后，万米高空永远是澄澈晴空。愿你起落安妥，所愿皆成航路。",from:"LilPki · 民航AI",colorName:"星河湛蓝",accentHex:"#79b8ff"}];function __(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function x_(i){const t=i.map(o=>o.index?o.toNonIndexed():o.clone());let e=0;for(const o of t)e+=o.attributes.position.count;const n=new Float32Array(e*3),s=new Float32Array(e*3);let r=0;for(const o of t)o.attributes.normal||o.computeVertexNormals(),n.set(o.attributes.position.array,r*3),s.set(o.attributes.normal.array,r*3),r+=o.attributes.position.count,o.dispose();const a=new ae;return a.setAttribute("position",new he(n,3)),a.setAttribute("normal",new he(s,3)),a}function rh(i){const n=new Fs(.18,.3,.24,24,4,!1),s=n.attributes.position;for(let u=0;u<s.count;u+=1){const f=s.getX(u),d=s.getY(u),g=s.getZ(u),v=Math.atan2(g,f),m=1+.045*Math.cos(v*10),y=Wt.clamp((.04-d)/.16,0,1)*.095*Math.pow(Math.abs(Math.sin(v*5)),.72);s.setXYZ(u,f*m,d-y,g*m)}n.computeVertexNormals();const r=new Br(.185,.028,6,18);r.rotateX(Math.PI/2),r.translate(0,.12,0);const a=new Br(.115,.024,6,16);a.translate(0,.23,0);const o=Math.max(.36,i),c=new rs([new R(0,.21,-.02),new R(0,.31,.015),new R(0,o*.68,0),new R(0,o-.03,-.035),new R(0,o+.045,.01),new R(0,o-.01,.065)]),l=new Bs(c,16,.017,5,!1),h=x_([n,r,a,l]);return n.dispose(),r.dispose(),a.dispose(),l.dispose(),h}function M_(){const i=new Kn(1,36,24),t=i.attributes.position;for(let e=0;e<t.count;e+=1){const n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.atan2(r,n),o=Math.sqrt(Math.max(0,1-s*s)),c=1+.044*Math.cos(a*18)*Math.pow(o,1.35);t.setXYZ(e,n*c,s*1.04,r*c)}return i.computeVertexNormals(),i}function y_(){const i=new Tc([new ut(0,-1.58),new ut(.11,-1.18),new ut(.36,-.62),new ut(.6,-.05),new ut(.56,.42),new ut(.28,.8),new ut(.16,.96),new ut(0,1.02)],28),t=i.attributes.position;for(let e=0;e<t.count;e+=1){const n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.atan2(r,n),o=Math.hypot(n,r),c=1+.036*Math.cos(a*14)*Wt.smoothstep(o,.12,.55);t.setXYZ(e,n*c,s,r*c)}return i.computeVertexNormals(),i}function S_(i,t){const e=__(8881225),n=new Ee;n.name="ornaments-system";const s=[],r=[],a=[],o=[],c=new Kn(1,28,22),l=M_(),h=y_(),u=rh(.56),f=rh(.72),d=new Ec(.36,1),g=Pu();s.push(c,l,h,u,f,d,g);const v=new je({color:"#e8c374",metalness:.94,roughness:.2});s.push(v);const m=[{tier:.36,angle:.28},{tier:.56,angle:1.05},{tier:.24,angle:-.92},{tier:.64,angle:-1.95},{tier:.42,angle:2.38},{tier:.72,angle:.12}],p=new Set,y=St=>{let B=0,tt=1/0;for(let D=0;D<i.length;D+=1){if(p.has(D))continue;const Pt=i[D],Mt=Math.abs(Pt.tierNorm-St.tier)*2.2,Lt=Math.abs(Math.atan2(Math.sin(Pt.angle-St.angle),Math.cos(Pt.angle-St.angle))),gt=Mt+Lt*.45;gt<tt&&(tt=gt,B=D)}return p.add(B),i[B]},S=Pc.map(St=>({...St}));m.forEach((St,B)=>{const tt=y(St),D=S[B],Pt=Math.atan2(tt.position.x,tt.position.z),Mt=new Ee;Mt.position.copy(tt.position),Mt.rotation.order="YXZ",Mt.rotation.y=Pt;const Lt=.082,gt=.148,Ht=new An({color:new ft(D.accentHex),metalness:.1,roughness:.03,ior:1.54,reflectivity:1,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:3.4,transparent:!0,opacity:.65,depthWrite:!1});Ht.onBeforeCompile=mt=>{mt.fragmentShader=mt.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.7);
        gl_FragColor.a = mix(0.14, 0.92, fres);`)};const yt=new je({color:new ft(D.accentHex),emissive:new ft(D.accentHex),emissiveIntensity:.16,roughness:.16,metalness:.35,flatShading:!0,toneMapped:!1}),P=new Fr({map:g,color:new ft("#ffe8af"),blending:Ge,transparent:!0,opacity:.14,depthWrite:!1,toneMapped:!1});s.push(Ht,yt,P);const w=new Xt(c,Ht);w.scale.setScalar(gt),w.position.y=-.22999999999999998,w.userData.wishIndex=B;const V=new Xt(d,yt);V.scale.setScalar(gt*.88),V.position.copy(w.position);const q=12,Q=new Float32Array(q*3);for(let mt=0;mt<q;mt+=1){const qt=e()*Math.PI*2,kt=Math.acos(2*e()-1),te=gt*(.32+e()*.45);Q[mt*3]=Math.sin(kt)*Math.cos(qt)*te,Q[mt*3+1]=w.position.y+Math.cos(kt)*te,Q[mt*3+2]=Math.sin(kt)*Math.sin(qt)*te}const J=new ae;J.setAttribute("position",new he(Q,3));const Ct=new gu({color:"#ffe8ad",map:g,size:.042,transparent:!0,opacity:.88,alphaTest:.01,blending:Ge,depthWrite:!1}),lt=new Or(J,Ct);s.push(J,Ct);const $=new Ko(P);$.position.copy(w.position),$.scale.setScalar(gt*2.4);const zt=new Xt(u,v);zt.scale.setScalar(gt),zt.position.y=-Lt,Mt.add(w,V,lt,$,zt),n.add(Mt),o.push(w);const ot=new di({visible:!1}),vt=new Xt(c,ot);vt.scale.setScalar(gt*1.9),vt.position.copy(w.position),vt.userData.wishIndex=B,Mt.add(vt),o.push(vt),s.push(ot);const Ut=Lt+gt,Ft=9.81/Ut;r.push({basePos:tt.position.clone(),tierNorm:tt.tierNorm,radialYaw:Pt,radius:tt.radius,lengthEff:Ut,omega0Sq:Ft,damp:2*.088*Math.sqrt(Ft),windGain:.75,thetaR:0,thetaT:0,velR:0,velT:0,pivot:Mt,ornRadius:gt,dropLen:Lt}),a.push({index:B,wish:D,hitMesh:w,pivot:Mt,glowSpriteMat:P,coreMat:yt,getWorldPosition:mt=>w.getWorldPosition(mt)})});const _=[new ft("#df1c3f"),new ft("#1eb37d"),new ft("#fff7ea"),new ft("#9ec7f7")],L=[new ft("#fae096"),new ft("#e6a255"),new ft("#d81e3c")],T=[new ft("#f7df9d"),new ft("#eef5ff"),new ft("#d92445")],A=new An({color:"#ffffff",emissive:"#381a08",emissiveIntensity:.1,metalness:.34,roughness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.8}),E=new An({color:"#ffffff",emissive:"#42280a",emissiveIntensity:.1,metalness:.8,roughness:.16,clearcoat:.92,clearcoatRoughness:.06,envMapIntensity:2.9}),M=new An({color:"#ffffff",emissive:"#3b240c",emissiveIntensity:.1,metalness:.56,roughness:.1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.8});s.push(A,E,M);const x=[],b=Math.min(i.length,82);for(let St=0;St<i.length&&x.length<b;St+=1){if(p.has(St))continue;const B=i[St];if(B.tierNorm>.92||B.tierNorm<.06)continue;const tt=e(),D=tt<.22?"finial":tt<.56?"fluted":"smooth",Pt=D==="finial"?.064+e()*.018:.078+(1-B.tierNorm)*.034+e()*.018,Mt=Pt*.72,Lt=D==="finial"?T:D==="fluted"?L:_,gt=Lt[(St+Math.floor(e()*Lt.length))%Lt.length];x.push({anchor:B,kind:D,ornRadius:Pt,dropLen:Mt,color:gt})}const I=x.filter(St=>St.kind==="smooth").length,N=x.filter(St=>St.kind==="fluted").length,U=x.filter(St=>St.kind==="finial").length,H=new Xn(c,A,Math.max(1,I)),G=new Xn(l,E,Math.max(1,N)),K=new Xn(h,M,Math.max(1,U)),W=new Xn(f,v,Math.max(1,x.length));H.count=I,G.count=N,K.count=U,W.count=x.length,n.add(H,G,K,W);let it=0,at=0,rt=0;for(let St=0;St<x.length;St+=1){const B=x[St],tt=Math.atan2(B.anchor.position.x,B.anchor.position.z);let D=0;B.kind==="smooth"?(D=it++,H.setColorAt(D,B.color)):B.kind==="fluted"?(D=at++,G.setColorAt(D,B.color)):(D=rt++,K.setColorAt(D,B.color));const Pt=B.dropLen+B.ornRadius,Mt=9.81/Pt*(.9+e()*.22),Lt=.08+e()*.03;r.push({basePos:B.anchor.position.clone(),tierNorm:B.anchor.tierNorm,radialYaw:tt,radius:B.anchor.radius,lengthEff:Pt,omega0Sq:Mt,damp:2*Lt*Math.sqrt(Mt),windGain:.72+e()*.35,thetaR:0,thetaT:0,velR:0,velT:0,bodyKind:B.kind,bodyInstIdx:D,hwInstIdx:St,ornRadius:B.ornRadius,dropLen:B.dropLen})}H.instanceColor&&(H.instanceColor.needsUpdate=!0),G.instanceColor&&(G.instanceColor.needsUpdate=!0),K.instanceColor&&(K.instanceColor.needsUpdate=!0);const bt=new R,Nt=new un(0,0,0,"YXZ"),F=new is,Z=new R,ct=new R(1,1,1),et=new Jt,pt=new Jt,Et=new Jt,dt=new R;return{group:n,wishHandles:a,hitTargets:o,updateWishes:St=>{for(let B=0;B<a.length;B+=1){const tt=St[B];tt&&(a[B].wish=tt,a[B].coreMat.color.set(tt.accentHex),a[B].coreMat.emissive.set(tt.accentHex))}},update:(St,B,tt,D,Pt,Mt,Lt,gt,Ht,yt,P)=>{const w=Math.min(St,.04),V=2,q=w/V,Q=Wt.clamp(D,-5.5,5.5),J=Wt.clamp(tt,-18,18);for(let lt=0;lt<r.length;lt+=1){const $=r[lt],zt=$.radialYaw+Pt,ot=Math.sin(zt),vt=Math.cos(zt),Ut=Mt*ot+Lt*vt,Ft=Mt*vt-Lt*ot,mt=Math.min(4.2,Q*Q*$.radius/$.lengthEff),qt=Wt.clamp(-J*$.radius/$.lengthEff,-6.5,6.5);for(let _t=0;_t<V;_t+=1){const j=-$.omega0Sq*Math.sin($.thetaR)-$.damp*$.velR+mt*Math.cos($.thetaR)+Ut*$.windGain,st=-$.omega0Sq*Math.sin($.thetaT)-$.damp*$.velT+qt*Math.cos($.thetaT)+Ft*$.windGain;$.velR+=j*q,$.velT+=st*q,$.thetaR+=$.velR*q,$.thetaT+=$.velT*q}const kt=Math.sin(B*1.15+lt*.8)*.012,te=-.5*Math.tanh($.thetaR/.5)+kt*.45,O=.5*Math.tanh($.thetaT/.5)+kt;if(a_($.basePos,$.tierNorm,B,gt.x,gt.y,Q,bt),Z.copy($.basePos).add(bt),$.pivot)$.pivot.position.copy(Z),$.pivot.rotation.y=$.radialYaw,$.pivot.rotation.x=te,$.pivot.rotation.z=O;else if($.bodyKind!==void 0&&$.bodyInstIdx!==void 0&&$.hwInstIdx!==void 0){Nt.set(te,$.radialYaw,O,"YXZ"),F.setFromEuler(Nt),et.compose(Z,F,ct);const _t=-($.dropLen+($.bodyKind==="finial"?$.ornRadius*1.02:$.ornRadius));pt.makeScale($.ornRadius,$.ornRadius,$.ornRadius),pt.setPosition(0,_t,0),Et.multiplyMatrices(et,pt),$.bodyKind==="smooth"?H.setMatrixAt($.bodyInstIdx,Et):$.bodyKind==="fluted"?G.setMatrixAt($.bodyInstIdx,Et):K.setMatrixAt($.bodyInstIdx,Et);const j=$.ornRadius*($.bodyKind==="finial"?.78:1);pt.makeScale(j,$.ornRadius,j),pt.setPosition(0,-$.dropLen,0),Et.multiplyMatrices(et,pt),W.setMatrixAt($.hwInstIdx,Et)}}H.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,K.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0;const Ct=.05+Ht*.28;A.emissiveIntensity=Ct,E.emissiveIntensity=Ct,M.emissiveIntensity=Ct;for(let lt=0;lt<a.length;lt+=1){const $=a[lt];$.pivot.getWorldPosition(dt);const zt=dt.y,ot=Wt.smoothstep(yt-zt+.35,-.25,.5),vt=Math.max(Ht,ot),Ut=P===lt?1:0,Ft=.86+.14*Math.sin(B*2.4+lt*1.1),mt=$.wish.isPersonal?.48:0;$.coreMat.emissiveIntensity=.16+vt*1.85*Ft+Ut*1.15+mt,$.glowSpriteMat.opacity=.08+vt*.42*Ft+Ut*.32+($.wish.isPersonal?.14:0)}},dispose:()=>{s.forEach(St=>St.dispose())}}}function w_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ah(i){const t=Math.max(1e-5,i()),e=i();return Math.sqrt(-2*Math.log(t))*Math.cos(Math.PI*2*e)}function T_(i){const t=w_(551225),e=new Ee;e.name="miracle-particles";const n=[],s=1800,r=new jf,a=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]);r.setAttribute("position",new he(a,3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=s;const o=new Float32Array(s*4),c=new Float32Array(s*3);for(let rt=0;rt<s;rt+=1){const bt=ah(t),Nt=t()<.18?2.25:1;o[rt*4+0]=rt/s,o[rt*4+1]=rt%3*(Math.PI*2/3),o[rt*4+2]=Wt.clamp(bt*Nt,-3.1,3.1),o[rt*4+3]=t(),c[rt*3+0]=t()*Math.PI*2,c[rt*3+1]=t(),c[rt*3+2]=(t()-.5)*.45}r.setAttribute("aRibbon",new Ke(o,4)),r.setAttribute("aMeta",new Ke(c,3));const l={uTime:{value:0},uCharge:{value:0},uChargeTarget:{value:new R(0,1.8,1.4)},uWave:{value:-1},uLit:{value:0},uWind:{value:0},uSwirlOffset:{value:0},uTreeHeight:{value:i},uFocusDist:{value:11.4},uAperture:{value:.085},uResolution:{value:new ut(1440,900)},uFovRad:{value:40*Math.PI/180},uRayNeo:{value:0}},h=new fe({uniforms:l,transparent:!0,depthWrite:!1,blending:Ge,toneMapped:!1,vertexShader:`
      attribute vec4 aRibbon;
      attribute vec3 aMeta;
      uniform float uTime;
      uniform float uCharge;
      uniform vec3 uChargeTarget;
      uniform float uWave;
      uniform float uLit;
      uniform float uWind;
      uniform float uSwirlOffset;
      uniform float uTreeHeight;
      uniform float uFocusDist;
      uniform float uAperture;
      uniform vec2 uResolution;
      uniform float uFovRad;
      uniform float uRayNeo;

      varying vec2 vCorner;
      varying float vAlpha;
      varying float vWarm;
      varying float vHeroMote;
      varying float vBokehFactor;
      varying float vEnergyScale;
      varying float vRotOffset;

      // 2-octave divergence-free 3D curl perturbation for organic aurora silk flow
      vec3 curlFlow(vec3 p, float t) {
        float sx = sin(p.y * 1.7 + t * 0.65) * cos(p.z * 1.5 - t * 0.48);
        float sy = sin(p.z * 1.6 + t * 0.58) * cos(p.x * 1.7 + t * 0.52);
        float sz = sin(p.x * 1.5 - t * 0.61) * cos(p.y * 1.6 + t * 0.44);
        vec3 c1 = vec3(sy - sz, sz - sx, sx - sy);
        vec3 p2 = p * 3.1 + vec3(1.7, -2.3, 0.9);
        float sx2 = sin(p2.y + t * 1.25) * cos(p2.z - t * 0.95);
        float sy2 = sin(p2.z + t * 1.15) * cos(p2.x + t * 1.05);
        float sz2 = sin(p2.x - t * 1.10) * cos(p2.y + t * 0.90);
        return (c1 + vec3(sy2 - sz2, sz2 - sx2, sx2 - sy2) * 0.35) * 0.5;
      }

      vec3 evalStardustPos(float t, out float streamEnv, out float helixMask, out float activeCharge) {
        float s0 = aRibbon.x;
        float streamPhi = aRibbon.y;
        float gaussR = aRibbon.z;
        float pSeed = aRibbon.w;
        float phase = aMeta.x;

        // 1) Coherent 3-Stream Golden Phyllotaxis Helical Ribbon hugging Nordmann Fir cone
        float s = fract(s0 + t * (0.036 + 0.034 * uLit + 0.010 * pSeed));
        // Capped cleanly at treeHeight + 0.18m so stardust crowns Bethlehem Star and NEVER invades top UI title!
        float y = 0.24 + s * (uTreeHeight - 0.04);
        float rFir = 1.82 * pow(max(0.02, 1.0 - s * 0.94), 0.88);
        // Float 18-32cm outside bough tips so the 3 ascending golden ribbons frame the tree gracefully!
        float rSpine = rFir * 1.15 + 0.22 * pow(1.0 - s, 0.58) + 0.08;
        float theta = streamPhi + 6.2831853 * 2.25 * pow(s, 0.92) - t * (0.18 + 0.14 * uLit)
                    + uSwirlOffset * (0.45 + 0.45 * (1.0 - s)) + gaussR * 0.095;

        float sigmaR = (0.064 + 0.078 * s) * gaussR;
        vec3 spinePos = vec3(
          cos(theta) * (rSpine + sigmaR),
          y + gaussR * 0.048,
          sin(theta) * (rSpine + sigmaR)
        );
        vec3 base = spinePos + curlFlow(spinePos, t) * (0.048 + 0.095 * s);
        base.x += uWind * 0.22 * s;

        // Smooth birth & crown dissolve (eliminates mod(y, 5.8) teleportation pops!)
        streamEnv = smoothstep(0.0, 0.12, s) * (1.0 - smoothstep(0.84, 0.995, s));

        // 2) Continuous reservoir-to-helix draining (zero 1-frame snap explosion!)
        float ignActive = smoothstep(-0.02, 0.05, uWave) * smoothstep(1.32, 1.02, uWave);
        float drainMask = ignActive * smoothstep(s0 - 0.08, s0 + 0.06, uWave);
        activeCharge = uCharge * (1.0 - drainMask);

        float vAng = t * (0.45 + 0.2 * sin(phase)) + phase + activeCharge * (3.8 + (1.0 - s0) * 4.4);
        float vRad = mix(2.15, 0.14 + 0.50 * fract(phase * 3.7), activeCharge);
        vec3 vortexPos = uChargeTarget + vec3(
          cos(vAng) * vRad,
          sin(vAng * 1.3 + phase) * (0.32 + (1.0 - activeCharge) * 1.0) + (s0 - 0.5) * mix(2.1, 0.52, activeCharge),
          sin(vAng) * vRad
        );
        vec3 pos = mix(base, vortexPos, smoothstep(0.0, 1.0, activeCharge) * 0.92);

        // 3) 2.6-Turn Ascending Ignition Helix synchronized with firTree & fairy lights!
        float tailDist = uWave - s0;
        helixMask = ignActive * smoothstep(-0.05, 0.02, tailDist) * smoothstep(0.36, 0.0, tailDist);
        if (helixMask > 0.001) {
          float hY = 0.22 + s0 * (uTreeHeight - 0.06);
          float hRad = (1.82 * pow(max(0.03, 1.0 - s0 * 0.94), 0.88)) + 0.12 + gaussR * 0.035;
          float hAng = s0 * 16.3362818 + streamPhi * 0.35 + gaussR * 0.06;
          vec3 helixPos = vec3(cos(hAng) * hRad, hY, sin(hAng) * hRad);
          if (s0 > 0.88) {
            float burst = smoothstep(0.86, 1.22, uWave) * (s0 - 0.86) * 5.2;
            helixPos += normalize(vec3(cos(phase), 0.28 + abs(sin(phase)) * 0.35, sin(phase))) * burst;
          }
          pos = mix(pos, helixPos, clamp(helixMask * 1.15, 0.0, 1.0));
        }
        return pos;
      }

      void main() {
        float streamEnv, helixMask, activeCharge;
        float dummyA, dummyB, dummyC;
        vec3 posNow = evalStardustPos(uTime, streamEnv, helixMask, activeCharge);
        vec3 posPrev = evalStardustPos(uTime - 0.018, dummyA, dummyB, dummyC);

        vec4 mvNow = modelViewMatrix * vec4(posNow, 1.0);
        vec4 clipNow = projectionMatrix * mvNow;
        vec4 clipPrev = projectionMatrix * modelViewMatrix * vec4(posPrev, 1.0);

        float zView = max(0.45, -mvNow.z);
        // Power-law mote magnitude: 80% fine aurora dust, 16% medium sparks, 4% hero cross-glint motes
        float magPow = pow(aRibbon.w, 2.05);
        float baseWorldR = 0.013 + magPow * 0.048 + helixMask * 0.026 + activeCharge * 0.014;

        // Thin-lens optical Circle of Confusion (CoC) + inverse-area radiant energy conservation
        float coc = uAperture * abs(zView - uFocusDist) / zView;
        float sharpRadiusPx = (baseWorldR * uResolution.y) / (zView * 2.0 * tan(0.5 * uFovRad));
        float blurRadiusPx  = coc * uResolution.y * 0.22;
        float finalRadiusPx = clamp(sqrt(sharpRadiusPx * sharpRadiusPx + blurRadiusPx * blurRadiusPx), 1.15, 25.0);

        vEnergyScale = clamp((sharpRadiusPx * sharpRadiusPx + 2.2) / (finalRadiusPx * finalRadiusPx + 2.2), 0.24, 1.0);
        vBokehFactor = clamp(blurRadiusPx / max(0.8, sharpRadiusPx + blurRadiusPx), 0.0, 1.0);

        // Screen-space velocity vector & calligraphic filament elongation
        vec2 ndcNow = clipNow.xy / max(0.001, clipNow.w);
        vec2 ndcPrev = clipPrev.xy / max(0.001, clipPrev.w);
        vec2 vScreenPx = (ndcNow - ndcPrev) * uResolution * 0.5;
        float speedPx = length(vScreenPx);
        vec2 dir2D = speedPx > 0.01 ? vScreenPx / speedPx : vec2(0.0, 1.0);
        vec2 perp2D = vec2(-dir2D.y, dir2D.x);

        float motionGain = 0.35 + 0.65 * max(activeCharge, helixMask) + 0.25 * uLit;
        float stretch = clamp(1.0 + speedPx * 0.095 * motionGain, 1.0, 4.6);
        vEnergyScale /= sqrt(stretch);

        vec2 quadPx = (dir2D * (position.x * stretch) + perp2D * position.y) * (finalRadiusPx * 2.0);
        clipNow.xy += (quadPx / max(vec2(1.0), uResolution * 0.5)) * clipNow.w;
        gl_Position = clipNow;

        float twinkle = 0.62 + 0.38 * sin(uTime * (2.2 + aMeta.y * 1.8) + aMeta.x * 7.0);
        float envMix = mix(streamEnv, 1.0, clamp(activeCharge + helixMask, 0.0, 1.0));
        // Localized diorama envelope in RayNeo AR mode so outer corners remain pure #000000
        float arBound = uRayNeo > 0.5 ? (1.0 - smoothstep(2.35, 3.05, length(posNow.xz))) : 1.0;

        // Gaussian spine concentration so the 3 helical ribbons read clearly with soft outer mist
        float spineCore = exp(-aRibbon.z * aRibbon.z * 0.22);
        vAlpha = arBound * envMix * (
          mix(0.14, 0.86, uLit) * (0.38 + 0.72 * magPow) * (0.48 + 0.62 * spineCore) * twinkle
          + activeCharge * 0.78
          + helixMask * 1.42
        );
        vWarm = fract(aMeta.y * 0.8 + helixMask * 0.35);
        vHeroMote = step(0.96, aRibbon.w);
        vCorner = position.xy * 2.0; // [-1, 1]
        vRotOffset = aMeta.z;
      }
    `,fragmentShader:`
      varying vec2 vCorner;
      varying float vAlpha;
      varying float vWarm;
      varying float vHeroMote;
      varying float vBokehFactor;
      varying float vEnergyScale;
      varying float vRotOffset;

      void main() {
        float r = length(vCorner);
        if (r > 1.0 || vAlpha <= 0.002) discard;

        // Sharp Airy core at focal plane morphing to creamy optical aperture disc out of focus
        float sharpPSF = exp(-r * r * 11.5) * smoothstep(1.0, 0.25, r);
        float bokehDisc = smoothstep(1.0, 0.78, r) * (0.74 + 0.28 * smoothstep(0.45, 0.86, r));
        float psf = mix(sharpPSF, bokehDisc, vBokehFactor);

        // Delicate 4-point optical cross-glint on top 3% hero motes when near focal plane
        float glint = 0.0;
        if (vHeroMote > 0.5) {
          float c = cos(vRotOffset), s = sin(vRotOffset);
          vec2 q = mat2(c, -s, s, c) * vCorner;
          float gH = exp(-abs(q.y) * 18.0) * exp(-abs(q.x) * 2.6);
          float gV = exp(-abs(q.x) * 18.0) * exp(-abs(q.y) * 2.6);
          glint = (gH + gV) * (1.0 - smoothstep(0.55, 1.0, r)) * (1.0 - vBokehFactor * 0.75) * 0.65;
        }

        vec3 deepGold  = vec3(1.0, 0.62, 0.17);
        vec3 champagne = vec3(1.0, 0.89, 0.58);
        vec3 ivoryCore = vec3(1.0, 0.97, 0.88);
        vec3 baseCol = mix(deepGold, champagne, vWarm);
        vec3 col = mix(baseCol, ivoryCore, clamp(sharpPSF * (1.0 - vBokehFactor) * 0.55 + glint * 0.5, 0.0, 1.0));

        float energy = (psf + glint) * vAlpha * vEnergyScale;
        gl_FragColor = vec4(col * energy * 1.35, clamp(energy, 0.0, 1.0));
      }
    `}),u=new Xt(r,h);u.name="golden-stardust",u.frustumCulled=!1,e.add(u),n.push(r,h);const f=320,d=new Float32Array(f*3),g=new Float32Array(f*3);for(let rt=0;rt<f;rt+=1){d[rt*3]=(t()-.5)*14.5,d[rt*3+1]=t()*9.2-.4,d[rt*3+2]=(t()-.5)*13-.6;const bt=t();g[rt*3]=.34+bt*.46,g[rt*3+1]=t()*Math.PI*2,g[rt*3+2]=.008+Math.pow(t(),1.8)*.015}const v=new ae;v.setAttribute("position",new he(d,3)),v.setAttribute("aMeta",new he(g,3));const m={uTime:{value:0},uWindOffset:{value:0},uLit:{value:0},uFocusDist:{value:11.4},uAperture:{value:.085},uViewportHeight:{value:900},uFovRad:{value:40*Math.PI/180},uRayNeo:{value:0}},p=new fe({uniforms:m,transparent:!0,depthWrite:!1,blending:Ge,vertexShader:`
      attribute vec3 aMeta;
      uniform float uTime;
      uniform float uWindOffset;
      uniform float uFocusDist;
      uniform float uAperture;
      uniform float uViewportHeight;
      uniform float uFovRad;
      uniform float uRayNeo;
      varying float vAlpha;
      varying float vBokehFactor;
      varying float vEnergyScale;

      void main() {
        float speed = aMeta.x;
        float phase = aMeta.y;
        float worldR = aMeta.z;

        vec3 p = position;
        p.y = mod(p.y - uTime * speed + 0.4, 9.2) - 0.4;
        p.x = mod(p.x + uWindOffset * (0.42 + speed * 0.75) + sin(uTime * 0.62 + phase) * 0.38 + 7.25, 14.5) - 7.25;
        p.z += cos(uTime * 0.46 + phase * 1.3) * 0.24;

        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float zView = max(0.55, -mvPos.z);
        float coc = uAperture * abs(zView - uFocusDist) / zView;
        float sharpRadiusPx = (worldR * uViewportHeight) / (zView * 2.0 * tan(0.5 * uFovRad));
        float blurRadiusPx  = coc * uViewportHeight * 0.26;
        float finalDiamPx   = clamp(2.0 * sqrt(sharpRadiusPx * sharpRadiusPx + blurRadiusPx * blurRadiusPx), 1.8, 42.0);
        gl_PointSize = finalDiamPx;

        vEnergyScale = clamp((sharpRadiusPx * sharpRadiusPx + 2.0) / (0.25 * finalDiamPx * finalDiamPx + 2.0), 0.08, 1.0);
        vBokehFactor = clamp(blurRadiusPx / max(0.9, sharpRadiusPx + blurRadiusPx), 0.0, 1.0);

        float vertEnv = smoothstep(-0.4, 0.7, p.y) * smoothstep(8.8, 7.0, p.y);
        // Localized snow-globe mask in RayNeo AR mode so outer corners & stereo seam stay pure #000000
        float arMask = uRayNeo > 0.5
          ? (1.0 - smoothstep(2.4, 3.2, length(p.xz))) * smoothstep(5.2, 4.4, p.y)
          : 1.0;
        vAlpha = vertEnv * arMask * 0.24;
      }
    `,fragmentShader:`
      uniform float uLit;
      varying float vAlpha;
      varying float vBokehFactor;
      varying float vEnergyScale;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float r = length(uv) * 2.0;
        if (r > 1.0 || vAlpha <= 0.002) discard;

        float sharpPSF = exp(-r * r * 9.5) * smoothstep(1.0, 0.28, r);
        float bokehDisc = smoothstep(1.0, 0.78, r) * (0.76 + 0.26 * smoothstep(0.45, 0.86, r));
        float psf = mix(sharpPSF, bokehDisc, vBokehFactor);

        vec3 moonSnow = vec3(0.76, 0.86, 1.0);
        vec3 warmSnow = vec3(1.0, 0.94, 0.84);
        vec3 col = mix(moonSnow, warmSnow, uLit * 0.42);
        float a = psf * vAlpha * vEnergyScale;
        gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
      }
    `}),y=new Or(v,p);y.name="bokeh-snow",e.add(y),n.push(v,p);const S=new Ee;S.name="celestial-starfield-dome";const _=1400,L=new Float32Array(_*3),T=new Float32Array(_*4),A=new Float32Array(_*4),E=new R(.56,.65,-.51).normalize(),M=new R().crossVectors(E,new R(0,1,0)).normalize(),x=new R().crossVectors(E,M).normalize(),b=new R,I=30.5;let N=0,U=0;for(;N<_&&U<_*8;){if(U+=1,t()<.64){const dt=t()*Math.PI*2,St=Wt.clamp(ah(t)*.22,-.68,.68),B=Math.cos(St);b.set(0,0,0).addScaledVector(M,Math.cos(dt)*B).addScaledVector(x,Math.sin(dt)*B).addScaledVector(E,Math.sin(St)).normalize()}else{const dt=t()*Math.PI*2,B=1-t()*.96,tt=Math.sqrt(Math.max(0,1-B*B));b.set(Math.cos(dt)*tt,B,Math.sin(dt)*tt).normalize()}if(b.y<.055)continue;const bt=b.y>.22&&b.y<.56&&Math.abs(b.x)<.28&&b.z<-.2;if(bt&&t()<.82)continue;let Nt=t();(bt||b.y<.18)&&(Nt*=.82);let F=0,Z=.1,ct=1.4;if(Nt<.84){const dt=Nt/.84;Z=.15+.32*Math.pow(dt,2),ct=1.25+1.15*Math.pow(dt,1.6)}else if(Nt<.968){F=1;const dt=(Nt-.84)/.128;Z=.52+.62*Math.pow(dt,1.6),ct=2.6+2.6*dt}else{F=2;const dt=(Nt-.968)/.032;Z=1.28+1.15*Math.pow(dt,1.3),ct=12+13*dt}const et=Wt.smoothstep(b.y,.06,.27),pt=b.y<.24&&Math.abs(b.x)>.42?.32:1;Z*=et*pt;const Et=N;L[Et*3+0]=b.x*I,L[Et*3+1]=b.y*I,L[Et*3+2]=b.z*I,T[Et*4+0]=Z,T[Et*4+1]=ct,T[Et*4+2]=F,T[Et*4+3]=t(),A[Et*4+0]=(t()-.5)*.35,A[Et*4+1]=t(),A[Et*4+2]=.08+t()*.24,A[Et*4+3]=t()*Math.PI*2,N+=1}const H=new ae;H.setAttribute("position",new he(L.subarray(0,N*3),3)),H.setAttribute("aStarA",new he(T.subarray(0,N*4),4)),H.setAttribute("aStarB",new he(A.subarray(0,N*4),4));const G={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},K=new fe({uniforms:G,transparent:!0,depthWrite:!1,blending:Ge,toneMapped:!1,vertexShader:`
      attribute vec4 aStarA;
      attribute vec4 aStarB;
      uniform float uPixelRatio;
      varying float vLuminosity;
      varying float vTier;
      varying float vTempSeed;
      varying float vRotOffset;
      varying float vSpikeMode;
      varying float vTwinkleAmp;
      varying float vPhase;

      void main() {
        vLuminosity = aStarA.x;
        vTier = aStarA.z;
        vTempSeed = aStarA.w;
        vRotOffset = aStarB.x;
        vSpikeMode = aStarB.y;
        vTwinkleAmp = aStarB.z;
        vPhase = aStarB.w;

        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = aStarA.y * uPixelRatio;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying float vLuminosity;
      varying float vTier;
      varying float vTempSeed;
      varying float vRotOffset;
      varying float vSpikeMode;
      varying float vTwinkleAmp;
      varying float vPhase;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float r = length(uv) * 2.0;
        if (r > 1.0 || vLuminosity <= 0.002) discard;

        float core = exp(-r * r * (vTier > 1.5 ? 64.0 : 20.0));
        float softHalo = exp(-r * r * 7.5) * (1.0 - r) * 0.18;

        float spikes = 0.0;
        if (vTier > 1.5) {
          float theta = atan(uv.y, uv.x) + vRotOffset;
          float c = cos(vRotOffset), s = sin(vRotOffset);
          vec2 q = mat2(c, -s, s, c) * uv;
          float ax = exp(-abs(q.y) * 56.0) * exp(-abs(q.x) * 4.2);
          float ay = exp(-abs(q.x) * 56.0) * exp(-abs(q.y) * 5.0) * 0.86;
          float hex = pow(max(0.0, cos(theta * 3.0)), 28.0) * exp(-r * 3.8) * 1.12;
          spikes = mix(ax + ay, hex, step(0.58, vSpikeMode)) * (1.0 - smoothstep(0.62, 1.0, r));
        }

        // Planckian blackbody color: warm champagne K-stars (3400K) <-> pure ivory <-> cool ice-sapphire B-stars (10500K)
        vec3 warmK = vec3(1.0, 0.77, 0.54);
        vec3 coolB = vec3(0.73, 0.86, 1.0);
        vec3 starTint = mix(warmK, coolB, smoothstep(0.15, 0.85, vTempSeed));
        vec3 col = mix(starTint, vec3(1.0, 0.98, 0.95), clamp(core * 1.15, 0.0, 1.0));
        col += vec3(1.0, 0.74, 0.40) * spikes * 0.34;

        float f1 = 0.85 + fract(vPhase) * 1.4;
        float f2 = 1.35 + fract(vPhase * 1.7) * 1.8;
        float scint = 1.0 - vTwinkleAmp * (0.5 + 0.5 * sin(uTime * f1 + vPhase) * cos(uTime * f2 + vPhase * 1.618));
        float energy = (core + softHalo + spikes * 0.78) * vLuminosity * scint;
        gl_FragColor = vec4(col * energy, clamp(energy, 0.0, 1.0));
      }
    `}),W=new Or(H,K);W.frustumCulled=!1,S.add(W),n.push(H,K);let it=0,at=0;return{group:e,backdropBokehGroup:S,update:({dt:rt,time:bt,charge:Nt,chargeTarget:F,waveProgress:Z,lit:ct,windVel:et,treeOmega:pt,focusDist:Et,aperture:dt,viewportWidth:St,viewportHeight:B,fovRad:tt,rayNeo:D})=>{const Pt=Math.min(rt,.05);it+=et*Pt,at+=(pt*.42+et*.16)*Pt,l.uTime.value=bt,l.uCharge.value=Nt,l.uChargeTarget.value.copy(F),l.uWave.value=Z,l.uLit.value=ct,l.uWind.value=et,l.uSwirlOffset.value=at,l.uFocusDist.value=Et,l.uAperture.value=dt,l.uResolution.value.set(St,B),l.uFovRad.value=tt,l.uRayNeo.value=D?1:0,m.uTime.value=bt,m.uWindOffset.value=it,m.uLit.value=ct,m.uFocusDist.value=Et,m.uAperture.value=dt,m.uViewportHeight.value=B,m.uFovRad.value=tt,m.uRayNeo.value=D?1:0,G.uTime.value=bt,S.visible=!D},dispose:()=>{n.forEach(rt=>rt.dispose())}}}function oh(i=1){const t=[],e=(o,c,l,h,u,f,d,g,v)=>{t.push(o*i,c*i,l*i,h*i,u*i,f*i,d*i,g*i,v*i)},n=(o,c,l,h,u,f=.28)=>{const d=o.clone().normalize();let g=new R().crossVectors(d,c);g.lengthSq()<1e-5&&(g=new R().crossVectors(d,new R(1,0,0))),g.normalize();const v=new R().crossVectors(g,d).normalize(),m=d.clone().multiplyScalar(l),p=l*f,y=d.clone().multiplyScalar(p),S=y.clone().addScaledVector(g,h),_=y.clone().addScaledVector(v,u),L=y.clone().addScaledVector(g,-h),T=y.clone().addScaledVector(v,-u),A=g.clone().multiplyScalar(h*.62).addScaledVector(d,.018),E=v.clone().multiplyScalar(u*.62).addScaledVector(d,.018),M=g.clone().multiplyScalar(-h*.62).addScaledVector(d,.018),x=v.clone().multiplyScalar(-u*.62).addScaledVector(d,.018),b=[A,E,M,x],I=[S,_,L,T];for(let N=0;N<4;N+=1){const U=(N+1)%4;e(b[N].x,b[N].y,b[N].z,b[U].x,b[U].y,b[U].z,I[U].x,I[U].y,I[U].z),e(b[N].x,b[N].y,b[N].z,I[U].x,I[U].y,I[U].z,I[N].x,I[N].y,I[N].z),e(I[N].x,I[N].y,I[N].z,I[U].x,I[U].y,I[U].z,m.x,m.y,m.z)}},s=new R(0,0,1),r=new R(0,1,0);n(new R(0,1,0),s,.5,.064,.058,.24),n(new R(0,-1,0),s,.41,.058,.054,.25),n(new R(1,0,0),s,.36,.054,.05,.26),n(new R(-1,0,0),s,.36,.054,.05,.26),n(new R(1,1,0),s,.24,.038,.036,.28),n(new R(-1,1,0),s,.24,.038,.036,.28),n(new R(1,-1,0),s,.23,.038,.036,.28),n(new R(-1,-1,0),s,.23,.038,.036,.28),n(new R(0,0,1),r,.26,.044,.044,.27),n(new R(0,0,-1),r,.26,.044,.044,.27);for(const o of[-1,1])for(const c of[-1,1])n(new R(o*.7,c*.8,1),r,.145,.024,.024,.3),n(new R(o*.7,c*.8,-1),r,.145,.024,.024,.3);const a=new ae;return a.setAttribute("position",new Yt(t,3)),a.computeVertexNormals(),a}function b_(){const i=[];for(let s=0;s<=64;s+=1){const r=s/64,a=-.34+r*.22,o=Wt.lerp(.046,.015,Math.pow(r,.85)),c=r*Math.PI*2*3.5;i.push(new R(Math.cos(c)*o,a,Math.sin(c)*o))}i.push(new R(0,-.09,0)),i.push(new R(0,-.03,0));const n=new rs(i);return new Bs(n,72,.0062,7,!1)}function E_(i){const t=new Ee;t.name="crystal-bethlehem-star",t.position.set(0,i+.15,0);const e=[],n={uActive:{value:0}},s=new An({color:new ft("#fff7e2"),emissive:new ft("#f5b955"),emissiveIntensity:.16,metalness:.08,roughness:.03,ior:2.15,reflectivity:1,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:3.5,transparent:!0,opacity:.85,flatShading:!0,toneMapped:!1});s.onBeforeCompile=I=>{I.uniforms.uActive=n.uActive,I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
uniform float uActive;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 xmasFacetN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        float ndv = clamp(abs(dot(xmasFacetN, normalize(vViewPosition))), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 2.4);
        vec3 prismWarm = vec3(1.0, 0.84, 0.48);
        vec3 prismIce  = vec3(0.96, 0.98, 1.0);
        vec3 prismRim  = mix(prismWarm, prismIce, fresnel * 0.55) * fresnel * (0.28 + uActive * 1.35);
        totalEmissiveRadiance += prismRim;`)};const r=new je({color:new ft("#f3ce7b"),emissive:new ft("#b87d28"),emissiveIntensity:.1,metalness:.94,roughness:.17,flatShading:!0}),a=new je({color:new ft("#fff9e6"),emissive:new ft("#ffd87d"),emissiveIntensity:.65,metalness:.25,roughness:.06,flatShading:!0,toneMapped:!1});e.push(s,r,a);const o=b_(),c=new Xt(o,r);t.add(c),e.push(o);const l=new Ee;t.add(l);const h=oh(1),u=new Xt(h,s);l.add(u),e.push(h);const f=oh(.54),d=new Xt(f,r);l.add(d),e.push(f);const g=new bc(.054,0),v=new Xt(g,a);l.add(v),e.push(g);const m=Pu(),p=new mi(1.18,1.18),y=new di({map:m,color:new ft("#ffe7ad"),blending:Ge,transparent:!0,opacity:.04,depthWrite:!1,side:Fe,toneMapped:!1}),S=new Xt(p,y),_=new Xt(p,y);_.rotation.y=Math.PI/2,l.add(S,_),e.push(p,y);const L=new Fr({map:m,color:new ft("#ffe7ad"),blending:Ge,transparent:!0,opacity:.05,depthWrite:!1,toneMapped:!1}),T=new Ko(L);T.scale.set(.95,.95,1),t.add(T);const A=new Fr({map:m,color:new ft("#ffdca0"),blending:Ge,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),E=new Ko(A);E.scale.set(2.15,.34,1),t.add(E),e.push(m,L,A);const M=new Cs("#ffd27c",0,6.2,1.6);M.position.set(0,.02,0),t.add(M);let x=0,b=0;return{group:t,update:(I,N,U,H,G=0)=>{const K=Math.max(0,Math.min(.05,I-b));b=I;const W=Wt.smoothstep(U-(i-.15),-.3,.45),it=Math.max(N,W),at=.93+.07*Math.sin(I*2.1);n.uActive.value=it+H*.8,s.emissiveIntensity=(.08+it*.82+H*2.1)*at,r.emissiveIntensity=.05+it*.44+H*.95,a.emissiveIntensity=(.22+it*1.45+H*2.2)*at,L.opacity=.03+it*.38*at+H*.36;const rt=.82+it*.56*at+H*1.05;T.scale.set(rt,rt,1),y.opacity=it*.22*at+H*.25;const bt=.85+it*.32*at+H*.65;S.scale.setScalar(bt),_.scale.setScalar(bt),A.opacity=it*.2*at+H*.28,E.scale.set((2.15+H*1.1)*Math.max(.2,it),(.32+H*.12)*Math.max(.2,it),1),M.intensity=it*3.1*at+H*7.2;const Nt=.14+H*1.85;x+=Nt*K,l.rotation.y=x,v.rotation.y=-x*2.2,t.rotation.z=Wt.clamp(-G*.024+Math.sin(I*1.15)*.012,-.1,.1)},dispose:()=>{e.forEach(I=>I.dispose())}}}function _r(i,t,e,n,s){const r=Math.exp(-n*s),a=i.x-e.x,o=i.y-e.y,c=i.z-e.z,l=t.x+n*a,h=t.y+n*o,u=t.z+n*c;i.set(e.x+(a+l*s)*r,e.y+(o+h*s)*r,e.z+(c+u*s)*r),t.set((t.x-l*n*s)*r,(t.y-h*n*s)*r,(t.z-u*n*s)*r)}function A_(i,t,e,n,s){const r=Math.exp(-n*s),a=i-e,o=t+n*a;return[e+(a+o*s)*r,(t-o*n*s)*r]}const C_={uniforms:{tDiffuse:{value:null},uStrength:{value:.4},uStereoDivider:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uStereoDivider;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec2 centered = vUv - 0.5;
      float vig = 1.0 - dot(centered, centered) * uStrength * 1.45;
      vec3 col = tex.rgb * clamp(vig, 0.0, 1.0);
      // Hard zero-light Micro-OLED divider applied POST-BLOOM in SBS 3D mode (zero faint seam pixels!)
      if (uStereoDivider > 0.5) {
        float seam = step(0.0012, abs(vUv.x - 0.5));
        col *= seam;
      }
      gl_FragColor = vec4(col, 1.0);
    }
  `};class R_ extends os{constructor(e,n,s,r){super();nt(this,"scene");nt(this,"camera");nt(this,"stereo",new Jf);nt(this,"enabledSBS",!1);nt(this,"bgDark",new ft(0));nt(this,"bgStandard",new ft(132106));nt(this,"leftRT");nt(this,"rightRT");nt(this,"blitMat");nt(this,"fsQuad");this.scene=e,this.camera=n,this.stereo.eyeSep=.5,this.needsSwap=!1;const a=Math.max(1,Math.floor(s/2)),o={type:hn,colorSpace:$n};this.leftRT=new ze(a,Math.max(1,r),o),this.rightRT=new ze(a,Math.max(1,r),o),this.blitMat=new fe({uniforms:{tLeft:{value:this.leftRT.texture},tRight:{value:this.rightRT.texture}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tLeft;
        uniform sampler2D tRight;
        varying vec2 vUv;
        void main() {
          vec4 col = vUv.x < 0.5
            ? texture2D(tLeft, vec2(vUv.x * 2.0, vUv.y))
            : texture2D(tRight, vec2((vUv.x - 0.5) * 2.0, vUv.y));
          float seam = step(0.0012, abs(vUv.x - 0.5));
          gl_FragColor = vec4(col.rgb * seam, 1.0);
        }
      `,depthTest:!1,depthWrite:!1}),this.fsQuad=new Yr(this.blitMat)}setSize(e,n){const s=Math.max(1,Math.floor(e/2)),r=Math.max(1,Math.floor(n));this.leftRT.setSize(s,r),this.rightRT.setSize(s,r)}render(e,n,s){const r=this.renderToScreen?null:s;if(!this.enabledSBS){e.setRenderTarget(r),e.setClearColor(this.bgStandard,1),e.clear(!0,!0,!0),e.render(this.scene,this.camera);return}const a=this.leftRT.width,o=this.leftRT.height,c=this.camera.aspect,l=this.camera.focus,h=e.shadowMap.autoUpdate;this.camera.aspect=a/o,this.camera.focus=Math.max(4,this.camera.position.length()*.98),this.camera.updateProjectionMatrix(),this.stereo.aspect=1,this.stereo.update(this.camera),e.setRenderTarget(this.leftRT),e.setClearColor(this.bgDark,1),e.clear(!0,!0,!0),e.render(this.scene,this.stereo.cameraL),e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.rightRT),e.setClearColor(this.bgDark,1),e.clear(!0,!0,!0),e.render(this.scene,this.stereo.cameraR),e.shadowMap.autoUpdate=h,e.setRenderTarget(r),e.setClearColor(this.bgDark,1),e.clear(!0,!0,!0),this.fsQuad.render(e),this.camera.aspect=c,this.camera.focus=l,this.camera.updateProjectionMatrix()}dispose(){this.leftRT.dispose(),this.rightRT.dispose(),this.blitMat.dispose(),this.fsQuad.dispose()}}class P_{constructor(t,e={}){nt(this,"renderer");nt(this,"scene");nt(this,"camera");nt(this,"celesta");nt(this,"imuClient");nt(this,"composer");nt(this,"renderPass");nt(this,"bloomPass");nt(this,"vignettePass");nt(this,"envMap");nt(this,"firTree");nt(this,"garlands");nt(this,"ornaments");nt(this,"topStar");nt(this,"particles");nt(this,"skyDome");nt(this,"floorMesh");nt(this,"haloRing");nt(this,"moonLight");nt(this,"rimLight");nt(this,"hemiLight");nt(this,"treePivot",new Ee);nt(this,"phase","dark");nt(this,"chargeRaw",0);nt(this,"charge",0);nt(this,"lit",0);nt(this,"waveProgress",-1);nt(this,"waveY",-1.2);nt(this,"burstPulse",0);nt(this,"pointerDown",!1);nt(this,"pointerDownTime",0);nt(this,"pointerStartX",0);nt(this,"pointerStartY",0);nt(this,"pointerMovedDist",0);nt(this,"lastPointerX",0);nt(this,"lastPointerTime",0);nt(this,"dragOmegaEMA",0);nt(this,"pointerNDC",new ut(0,0));nt(this,"chargeTarget",new R(0,1.8,1.5));nt(this,"raycaster",new tp);nt(this,"hoveredWishId",-1);nt(this,"treeAngle",.25);nt(this,"treeOmega",.14);nt(this,"treeOmegaVel",0);nt(this,"prevTreeOmega",.14);nt(this,"alphaSmooth",0);nt(this,"windVel",0);nt(this,"gustVel",0);nt(this,"windTreeVec",new ut(0,0));nt(this,"baseCamRadius",11.4);nt(this,"baseCamY",2.66);nt(this,"baseLookY",2.06);nt(this,"baseFov",40);nt(this,"camYawOffset",0);nt(this,"camPitchOffset",0);nt(this,"camYawTarget",0);nt(this,"camPitchTarget",0);nt(this,"focusedWishIndex",-1);nt(this,"camPosCurrent",new R(0,2.66,11.4));nt(this,"camPosVel",new R(0,0,0));nt(this,"camLookCurrent",new R(0,2.06,0));nt(this,"camLookVel",new R(0,0,0));nt(this,"customCameraOverride",null);nt(this,"rayNeoMode",!1);nt(this,"rayNeoView","2d");nt(this,"directorActive",!1);nt(this,"directorAspect","9:16");nt(this,"directorElapsed",0);nt(this,"afterRenderHook",null);nt(this,"clock",new Mu);nt(this,"totalTime",0);nt(this,"rafId",null);nt(this,"container");nt(this,"callbacks");nt(this,"deviceOrientationHandler",null);nt(this,"lastDeviceGamma",0);nt(this,"lastDeviceBeta",0);nt(this,"floorUniforms",{uLit:{value:0}});nt(this,"skyUniforms",{uLit:{value:0},uFogColor:{value:new ft("#040814")}});nt(this,"disposed",!1);nt(this,"cleanupEvents",()=>{});this.container=t,this.callbacks=e,this.celesta=new Kv,this.imuClient=new Zv({onStatus:g=>this.callbacks.onIMUStatus?.(g),onModeButton:()=>this.callbacks.onModeButton?.()});const n=Math.max(2,t.clientWidth||window.innerWidth),s=Math.max(2,t.clientHeight||window.innerHeight);this.renderer=new Ov({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(n,s),this.renderer.outputColorSpace=Me,this.renderer.toneMapping=lc,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=kh,t.appendChild(this.renderer.domElement),this.scene=new pu,this.scene.background=new ft("#040814"),this.scene.fog=new Nr("#040814",.056),this.camera=new Ue(40,n/s,.1,80),this.envMap=Qv(this.renderer),this.scene.environment=this.envMap,this.hemiLight=new $f("#5c7eb8","#22150c",.34),this.scene.add(this.hemiLight),this.moonLight=new Ml("#a2c6f4",.78),this.moonLight.position.set(-5.5,9.2,6),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=1,this.moonLight.shadow.camera.far=24,this.moonLight.shadow.camera.left=-4,this.moonLight.shadow.camera.right=4,this.moonLight.shadow.camera.top=6,this.moonLight.shadow.camera.bottom=-1,this.moonLight.shadow.bias=-5e-4,this.scene.add(this.moonLight),this.rimLight=new Ml("#ffbe73",.52),this.rimLight.position.set(5.2,4.4,-4.8),this.scene.add(this.rimLight);const r=new Kn(34,32,24),a=new fe({side:Oe,depthWrite:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uLit;
        uniform vec3 uFogColor;
        varying vec3 vPos;
        void main() {
          vec3 dir = normalize(vPos);
          vec3 horizon = uFogColor;
          vec3 upperMist = mix(uFogColor * 1.55, vec3(0.010, 0.012, 0.024), uLit * 0.45);
          vec3 zenith = vec3(0.0010, 0.0020, 0.0070);

          float above = smoothstep(0.0, 0.24, dir.y);
          float high = smoothstep(0.18, 0.78, dir.y);
          vec3 col = mix(horizon, upperMist, above);
          col = mix(col, zenith, high);

          // Subtle diagonal Winter Milky Way atmospheric veil well above the horizon
          vec3 mwAxis = normalize(vec3(0.56, 0.65, -0.51));
          float mwDist = abs(dot(dir, mwAxis));
          float milkyVeil = exp(-mwDist * mwDist * 11.0) * smoothstep(0.12, 0.45, dir.y);
          col += vec3(0.005, 0.010, 0.020) * milkyVeil * (0.55 + uLit * 0.35);

          // Soft polar aurora whisper
          float aurora = exp(-pow((dir.y - 0.38) * 5.2, 2.0)) * (0.5 + 0.5 * sin(dir.x * 4.5 + dir.z * 2.0));
          col += vec3(0.006, 0.018, 0.024) * aurora * (0.30 + uLit * 0.50) * above;
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new Xt(r,a),this.scene.add(this.skyDome);const o=i_(),c=new Us(28,64);c.rotateX(-Math.PI/2);const l=new je({map:o.map,roughnessMap:o.roughnessMap,color:new ft("#202b40"),roughness:.8,metalness:.04,envMapIntensity:.22,transparent:!0});l.onBeforeCompile=g=>{g.uniforms.uLit=this.floorUniforms.uLit,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFloorXZ;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vFloorXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;
varying vec2 vFloorXZ;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float d = length(vFloorXZ);
          float warmPool = exp(-d * d * 0.16) * (0.006 + uLit * 0.22);
          totalEmissiveRadiance += vec3(0.95, 0.58, 0.20) * warmPool;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          float edgeFade = 1.0 - smoothstep(7.5, 22.0, length(vFloorXZ));
          gl_FragColor.a *= edgeFade;`)},this.floorMesh=new Xt(c,l),this.floorMesh.receiveShadow=!0,this.scene.add(this.floorMesh);const h=new Us(1.98,64);h.rotateX(-Math.PI/2);const u=new fe({transparent:!0,depthWrite:!1,blending:Ge,uniforms:{uLit:this.floorUniforms.uLit},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uLit;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - vec2(0.5)) * 2.0;
          float glow = exp(-d * d * 4.5) * smoothstep(1.0, 0.35, d);
          float alpha = glow * (0.03 + uLit * 0.34);
          gl_FragColor = vec4(vec3(1.0, 0.72, 0.30) * alpha, alpha);
        }
      `});this.haloRing=new Xt(h,u),this.haloRing.position.y=.006,this.haloRing.visible=!1,this.scene.add(this.haloRing),this.firTree=f_(),this.garlands=v_(this.firTree.treeHeight,this.firTree.allBoughTips),this.ornaments=S_(this.firTree.outerAnchors,this.firTree.treeHeight),this.topStar=E_(this.firTree.treeHeight),this.particles=T_(this.firTree.treeHeight),this.treePivot.add(this.firTree.group,this.garlands.group,this.ornaments.group,this.topStar.group),this.scene.add(this.treePivot,this.particles.group,this.particles.backdropBokehGroup);const f=new ze(n,s,{type:hn,colorSpace:$n});this.composer=new Hv(this.renderer,f),this.renderPass=new R_(this.scene,this.camera,n,s),this.composer.addPass(this.renderPass),this.bloomPass=new ts(new ut(n,s),.52,.48,.88),this.composer.addPass(this.bloomPass),this.vignettePass=new Eu(C_),this.composer.addPass(this.vignettePass);const d=new Gv;this.composer.addPass(d),this.updateResponsiveFraming(n,s),this.camPosCurrent.set(0,this.baseCamY,this.baseCamRadius),this.camLookCurrent.set(0,this.baseLookY,0),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent),this.bindEvents(),this.exposeQABridge(),this.startLoop()}setAfterRenderHook(t){this.afterRenderHook=t}exposeQABridge(){const t=window;t.__XMAS__={getState:()=>({phase:this.phase,lit:Number(this.lit.toFixed(3)),charge:Number(this.charge.toFixed(3)),waveY:Number(this.waveY.toFixed(3)),rayNeoMode:this.rayNeoMode,rayNeoView:this.rayNeoView,directorActive:this.directorActive,treeAngle:Number(this.treeAngle.toFixed(3)),camPos:[Number(this.camera.position.x.toFixed(3)),Number(this.camera.position.y.toFixed(3)),Number(this.camera.position.z.toFixed(3))],wishCount:this.ornaments.wishHandles.length,webglErrors:this.renderer.getContext().getError()}),setInstantLit:e=>{this.directorActive=!1,this.customCameraOverride=null,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.phase=e?"lit":"dark",this.lit=e?1:0,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=e?6:-1.2,this.burstPulse=0,this.treeAngle=.25,this.treeOmega=0,this.treeOmegaVel=0,this.alphaSmooth=0,this.focusedWishIndex=-1,this.camYawOffset=0,this.camPitchOffset=0,this.camYawTarget=0,this.camPitchTarget=0,this.camPosCurrent.set(0,this.baseCamY,this.baseCamRadius),this.camPosVel.set(0,0,0),this.camLookCurrent.set(0,this.baseLookY,0),this.camLookVel.set(0,0,0),this.callbacks.onPhaseChange?.(this.phase,this.charge)},setCameraPose:e=>{if(!e){this.customCameraOverride=null,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.camPosCurrent.set(0,this.baseCamY,this.baseCamRadius),this.camPosVel.set(0,0,0),this.camLookCurrent.set(0,this.baseLookY,0),this.camLookVel.set(0,0,0);return}this.customCameraOverride={pos:new R(...e.pos),look:new R(...e.look),fov:e.fov??36},this.camPosCurrent.copy(this.customCameraOverride.pos),this.camLookCurrent.copy(this.customCameraOverride.look),this.camera.fov=this.customCameraOverride.fov,this.camera.updateProjectionMatrix()},advanceDirectorTo:e=>{this.directorElapsed=e,this.renderFrame(.016)},triggerIgnition:()=>this.triggerIgnition(),setRayNeo:(e,n="sbs3d")=>{this.setRayNeoMode(e),this.setRayNeoView(n)},openWish:e=>{const n=this.ornaments.wishHandles[e];return n?(this.focusWish(e),this.callbacks.onWishTap?.(n.wish),n.wish):null},clearWishFocus:()=>this.clearWishFocus(),forceRender:()=>this.renderFrame(.016)}}updateResponsiveFraming(t,e){const n=t/Math.max(1,e);this.rayNeoMode&&this.rayNeoView==="sbs3d"?(this.baseCamRadius=11.4,this.baseCamY=2.7,this.baseLookY=2.48,this.baseFov=40):n<.72?(this.baseCamRadius=14.2,this.baseCamY=2.7,this.baseLookY=2.02,this.baseFov=44):n<1.1?(this.baseCamRadius=12.2,this.baseCamY=2.68,this.baseLookY=2.1,this.baseFov=42):(this.baseCamRadius=11.4,this.baseCamY=2.66,this.baseLookY=2.06,this.baseFov=40),!this.directorActive&&!this.customCameraOverride&&(this.camera.fov=this.baseFov),this.camera.aspect=n,this.camera.updateProjectionMatrix()}resize(){const t=Math.max(2,this.container.clientWidth||window.innerWidth),e=Math.max(2,this.container.clientHeight||window.innerHeight);this.renderer.setSize(t,e),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.updateResponsiveFraming(t,e)}setWishes(t){this.ornaments.updateWishes(t)}getWishes(){return this.ornaments.wishHandles.map(t=>t.wish)}setRayNeoMode(t){this.rayNeoMode=t,this.skyDome.visible=!t,this.floorMesh.visible=!t,this.firTree.baseDecorGroup.visible=!0,this.haloRing.visible=t,this.firTree.uniforms.uRayNeo.value=t?1:0,t?(this.scene.background=new ft("#000000"),this.scene.fog=null,this.renderer.setClearColor("#000000",1),this.vignettePass.uniforms.uStrength.value=0,this.vignettePass.uniforms.uStereoDivider.value=this.rayNeoView==="sbs3d"?1:0,this.renderPass.enabledSBS=this.rayNeoView==="sbs3d",this.bloomPass.strength=.46,this.bloomPass.radius=.4,this.bloomPass.threshold=.9,this.imuClient.start(),this.phase==="dark"&&this.triggerIgnition()):(this.scene.background=new ft("#040814"),this.scene.fog=new Nr("#040814",.056),this.vignettePass.uniforms.uStrength.value=.4,this.vignettePass.uniforms.uStereoDivider.value=0,this.renderPass.enabledSBS=!1,this.bloomPass.strength=.52,this.bloomPass.radius=.48,this.bloomPass.threshold=.88,this.imuClient.stop(),this.camYawTarget=0,this.camPitchTarget=0),this.resize()}setRayNeoView(t){this.rayNeoView=t,this.rayNeoMode&&(this.renderPass.enabledSBS=t==="sbs3d",this.vignettePass.uniforms.uStereoDivider.value=t==="sbs3d"?1:0,this.resize())}recenterView(){this.imuClient.recenter(),this.camYawTarget=0,this.camPitchTarget=0,this.lastDeviceGamma=0,this.lastDeviceBeta=0}extinguishTree(){this.directorActive=!1,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.phase="dark",this.lit=0,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=-1.2,this.burstPulse=0,this.focusedWishIndex=-1,this.celesta.stopAmbientCarol(),this.callbacks.onPhaseChange?.("dark",0)}triggerIgnition(){if(this.phase==="igniting")return;this.phase="igniting",this.waveProgress=0,this.waveY=.15,this.treeOmega+=.95,this.gustVel+=1.6,this.celesta.playIgnitionFinale();const t=navigator.userActivation;if(navigator.vibrate&&(!t||t.hasBeenActive))try{navigator.vibrate([24,30,48])}catch{}this.callbacks.onPhaseChange?.("igniting",1)}focusWish(t){this.focusedWishIndex=t,this.celesta.playOrnamentChime(t)}clearWishFocus(){this.focusedWishIndex=-1}startDirector(t){this.directorAspect=t,this.directorActive=!0,this.directorElapsed=0,this.customCameraOverride=null,this.focusedWishIndex=-1,this.phase="dark",this.lit=0,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=-1.2,this.burstPulse=0,this.celesta.unlock()}stopDirector(){this.directorActive=!1,this.lit=1,this.phase="lit",this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=6,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.camPosVel.set(0,0,0),this.camLookVel.set(0,0,0),this.callbacks.onPhaseChange?.("lit",0),this.callbacks.onDirectorEnd?.()}getCanvas(){return this.renderer.domElement}updateRayTarget(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.pointerNDC.x=(t-n.left)/Math.max(1,n.width)*2-1,this.pointerNDC.y=-((e-n.top)/Math.max(1,n.height))*2+1,this.raycaster.setFromCamera(this.pointerNDC,this.camera);const s=new Vn(new R(0,0,1),-1.3),r=new R;this.raycaster.ray.intersectPlane(s,r)&&(r.x=Wt.clamp(r.x,-2.5,2.5),r.y=Wt.clamp(r.y,.7,4.3),this.chargeTarget.lerp(r,.35))}bindEvents(){const t=this.renderer.domElement,e=l=>{this.directorActive||(this.celesta.unlock(),this.pointerDown=!0,this.pointerDownTime=performance.now(),this.pointerStartX=l.clientX,this.pointerStartY=l.clientY,this.lastPointerX=l.clientX,this.lastPointerTime=this.pointerDownTime,this.pointerMovedDist=0,this.dragOmegaEMA=0,this.updateRayTarget(l.clientX,l.clientY),this.phase==="dark"&&(this.phase="charging",this.callbacks.onPhaseChange?.("charging",this.charge)),t.setPointerCapture?.(l.pointerId))},n=l=>{if(this.updateRayTarget(l.clientX,l.clientY),!this.pointerDown){this.raycaster.setFromCamera(this.pointerNDC,this.camera);const d=this.raycaster.intersectObjects(this.ornaments.hitTargets,!1),g=d.length>0?Number(d[0].object.userData.wishIndex??-1):-1;this.hoveredWishId=g,t.style.cursor=g>=0?"pointer":"grab";return}const h=performance.now(),u=Math.max(.004,(h-this.lastPointerTime)/1e3),f=l.clientX-this.lastPointerX;if(this.pointerMovedDist+=Math.hypot(f,l.clientY-this.pointerStartY),this.pointerStartY=l.clientY,this.lastPointerX=l.clientX,this.lastPointerTime=h,Math.abs(f)>.2){const d=t.getBoundingClientRect(),g=f/Math.max(320,d.width)*3.4;this.treeAngle+=g;const v=Wt.clamp(g/u,-6.2,6.2),m=1-Math.exp(-u/.034);this.dragOmegaEMA+=(v-this.dragOmegaEMA)*m,this.treeOmega=this.dragOmegaEMA,this.windVel+=(Wt.clamp(v*1.15,-5.8,5.8)-this.windVel)*m,this.gustVel+=(Wt.clamp(v*.65,-2.5,2.5)-this.gustVel)*m,this.phase==="charging"&&Math.abs(l.clientX-this.pointerStartX)>46&&this.charge<.72&&(this.phase="dark",this.celesta.stopChargeSwell(),this.callbacks.onPhaseChange?.("dark",this.charge))}this.rayNeoMode&&!this.imuClient.state.connected&&(this.camYawTarget=Wt.clamp(this.camYawTarget-f*.0032,-.75,.75))},s=l=>{if(!this.pointerDown)return;this.pointerDown=!1,this.treeOmega=this.dragOmegaEMA;const h=(performance.now()-this.pointerDownTime)/1e3;if(h<.42&&this.pointerMovedDist<16&&!this.directorActive){this.updateRayTarget(l.clientX,l.clientY),this.raycaster.setFromCamera(this.pointerNDC,this.camera);const u=this.raycaster.intersectObjects(this.ornaments.hitTargets,!1);if(u.length>0){const f=Number(u[0].object.userData.wishIndex??-1),d=this.ornaments.wishHandles[f];if(d){this.focusWish(f),this.callbacks.onWishTap?.(d.wish),this.phase==="charging"&&(this.phase="dark",this.celesta.stopChargeSwell());return}}}this.phase==="charging"&&(this.charge>=.45||h>=1.05?this.triggerIgnition():(this.phase="dark",this.celesta.stopChargeSwell(),this.callbacks.onPhaseChange?.("dark",this.charge)))},r=l=>{this.directorActive||Math.abs(l.deltaX)<Math.abs(l.deltaY)*.6||Math.abs(l.deltaX)<.5||(l.preventDefault(),this.treeOmega=Wt.clamp(this.treeOmega-l.deltaX*.0045,-5,5),this.windVel=Wt.clamp(this.windVel-l.deltaX*.008,-5.8,5.8),this.gustVel=Wt.clamp(this.gustVel-l.deltaX*.005,-2.5,2.5))},a=()=>this.resize(),o=l=>{l.key==="h"||l.key==="H"?this.recenterView():l.key==="Escape"&&this.directorActive&&this.stopDirector()},c=l=>{!this.rayNeoMode||this.imuClient.state.connected||l.gamma!==null&&l.beta!==null&&(this.lastDeviceGamma===0&&this.lastDeviceBeta===0&&(this.lastDeviceGamma=l.gamma,this.lastDeviceBeta=l.beta),this.camYawTarget=Wt.clamp((l.gamma-this.lastDeviceGamma)*Math.PI/180,-.55,.55),this.camPitchTarget=Wt.clamp((l.beta-this.lastDeviceBeta)*Math.PI/180*.45,-.3,.3))};this.deviceOrientationHandler=c,t.addEventListener("pointerdown",e),t.addEventListener("wheel",r,{passive:!1}),window.addEventListener("pointermove",n),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),window.addEventListener("resize",a),window.addEventListener("keydown",o),window.addEventListener("deviceorientation",c),this.cleanupEvents=()=>{t.removeEventListener("pointerdown",e),t.removeEventListener("wheel",r),window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),window.removeEventListener("resize",a),window.removeEventListener("keydown",o),this.deviceOrientationHandler&&window.removeEventListener("deviceorientation",this.deviceOrientationHandler)}}startLoop(){const t=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(t);const e=Math.min(this.clock.getDelta(),.05);this.renderFrame(e)};this.rafId=requestAnimationFrame(t)}renderFrame(t){this.totalTime+=t;let e=null;if(this.directorActive){const g=this.phase;this.directorElapsed+=t,e=Jv(this.directorElapsed,this.directorAspect,{camRadius:this.baseCamRadius,camY:this.baseCamY,lookY:this.baseLookY,fov:this.baseFov}),this.charge=e.charge,this.chargeRaw=e.charge,this.waveProgress=e.waveProgress,this.lit=e.lit,this.waveY=this.waveProgress>=0?.15+this.waveProgress*4.85:this.lit>=.99?6:-1.2,e.phase==="charge"&&this.charge>.05?(this.chargeTarget.set(0,1.55,.9),this.celesta.updateChargeSwell(this.charge)):e.phase==="ignite"&&g!=="igniting"?(this.phase="igniting",this.treeOmega+=.88,this.gustVel+=1.48,this.celesta.playIgnitionFinale()):e.phase==="hero"&&(this.phase="lit"),e.phase==="ignite"&&this.waveProgress>.85&&this.waveProgress<1.18&&(this.burstPulse=Math.max(this.burstPulse,1.1-Math.abs(this.waveProgress-.96)*5)),this.callbacks.onDirectorTick?.(e),this.directorElapsed>=e.duration&&this.stopDirector()}else this.phase==="charging"?(this.chargeRaw=Math.min(1,this.chargeRaw+t/1.22),this.charge=this.chargeRaw*this.chargeRaw*(3-2*this.chargeRaw),this.celesta.updateChargeSwell(this.charge),this.chargeRaw>=1?this.triggerIgnition():this.callbacks.onPhaseChange?.("charging",this.charge)):this.phase==="igniting"?(this.waveProgress+=t/1.82,this.waveY=.15+Math.min(1.22,this.waveProgress)*4.75,this.charge=Math.max(0,this.charge-t*1.55),this.chargeRaw=this.charge,this.lit=Math.min(1,Math.max(this.lit,(this.waveProgress-.28)/.76)),this.waveProgress>=.88&&this.waveProgress<=1.2&&(this.burstPulse=Math.max(this.burstPulse,1.25-Math.abs(this.waveProgress-.98)*5.5)),this.waveProgress>=1.32&&(this.phase="lit",this.lit=1,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=6.2,this.celesta.startAmbientCarol(),this.callbacks.onPhaseChange?.("lit",0))):this.phase==="dark"&&this.charge>0&&(this.charge*=Math.exp(-t*4.2),this.charge<.002&&(this.charge=0),this.chargeRaw=this.charge);this.burstPulse=Math.max(0,this.burstPulse-t*1.35);const n=this.focusedWishIndex>=0||this.customCameraOverride?0:this.phase==="lit"?.16:.08;if(this.pointerDown)performance.now()-this.lastPointerTime>32&&(this.dragOmegaEMA*=Math.exp(-t*18),this.treeOmega=this.dragOmegaEMA);else{const[g,v]=A_(this.treeOmega,this.treeOmegaVel,n,1.7,t);this.treeOmega=g,this.treeOmegaVel=v,this.treeAngle+=this.treeOmega*t}const s=(this.treeOmega-this.prevTreeOmega)/Math.max(.008,t);this.alphaSmooth+=(s-this.alphaSmooth)*(1-Math.exp(-t*22)),this.prevTreeOmega=this.treeOmega,this.treePivot.rotation.y=this.treeAngle,this.windVel*=Math.exp(-t*1.75),this.gustVel*=Math.exp(-t*3.1);const r=Math.cos(this.treeAngle),a=Math.sin(this.treeAngle),o=this.windVel,c=this.gustVel*.45;if(this.windTreeVec.set(o*r-c*a,o*a+c*r),this.customCameraOverride)this.camPosCurrent.copy(this.customCameraOverride.pos),this.camLookCurrent.copy(this.customCameraOverride.look),this.camera.position.copy(this.camPosCurrent),this.camera.up.set(0,1,0),this.camera.lookAt(this.camLookCurrent);else if(e)this.camera.position.set(Math.sin(e.camAngle)*e.camRadius,e.camY,Math.cos(e.camAngle)*e.camRadius),this.camera.up.set(Math.sin(e.bankRoll),Math.cos(e.bankRoll),0),Math.abs(this.camera.fov-e.fov)>.01&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix()),this.camLookCurrent.set(0,e.lookY,0),this.camPosCurrent.copy(this.camera.position),this.camPosVel.set(0,0,0),this.camLookVel.set(0,0,0),this.camYawOffset=0,this.camPitchOffset=0,this.camera.lookAt(this.camLookCurrent);else if(this.focusedWishIndex>=0){const g=this.ornaments.wishHandles[this.focusedWishIndex],v=new R;g.getWorldPosition(v);const m=new R(v.x,0,v.z).normalize();m.lengthSq()<.01&&m.set(0,0,1);const p=v.clone().addScaledVector(m,1.55).add(new R(0,.14,0));_r(this.camPosCurrent,this.camPosVel,p,5.4,t),_r(this.camLookCurrent,this.camLookVel,v,6,t),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}else{let g=this.camYawTarget,v=this.camPitchTarget;this.rayNeoMode&&this.imuClient.state.connected&&this.imuClient.state.calibrated&&(g=Wt.clamp(-this.imuClient.state.yaw,-1.35,1.35),v=Wt.clamp(this.imuClient.state.pitch,-.55,.55));const m=1-Math.exp(-t*8.5);this.camYawOffset+=(g-this.camYawOffset)*m,this.camPitchOffset+=(v-this.camPitchOffset)*m;const p=Math.cos(this.camPitchOffset),y=new R(Math.sin(this.camYawOffset)*this.baseCamRadius*p,this.baseCamY+Math.sin(this.camPitchOffset)*this.baseCamRadius*.55,Math.cos(this.camYawOffset)*this.baseCamRadius*p),S=new R(0,this.baseLookY,0);_r(this.camPosCurrent,this.camPosVel,y,6.5,t),_r(this.camLookCurrent,this.camLookVel,S,6.5,t),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}this.firTree.uniforms.uTime.value=this.totalTime,this.firTree.uniforms.uLit.value=this.lit,this.firTree.uniforms.uWaveY.value=this.waveY,this.firTree.uniforms.uWave.value=this.waveProgress,this.firTree.uniforms.uGustVel.value=this.gustVel,this.firTree.uniforms.uWindTree.value.copy(this.windTreeVec),this.firTree.uniforms.uTreeOmega.value=this.treeOmega,this.firTree.updateBaseLights(this.lit,this.waveY),this.garlands.update(this.totalTime,this.lit,this.waveY,this.waveProgress,this.windTreeVec,this.treeOmega,this.rayNeoMode),this.ornaments.update(t,this.totalTime,this.alphaSmooth,this.treeOmega,this.treeAngle,o,c,this.windTreeVec,this.lit,this.waveY,this.hoveredWishId),this.topStar.update(this.totalTime,this.lit,this.waveY,this.burstPulse,this.gustVel);const l=Math.max(2,this.container.clientWidth||window.innerWidth),h=Math.max(2,this.container.clientHeight||window.innerHeight),u=this.rayNeoMode&&this.rayNeoView==="sbs3d"?l*.5:l,f=Math.max(.8,this.camera.position.distanceTo(this.camLookCurrent)),d=this.focusedWishIndex>=0||this.customCameraOverride?.13:.082;this.particles.update({dt:t,time:this.totalTime,charge:this.charge,chargeTarget:this.chargeTarget,waveProgress:this.waveProgress,lit:this.lit,windVel:this.windVel,treeOmega:this.treeOmega,focusDist:f,aperture:d,viewportWidth:u,viewportHeight:h,fovRad:this.camera.fov*Math.PI/180,rayNeo:this.rayNeoMode}),this.floorUniforms.uLit.value=this.lit,this.skyUniforms.uLit.value=this.lit,this.moonLight.intensity=.72-this.lit*.22,this.rimLight.intensity=.36+this.lit*1.12,this.hemiLight.intensity=this.rayNeoMode?.36:.26+this.lit*.24,this.haloRing.scale.setScalar(1+Math.sin(this.totalTime*1.8)*.015),this.composer.render(),this.afterRenderHook?.()}dispose(){this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.afterRenderHook=null,this.cleanupEvents(),this.imuClient.stop(),this.celesta.dispose(),this.firTree.dispose(),this.garlands.dispose(),this.ornaments.dispose(),this.topStar.dispose(),this.particles.dispose(),this.envMap.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function L_(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Bi={},Na,ch;function D_(){return ch||(ch=1,Na=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Na}var Ua={},kn={},lh;function gi(){if(lh)return kn;lh=1;let i;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return kn.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17},kn.getSymbolTotalCodewords=function(n){return t[n]},kn.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n},kn.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');i=n},kn.isKanjiModeEnabled=function(){return typeof i<"u"},kn.toSJIS=function(n){return i(n)},kn}var Fa={},hh;function Lc(){return hh||(hh=1,(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+e)}}i.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},i.from=function(n,s){if(i.isValid(n))return n;try{return t(n)}catch{return s}}})(Fa)),Fa}var Oa,uh;function I_(){if(uh)return Oa;uh=1;function i(){this.buffer=[],this.length=0}return i.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let n=0;n<e;n++)this.putBit((t>>>e-n-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},Oa=i,Oa}var Ba,dh;function N_(){if(dh)return Ba;dh=1;function i(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return i.prototype.set=function(t,e,n,s){const r=t*this.size+e;this.data[r]=n,s&&(this.reservedBit[r]=!0)},i.prototype.get=function(t,e){return this.data[t*this.size+e]},i.prototype.xor=function(t,e,n){this.data[t*this.size+e]^=n},i.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},Ba=i,Ba}var za={},fh;function U_(){return fh||(fh=1,(function(i){const t=gi().getSymbolSize;i.getRowColCoords=function(n){if(n===1)return[];const s=Math.floor(n/7)+2,r=t(n),a=r===145?26:Math.ceil((r-13)/(2*s-2))*2,o=[r-7];for(let c=1;c<s-1;c++)o[c]=o[c-1]-a;return o.push(6),o.reverse()},i.getPositions=function(n){const s=[],r=i.getRowColCoords(n),a=r.length;for(let o=0;o<a;o++)for(let c=0;c<a;c++)o===0&&c===0||o===0&&c===a-1||o===a-1&&c===0||s.push([r[o],r[c]]);return s}})(za)),za}var ka={},ph;function F_(){if(ph)return ka;ph=1;const i=gi().getSymbolSize,t=7;return ka.getPositions=function(n){const s=i(n);return[[0,0],[s-t,0],[0,s-t]]},ka}var Va={},mh;function O_(){return mh||(mh=1,(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};i.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},i.from=function(s){return i.isValid(s)?parseInt(s,10):void 0},i.getPenaltyN1=function(s){const r=s.size;let a=0,o=0,c=0,l=null,h=null;for(let u=0;u<r;u++){o=c=0,l=h=null;for(let f=0;f<r;f++){let d=s.get(u,f);d===l?o++:(o>=5&&(a+=t.N1+(o-5)),l=d,o=1),d=s.get(f,u),d===h?c++:(c>=5&&(a+=t.N1+(c-5)),h=d,c=1)}o>=5&&(a+=t.N1+(o-5)),c>=5&&(a+=t.N1+(c-5))}return a},i.getPenaltyN2=function(s){const r=s.size;let a=0;for(let o=0;o<r-1;o++)for(let c=0;c<r-1;c++){const l=s.get(o,c)+s.get(o,c+1)+s.get(o+1,c)+s.get(o+1,c+1);(l===4||l===0)&&a++}return a*t.N2},i.getPenaltyN3=function(s){const r=s.size;let a=0,o=0,c=0;for(let l=0;l<r;l++){o=c=0;for(let h=0;h<r;h++)o=o<<1&2047|s.get(l,h),h>=10&&(o===1488||o===93)&&a++,c=c<<1&2047|s.get(h,l),h>=10&&(c===1488||c===93)&&a++}return a*t.N3},i.getPenaltyN4=function(s){let r=0;const a=s.data.length;for(let c=0;c<a;c++)r+=s.data[c];return Math.abs(Math.ceil(r*100/a/5)-10)*t.N4};function e(n,s,r){switch(n){case i.Patterns.PATTERN000:return(s+r)%2===0;case i.Patterns.PATTERN001:return s%2===0;case i.Patterns.PATTERN010:return r%3===0;case i.Patterns.PATTERN011:return(s+r)%3===0;case i.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case i.Patterns.PATTERN101:return s*r%2+s*r%3===0;case i.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case i.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}i.applyMask=function(s,r){const a=r.size;for(let o=0;o<a;o++)for(let c=0;c<a;c++)r.isReserved(c,o)||r.xor(c,o,e(s,c,o))},i.getBestMask=function(s,r){const a=Object.keys(i.Patterns).length;let o=0,c=1/0;for(let l=0;l<a;l++){r(l),i.applyMask(l,s);const h=i.getPenaltyN1(s)+i.getPenaltyN2(s)+i.getPenaltyN3(s)+i.getPenaltyN4(s);i.applyMask(l,s),h<c&&(c=h,o=l)}return o}})(Va)),Va}var xr={},gh;function Lu(){if(gh)return xr;gh=1;const i=Lc(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return xr.getBlocksCount=function(s,r){switch(r){case i.L:return t[(s-1)*4+0];case i.M:return t[(s-1)*4+1];case i.Q:return t[(s-1)*4+2];case i.H:return t[(s-1)*4+3];default:return}},xr.getTotalCodewordsCount=function(s,r){switch(r){case i.L:return e[(s-1)*4+0];case i.M:return e[(s-1)*4+1];case i.Q:return e[(s-1)*4+2];case i.H:return e[(s-1)*4+3];default:return}},xr}var Ha={},Ss={},vh;function B_(){if(vh)return Ss;vh=1;const i=new Uint8Array(512),t=new Uint8Array(256);return(function(){let n=1;for(let s=0;s<255;s++)i[s]=n,t[n]=s,n<<=1,n&256&&(n^=285);for(let s=255;s<512;s++)i[s]=i[s-255]})(),Ss.log=function(n){if(n<1)throw new Error("log("+n+")");return t[n]},Ss.exp=function(n){return i[n]},Ss.mul=function(n,s){return n===0||s===0?0:i[t[n]+t[s]]},Ss}var _h;function z_(){return _h||(_h=1,(function(i){const t=B_();i.mul=function(n,s){const r=new Uint8Array(n.length+s.length-1);for(let a=0;a<n.length;a++)for(let o=0;o<s.length;o++)r[a+o]^=t.mul(n[a],s[o]);return r},i.mod=function(n,s){let r=new Uint8Array(n);for(;r.length-s.length>=0;){const a=r[0];for(let c=0;c<s.length;c++)r[c]^=t.mul(s[c],a);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r},i.generateECPolynomial=function(n){let s=new Uint8Array([1]);for(let r=0;r<n;r++)s=i.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Ha)),Ha}var Ga,xh;function k_(){if(xh)return Ga;xh=1;const i=z_();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(n){this.degree=n,this.genPoly=i.generateECPolynomial(this.degree)},t.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(n.length+this.degree);s.set(n);const r=i.mod(s,this.genPoly),a=this.degree-r.length;if(a>0){const o=new Uint8Array(this.degree);return o.set(r,a),o}return r},Ga=t,Ga}var Wa={},Xa={},Ya={},Mh;function Du(){return Mh||(Mh=1,Ya.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Ya}var dn={},yh;function Iu(){if(yh)return dn;yh=1;const i="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const n="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;dn.KANJI=new RegExp(e,"g"),dn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),dn.BYTE=new RegExp(n,"g"),dn.NUMERIC=new RegExp(i,"g"),dn.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+i+"$"),a=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return dn.testKanji=function(c){return s.test(c)},dn.testNumeric=function(c){return r.test(c)},dn.testAlphanumeric=function(c){return a.test(c)},dn}var Sh;function vi(){return Sh||(Sh=1,(function(i){const t=Du(),e=Iu();i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(r,a){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(a))throw new Error("Invalid version: "+a);return a>=1&&a<10?r.ccBits[0]:a<27?r.ccBits[1]:r.ccBits[2]},i.getBestModeForData=function(r){return e.testNumeric(r)?i.NUMERIC:e.testAlphanumeric(r)?i.ALPHANUMERIC:e.testKanji(r)?i.KANJI:i.BYTE},i.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},i.isValid=function(r){return r&&r.bit&&r.ccBits};function n(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+s)}}i.from=function(r,a){if(i.isValid(r))return r;try{return n(r)}catch{return a}}})(Xa)),Xa}var wh;function V_(){return wh||(wh=1,(function(i){const t=gi(),e=Lu(),n=Lc(),s=vi(),r=Du(),a=7973,o=t.getBCHDigit(a);function c(f,d,g){for(let v=1;v<=40;v++)if(d<=i.getCapacity(v,g,f))return v}function l(f,d){return s.getCharCountIndicator(f,d)+4}function h(f,d){let g=0;return f.forEach(function(v){const m=l(v.mode,d);g+=m+v.getBitsLength()}),g}function u(f,d){for(let g=1;g<=40;g++)if(h(f,g)<=i.getCapacity(g,d,s.MIXED))return g}i.from=function(d,g){return r.isValid(d)?parseInt(d,10):g},i.getCapacity=function(d,g,v){if(!r.isValid(d))throw new Error("Invalid QR Code version");typeof v>"u"&&(v=s.BYTE);const m=t.getSymbolTotalCodewords(d),p=e.getTotalCodewordsCount(d,g),y=(m-p)*8;if(v===s.MIXED)return y;const S=y-l(v,d);switch(v){case s.NUMERIC:return Math.floor(S/10*3);case s.ALPHANUMERIC:return Math.floor(S/11*2);case s.KANJI:return Math.floor(S/13);case s.BYTE:default:return Math.floor(S/8)}},i.getBestVersionForData=function(d,g){let v;const m=n.from(g,n.M);if(Array.isArray(d)){if(d.length>1)return u(d,m);if(d.length===0)return 1;v=d[0]}else v=d;return c(v.mode,v.getLength(),m)},i.getEncodedBits=function(d){if(!r.isValid(d)||d<7)throw new Error("Invalid QR Code version");let g=d<<12;for(;t.getBCHDigit(g)-o>=0;)g^=a<<t.getBCHDigit(g)-o;return d<<12|g}})(Wa)),Wa}var qa={},Th;function H_(){if(Th)return qa;Th=1;const i=gi(),t=1335,e=21522,n=i.getBCHDigit(t);return qa.getEncodedBits=function(r,a){const o=r.bit<<3|a;let c=o<<10;for(;i.getBCHDigit(c)-n>=0;)c^=t<<i.getBCHDigit(c)-n;return(o<<10|c)^e},qa}var $a={},Ka,bh;function G_(){if(bh)return Ka;bh=1;const i=vi();function t(e){this.mode=i.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){let s,r,a;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),a=parseInt(r,10),n.put(a,10);const o=this.data.length-s;o>0&&(r=this.data.substr(s),a=parseInt(r,10),n.put(a,o*3+1))},Ka=t,Ka}var Za,Eh;function W_(){if(Eh)return Za;Eh=1;const i=vi(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(n){this.mode=i.ALPHANUMERIC,this.data=n}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let a=t.indexOf(this.data[r])*45;a+=t.indexOf(this.data[r+1]),s.put(a,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},Za=e,Za}var ja,Ah;function X_(){if(Ah)return ja;Ah=1;const i=vi();function t(e){this.mode=i.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(n){return n*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let n=0,s=this.data.length;n<s;n++)e.put(this.data[n],8)},ja=t,ja}var Ja,Ch;function Y_(){if(Ch)return Ja;Ch=1;const i=vi(),t=gi();function e(n){this.mode=i.KANJI,this.data=n}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(n){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),n.put(r,13)}},Ja=e,Ja}var Qa={exports:{}},Rh;function q_(){return Rh||(Rh=1,(function(i){var t={single_source_shortest_paths:function(e,n,s){var r={},a={};a[n]=0;var o=t.PriorityQueue.make();o.push(n,0);for(var c,l,h,u,f,d,g,v,m;!o.empty();){c=o.pop(),l=c.value,u=c.cost,f=e[l]||{};for(h in f)f.hasOwnProperty(h)&&(d=f[h],g=u+d,v=a[h],m=typeof a[h]>"u",(m||v>g)&&(a[h]=g,o.push(h,g),r[h]=l))}if(typeof s<"u"&&typeof a[s]>"u"){var p=["Could not find a path from ",n," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var s=[],r=n;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,n,s){var r=t.single_source_shortest_paths(e,n,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var n=t.PriorityQueue,s={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(s[r]=n[r]);return s.queue=[],s.sorter=e.sorter||n.default_sorter,s},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var s={value:e,cost:n};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=t})(Qa)),Qa.exports}var Ph;function $_(){return Ph||(Ph=1,(function(i){const t=vi(),e=G_(),n=W_(),s=X_(),r=Y_(),a=Iu(),o=gi(),c=q_();function l(p){return unescape(encodeURIComponent(p)).length}function h(p,y,S){const _=[];let L;for(;(L=p.exec(S))!==null;)_.push({data:L[0],index:L.index,mode:y,length:L[0].length});return _}function u(p){const y=h(a.NUMERIC,t.NUMERIC,p),S=h(a.ALPHANUMERIC,t.ALPHANUMERIC,p);let _,L;return o.isKanjiModeEnabled()?(_=h(a.BYTE,t.BYTE,p),L=h(a.KANJI,t.KANJI,p)):(_=h(a.BYTE_KANJI,t.BYTE,p),L=[]),y.concat(S,_,L).sort(function(A,E){return A.index-E.index}).map(function(A){return{data:A.data,mode:A.mode,length:A.length}})}function f(p,y){switch(y){case t.NUMERIC:return e.getBitsLength(p);case t.ALPHANUMERIC:return n.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function d(p){return p.reduce(function(y,S){const _=y.length-1>=0?y[y.length-1]:null;return _&&_.mode===S.mode?(y[y.length-1].data+=S.data,y):(y.push(S),y)},[])}function g(p){const y=[];for(let S=0;S<p.length;S++){const _=p[S];switch(_.mode){case t.NUMERIC:y.push([_,{data:_.data,mode:t.ALPHANUMERIC,length:_.length},{data:_.data,mode:t.BYTE,length:_.length}]);break;case t.ALPHANUMERIC:y.push([_,{data:_.data,mode:t.BYTE,length:_.length}]);break;case t.KANJI:y.push([_,{data:_.data,mode:t.BYTE,length:l(_.data)}]);break;case t.BYTE:y.push([{data:_.data,mode:t.BYTE,length:l(_.data)}])}}return y}function v(p,y){const S={},_={start:{}};let L=["start"];for(let T=0;T<p.length;T++){const A=p[T],E=[];for(let M=0;M<A.length;M++){const x=A[M],b=""+T+M;E.push(b),S[b]={node:x,lastCount:0},_[b]={};for(let I=0;I<L.length;I++){const N=L[I];S[N]&&S[N].node.mode===x.mode?(_[N][b]=f(S[N].lastCount+x.length,x.mode)-f(S[N].lastCount,x.mode),S[N].lastCount+=x.length):(S[N]&&(S[N].lastCount=x.length),_[N][b]=f(x.length,x.mode)+4+t.getCharCountIndicator(x.mode,y))}}L=E}for(let T=0;T<L.length;T++)_[L[T]].end=0;return{map:_,table:S}}function m(p,y){let S;const _=t.getBestModeForData(p);if(S=t.from(y,_),S!==t.BYTE&&S.bit<_.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(S)+`.
 Suggested mode is: `+t.toString(_));switch(S===t.KANJI&&!o.isKanjiModeEnabled()&&(S=t.BYTE),S){case t.NUMERIC:return new e(p);case t.ALPHANUMERIC:return new n(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}i.fromArray=function(y){return y.reduce(function(S,_){return typeof _=="string"?S.push(m(_,null)):_.data&&S.push(m(_.data,_.mode)),S},[])},i.fromString=function(y,S){const _=u(y,o.isKanjiModeEnabled()),L=g(_),T=v(L,S),A=c.find_path(T.map,"start","end"),E=[];for(let M=1;M<A.length-1;M++)E.push(T.table[A[M]].node);return i.fromArray(d(E))},i.rawSplit=function(y){return i.fromArray(u(y,o.isKanjiModeEnabled()))}})($a)),$a}var Lh;function K_(){if(Lh)return Ua;Lh=1;const i=gi(),t=Lc(),e=I_(),n=N_(),s=U_(),r=F_(),a=O_(),o=Lu(),c=k_(),l=V_(),h=H_(),u=vi(),f=$_();function d(T,A){const E=T.size,M=r.getPositions(A);for(let x=0;x<M.length;x++){const b=M[x][0],I=M[x][1];for(let N=-1;N<=7;N++)if(!(b+N<=-1||E<=b+N))for(let U=-1;U<=7;U++)I+U<=-1||E<=I+U||(N>=0&&N<=6&&(U===0||U===6)||U>=0&&U<=6&&(N===0||N===6)||N>=2&&N<=4&&U>=2&&U<=4?T.set(b+N,I+U,!0,!0):T.set(b+N,I+U,!1,!0))}}function g(T){const A=T.size;for(let E=8;E<A-8;E++){const M=E%2===0;T.set(E,6,M,!0),T.set(6,E,M,!0)}}function v(T,A){const E=s.getPositions(A);for(let M=0;M<E.length;M++){const x=E[M][0],b=E[M][1];for(let I=-2;I<=2;I++)for(let N=-2;N<=2;N++)I===-2||I===2||N===-2||N===2||I===0&&N===0?T.set(x+I,b+N,!0,!0):T.set(x+I,b+N,!1,!0)}}function m(T,A){const E=T.size,M=l.getEncodedBits(A);let x,b,I;for(let N=0;N<18;N++)x=Math.floor(N/3),b=N%3+E-8-3,I=(M>>N&1)===1,T.set(x,b,I,!0),T.set(b,x,I,!0)}function p(T,A,E){const M=T.size,x=h.getEncodedBits(A,E);let b,I;for(b=0;b<15;b++)I=(x>>b&1)===1,b<6?T.set(b,8,I,!0):b<8?T.set(b+1,8,I,!0):T.set(M-15+b,8,I,!0),b<8?T.set(8,M-b-1,I,!0):b<9?T.set(8,15-b-1+1,I,!0):T.set(8,15-b-1,I,!0);T.set(M-8,8,1,!0)}function y(T,A){const E=T.size;let M=-1,x=E-1,b=7,I=0;for(let N=E-1;N>0;N-=2)for(N===6&&N--;;){for(let U=0;U<2;U++)if(!T.isReserved(x,N-U)){let H=!1;I<A.length&&(H=(A[I]>>>b&1)===1),T.set(x,N-U,H),b--,b===-1&&(I++,b=7)}if(x+=M,x<0||E<=x){x-=M,M=-M;break}}}function S(T,A,E){const M=new e;E.forEach(function(U){M.put(U.mode.bit,4),M.put(U.getLength(),u.getCharCountIndicator(U.mode,T)),U.write(M)});const x=i.getSymbolTotalCodewords(T),b=o.getTotalCodewordsCount(T,A),I=(x-b)*8;for(M.getLengthInBits()+4<=I&&M.put(0,4);M.getLengthInBits()%8!==0;)M.putBit(0);const N=(I-M.getLengthInBits())/8;for(let U=0;U<N;U++)M.put(U%2?17:236,8);return _(M,T,A)}function _(T,A,E){const M=i.getSymbolTotalCodewords(A),x=o.getTotalCodewordsCount(A,E),b=M-x,I=o.getBlocksCount(A,E),N=M%I,U=I-N,H=Math.floor(M/I),G=Math.floor(b/I),K=G+1,W=H-G,it=new c(W);let at=0;const rt=new Array(I),bt=new Array(I);let Nt=0;const F=new Uint8Array(T.buffer);for(let Et=0;Et<I;Et++){const dt=Et<U?G:K;rt[Et]=F.slice(at,at+dt),bt[Et]=it.encode(rt[Et]),at+=dt,Nt=Math.max(Nt,dt)}const Z=new Uint8Array(M);let ct=0,et,pt;for(et=0;et<Nt;et++)for(pt=0;pt<I;pt++)et<rt[pt].length&&(Z[ct++]=rt[pt][et]);for(et=0;et<W;et++)for(pt=0;pt<I;pt++)Z[ct++]=bt[pt][et];return Z}function L(T,A,E,M){let x;if(Array.isArray(T))x=f.fromArray(T);else if(typeof T=="string"){let H=A;if(!H){const G=f.rawSplit(T);H=l.getBestVersionForData(G,E)}x=f.fromString(T,H||40)}else throw new Error("Invalid data");const b=l.getBestVersionForData(x,E);if(!b)throw new Error("The amount of data is too big to be stored in a QR Code");if(!A)A=b;else if(A<b)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+b+`.
`);const I=S(A,E,x),N=i.getSymbolSize(A),U=new n(N);return d(U,A),g(U),v(U,A),p(U,E,0),A>=7&&m(U,A),y(U,I),isNaN(M)&&(M=a.getBestMask(U,p.bind(null,U,E))),a.applyMask(M,U),p(U,E,M),{modules:U,version:A,errorCorrectionLevel:E,maskPattern:M,segments:x}}return Ua.create=function(A,E){if(typeof A>"u"||A==="")throw new Error("No input text");let M=t.M,x,b;return typeof E<"u"&&(M=t.from(E.errorCorrectionLevel,t.M),x=l.from(E.version),b=a.from(E.maskPattern),E.toSJISFunc&&i.setToSJISFunction(E.toSJISFunc)),L(A,x,M,b)},Ua}var to={},eo={},Dh;function Nu(){return Dh||(Dh=1,(function(i){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");const s=parseInt(n.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+n.slice(0,6).join("")}}i.getOptions=function(n){n||(n={}),n.color||(n.color={});const s=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,a=n.scale||4;return{width:r,scale:r?4:a,margin:s,color:{dark:t(n.color.dark||"#000000ff"),light:t(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},i.getScale=function(n,s){return s.width&&s.width>=n+s.margin*2?s.width/(n+s.margin*2):s.scale},i.getImageWidth=function(n,s){const r=i.getScale(n,s);return Math.floor((n+s.margin*2)*r)},i.qrToImageData=function(n,s,r){const a=s.modules.size,o=s.modules.data,c=i.getScale(a,r),l=Math.floor((a+r.margin*2)*c),h=r.margin*c,u=[r.color.light,r.color.dark];for(let f=0;f<l;f++)for(let d=0;d<l;d++){let g=(f*l+d)*4,v=r.color.light;if(f>=h&&d>=h&&f<l-h&&d<l-h){const m=Math.floor((f-h)/c),p=Math.floor((d-h)/c);v=u[o[m*a+p]?1:0]}n[g++]=v.r,n[g++]=v.g,n[g++]=v.b,n[g]=v.a}}})(eo)),eo}var Ih;function Z_(){return Ih||(Ih=1,(function(i){const t=Nu();function e(s,r,a){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=a,r.width=a,r.style.height=a+"px",r.style.width=a+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(r,a,o){let c=o,l=a;typeof c>"u"&&(!a||!a.getContext)&&(c=a,a=void 0),a||(l=n()),c=t.getOptions(c);const h=t.getImageWidth(r.modules.size,c),u=l.getContext("2d"),f=u.createImageData(h,h);return t.qrToImageData(f.data,r,c),e(u,l,h),u.putImageData(f,0,0),l},i.renderToDataURL=function(r,a,o){let c=o;typeof c>"u"&&(!a||!a.getContext)&&(c=a,a=void 0),c||(c={});const l=i.render(r,a,c),h=c.type||"image/png",u=c.rendererOpts||{};return l.toDataURL(h,u.quality)}})(to)),to}var no={},Nh;function j_(){if(Nh)return no;Nh=1;const i=Nu();function t(s,r){const a=s.a/255,o=r+'="'+s.hex+'"';return a<1?o+" "+r+'-opacity="'+a.toFixed(2).slice(1)+'"':o}function e(s,r,a){let o=s+r;return typeof a<"u"&&(o+=" "+a),o}function n(s,r,a){let o="",c=0,l=!1,h=0;for(let u=0;u<s.length;u++){const f=Math.floor(u%r),d=Math.floor(u/r);!f&&!l&&(l=!0),s[u]?(h++,u>0&&f>0&&s[u-1]||(o+=l?e("M",f+a,.5+d+a):e("m",c,0),c=0,l=!1),f+1<r&&s[u+1]||(o+=e("h",h),h=0)):c++}return o}return no.render=function(r,a,o){const c=i.getOptions(a),l=r.modules.size,h=r.modules.data,u=l+c.margin*2,f=c.color.light.a?"<path "+t(c.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",d="<path "+t(c.color.dark,"stroke")+' d="'+n(h,l,c.margin)+'"/>',g='viewBox="0 0 '+u+" "+u+'"',m='<svg xmlns="http://www.w3.org/2000/svg" '+(c.width?'width="'+c.width+'" height="'+c.width+'" ':"")+g+' shape-rendering="crispEdges">'+f+d+`</svg>
`;return typeof o=="function"&&o(null,m),m},no}var Uh;function J_(){if(Uh)return Bi;Uh=1;const i=D_(),t=K_(),e=Z_(),n=j_();function s(r,a,o,c,l){const h=[].slice.call(arguments,1),u=h.length,f=typeof h[u-1]=="function";if(!f&&!i())throw new Error("Callback required as last argument");if(f){if(u<2)throw new Error("Too few arguments provided");u===2?(l=o,o=a,a=c=void 0):u===3&&(a.getContext&&typeof l>"u"?(l=c,c=void 0):(l=c,c=o,o=a,a=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(o=a,a=c=void 0):u===2&&!a.getContext&&(c=o,o=a,a=void 0),new Promise(function(d,g){try{const v=t.create(o,c);d(r(v,a,c))}catch(v){g(v)}})}try{const d=t.create(o,c);l(null,r(d,a,c))}catch(d){l(d)}}return Bi.create=t.create,Bi.toCanvas=s.bind(null,e.render),Bi.toDataURL=s.bind(null,e.renderToDataURL),Bi.toString=s.bind(null,function(r,a,o){return n.render(r,o)}),Bi}var Q_=J_();const tx=L_(Q_),ex="#wish=",Uu=24,Fu=24,Ou=200;function Yi(i,t){return typeof i!="string"?"":i.replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim().slice(0,t)}function nx(i){let t="";for(let n=0;n<i.length;n+=1)t+=String.fromCharCode(i[n]);return(typeof btoa=="function"?btoa(t):Buffer.from(i).toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function ix(i){const t=i.replace(/-/g,"+").replace(/_/g,"/"),e=(4-t.length%4)%4,n=t+"=".repeat(e);if(typeof atob=="function"){const s=atob(n),r=new Uint8Array(s.length);for(let a=0;a<s.length;a+=1)r[a]=s.charCodeAt(a);return r}return new Uint8Array(Buffer.from(n,"base64"))}function sx(i){const t={to:Yi(i.to,Uu)||"亲爱的朋友",message:Yi(i.message,Ou)||"愿你今夜被温柔与星光拥抱，圣诞快乐。",from:Yi(i.from,Fu)||"神秘圣诞老人",ts:i.ts??Math.floor(Date.now()/1e3)},e=JSON.stringify({t:t.to,m:t.message,f:t.from,d:t.ts}),n=new TextEncoder().encode(e);return`${ex}${nx(n)}`}function rx(i){if(!i)return null;const t=i.match(/(?:^#|&)wish=([A-Za-z0-9\-_]+)(?:&|$)/);if(!t)return null;const e=t[1];if(!e||e.length>1600)return null;try{const n=ix(e),s=new TextDecoder("utf-8",{fatal:!0}).decode(n),r=JSON.parse(s),a=Yi(r.t??r.to,Uu),o=Yi(r.m??r.message,Ou),c=Yi(r.f??r.from,Fu);if(!a||!o)return null;const l=Number(r.d??r.ts);return{to:a,message:o,from:c||"远方的朋友",ts:Number.isFinite(l)&&l>0?Math.floor(l):void 0}}catch{return null}}const ax="https://lilpki.github.io/xmas-miracle-3d/";function ox(i){return!i||i==="localhost"||i==="127.0.0.1"||i.startsWith("192.168.")||i.startsWith("10.")||i.startsWith("100.")||i.endsWith(".local")}function Bu(i,t){const e=sx(i);let n=t;return n||(typeof window<"u"&&!ox(window.location.hostname)?n=window.location.href:n=ax),`${n.split("#")[0]}${e}`}function cx(i,t,e,n){const s=Array.from(t),r=[];let a="",o=!1;for(let c=0;c<s.length;c+=1){const l=s[c];if(l===`
`){if(a&&r.push(a),a="",r.length>=n){o=c<s.length-1;break}continue}const h=a+l;if(i.measureText(h).width>e&&a.length>0){if(r.push(a),a=l,r.length>=n){o=!0;break}}else a=h}if(!o&&a&&r.length<n&&r.push(a),o&&r.length>0){const c=r.length-1;let l=r[c];for(;l.length>0&&i.measureText(`${l}…`).width>e;)l=Array.from(l).slice(0,-1).join("");r[c]=`${l}…`}return r}async function lx(i,t,e){const r=Bu(t,e),a=document.createElement("canvas");a.width=1080,a.height=1920;const o=a.getContext("2d"),c=o.createLinearGradient(0,0,0,1920);c.addColorStop(0,"#070b18"),c.addColorStop(.55,"#0b1224"),c.addColorStop(1,"#050711"),o.fillStyle=c,o.fillRect(0,0,1080,1920);const l=o.createRadialGradient(1080/2,760,40,1080/2,760,560);l.addColorStop(0,"rgba(255, 196, 102, 0.2)"),l.addColorStop(.6,"rgba(255, 148, 62, 0.06)"),l.addColorStop(1,"rgba(7, 11, 24, 0)"),o.fillStyle=l,o.fillRect(0,0,1080,1400);const h=i.width,u=i.height,f=1080/1220,d=h/Math.max(1,u);let g=0,v=0,m=h,p=u;d>f?(m=u*f,g=(h-m)/2):(p=h/f,v=(u-p)*.42),o.drawImage(i,g,v,m,p,0,120,1080,1220);const y=o.createLinearGradient(0,100,0,320);y.addColorStop(0,"#070b18"),y.addColorStop(1,"rgba(7,11,24,0)"),o.fillStyle=y,o.fillRect(0,100,1080,240);const S=o.createLinearGradient(0,980,0,1360);S.addColorStop(0,"rgba(7,11,24,0)"),S.addColorStop(.75,"rgba(7,11,24,0.88)"),S.addColorStop(1,"#060913"),o.fillStyle=S,o.fillRect(0,980,1080,400),o.strokeStyle="rgba(240, 204, 126, 0.55)",o.lineWidth=2,o.strokeRect(42,42,996,1836),o.strokeStyle="rgba(240, 204, 126, 0.25)",o.lineWidth=1,o.strokeRect(56,56,968,1808);const _=(N,U,H)=>{o.save(),o.translate(N,U),o.fillStyle="#f5d48a",o.beginPath();for(let G=0;G<8;G+=1){const K=G*Math.PI/4,W=G%2===0?H:H*.24,it=Math.cos(K)*W,at=Math.sin(K)*W;G===0?o.moveTo(it,at):o.lineTo(it,at)}o.closePath(),o.fill(),o.restore()};_(56,56,13),_(1024,56,13),_(56,1864,13),_(1024,1864,13),o.textAlign="center",o.fillStyle="rgba(246, 214, 140, 0.88)",o.font='500 28px "PingFang SC", "Noto Serif SC", Georgia, serif',o.fillText("MERRY CHRISTMAS · 2026.12.25",1080/2,136),o.fillStyle="#fff6e0",o.font='600 62px "Noto Serif SC", "Songti SC", "PingFang SC", Georgia, serif',o.fillText("掌心圣诞 · 一点微光",1080/2,218),o.fillStyle="rgba(244, 206, 128, 0.96)",o.font='600 38px "Noto Serif SC", "Songti SC", "PingFang SC", serif',o.fillText(`致 ${t.to}`,1080/2,1315),o.strokeStyle="rgba(244, 206, 128, 0.45)",o.lineWidth=1.5,o.beginPath(),o.moveTo(1080/2-120,1344),o.lineTo(1080/2+120,1344),o.stroke(),o.fillStyle="rgba(255, 248, 234, 0.94)",o.font='400 33px "Noto Serif SC", "Songti SC", "PingFang SC", serif';const L=cx(o,t.message,780,4);L.forEach((N,U)=>{o.fillText(N,1080/2,1406+U*54)});const T=1420+Math.max(2,L.length)*54;o.fillStyle="rgba(235, 198, 120, 0.88)",o.font='500 30px "Noto Serif SC", "Songti SC", "PingFang SC", serif',o.fillText(`—— ${t.from}`,1080/2,T);const A=document.createElement("canvas");await tx.toCanvas(A,r,{width:196,margin:1,color:{dark:"#14192a",light:"#fbf6eb"},errorCorrectionLevel:"M"});const E=186,M=118,x=1648;o.fillStyle="#fbf6eb",o.beginPath(),o.roundRect(M-10,x-10,E+20,E+20,14),o.fill(),o.drawImage(A,M,x,E,E),o.textAlign="left",o.fillStyle="#f8dfa4",o.font='600 31px "PingFang SC", "Noto Serif SC", sans-serif',o.fillText("长按识别二维码",M+E+44,x+58),o.fillStyle="rgba(255, 246, 228, 0.86)",o.font='400 26px "PingFang SC", sans-serif',o.fillText("这棵圣诞树，只有你能亲手点亮",M+E+44,x+106),o.fillStyle="rgba(240, 204, 126, 0.68)",o.font='400 21px "PingFang SC", sans-serif',o.fillText("Crafted by LilPki · 民航AI工程师",M+E+44,x+156);const b=a.toDataURL("image/png"),I=await new Promise(N=>{a.toBlob(U=>N(U),"image/png")});return{dataUrl:b,shareUrl:r,blob:I}}const hx=113.1;function It(i){const t=document.getElementById(i);if(!t)throw new Error(`Missing DOM element: #${i}`);return t}const ux=It("canvas-root"),io=It("personal-banner"),so=It("charge-prompt"),Fh=document.getElementById("ring-progress"),Oh=It("prompt-main"),dx=It("btn-reignite"),Bh=It("reignite-label"),zu=It("btn-rayneo"),fx=It("rayneo-bar"),px=It("sbs-hud-left"),mx=It("sbs-hud-right"),Mr=It("imu-badge"),ku=It("btn-rayneo-2d"),Vu=It("btn-rayneo-sbs"),gx=It("btn-rayneo-fullscreen"),vx=It("btn-rayneo-recenter"),_x=It("btn-rayneo-hide"),Ln=It("sbs-guide-modal"),Dc=It("btn-restore-chrome"),xx=It("btn-mute"),Mx=It("ico-sound-on"),yx=It("ico-sound-off"),Sx=It("btn-gift"),wx=It("btn-director"),kr=It("wish-modal"),ro=It("wish-badge"),Tx=It("wish-title"),bx=It("wish-to"),Ex=It("wish-message"),Ax=It("wish-from"),qi=It("gift-modal"),Cx=It("gift-form"),Rx=It("input-to"),Px=It("input-msg"),Lx=It("input-from"),Dx=It("share-result"),ec=It("share-url-input"),Ix=It("poster-preview-img"),Nx=It("btn-download-poster"),nc=It("copy-toast"),$i=It("director-modal"),Hu=It("director-hud"),Gu=It("director-caption"),Ux=It("director-timer"),Vr=It("director-ending-card"),ic=It("ending-to"),sc=It("ending-msg"),rc=It("ending-from"),ac=It("btn-aspect-916"),oc=It("btn-aspect-169"),ao=It("toast");let oo=null;function Le(i){ao.textContent=i,ao.classList.remove("hidden"),oo!==null&&clearTimeout(oo),oo=window.setTimeout(()=>ao.classList.add("hidden"),2400)}let an=null;const Pr=Pc.map(i=>({...i}));function Wu(i){an=rx(window.location.hash),an?(Pr[0]={id:0,title:"专属点亮星愿",to:an.to,message:an.message,from:an.from,colorName:"专属鎏金球",accentHex:"#ffd16e",isPersonal:!0},io.textContent=`致 ${an.to}：这棵圣诞树，只有你能亲手点亮`,io.classList.remove("hidden"),ic.textContent=`致 ${an.to}`,sc.textContent=an.message,rc.textContent=`—— ${an.from}`):(Pr[0]={...Pc[0]},io.classList.add("hidden"),ic.textContent="致 此刻抬头的你",sc.textContent="愿你今夜被温柔与星光拥抱，圣诞快乐。",rc.textContent="—— 掌心圣诞 · 2026.12.25"),i&&(Qt.setWishes(Pr),Qt.extinguishTree())}Wu(!1);const Xu=new URLSearchParams(window.location.search);let Te=Xu.get("rayneo")==="1";const Ki=Xu.get("view");let ge=Ki==="sbs3d"||Ki==="2d"?Ki:window.innerWidth>=3200?"sbs3d":"2d",ki="9:16",hi=null,co=[],ws=null;function Fx(i){ro.textContent=i.colorName,ro.style.borderColor=i.accentHex,ro.style.color=i.accentHex,Tx.textContent=i.title,bx.textContent=`致 ${i.to}`,Ex.textContent=i.message,Ax.textContent=`—— ${i.from}`,kr.classList.remove("hidden")}function qr(){kr.classList.add("hidden"),Qt.clearWishFocus()}function Ic(i,t){if(Fh){const e=hx*(1-Math.max(0,Math.min(1,t)));Fh.style.strokeDashoffset=String(e)}i==="dark"?(so.classList.remove("fade-out"),Oh.textContent=an?`长按屏幕 · 为「${an.to}」点亮圣诞树`:"长按屏幕 · 汇聚星光点亮圣诞树",Bh.textContent=window.innerWidth<=520?"点亮":"一键点亮"):i==="charging"?(so.classList.remove("fade-out"),Oh.textContent=`汇聚星光中 ${Math.round(t*100)}%`):(so.classList.add("fade-out"),Bh.textContent=window.innerWidth<=520?"重燃":"熄灯重燃")}function Je(){const i=Te&&ge==="sbs3d";document.body.classList.toggle("rayneo-mode",Te),document.body.classList.toggle("rayneo-sbs",i),zu.classList.toggle("active",Te),fx.classList.toggle("hidden",!Te||i),px.classList.toggle("hidden",!i),mx.classList.toggle("hidden",!i),ku.classList.toggle("active",ge==="2d"),Vu.classList.toggle("active",ge==="sbs3d"),Te||(document.body.classList.remove("chrome-hidden"),Dc.classList.add("hidden"))}function Yu(){Qt.setAfterRenderHook(null),hi&&hi.state!=="inactive"&&hi.stop()}function Ox(i){Gu.textContent=i.caption,Ux.textContent=`${i.elapsed.toFixed(1).padStart(4,"0")} / 15.0s`,Vr.classList.toggle("hidden",!i.showWishCard)}const Qt=new P_(ux,{onPhaseChange:Ic,onWishTap:Fx,onIMUStatus:i=>{i.connected?(Mr.classList.remove("fallback"),Mr.textContent=`雷鸟 IMU ${Math.round(i.hz||500)}Hz · ${i.wearing?"佩戴中":"待佩戴"} · yaw ${i.yawDeg.toFixed(0)}°`):(Mr.classList.add("fallback"),Mr.textContent=i.transport==="idle"?"未接眼镜 · 拖拽/陀螺仪兜底":"桥接已连 · 等待插上雷鸟眼镜")},onModeButton:()=>{Te&&(ge=ge==="sbs3d"?"2d":"sbs3d",Qt.setRayNeoView(ge),Je(),Le(ge==="sbs3d"?"已切换 3D SBS 真立体 (3840×1080)":"已切换 2D 巨幕 (1920×1080)"))},onDirectorTick:Ox,onDirectorEnd:()=>{document.body.classList.remove("director-active"),Hu.classList.add("hidden"),Vr.classList.add("hidden"),Yu()}});Qt.setWishes(Pr);Ic("dark",0);window.addEventListener("hashchange",()=>Wu(!0));Te&&(Qt.setRayNeoMode(!0),Qt.setRayNeoView(ge),Je());dx.addEventListener("click",()=>{const i=window.__XMAS__.getState();i.phase==="dark"||i.phase==="charging"?Qt.triggerIgnition():Qt.extinguishTree()});let es=!1;function Hr(){return window.innerWidth>=3200||window.screen.width>=3200}async function zs(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Le("请按浏览器全屏快捷键 Control+Command+F 铺满眼镜屏幕")}}zu.addEventListener("click",()=>{Te=!Te,Te&&!Ki&&(ge=Hr()?"sbs3d":"2d"),Qt.setRayNeoMode(Te),Te&&(Qt.setRayNeoView(ge),Le(ge==="sbs3d"?"已开启双眼 3D 立体（请确保浏览器已全屏铺满 3840×1080）":"已开启 AR 透视黑底（纯黑背景在眼镜里即透明 · 按 P 隐藏按钮）")),Je()});ku.addEventListener("click",()=>{es=!1,ge="2d",Qt.setRayNeoView("2d"),Je(),Le("已切回 AR 单画面透视（拍视频 / 普通 1080p 眼镜模式专用）")});Vu.addEventListener("click",()=>{if(!Hr()){es=!0,Ln.classList.remove("hidden");return}Ln.classList.add("hidden"),ge="sbs3d",Qt.setRayNeoView("sbs3d"),Je(),document.fullscreenElement||zs()});gx.addEventListener("click",()=>{zs()});It("btn-sbs-guide-close").addEventListener("click",()=>Ln.classList.add("hidden"));Ln.addEventListener("click",i=>{i.target===Ln&&Ln.classList.add("hidden")});It("btn-sbs-fullscreen-wait").addEventListener("click",()=>{es=!0,Ln.classList.add("hidden"),zs(),Le("已全屏待命 · 现在长按雷鸟镜腿按键 2 秒切 3D 即自动合成立体树")});It("btn-sbs-force").addEventListener("click",()=>{Ln.classList.add("hidden"),ge="sbs3d",Qt.setRayNeoView("sbs3d"),Je(),Le("已强制开启左右分屏（若眼镜仍在 1920×1080 模式会看到两棵树）")});vx.addEventListener("click",()=>{Qt.recenterView(),Le("视线已回中")});function Os(i){document.body.classList.toggle("chrome-hidden",i),Dc.classList.toggle("hidden",!i),i&&Le("已隐藏所有按钮 · 双击画面或按 P / Esc 恢复")}_x.addEventListener("click",()=>Os(!0));Dc.addEventListener("click",()=>Os(!1));window.addEventListener("dblclick",()=>{document.body.classList.contains("chrome-hidden")&&Os(!1)});window.addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement||(i.key==="p"||i.key==="P"?(Te||(Te=!0,ge=window.innerWidth>=3200?"sbs3d":"2d",Qt.setRayNeoMode(!0),Qt.setRayNeoView(ge),Je()),Os(!document.body.classList.contains("chrome-hidden"))):i.key==="Escape"&&document.body.classList.contains("chrome-hidden")?Os(!1):i.key==="h"||i.key==="H"?(Qt.recenterView(),Le("视线已回中")):(i.key==="f"||i.key==="F")&&zs())});xx.addEventListener("click",()=>{const i=!Qt.celesta.isMuted();Qt.celesta.setMuted(i),Mx.classList.toggle("hidden",i),yx.classList.toggle("hidden",!i),i||Qt.celesta.unlock()});document.querySelectorAll("[data-sbs-action]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.sbsAction;t==="fullscreen"?zs():t==="recenter"?(Qt.recenterView(),Le("视线已回中")):t==="to2d"?(es=!1,ge="2d",Qt.setRayNeoView("2d"),Je()):t==="exit"&&(es=!1,Te=!1,Qt.setRayNeoMode(!1),Je())})});window.addEventListener("resize",()=>{Te&&(!Ki||es)&&(Hr()&&ge!=="sbs3d"?(Ln.classList.add("hidden"),ge="sbs3d",Qt.setRayNeoView("sbs3d"),Je(),Le("检测到眼镜已切入 3840×1080 硬件 3D · 已自动合成为立体圣诞树")):!Hr()&&ge==="sbs3d"&&!Ki&&(ge="2d",Qt.setRayNeoView("2d"),Je(),Le("检测到眼镜退回 1920×1080 2D 模式 · 已自动切回单棵树防重影")));const i=window.__XMAS__?.getState();i&&Ic(i.phase,i.charge)});It("btn-wish-close").addEventListener("click",qr);It("btn-wish-ok").addEventListener("click",qr);kr.addEventListener("click",i=>{i.target===kr&&qr()});It("btn-wish-share-cta").addEventListener("click",()=>{qr(),qi.classList.remove("hidden")});Sx.addEventListener("click",()=>{qi.classList.remove("hidden")});It("btn-gift-close").addEventListener("click",()=>qi.classList.add("hidden"));qi.addEventListener("click",i=>{i.target===qi&&qi.classList.add("hidden")});Cx.addEventListener("submit",async i=>{i.preventDefault();const t={to:Rx.value.trim(),message:Px.value.trim(),from:Lx.value.trim()};if(!t.to||!t.message||!t.from)return;const e=It("btn-gen-link");e.disabled=!0,e.textContent="正在渲染 1080×1920 专属海报…";try{const n=Bu(t),s=await lx(Qt.getCanvas(),t);ec.value=n,Ix.src=s.dataUrl,Nx.href=s.dataUrl,Dx.classList.remove("hidden"),nc.classList.add("hidden")}catch(n){console.error("Poster generation error:",n),Le("海报生成失败，请稍后重试")}finally{e.disabled=!1,e.textContent="重新生成链接与海报"}});It("btn-copy-url").addEventListener("click",async()=>{const i=ec.value;if(i)try{await navigator.clipboard.writeText(i),nc.classList.remove("hidden")}catch{ec.select(),document.execCommand?.("copy"),nc.classList.remove("hidden")}});wx.addEventListener("click",()=>{$i.classList.remove("hidden")});It("btn-director-close").addEventListener("click",()=>$i.classList.add("hidden"));$i.addEventListener("click",i=>{i.target===$i&&$i.classList.add("hidden")});ac.addEventListener("click",()=>{ki="9:16",ac.classList.add("active"),oc.classList.remove("active")});oc.addEventListener("click",()=>{ki="16:9",oc.classList.add("active"),ac.classList.remove("active")});function qu(i){if($i.classList.add("hidden"),document.body.classList.add("director-active"),Hu.classList.remove("hidden"),Vr.classList.add("hidden"),Te&&(Te=!1,Qt.setRayNeoMode(!1),Je()),Qt.startDirector(ki),!!i)try{const t=ki==="9:16"?1080:1920,e=ki==="9:16"?1920:1080;ws=document.createElement("canvas"),ws.width=t,ws.height=e;const n=ws.getContext("2d"),s=Qt.getCanvas(),r=()=>{const d=s.width,g=s.height,v=d/Math.max(1,g),m=t/e;let p=0,y=0,S=d,_=g;if(v>m?(S=g*m,p=(d-S)/2):(_=d/m,y=(g-_)/2),n.drawImage(s,p,y,S,_,0,0,t,e),n.textAlign="center",n.fillStyle="rgba(255, 243, 212, 0.92)",n.font=`600 ${Math.round(t*.036)}px "Noto Serif SC", "PingFang SC", serif`,n.fillText(Gu.textContent||"",t/2,Math.round(e*.1)),!Vr.classList.contains("hidden")){n.fillStyle="rgba(10, 14, 28, 0.78)";const L=t*.78,T=e*.22,A=(t-L)/2,E=e*.68;n.beginPath(),n.roundRect(A,E,L,T,20),n.fill(),n.strokeStyle="rgba(240, 203, 122, 0.65)",n.lineWidth=2,n.stroke(),n.fillStyle="#f2ce7e",n.font=`600 ${Math.round(t*.034)}px "Noto Serif SC", serif`,n.fillText(ic.textContent||"",t/2,E+T*.3),n.fillStyle="#fff7e6",n.font=`400 ${Math.round(t*.025)}px "Noto Serif SC", serif`,n.fillText((sc.textContent||"").slice(0,28),t/2,E+T*.58),n.fillStyle="#e7c270",n.font=`400 ${Math.round(t*.022)}px "Noto Serif SC", serif`,n.fillText(rc.textContent||"",t/2,E+T*.82)}};Qt.setAfterRenderHook(r),r();const a=ws.captureStream(60),o=Qt.celesta.createRecordingAudioTracks(),c=new MediaStream([...a.getVideoTracks(),...o]),h=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp9","video/webm"].find(d=>MediaRecorder.isTypeSupported(d))||"",f=h.startsWith("video/mp4")?"mp4":"webm";co=[],hi=h?new MediaRecorder(c,{mimeType:h,videoBitsPerSecond:1e7}):new MediaRecorder(c,{videoBitsPerSecond:1e7}),hi.ondataavailable=d=>{d.data&&d.data.size>0&&co.push(d.data)},hi.onstop=()=>{const d=new Blob(co,{type:h||"video/mp4"}),g=URL.createObjectURL(d),v=document.createElement("a");v.href=g,v.download=`掌心圣诞-15s-1080p-${ki.replace(":","x")}.${f}`,v.click(),setTimeout(()=>URL.revokeObjectURL(g),5e3),Le(`15s 1080p 宣传片 (.${f.toUpperCase()} 含配乐) 已导出下载`)},hi.start(),Le(`正在录制 15s 1080p 宣传片 (.${f.toUpperCase()} 含空间配乐)…`)}catch{Le("当前环境不支持自动录制，已开启纯净预览")}}It("btn-director-play").addEventListener("click",()=>qu(!1));It("btn-director-record").addEventListener("click",()=>qu(!0));It("btn-director-stop").addEventListener("click",()=>{Qt.stopDirector(),Yu()});window.addEventListener("beforeunload",()=>Qt.dispose());
