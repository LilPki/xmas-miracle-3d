var _d=Object.defineProperty;var xd=(i,t,e)=>t in i?_d(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Y=(i,t,e)=>xd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Mo={soft:.58,standard:1,pop:1.48},Md=.25,yd=1.9,iu=.52;function Sd(i){return i==="left"?-1:1}function su(i){return Number.isFinite(i)?Math.min(yd,Math.max(Md,i)):1}function oa(i){return i<=.74?"柔和":i>=1.24?"出屏震撼":"标准"}function wd(i){return i==="standard"?"pop":i==="pop"?"soft":"standard"}function bd(i,t){const e=Math.max(2,Math.floor(i)),n=Math.max(1,Math.floor(t)),s=Math.max(1,Math.floor(e/2));return{eyeWidth:s,eyeHeight:n,left:{x:0,y:0,width:s,height:n},right:{x:s,y:0,width:s,height:n}}}function sl(i){const t=Number.isFinite(i.nearMeters)?Math.max(.01,i.nearMeters):.1,e=Number.isFinite(i.farMeters)?Math.max(t+1,i.farMeters):80,n=Number.isFinite(i.convergenceMeters)?Math.min(e,Math.max(t+.15,i.convergenceMeters)):11.4,s=Number.isFinite(i.verticalFovDeg)?Math.min(120,Math.max(10,i.verticalFovDeg)):40,r=Number.isFinite(i.eyeAspect)?Math.max(.25,i.eyeAspect):16/9,a=Number.isFinite(i.ipdMeters)?Math.max(0,i.ipdMeters):iu,o=n*Math.tan(s*Math.PI/360),c=o*r,l=.5*a*Sd(i.eye),h=t/n,u=(-c-l)*h,f=(c-l)*h,d=-o*h,g=o*h,v=f-u,m=g-d,p=e-t,M=new Float64Array([2*t/v,0,0,0,0,2*t/m,0,0,(f+u)/v,(g+d)/m,-(e+t)/p,-1,0,0,-(2*e*t)/p,0]);return{eyeOffsetX:l,left:u,right:f,bottom:d,top:g,near:t,far:e,elements:M}}function Td(i,t){const e=su(t),n=Number.isFinite(i)?Math.max(.55,i):11.4,s=Math.min(1,n/11.4),r=Math.min(1.18,n/11.4)*(.25+.75*s),a=iu*e*r,o=(.45+(e-.58)*.8)*s*s,c=n+o;return{ipdMeters:a,convergenceMeters:c}}function rl(i,t,e=1){return i*e>=3200&&t*e>=900&&Math.abs(i/t-32/9)<.22}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="175",Ed=0,al=1,Ad=2,ru=1,au=2,An=3,Zn=0,Be=1,Fe=2,In=0,$i=1,Oe=2,ol=3,cl=4,Cd=5,li=100,Rd=101,Pd=102,Dd=103,Ld=104,Id=200,Nd=201,Ud=202,Fd=203,yo=204,So=205,Od=206,Bd=207,zd=208,kd=209,Vd=210,Hd=211,Gd=212,Wd=213,Xd=214,wo=0,bo=1,To=2,es=3,Eo=4,Ao=5,Co=6,Ro=7,ou=0,Yd=1,qd=2,Kn=0,cu=1,lu=2,hu=3,Sc=4,uu=5,du=6,fu=7,pu=300,ns=301,is=302,Po=303,Do=304,ta=306,un=1e3,Rn=1001,Lo=1002,Xe=1003,$d=1004,tr=1005,gn=1006,ca=1007,ui=1008,Fn=1009,mu=1010,gu=1011,ks=1012,wc=1013,gi=1014,vn=1015,xn=1016,bc=1017,Tc=1018,Vs=1020,vu=35902,_u=1021,xu=1022,dn=1023,Mu=1024,yu=1025,Hs=1026,Gs=1027,Ec=1028,Ac=1029,Su=1030,Cc=1031,Rc=1033,Ir=33776,Nr=33777,Ur=33778,Fr=33779,Io=35840,No=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,ko=37808,Vo=37809,Ho=37810,Go=37811,Wo=37812,Xo=37813,Yo=37814,qo=37815,$o=37816,Ko=37817,jo=37818,Zo=37819,Jo=37820,Qo=37821,Or=36492,tc=36494,ec=36495,wu=36283,nc=36284,ic=36285,sc=36286,Kd=3200,jd=3201,bu=0,Zd=1,Yn="",ye="srgb",vi="srgb-linear",Xr="linear",le="srgb",Ti=7680,ll=519,Jd=512,Qd=513,tf=514,Tu=515,ef=516,nf=517,sf=518,rf=519,rc=35044,hl="300 es",Pn=2e3,Yr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ul=1234567;const Ds=Math.PI/180,Ws=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Pc(i,t){return(i%t+t)%t}function af(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function of(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function cf(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function lf(i,t=1){return t-Math.abs(Pc(i,t*2)-t)}function hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function df(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ff(i,t){return i+Math.random()*(t-i)}function pf(i){return i*(.5-Math.random())}function mf(i){i!==void 0&&(ul=i);let t=ul+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gf(i){return i*Ds}function vf(i){return i*Ws}function _f(i){return(i&i-1)===0&&i!==0}function xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const kt={DEG2RAD:Ds,RAD2DEG:Ws,generateUUID:Nn,clamp:Zt,euclideanModulo:Pc,mapLinear:af,inverseLerp:of,lerp:Ls,damp:cf,pingpong:lf,smoothstep:hf,smootherstep:uf,randInt:df,randFloat:ff,randFloatSpread:pf,seededRandom:mf,degToRad:gf,radToDeg:vf,isPowerOfTwo:_f,ceilPowerOfTwo:xf,floorPowerOfTwo:Mf,setQuaternionFromProperEuler:yf,normalize:he,denormalize:hn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,r,a,o,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],y=s[4],_=s[7],P=s[2],b=s[5],A=s[8];return r[0]=a*v+o*M+c*P,r[3]=a*m+o*y+c*b,r[6]=a*p+o*_+c*A,r[1]=l*v+h*M+u*P,r[4]=l*m+h*y+u*b,r[7]=l*p+h*_+u*A,r[2]=f*v+d*M+g*P,r[5]=f*m+d*y+g*b,r[8]=f*p+d*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const la=new Kt;function Eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){const i=qr("canvas");return i.style.display="block",i}const dl={};function Br(i){i in dl||(dl[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const fl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){const i={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Xr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vi]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:le,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}const ne=Ef();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ei;class Af{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=qr("canvas")),Ei.width=t.width,Ei.height=t.height;const s=Ei.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cf=0;class Dc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ha(s[a].image)):r.push(ha(s[a]))}else r=ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rf=0;class De extends as{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=Rn,s=Rn,r=gn,a=ui,o=dn,c=Fn,l=De.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Nn(),this.name="",this.source=new Dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=pu;De.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(d+1)/2,P=(p+1)/2,b=(h+f)/4,A=(u+v)/4,E=(g+m)/4;return y>_&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=A/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=E/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pf extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new De(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ze extends Pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Au extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Df extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),b=Math.atan2(P,p*M);m=Math.sin(m*b)/P,o=Math.sin(o*b)/P}const _=o*M;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new C,ml=new os;class xi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),nr.subVectors(this.max,ms),Ai.subVectors(t.a,ms),Ci.subVectors(t.b,ms),Ri.subVectors(t.c,ms),Bn.subVectors(Ci,Ai),zn.subVectors(Ri,Ci),ni.subVectors(Ai,Ri);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ni.y,ni.x,0];return!da(e,Ai,Ci,Ri,nr)||(e=[1,0,0,0,1,0,0,0,1],!da(e,Ai,Ci,Ri,nr))?!1:(ir.crossVectors(Bn,zn),e=[ir.x,ir.y,ir.z],da(e,Ai,Ci,Ri,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new C,new C,new C,new C,new C,new C,new C,new C],sn=new C,er=new xi,Ai=new C,Ci=new C,Ri=new C,Bn=new C,zn=new C,ni=new C,ms=new C,nr=new C,ir=new C,ii=new C;function da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ii.fromArray(i,r);const o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Lf=new xi,gs=new C,fa=new C;class cs{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(fa)),this.expandByPoint(gs.copy(t.center).sub(fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new C,pa=new C,sr=new C,kn=new C,ma=new C,rr=new C,ga=new C;class Lc{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pa.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(pa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=kn.dot(this.direction),c=-kn.dot(sr),l=kn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pa).addScaledVector(sr,f),d}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){ma.subVectors(e,t),rr.subVectors(n,t),ga.crossVectors(ma,rr);let a=this.direction.dot(ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);const c=o*this.direction.dot(rr.crossVectors(kn,rr));if(c<0)return null;const l=o*this.direction.dot(ma.cross(kn));if(l<0||c+l>a)return null;const h=-o*kn.dot(ga);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Nf)}lookAt(t,e,n){const s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Vn.crossVectors(n,He),Vn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Vn.crossVectors(n,He)),Vn.normalize(),ar.crossVectors(He,Vn),s[0]=Vn.x,s[4]=ar.x,s[8]=He.x,s[1]=Vn.y,s[5]=ar.y,s[9]=He.y,s[2]=Vn.z,s[6]=ar.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],y=n[7],_=n[11],P=n[15],b=s[0],A=s[4],E=s[8],S=s[12],x=s[1],T=s[5],I=s[9],N=s[13],F=s[2],V=s[6],G=s[10],q=s[14],H=s[3],ot=s[7],rt=s[11],pt=s[15];return r[0]=a*b+o*x+c*F+l*H,r[4]=a*A+o*T+c*V+l*ot,r[8]=a*E+o*I+c*G+l*rt,r[12]=a*S+o*N+c*q+l*pt,r[1]=h*b+u*x+f*F+d*H,r[5]=h*A+u*T+f*V+d*ot,r[9]=h*E+u*I+f*G+d*rt,r[13]=h*S+u*N+f*q+d*pt,r[2]=g*b+v*x+m*F+p*H,r[6]=g*A+v*T+m*V+p*ot,r[10]=g*E+v*I+m*G+p*rt,r[14]=g*S+v*N+m*q+p*pt,r[3]=M*b+y*x+_*F+P*H,r[7]=M*A+y*T+_*V+P*ot,r[11]=M*E+y*I+_*G+P*rt,r[15]=M*S+y*N+_*q+P*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*l-v*f*l+v*c*d-o*m*d-u*c*p+o*f*p,y=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*v*l-g*u*l+g*o*d-a*v*d-h*o*p+a*u*p,P=g*u*c-h*v*c-g*o*f+a*v*f+h*o*m-a*u*m,b=e*M+n*y+s*_+r*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=M*A,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*A,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*A,t[4]=y*A,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=_*A,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*A,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*A,t[12]=P*A,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*A,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=c*l,y=c*h,_=c*u,P=n.x,b=n.y,A=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+_)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+y)*A,s[9]=(m-M)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Pi.set(s[0],s[1],s[2]).length();const a=Pi.set(s[4],s[5],s[6]).length(),o=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);const l=1/r,h=1/a,u=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Pn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(o===Pn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let g,v;if(o===Pn)g=(a+r)*u,v=-2*u;else if(o===Yr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new C,rn=new te,If=new C(0,0,0),Nf=new C(1,1,1),Vn=new C,ar=new C,He=new C,gl=new te,vl=new os;class fn{constructor(t=0,e=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Uf=0;const _l=new C,Di=new os,bn=new te,or=new C,vs=new C,Ff=new C,Of=new os,xl=new C(1,0,0),Ml=new C(0,1,0),yl=new C(0,0,1),Sl={type:"added"},Bf={type:"removed"},Li={type:"childadded",child:null},va={type:"childremoved",child:null};class _e extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new C,e=new fn,n=new os,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Kt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(xl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(vs,or,this.up):bn.lookAt(or,vs,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(bn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new C(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new C,Tn=new C,_a=new C,En=new C,Ii=new C,Ni=new C,wl=new C,xa=new C,Ma=new C,ya=new C,Sa=new ue,wa=new ue,ba=new ue;class je{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Tn.subVectors(n,e),_a.subVectors(t,e);const a=an.dot(an),o=an.dot(Tn),c=an.dot(_a),l=Tn.dot(Tn),h=Tn.dot(_a),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,En.x),c.addScaledVector(a,En.y),c.addScaledVector(o,En.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sa.setScalar(0),wa.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(ba,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Tn.subVectors(t,e),an.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),an.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return je.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ii.subVectors(s,n),Ni.subVectors(r,n),xa.subVectors(t,n);const c=Ii.dot(xa),l=Ni.dot(xa);if(c<=0&&l<=0)return e.copy(n);Ma.subVectors(t,s);const h=Ii.dot(Ma),u=Ni.dot(Ma);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ii,a);ya.subVectors(t,r);const d=Ii.dot(ya),g=Ni.dot(ya);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ni,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return wl.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(wl,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Ii,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Pc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ta(a,r,t+1/3),this.g=Ta(a,r,t),this.b=Ta(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return ne.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Zt(Pe.r*255,0,255))*65536+Math.round(Zt(Pe.g*255,0,255))*256+Math.round(Zt(Pe.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=ye){ne.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(cr);const n=Ls(Hn.h,cr.h,e),s=Ls(Hn.s,cr.s,e),r=Ls(Hn.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new vt;vt.NAMES=Cu;let zf=0;class Mi extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=$i,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=So,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _i extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new C,lr=new ht;let kf=0;class ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class Ru extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pu extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vf=0;const $e=new te,Ea=new _e,Ui=new C,Ge=new xi,_s=new xi,be=new C;class re extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eu(t)?Pu:Ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Ge.min,_s.min),Ge.expandByPoint(be),be.addVectors(Ge.max,_s.max),Ge.expandByPoint(be)):(Ge.expandByPoint(_s.min),Ge.expandByPoint(_s.max))}Ge.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)be.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(t,l),be.add(Ui)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new C,c[E]=new C;const l=new C,h=new C,u=new C,f=new ht,d=new ht,g=new ht,v=new C,m=new C;function p(E,S,x){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),o[E].add(v),o[S].add(v),o[x].add(v),c[E].add(m),c[S].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,S=M.length;E<S;++E){const x=M[E],T=x.start,I=x.count;for(let N=T,F=T+I;N<F;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new C,_=new C,P=new C,b=new C;function A(E){P.fromBufferAttribute(s,E),b.copy(P);const S=o[E];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(b,S);const T=_.dot(c[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,T)}for(let E=0,S=M.length;E<S;++E){const x=M[E],T=x.start,I=x.count;for(let N=T,F=T+I;N<F;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new te,si=new Lc,hr=new cs,Tl=new C,ur=new C,dr=new C,fr=new C,Aa=new C,pr=new C,El=new C,mr=new C;class Yt extends _e{constructor(t=new re,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Aa.fromBufferAttribute(u,t),a?pr.addScaledVector(Aa,h):pr.addScaledVector(Aa.sub(e),h))}e.add(pr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(hr.containsPoint(si.origin)===!1&&(si.intersectSphere(hr,Tl)===null||si.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(bl.copy(r).invert(),si.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,P=y;_<P;_+=3){const b=o.getX(_),A=o.getX(_+1),E=o.getX(_+2);s=gr(this,p,t,n,l,h,u,b,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=gr(this,a,t,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,P=y;_<P;_+=3){const b=_,A=_+1,E=_+2;s=gr(this,p,t,n,l,h,u,b,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,y=m+1,_=m+2;s=gr(this,a,t,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Hf(i,t,e,n,s,r,a,o){let c;if(t.side===Be?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Zn,o),c===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ur),i.getVertexPosition(c,dr),i.getVertexPosition(l,fr);const h=Hf(i,t,e,n,ur,dr,fr,El);if(h){const u=new C;je.getBarycoord(El,ur,dr,fr,u),s&&(h.uv=je.getInterpolatedAttribute(s,o,c,l,u,new ht)),r&&(h.uv1=je.getInterpolatedAttribute(r,o,c,l,u,new ht)),a&&(h.normal=je.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new C,materialIndex:0};je.getNormal(ur,dr,fr,f.normal),h.face=f,h.barycoord=u}return h}class _n extends re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(v,m,p,M,y,_,P,b,A,E,S){const x=_/A,T=P/E,I=_/2,N=P/2,F=b/2,V=A+1,G=E+1;let q=0,H=0;const ot=new C;for(let rt=0;rt<G;rt++){const pt=rt*T-N;for(let Lt=0;Lt<V;Lt++){const Ot=Lt*x-I;ot[v]=Ot*M,ot[m]=pt*y,ot[p]=F,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Lt/A),u.push(1-rt/E),q+=1}}for(let rt=0;rt<E;rt++)for(let pt=0;pt<A;pt++){const Lt=f+pt+V*rt,Ot=f+pt+V*(rt+1),tt=f+(pt+1)+V*(rt+1),st=f+(pt+1)+V*rt;c.push(Lt,Ot,st),c.push(Ot,tt,st),H+=6}o.addGroup(d,H,S),d+=H,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){const t={};for(let e=0;e<i.length;e++){const n=ss(i[e]);for(const s in n)t[s]=n[s]}return t}function Gf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Xs={clone:ss,merge:Ne};var Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class de extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lu extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new C,Al=new ht,Cl=new ht;class Ue extends Lu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Al,Cl),e.subVectors(Cl,Al)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Yf extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ue(Fi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new Ue(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const a=new Ue(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const o=new Ue(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const c=new Ue(Fi,Oi,t,e);c.layers=this.layers,this.add(c);const l=new Ue(Fi,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Iu extends De{constructor(t=[],e=ns,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qf extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Iu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:In});r.uniforms.tEquirect.value=e;const a=new Yt(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=gn),new Yf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ae extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $f={type:"move"};class Ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($f)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new $r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nu extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Kf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new C;class Kr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jr extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const xs=new C,zi=new C,ki=new C,Vi=new ht,Ms=new ht,Uu=new te,vr=new C,ys=new C,_r=new C,Rl=new ht,Ra=new ht,Pl=new ht;class ac extends _e{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kf(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new Kr(n,3,0,!1)),Bi.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),Uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-ki.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;xr(vr.set(-.5,-.5,0),ki,a,zi,s,r),xr(ys.set(.5,-.5,0),ki,a,zi,s,r),xr(_r.set(.5,.5,0),ki,a,zi,s,r),Rl.set(0,0),Ra.set(1,0),Pl.set(1,1);let o=t.ray.intersectTriangle(vr,ys,_r,!1,xs);if(o===null&&(xr(ys.set(-.5,.5,0),ki,a,zi,s,r),Ra.set(0,1),o=t.ray.intersectTriangle(vr,_r,ys,!1,xs),o===null))return;const c=t.ray.origin.distanceTo(xs);c<t.near||c>t.far||e.push({distance:c,point:xs.clone(),uv:je.getInterpolation(xs,vr,ys,_r,Rl,Ra,Pl,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xr(i,t,e,n,s,r){Vi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ms.x=r*Vi.x-s*Vi.y,Ms.y=s*Vi.x+r*Vi.y):Ms.copy(Vi),i.copy(t),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(Uu)}class jf extends De{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Xe,h=Xe,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We extends ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new te,Dl=new te,Mr=[],Ll=new xi,Zf=new te,Ss=new Yt,ws=new cs;class Dn extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new We(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Ll.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Ll)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),ws.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Dl.multiplyMatrices(n,Hi),Ss.matrixWorld=Dl,Ss.raycast(t,Mr);for(let a=0,o=Mr.length;a<o;a++){const c=Mr[a];c.instanceId=r,c.object=this,e.push(c)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new We(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jf(new Float32Array(s*this.count),s,this.count,Ec,vn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pa=new C,Jf=new C,Qf=new Kt;class Xn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Pa.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(Pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new cs,yr=new C;class Nc{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+a,f+h,m+g,_+M).normalize(),n[3].setComponents(c-a,f-h,m-g,_-M).normalize(),n[4].setComponents(c-o,f-u,m-v,_-y).normalize(),e===Pn)n[5].setComponents(c+o,f+u,m+v,_+y).normalize();else if(e===Yr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fu extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Il=new te,oc=new Lc,Sr=new cs,wr=new C;class Xi extends _e{constructor(t=new re,e=new Fu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;Il.copy(s).invert(),oc.copy(t.ray).applyMatrix4(Il);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);wr.fromBufferAttribute(u,m),Nl(wr,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)wr.fromBufferAttribute(u,g),Nl(wr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nl(i,t,e,n,s,r,a){const o=oc.distanceSqToPoint(i);if(o<e){const c=new C;oc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Je extends De{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uc extends De{constructor(t,e,n=gi,s,r,a,o=Xe,c=Xe,l,h=Hs){if(h!==Hs&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],a=[],o=new C,c=new te;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ou extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tp extends Ou{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const br=new C,Da=new Fc,La=new Fc,Ia=new Fc;class ls extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),l=br);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Da.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),La.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),Ia.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),La.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ia.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Da.calc(c),La.calc(c),Ia.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ul(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ep(i,t){const e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function Is(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function sp(i,t){const e=1-i;return e*e*e*t}function rp(i,t){const e=1-i;return 3*e*e*i*t}function ap(i,t){return 3*(1-i)*i*i*t}function op(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return sp(i,t)+rp(i,e)+ap(i,n)+op(i,s)}class cp extends On{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(t,s.x,r.x,a.x,o.x),Ns(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lp extends On{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(t,s.x,r.x,a.x,o.x),Ns(t,s.y,r.y,a.y,o.y),Ns(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hp extends On{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class up extends On{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dp extends On{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends On{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(t,s.x,r.x,a.x),Is(t,s.y,r.y,a.y),Is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fp extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ul(o,c.x,l.x,h.x,u.x),Ul(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var pp=Object.freeze({__proto__:null,ArcCurve:tp,CatmullRomCurve3:ls,CubicBezierCurve:cp,CubicBezierCurve3:lp,EllipseCurve:Ou,LineCurve:hp,LineCurve3:up,QuadraticBezierCurve:dp,QuadraticBezierCurve3:Oc,SplineCurve:fp});class Bc extends re{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new C,f=new ht,d=new C,g=new C,v=new C;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){const y=n+M*h*s,_=Math.sin(y),P=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*P,a.push(u.x,u.y,u.z),f.x=M/e,f.y=b/(t.length-1),o.push(f.x,f.y);const A=c[3*b+0]*_,E=c[3*b+1],S=c[3*b+0]*P;l.push(A,E,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const _=y+M*t.length,P=_,b=_+t.length,A=_+t.length+1,E=_+1;r.push(P,b,E),r.push(A,E,b)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.points,t.segments,t.phiStart,t.phiLength)}}class Ys extends re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new C,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qs extends re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function M(){const _=new C,P=new C;let b=0;const A=(e-t)/n;for(let E=0;E<=r;E++){const S=[],x=E/r,T=x*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,F=N*c+o,V=Math.sin(F),G=Math.cos(F);P.x=T*V,P.y=-x*n+m,P.z=T*G,u.push(P.x,P.y,P.z),_.set(V,A,G).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-x),S.push(g++)}v.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){const x=v[S][E],T=v[S+1][E],I=v[S+1][E+1],N=v[S][E+1];(t>0||S!==0)&&(h.push(x,T,N),b+=3),(e>0||S!==r-1)&&(h.push(T,I,N),b+=3)}l.addGroup(p,b,0),p+=b}function y(_){const P=g,b=new ht,A=new C;let E=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const F=I/s*c+o,V=Math.cos(F),G=Math.sin(F);A.x=S*G,A.y=m*x,A.z=S*V,u.push(A.x,A.y,A.z),f.push(0,x,0),b.x=V*.5+.5,b.y=G*.5*x+.5,d.push(b.x,b.y),g++}for(let I=0;I<s;I++){const N=P+I,F=T+I;_===!0?h.push(F,F+1,N):h.push(F+1,F,N),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new C,_=new C,P=new C;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],_),d(e[b+2],P),c(y,_,P,M)}function c(M,y,_,P){const b=P+1,A=[];for(let E=0;E<=b;E++){A[E]=[];const S=M.clone().lerp(_,E/b),x=y.clone().lerp(_,E/b),T=b-E;for(let I=0;I<=T;I++)I===0&&E===b?A[E][I]=S:A[E][I]=S.clone().lerp(x,I/T)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){const x=Math.floor(S/2);S%2===0?(f(A[E][x+1]),f(A[E+1][x]),f(A[E][x])):(f(A[E][x+1]),f(A[E+1][x+1]),f(A[E+1][x]))}}function l(M){const y=new C;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const M=new C;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const _=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;a.push(_,1-P)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],_=a[M+2],P=a[M+4],b=Math.max(y,_,P),A=Math.min(y,_,P);b>.9&&A<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),P<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){const _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const M=new C,y=new C,_=new C,P=new C,b=new ht,A=new ht,E=new ht;for(let S=0,x=0;S<r.length;S+=9,x+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),E.set(a[x+4],a[x+5]),P.copy(M).add(y).add(_).divideScalar(3);const T=m(P);v(b,x+0,M,T),v(A,x+2,y,T),v(E,x+4,_,T)}}function v(M,y,_,P){P<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.vertices,t.indices,t.radius,t.details)}}class zc extends ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zc(t.radius,t.detail)}}class na extends ea{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new na(t.radius,t.detail)}}class yi extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let y=0;y<l;y++){const _=y*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const y=M+l*p,_=M+l*(p+1),P=M+1+l*(p+1),b=M+1+l*p;d.push(y,_,b),d.push(_,P,b)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Jn extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new C,f=new C,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const b=P/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(b+_,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],_=h[p][M],P=h[p+1][M],b=h[p+1][M+1];(p!==0||a>0)&&d.push(y,_,b),(p!==n-1||c<Math.PI)&&d.push(_,P,b)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zr extends re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class js extends re{constructor(t=new Oc(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,c=new C,l=new ht;let h=new C;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);const _=a.normals[y],P=a.binormals[y];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,E=Math.sin(A),S=-Math.cos(A);c.x=S*_.x+E*P.x,c.y=S*_.y+E*P.y,c.z=S*_.z+E*P.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const P=(s+1)*(y-1)+(_-1),b=(s+1)*y+(_-1),A=(s+1)*y+_,E=(s+1)*(y-1)+_;g.push(P,b,E),g.push(b,A,E)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new js(new pp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class mp extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ln extends Qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gp extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vp extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class kc extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _p extends kc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new te,Fl=new C,Ol=new C;class Bu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fl),Ol.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ol),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bl=new te,bs=new C,Ua=new C;class xp extends Bu{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),Ua.copy(n.position),Ua.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ua),n.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),Bl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl)}}class Us extends kc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vc extends Lu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mp extends Bu{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zl extends kc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yp extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Sp extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class zu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=kl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function kl(){return performance.now()}const Vl=new te;class wp{constructor(t,e,n=0,s=1/0){this.ray=new Lc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(t,e=!0,n=[]){return cc(t,this,n,e),n.sort(Hl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cc(t[s],this,n,e);return n.sort(Hl),n}}function Hl(i,t){return i.distance-t.distance}function cc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)cc(r[a],t,e,!0)}}function Gl(i,t,e,n){const s=bp(n);switch(e){case _u:return i*t;case Mu:return i*t;case yu:return i*t*2;case Ec:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Su:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case xu:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Ir:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:case Fo:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Uo:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Or:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wu:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bp(i){switch(i){case Fn:case mu:return{byteLength:1,components:1};case ks:case gu:case xn:return{byteLength:2,components:1};case bc:case Tc:return{byteLength:2,components:4};case gi:case wc:case vn:return{byteLength:4,components:1};case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ku(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ep,alphahash_pars_fragment:Ap,alphamap_fragment:Cp,alphamap_pars_fragment:Rp,alphatest_fragment:Pp,alphatest_pars_fragment:Dp,aomap_fragment:Lp,aomap_pars_fragment:Ip,batching_pars_vertex:Np,batching_vertex:Up,begin_vertex:Fp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Gp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:qp,color_vertex:$p,common:Kp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Qp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:rm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:cm,fog_vertex:lm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:vm,lights_toon_fragment:xm,lights_toon_pars_fragment:Mm,lights_phong_fragment:ym,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:bm,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Am,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Dm,map_fragment:Lm,map_pars_fragment:Im,map_particle_fragment:Nm,map_particle_pars_fragment:Um,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Vm,morphtarget_vertex:Hm,normal_fragment_begin:Gm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:qm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Qm,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:v0,tonemapping_pars_fragment:_0,transmission_fragment:x0,transmission_pars_fragment:M0,uv_pars_fragment:y0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:b0,background_vert:T0,background_frag:E0,backgroundCube_vert:A0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:P0,depth_vert:D0,depth_frag:L0,distanceRGBA_vert:I0,distanceRGBA_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:V0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:Y0,meshphong_vert:q0,meshphong_frag:$0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:Q0,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},bt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},mn={basic:{uniforms:Ne([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ne([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new vt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ne([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ne([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ne([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new vt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ne([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ne([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ne([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ne([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ne([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ne([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ne([bt.common,bt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ne([bt.lights,bt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};mn.physical={uniforms:Ne([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Tr={r:0,b:0,g:0},ai=new fn,rg=new te;function ag(i,t,e,n,s,r,a){const o=new vt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const P=g(y);P===null?p(o,c):P&&P.isColor&&(p(P,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const P=g(_);P&&(P.isCubeTexture||P.mapping===ta)?(h===void 0&&(h=new Yt(new _n(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:ss(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(_.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(ai)),h.material.toneMapped=ne.getTransfer(P.colorSpace)!==le,(u!==P||f!==P.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Yt(new yi(2,2),new de({name:"BackgroundMaterial",uniforms:ss(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ne.getTransfer(P.colorSpace)!==le,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Tr,Du(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:m,dispose:M}}function og(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,T,I,N,F){let V=!1;const G=u(N,I,T);r!==G&&(r=G,l(r.object)),V=d(x,N,I,F),V&&g(x,N,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(x,T,I,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,T,I){const N=I.wireframe===!0;let F=n[x.id];F===void 0&&(F={},n[x.id]=F);let V=F[T.id];V===void 0&&(V={},F[T.id]=V);let G=V[N];return G===void 0&&(G=f(c()),V[N]=G),G}function f(x){const T=[],I=[],N=[];for(let F=0;F<e;F++)T[F]=0,I[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:N,object:x,attributes:{},index:null}}function d(x,T,I,N){const F=r.attributes,V=T.attributes;let G=0;const q=I.getAttributes();for(const H in q)if(q[H].location>=0){const rt=F[H];let pt=V[H];if(pt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor)),rt===void 0||rt.attribute!==pt||pt&&rt.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(x,T,I,N){const F={},V=T.attributes;let G=0;const q=I.getAttributes();for(const H in q)if(q[H].location>=0){let rt=V[H];rt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor));const pt={};pt.attribute=rt,rt&&rt.data&&(pt.data=rt.data),F[H]=pt,G++}r.attributes=F,r.attributesNum=G,r.index=N}function v(){const x=r.newAttributes;for(let T=0,I=x.length;T<I;T++)x[T]=0}function m(x){p(x,0)}function p(x,T){const I=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;I[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),F[x]!==T&&(i.vertexAttribDivisor(x,T),F[x]=T)}function M(){const x=r.newAttributes,T=r.enabledAttributes;for(let I=0,N=T.length;I<N;I++)T[I]!==x[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function y(x,T,I,N,F,V,G){G===!0?i.vertexAttribIPointer(x,T,I,F,V):i.vertexAttribPointer(x,T,I,N,F,V)}function _(x,T,I,N){v();const F=N.attributes,V=I.getAttributes(),G=T.defaultAttributeValues;for(const q in V){const H=V[q];if(H.location>=0){let ot=F[q];if(ot===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){const rt=ot.normalized,pt=ot.itemSize,Lt=t.get(ot);if(Lt===void 0)continue;const Ot=Lt.buffer,tt=Lt.type,st=Lt.bytesPerElement,St=tt===i.INT||tt===i.UNSIGNED_INT||ot.gpuType===wc;if(ot.isInterleavedBufferAttribute){const at=ot.data,wt=at.stride,Ft=ot.offset;if(at.isInstancedInterleavedBuffer){for(let Rt=0;Rt<H.locationSize;Rt++)p(H.location+Rt,at.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)m(H.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Rt=0;Rt<H.locationSize;Rt++)y(H.location+Rt,pt/H.locationSize,tt,rt,wt*st,(Ft+pt/H.locationSize*Rt)*st,St)}else{if(ot.isInstancedBufferAttribute){for(let at=0;at<H.locationSize;at++)p(H.location+at,ot.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let at=0;at<H.locationSize;at++)m(H.location+at);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let at=0;at<H.locationSize;at++)y(H.location+at,pt/H.locationSize,tt,rt,pt*st,pt/H.locationSize*at*st,St)}}else if(G!==void 0){const rt=G[q];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(H.location,rt);break;case 3:i.vertexAttrib3fv(H.location,rt);break;case 4:i.vertexAttrib4fv(H.location,rt);break;default:i.vertexAttrib1fv(H.location,rt)}}}}M()}function P(){E();for(const x in n){const T=n[x];for(const I in T){const N=T[I];for(const F in N)h(N[F].object),delete N[F];delete T[I]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;const T=n[x.id];for(const I in T){const N=T[I];for(const F in N)h(N[F].object),delete N[F];delete T[I]}delete n[x.id]}function A(x){for(const T in n){const I=n[T];if(I[x.id]===void 0)continue;const N=I[x.id];for(const F in N)h(N[F].object),delete N[F];delete I[x.id]}}function E(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function cg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const E=A===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!E)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:b}}function hg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Xn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,y=M*4;let _=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let P=0;P!==y;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ug(i){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=ns:o===Do&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Po||o===Do)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new qf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Yi=4,Wl=[.125,.215,.35,.446,.526,.582],hi=20,Fa=new Vc,Xl=new vt;let Oa=null,Ba=0,za=0,ka=!1;const ci=(1+Math.sqrt(5))/2,Gi=1/ci,Yl=[new C(-ci,Gi,0),new C(ci,Gi,0),new C(-Gi,0,ci),new C(Gi,0,ci),new C(0,ci,-Gi),new C(0,ci,Gi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],dg=new C;class lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=dg}=r;Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ba,za),this._renderer.xr.enabled=ka,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:xn,format:dn,colorSpace:vi,depthBuffer:!1},s=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fg(r)),this._blurMaterial=pg(r,t,e)}return s}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s,r){const c=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xl),u.toneMapping=Kn,u.autoClear=!1;const g=new _i({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),v=new Yt(new _n,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Xl),m=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;Er(s,y*_,M>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ns||t.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Er(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yl[(s-r-1)%Yl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):hi;m>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let M=0;for(let A=0;A<hi;++A){const E=A/v,S=Math.exp(-E*E/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const _=this._sizeLods[s],P=3*_*(s>y-Yi?s-y+Yi:0),b=4*(this._cubeSize-_);Er(e,P,b,3*_,2*_),c.setRenderTarget(e),c.render(u,Fa)}}function fg(i){const t=[],e=[],n=[];let s=i;const r=i-Yi+1+Wl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Yi?c=Wl[a-i+Yi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,E=b>2?0:-1,S=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];M.set(S,v*g*b),y.set(f,m*g*b);const x=[b,b,b,b,b,b];_.set(x,p*g*b)}const P=new re;P.setAttribute("position",new ie(M,v)),P.setAttribute("uv",new ie(y,m)),P.setAttribute("faceIndex",new ie(_,p)),t.push(P),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(i,t,e){const n=new Ze(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pg(i,t,e){const n=new Float32Array(hi),s=new C(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function $l(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Kl(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function mg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Po||c===Do,h=c===ns||c===is;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new lc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new lc(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function gg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let y=0,_=M.length;y<_;y+=3){const P=M[y+0],b=M[y+1],A=M[y+2];f.push(P,b,b,A,A,P)}}else if(g!==void 0){const M=g.array;v=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const P=y+0,b=y+1,A=y+2;f.push(P,b,b,A,A,P)}}else return;const m=new(Eu(f)?Pu:Ru)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function _g(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){const n=new WeakMap,s=new ue;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let P=o.attributes.position.count*_,b=1;P>t.maxTextureSize&&(b=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*b*4*u),E=new Au(A,P,b,u);E.type=vn,E.needsUpdate=!0;const S=_*4;for(let T=0;T<u;T++){const I=p[T],N=M[T],F=y[T],V=P*b*4*T;for(let G=0;G<I.count;G++){const q=G*S;g===!0&&(s.fromBufferAttribute(I,G),A[V+q+0]=s.x,A[V+q+1]=s.y,A[V+q+2]=s.z,A[V+q+3]=0),v===!0&&(s.fromBufferAttribute(N,G),A[V+q+4]=s.x,A[V+q+5]=s.y,A[V+q+6]=s.z,A[V+q+7]=0),m===!0&&(s.fromBufferAttribute(F,G),A[V+q+8]=s.x,A[V+q+9]=s.y,A[V+q+10]=s.z,A[V+q+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ht(P,b)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Vu=new De,jl=new Uc(1,1),Hu=new Au,Gu=new Df,Wu=new Iu,Zl=[],Jl=[],Ql=new Float32Array(16),th=new Float32Array(9),eh=new Float32Array(4);function hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Zl[s];if(r===void 0&&(r=new Float32Array(s),Zl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ia(i,t){let e=Jl[t];e===void 0&&(e=new Int32Array(t),Jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),we(e,n)}}function Ag(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),we(e,n)}}function Cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),we(e,n)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function Ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function Og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jl.compareFunction=Tu,r=jl):r=Vu,e.setTexture2D(t||r,s)}function Bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wu,s)}function kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function Vg(i){switch(i){case 5126:return Sg;case 35664:return wg;case 35665:return bg;case 35666:return Tg;case 35674:return Eg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Dg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Hg(i,t){i.uniform1fv(this.addr,t)}function Gg(i,t){const e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){const e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){const e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Yg(i,t){const e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qg(i,t){const e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){const e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kg(i,t){i.uniform1iv(this.addr,t)}function jg(i,t){i.uniform2iv(this.addr,t)}function Zg(i,t){i.uniform3iv(this.addr,t)}function Jg(i,t){i.uniform4iv(this.addr,t)}function Qg(i,t){i.uniform1uiv(this.addr,t)}function tv(i,t){i.uniform2uiv(this.addr,t)}function ev(i,t){i.uniform3uiv(this.addr,t)}function nv(i,t){i.uniform4uiv(this.addr,t)}function iv(i,t,e){const n=this.cache,s=t.length,r=ia(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vu,r[a])}function sv(i,t,e){const n=this.cache,s=t.length,r=ia(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function rv(i,t,e){const n=this.cache,s=t.length,r=ia(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wu,r[a])}function av(i,t,e){const n=this.cache,s=t.length,r=ia(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function ov(i){switch(i){case 5126:return Hg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return Yg;case 35675:return qg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}class cv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}}class lv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}}class hv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function nh(i,t){i.seq.push(t),i.map[t.id]=t}function uv(i,t,e){const n=i.name,s=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),a=Va.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){nh(e,l===void 0?new cv(o,i,t):new lv(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new hv(o),nh(e,u)),e=u}}}class zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);uv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ih(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dv=37297;let fv=0;function pv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const sh=new Kt;function mv(i){ne._getMatrix(sh,ne.workingColorSpace,i);const t=`mat3( ${sh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+pv(i.getShaderSource(t),a)}else return s}function gv(i,t){const e=mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vv(i,t){let e;switch(t){case cu:e="Linear";break;case lu:e="Reinhard";break;case hu:e="Cineon";break;case Sc:e="ACESFilmic";break;case du:e="AgX";break;case fu:e="Neutral";break;case uu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new C;function _v(){ne.getLuminanceCoefficients(Ar);const i=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Mv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rs(i){return i!==""}function ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(Sv,bv)}const wv=new Map;function bv(i,t){let e=jt[t];if(e===void 0){const n=wv.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hc(e)}const Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(Tv,Ev)}function Ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Av(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Cv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function Pv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case Yd:t="ENVMAP_BLENDING_MIX";break;case qd:t="ENVMAP_BLENDING_ADD";break}return t}function Dv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Av(e),l=Cv(e),h=Rv(e),u=Pv(e),f=Dv(e),d=xv(e),g=Mv(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),_v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=hc(a),a=ah(a,e),a=oh(a,e),o=hc(o),o=ah(o,e),o=oh(o,e),a=ch(a),o=ch(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,_=M+p+o,P=ih(s,s.VERTEX_SHADER,y),b=ih(s,s.FRAGMENT_SHADER,_);s.attachShader(v,P),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(P).trim(),F=s.getShaderInfoLog(b).trim();let V=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,b);else{const q=rh(s,P,"vertex"),H=rh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+q+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(G=!1);G&&(T.diagnostics={runnable:V,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(P),s.deleteShader(b),E=new zr(s,v),S=yv(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,dv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=b,this}let Iv=0;class Nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Uv(t),e.set(t,n)),n}}class Uv{constructor(t){this.id=Iv++,this.code=t,this.usedTimes=0}}function Fv(i,t,e,n,s,r,a){const o=new Ic,c=new Nv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,T,I,N){const F=I.fog,V=N.geometry,G=S.isMeshStandardMaterial?I.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),H=q&&q.mapping===ta?q.image.height:null,ot=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pt=rt!==void 0?rt.length:0;let Lt=0;V.morphAttributes.position!==void 0&&(Lt=1),V.morphAttributes.normal!==void 0&&(Lt=2),V.morphAttributes.color!==void 0&&(Lt=3);let Ot,tt,st,St;if(ot){const ce=mn[ot];Ot=ce.vertexShader,tt=ce.fragmentShader}else Ot=S.vertexShader,tt=S.fragmentShader,c.update(S),st=c.getVertexShaderID(S),St=c.getFragmentShaderID(S);const at=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,Z=!!S.map,U=!!S.matcap,Q=!!q,D=!!S.aoMap,nt=!!S.lightMap,lt=!!S.bumpMap,mt=!!S.normalMap,ut=!!S.displacementMap,Ut=!!S.emissiveMap,Mt=!!S.metalnessMap,L=!!S.roughnessMap,w=S.anisotropy>0,B=S.clearcoat>0,W=S.dispersion>0,et=S.iridescence>0,K=S.sheen>0,xt=S.transmission>0,dt=w&&!!S.anisotropyMap,j=B&&!!S.clearcoatMap,Ht=B&&!!S.clearcoatNormalMap,ct=B&&!!S.clearcoatRoughnessMap,gt=et&&!!S.iridescenceMap,Ct=et&&!!S.iridescenceThicknessMap,Nt=K&&!!S.sheenColorMap,_t=K&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Bt=!!S.specularColorMap,Qt=!!S.specularIntensityMap,O=xt&&!!S.transmissionMap,yt=xt&&!!S.thicknessMap,J=!!S.gradientMap,it=!!S.alphaMap,At=S.alphaTest>0,Tt=!!S.alphaHash,$t=!!S.extensions;let pe=Kn;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ce={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:Ot,fragmentShader:tt,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:vi,alphaToCoverage:!!S.alphaToCoverage,map:Z,matcap:U,envMap:Q,envMapMode:Q&&q.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:nt,bumpMap:lt,normalMap:mt,displacementMap:f&&ut,emissiveMap:Ut,normalMapObjectSpace:mt&&S.normalMapType===Zd,normalMapTangentSpace:mt&&S.normalMapType===bu,metalnessMap:Mt,roughnessMap:L,anisotropy:w,anisotropyMap:dt,clearcoat:B,clearcoatMap:j,clearcoatNormalMap:Ht,clearcoatRoughnessMap:ct,dispersion:W,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:_t,specularMap:Wt,specularColorMap:Bt,specularIntensityMap:Qt,transmission:xt,transmissionMap:O,thicknessMap:yt,gradientMap:J,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:At,alphaHash:Tt,combine:S.combine,mapUv:Z&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:nt&&v(S.lightMap.channel),bumpMapUv:lt&&v(S.bumpMap.channel),normalMapUv:mt&&v(S.normalMap.channel),displacementMapUv:ut&&v(S.displacementMap.channel),emissiveMapUv:Ut&&v(S.emissiveMap.channel),metalnessMapUv:Mt&&v(S.metalnessMap.channel),roughnessMapUv:L&&v(S.roughnessMap.channel),anisotropyMapUv:dt&&v(S.anisotropyMap.channel),clearcoatMapUv:j&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(S.sheenRoughnessMap.channel),specularMapUv:Wt&&v(S.specularMap.channel),specularColorMapUv:Bt&&v(S.specularColorMap.channel),specularIntensityMapUv:Qt&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:yt&&v(S.thicknessMap.channel),alphaMapUv:it&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(mt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Z||it),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Lt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Ut&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fe,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)x.push(T),x.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const x=g[S.type];let T;if(x){const I=mn[x];T=Xs.clone(I.uniforms)}else T=S.uniforms;return T}function P(S,x){let T;for(let I=0,N=h.length;I<N;I++){const F=h[I];if(F.cacheKey===x){T=F,++T.usedTimes;break}}return T===void 0&&(T=new Lv(i,x,S,r),h.push(T)),T}function b(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:E}}function Ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Bv),n.length>1&&n.sort(f||hh),s.length>1&&s.sort(f||hh)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function zv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new uh,i.set(n,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new vt};break;case"SpotLight":e={position:new C,direction:new C,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Hv=0;function Gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wv(i){const t=new kv,e=Vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const s=new C,r=new te,a=new te;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,y=0,_=0,P=0,b=0,A=0;l.sort(Gv);for(let S=0,x=l.length;S<x;S++){const T=l[S],I=T.color,N=T.intensity,F=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*N,u+=I.g*N,f+=I.b*N;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],N);A++}else if(T.isDirectionalLight){const G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const q=T.shadow,H=e.get(T);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=T.shadow.matrix,M++}n.directional[d]=G,d++}else if(T.isSpotLight){const G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(I).multiplyScalar(N),G.distance=F,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[v]=G;const q=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,q.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[v]=q.matrix,T.castShadow){const H=e.get(T);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=V,_++}v++}else if(T.isRectAreaLight){const G=t.get(T);G.color.copy(I).multiplyScalar(N),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=G,m++}else if(T.isPointLight){const G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){const q=T.shadow,H=e.get(T);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=G,g++}else if(T.isHemisphereLight){const G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(N),G.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==P||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+P-b,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=P,E.numLightProbes=A,n.version=Hv++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function dh(i){const t=new Wv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Xv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new dh(i),t.set(s,[o])):r>=a.length?(o=new dh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function $v(i,t,e){let n=new Nc;const s=new ht,r=new ht,a=new ue,o=new gp({depthPacking:jd}),c=new vp,l={},h=e.maxTextureSize,u={[Zn]:Be,[Be]:Zn,[Fe]:Fe},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Yv,fragmentShader:qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new re;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let p=this.type;this.render=function(b,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(In),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==An&&this.type===An,F=p===An&&this.type!==An;for(let V=0,G=b.length;V<G;V++){const q=b[V],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ot=H.getFrameExtents();if(s.multiply(ot),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y)),H.map===null||N===!0||F===!0){const pt=this.type!==An?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new Ze(s.x,s.y,pt),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const rt=H.getViewportCount();for(let pt=0;pt<rt;pt++){const Lt=H.getViewport(pt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),I.viewport(a),H.updateMatrices(q,pt),n=H.getFrustum(),_(A,E,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===An&&M(H,E),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,T)};function M(b,A){const E=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ze(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,E,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,E,d,v,null)}function y(b,A,E,S){let x=null;const T=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)x=T;else if(x=E.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=x.uuid,N=A.uuid;let F=l[I];F===void 0&&(F={},l[I]=F);let V=F[N];V===void 0&&(V=x.clone(),F[N]=V,A.addEventListener("dispose",P)),x=V}if(x.visible=A.visible,x.wireframe=A.wireframe,S===An?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,E.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=i.properties.get(x);I.light=E}return x}function _(b,A,E,S,x){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===An)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const N=t.update(b),F=b.material;if(Array.isArray(F)){const V=N.groups;for(let G=0,q=V.length;G<q;G++){const H=V[G],ot=F[H.materialIndex];if(ot&&ot.visible){const rt=y(b,ot,S,x);b.onBeforeShadow(i,b,A,E,N,rt,H),i.renderBufferDirect(E,null,N,rt,b,H),b.onAfterShadow(i,b,A,E,N,rt,H)}}}else if(F.visible){const V=y(b,F,S,x);b.onBeforeShadow(i,b,A,E,N,V,null),i.renderBufferDirect(E,null,N,V,b,null),b.onAfterShadow(i,b,A,E,N,V,null)}}const I=b.children;for(let N=0,F=I.length;N<F;N++)_(I[N],A,E,S,x)}function P(b){b.target.removeEventListener("dispose",P);for(const E in l){const S=l[E],x=b.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Kv={[wo]:bo,[To]:Co,[Eo]:Ro,[es]:Ao,[bo]:wo,[Co]:To,[Ro]:Eo,[Ao]:es};function jv(i,t){function e(){let O=!1;const yt=new ue;let J=null;const it=new ue(0,0,0,0);return{setMask:function(At){J!==At&&!O&&(i.colorMask(At,At,At,At),J=At)},setLocked:function(At){O=At},setClear:function(At,Tt,$t,pe,Ce){Ce===!0&&(At*=pe,Tt*=pe,$t*=pe),yt.set(At,Tt,$t,pe),it.equals(yt)===!1&&(i.clearColor(At,Tt,$t,pe),it.copy(yt))},reset:function(){O=!1,J=null,it.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,J=null,it=null,At=null;return{setReversed:function(Tt){if(yt!==Tt){const $t=t.get("EXT_clip_control");Tt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),yt=Tt;const pe=At;At=null,this.setClear(pe)}},getReversed:function(){return yt},setTest:function(Tt){Tt?at(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(Tt){J!==Tt&&!O&&(i.depthMask(Tt),J=Tt)},setFunc:function(Tt){if(yt&&(Tt=Kv[Tt]),it!==Tt){switch(Tt){case wo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Tt}},setLocked:function(Tt){O=Tt},setClear:function(Tt){At!==Tt&&(yt&&(Tt=1-Tt),i.clearDepth(Tt),At=Tt)},reset:function(){O=!1,J=null,it=null,At=null,yt=!1}}}function s(){let O=!1,yt=null,J=null,it=null,At=null,Tt=null,$t=null,pe=null,Ce=null;return{setTest:function(ce){O||(ce?at(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ce){yt!==ce&&!O&&(i.stencilMask(ce),yt=ce)},setFunc:function(ce,en,yn){(J!==ce||it!==en||At!==yn)&&(i.stencilFunc(ce,en,yn),J=ce,it=en,At=yn)},setOp:function(ce,en,yn){(Tt!==ce||$t!==en||pe!==yn)&&(i.stencilOp(ce,en,yn),Tt=ce,$t=en,pe=yn)},setLocked:function(ce){O=ce},setClear:function(ce){Ce!==ce&&(i.clearStencil(ce),Ce=ce)},reset:function(){O=!1,yt=null,J=null,it=null,At=null,Tt=null,$t=null,pe=null,Ce=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,y=null,_=null,P=null,b=null,A=new vt(0,0,0),E=0,S=!1,x=null,T=null,I=null,N=null,F=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=q>=2);let ot=null,rt={};const pt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Ot=new ue().fromArray(pt),tt=new ue().fromArray(Lt);function st(O,yt,J,it){const At=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(O,Tt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<J;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(yt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Tt}const St={};St[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(es),lt(!1),mt(al),at(i.CULL_FACE),D(In);function at(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function wt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ft(O,yt){return u[O]!==yt?(i.bindFramebuffer(O,yt),u[O]=yt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Rt(O,yt){let J=d,it=!1;if(O){J=f.get(yt),J===void 0&&(J=[],f.set(yt,J));const At=O.textures;if(J.length!==At.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,$t=At.length;Tt<$t;Tt++)J[Tt]=i.COLOR_ATTACHMENT0+Tt;J.length=At.length,it=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,it=!0);it&&i.drawBuffers(J)}function Z(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const U={[li]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};U[Dd]=i.MIN,U[Ld]=i.MAX;const Q={[Id]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,yt,J,it,At,Tt,$t,pe,Ce,ce){if(O===In){v===!0&&(wt(i.BLEND),v=!1);return}if(v===!1&&(at(i.BLEND),v=!0),O!==Cd){if(O!==m||ce!==S){if((p!==li||_!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,_=li),ce)switch(O){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oe:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oe:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,y=null,P=null,b=null,A.set(0,0,0),E=0,m=O,S=ce}return}At=At||yt,Tt=Tt||J,$t=$t||it,(yt!==p||At!==_)&&(i.blendEquationSeparate(U[yt],U[At]),p=yt,_=At),(J!==M||it!==y||Tt!==P||$t!==b)&&(i.blendFuncSeparate(Q[J],Q[it],Q[Tt],Q[$t]),M=J,y=it,P=Tt,b=$t),(pe.equals(A)===!1||Ce!==E)&&(i.blendColor(pe.r,pe.g,pe.b,Ce),A.copy(pe),E=Ce),m=O,S=!1}function nt(O,yt){O.side===Fe?wt(i.CULL_FACE):at(i.CULL_FACE);let J=O.side===Be;yt&&(J=!J),lt(J),O.blending===$i&&O.transparent===!1?D(In):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const it=O.stencilWrite;o.setTest(it),it&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(O){x!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),x=O)}function mt(O){O!==Ed?(at(i.CULL_FACE),O!==T&&(O===al?i.cullFace(i.BACK):O===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),T=O}function ut(O){O!==I&&(G&&i.lineWidth(O),I=O)}function Ut(O,yt,J){O?(at(i.POLYGON_OFFSET_FILL),(N!==yt||F!==J)&&(i.polygonOffset(yt,J),N=yt,F=J)):wt(i.POLYGON_OFFSET_FILL)}function Mt(O){O?at(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function L(O){O===void 0&&(O=i.TEXTURE0+V-1),ot!==O&&(i.activeTexture(O),ot=O)}function w(O,yt,J){J===void 0&&(ot===null?J=i.TEXTURE0+V-1:J=ot);let it=rt[J];it===void 0&&(it={type:void 0,texture:void 0},rt[J]=it),(it.type!==O||it.texture!==yt)&&(ot!==J&&(i.activeTexture(J),ot=J),i.bindTexture(O,yt||St[O]),it.type=O,it.texture=yt)}function B(){const O=rt[ot];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function W(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(O){Ot.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ot.copy(O))}function _t(O){tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),tt.copy(O))}function Wt(O,yt){let J=l.get(yt);J===void 0&&(J=new WeakMap,l.set(yt,J));let it=J.get(O);it===void 0&&(it=i.getUniformBlockIndex(yt,O.name),J.set(O,it))}function Bt(O,yt){const it=l.get(yt).get(O);c.get(yt)!==it&&(i.uniformBlockBinding(yt,it,O.__bindingPointIndex),c.set(yt,it))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,rt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,y=null,_=null,P=null,b=null,A=new vt(0,0,0),E=0,S=!1,x=null,T=null,I=null,N=null,F=null,Ot.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:wt,bindFramebuffer:Ft,drawBuffers:Rt,useProgram:Z,setBlending:D,setMaterial:nt,setFlipSided:lt,setCullFace:mt,setLineWidth:ut,setPolygonOffset:Ut,setScissorTest:Mt,activeTexture:L,bindTexture:w,unbindTexture:B,compressedTexImage2D:W,compressedTexImage3D:et,texImage2D:gt,texImage3D:Ct,updateUBOMapping:Wt,uniformBlockBinding:Bt,texStorage2D:Ht,texStorage3D:ct,texSubImage2D:K,texSubImage3D:xt,compressedTexSubImage2D:dt,compressedTexSubImage3D:j,scissor:Nt,viewport:_t,reset:Qt}}function Zv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):qr("canvas")}function v(L,w,B){let W=1;const et=Mt(L);if((et.width>B||et.height>B)&&(W=B/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(W*et.width),xt=Math.floor(W*et.height);u===void 0&&(u=g(K,xt));const dt=w?g(K,xt):u;return dt.width=K,dt.height=xt,dt.getContext("2d").drawImage(L,0,0,K,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+xt+")."),dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,w,B,W,et=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=w;if(w===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),w===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),w===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),w===i.RGBA){const xt=et?Xr:ne.getTransfer(W);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=xt===le?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(L,w){let B;return L?w===null||w===gi||w===Vs?B=i.DEPTH24_STENCIL8:w===vn?B=i.DEPTH32F_STENCIL8:w===ks&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===gi||w===Vs?B=i.DEPTH_COMPONENT24:w===vn?B=i.DEPTH_COMPONENT32F:w===ks&&(B=i.DEPTH_COMPONENT16),B}function P(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xe&&L.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function b(L){const w=L.target;w.removeEventListener("dispose",b),E(w),w.isVideoTexture&&h.delete(w)}function A(L){const w=L.target;w.removeEventListener("dispose",A),x(w)}function E(L){const w=n.get(L);if(w.__webglInit===void 0)return;const B=L.source,W=f.get(B);if(W){const et=W[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(L),Object.keys(W).length===0&&f.delete(B)}n.remove(L)}function S(L){const w=n.get(L);i.deleteTexture(w.__webglTexture);const B=L.source,W=f.get(B);delete W[w.__cacheKey],a.memory.textures--}function x(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(w.__webglFramebuffer[W]))for(let et=0;et<w.__webglFramebuffer[W].length;et++)i.deleteFramebuffer(w.__webglFramebuffer[W][et]);else i.deleteFramebuffer(w.__webglFramebuffer[W]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[W])}else{if(Array.isArray(w.__webglFramebuffer))for(let W=0;W<w.__webglFramebuffer.length;W++)i.deleteFramebuffer(w.__webglFramebuffer[W]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let W=0;W<w.__webglColorRenderbuffer.length;W++)w.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[W]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=L.textures;for(let W=0,et=B.length;W<et;W++){const K=n.get(B[W]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[W])}n.remove(L)}let T=0;function I(){T=0}function N(){const L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function F(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function V(L,w){const B=n.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){const W=L.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(B,L,w);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function G(L,w){const B=n.get(L);if(L.version>0&&B.__version!==L.version){tt(B,L,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function q(L,w){const B=n.get(L);if(L.version>0&&B.__version!==L.version){tt(B,L,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function H(L,w){const B=n.get(L);if(L.version>0&&B.__version!==L.version){st(B,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}const ot={[un]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},rt={[Xe]:i.NEAREST,[$d]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},pt={[Jd]:i.NEVER,[rf]:i.ALWAYS,[Qd]:i.LESS,[Tu]:i.LEQUAL,[tf]:i.EQUAL,[sf]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function Lt(L,w){if(w.type===vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===gn||w.magFilter===ca||w.magFilter===tr||w.magFilter===ui||w.minFilter===gn||w.minFilter===ca||w.minFilter===tr||w.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ot[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ot[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ot[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,rt[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xe||w.minFilter!==tr&&w.minFilter!==ui||w.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ot(L,w){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",b));const W=w.source;let et=f.get(W);et===void 0&&(et={},f.set(W,et));const K=F(w);if(K!==L.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[K].usedTimes++;const xt=et[L.__cacheKey];xt!==void 0&&(et[L.__cacheKey].usedTimes--,xt.usedTimes===0&&S(w)),L.__cacheKey=K,L.__webglTexture=et[K].texture}return B}function tt(L,w,B){let W=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(W=i.TEXTURE_3D);const et=Ot(L,w),K=w.source;e.bindTexture(W,L.__webglTexture,i.TEXTURE0+B);const xt=n.get(K);if(K.version!==xt.__version||et===!0){e.activeTexture(i.TEXTURE0+B);const dt=ne.getPrimaries(ne.workingColorSpace),j=w.colorSpace===Yn?null:ne.getPrimaries(w.colorSpace),Ht=w.colorSpace===Yn||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let ct=v(w.image,!1,s.maxTextureSize);ct=Ut(w,ct);const gt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type);let Nt=y(w.internalFormat,gt,Ct,w.colorSpace,w.isVideoTexture);Lt(W,w);let _t;const Wt=w.mipmaps,Bt=w.isVideoTexture!==!0,Qt=xt.__version===void 0||et===!0,O=K.dataReady,yt=P(w,ct);if(w.isDepthTexture)Nt=_(w.format===Gs,w.type),Qt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Nt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,gt,Ct,null));else if(w.isDataTexture)if(Wt.length>0){Bt&&Qt&&e.texStorage2D(i.TEXTURE_2D,yt,Nt,Wt[0].width,Wt[0].height);for(let J=0,it=Wt.length;J<it;J++)_t=Wt[J],Bt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,gt,Ct,_t.data):e.texImage2D(i.TEXTURE_2D,J,Nt,_t.width,_t.height,0,gt,Ct,_t.data);w.generateMipmaps=!1}else Bt?(Qt&&e.texStorage2D(i.TEXTURE_2D,yt,Nt,ct.width,ct.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,gt,Ct,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,ct.width,ct.height,0,gt,Ct,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Bt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Nt,Wt[0].width,Wt[0].height,ct.depth);for(let J=0,it=Wt.length;J<it;J++)if(_t=Wt[J],w.format!==dn)if(gt!==null)if(Bt){if(O)if(w.layerUpdates.size>0){const At=Gl(_t.width,_t.height,w.format,w.type);for(const Tt of w.layerUpdates){const $t=_t.data.subarray(Tt*At/_t.data.BYTES_PER_ELEMENT,(Tt+1)*At/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Tt,_t.width,_t.height,1,gt,$t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,_t.width,_t.height,ct.depth,gt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Nt,_t.width,_t.height,ct.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,_t.width,_t.height,ct.depth,gt,Ct,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Nt,_t.width,_t.height,ct.depth,0,gt,Ct,_t.data)}else{Bt&&Qt&&e.texStorage2D(i.TEXTURE_2D,yt,Nt,Wt[0].width,Wt[0].height);for(let J=0,it=Wt.length;J<it;J++)_t=Wt[J],w.format!==dn?gt!==null?Bt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Nt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t.width,_t.height,gt,Ct,_t.data):e.texImage2D(i.TEXTURE_2D,J,Nt,_t.width,_t.height,0,gt,Ct,_t.data)}else if(w.isDataArrayTexture)if(Bt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Nt,ct.width,ct.height,ct.depth),O)if(w.layerUpdates.size>0){const J=Gl(ct.width,ct.height,w.format,w.type);for(const it of w.layerUpdates){const At=ct.data.subarray(it*J/ct.data.BYTES_PER_ELEMENT,(it+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,gt,Ct,At)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,gt,Ct,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ct.width,ct.height,ct.depth,0,gt,Ct,ct.data);else if(w.isData3DTexture)Bt?(Qt&&e.texStorage3D(i.TEXTURE_3D,yt,Nt,ct.width,ct.height,ct.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,gt,Ct,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ct.width,ct.height,ct.depth,0,gt,Ct,ct.data);else if(w.isFramebufferTexture){if(Qt)if(Bt)e.texStorage2D(i.TEXTURE_2D,yt,Nt,ct.width,ct.height);else{let J=ct.width,it=ct.height;for(let At=0;At<yt;At++)e.texImage2D(i.TEXTURE_2D,At,Nt,J,it,0,gt,Ct,null),J>>=1,it>>=1}}else if(Wt.length>0){if(Bt&&Qt){const J=Mt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Nt,J.width,J.height)}for(let J=0,it=Wt.length;J<it;J++)_t=Wt[J],Bt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,gt,Ct,_t):e.texImage2D(i.TEXTURE_2D,J,Nt,gt,Ct,_t);w.generateMipmaps=!1}else if(Bt){if(Qt){const J=Mt(ct);e.texStorage2D(i.TEXTURE_2D,yt,Nt,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ct,ct)}else e.texImage2D(i.TEXTURE_2D,0,Nt,gt,Ct,ct);m(w)&&p(W),xt.__version=K.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function st(L,w,B){if(w.image.length!==6)return;const W=Ot(L,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+B);const K=n.get(et);if(et.version!==K.__version||W===!0){e.activeTexture(i.TEXTURE0+B);const xt=ne.getPrimaries(ne.workingColorSpace),dt=w.colorSpace===Yn?null:ne.getPrimaries(w.colorSpace),j=w.colorSpace===Yn||xt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const Ht=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,gt=[];for(let it=0;it<6;it++)!Ht&&!ct?gt[it]=v(w.image[it],!0,s.maxCubemapSize):gt[it]=ct?w.image[it].image:w.image[it],gt[it]=Ut(w,gt[it]);const Ct=gt[0],Nt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Wt=y(w.internalFormat,Nt,_t,w.colorSpace),Bt=w.isVideoTexture!==!0,Qt=K.__version===void 0||W===!0,O=et.dataReady;let yt=P(w,Ct);Lt(i.TEXTURE_CUBE_MAP,w);let J;if(Ht){Bt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,Ct.width,Ct.height);for(let it=0;it<6;it++){J=gt[it].mipmaps;for(let At=0;At<J.length;At++){const Tt=J[At];w.format!==dn?Nt!==null?Bt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,Tt.width,Tt.height,Nt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,Tt.width,Tt.height,Nt,_t,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,Wt,Tt.width,Tt.height,0,Nt,_t,Tt.data)}}}else{if(J=w.mipmaps,Bt&&Qt){J.length>0&&yt++;const it=Mt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Wt,it.width,it.height)}for(let it=0;it<6;it++)if(ct){Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,gt[it].width,gt[it].height,Nt,_t,gt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Wt,gt[it].width,gt[it].height,0,Nt,_t,gt[it].data);for(let At=0;At<J.length;At++){const $t=J[At].image[it].image;Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,$t.width,$t.height,Nt,_t,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,Wt,$t.width,$t.height,0,Nt,_t,$t.data)}}else{Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Nt,_t,gt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Wt,Nt,_t,gt[it]);for(let At=0;At<J.length;At++){const Tt=J[At];Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,Nt,_t,Tt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,Wt,Nt,_t,Tt.image[it])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function St(L,w,B,W,et,K){const xt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),j=y(B.internalFormat,xt,dt,B.colorSpace),Ht=n.get(w),ct=n.get(B);if(ct.__renderTarget=w,!Ht.__hasExternalTextures){const gt=Math.max(1,w.width>>K),Ct=Math.max(1,w.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,j,gt,Ct,w.depth,0,xt,dt,null):e.texImage2D(et,K,j,gt,Ct,0,xt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,et,ct.__webglTexture,0,lt(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,et,ct.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(L,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){const W=w.depthTexture,et=W&&W.isDepthTexture?W.type:null,K=_(w.stencilBuffer,et),xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=lt(w);mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,K,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,L)}else{const W=w.textures;for(let et=0;et<W.length;et++){const K=W[et],xt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),j=y(K.internalFormat,xt,dt,K.colorSpace),Ht=lt(w);B&&mt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,j,w.width,w.height):mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(w.depthTexture);W.__renderTarget=w,(!W.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const et=W.__webglTexture,K=lt(w);if(w.depthTexture.format===Hs)mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(w.depthTexture.format===Gs)mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ft(L){const w=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const W=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),W){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=W}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");wt(w.__webglFramebuffer,L)}else if(B){w.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[W]),w.__webglDepthbuffer[W]===void 0)w.__webglDepthbuffer[W]=i.createRenderbuffer(),at(w.__webglDepthbuffer[W],L,!1);else{const et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),at(w.__webglDepthbuffer,L,!1);else{const W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(L,w,B){const W=n.get(L);w!==void 0&&St(W.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ft(L)}function Z(L){const w=L.texture,B=n.get(L),W=n.get(w);L.addEventListener("dispose",A);const et=L.textures,K=L.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=w.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let j=0;j<w.mipmaps.length;j++)B.__webglFramebuffer[dt][j]=i.createFramebuffer()}else B.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)B.__webglFramebuffer[dt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(xt)for(let dt=0,j=et.length;dt<j;dt++){const Ht=n.get(et[dt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&mt(L)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const j=et[dt];B.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);const Ht=r.convert(j.format,j.colorSpace),ct=r.convert(j.type),gt=y(j.internalFormat,Ht,ct,j.colorSpace,L.isXRRenderTarget===!0),Ct=lt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,gt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),at(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)St(B.__webglFramebuffer[dt][j],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,j);else St(B.__webglFramebuffer[dt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let dt=0,j=et.length;dt<j;dt++){const Ht=et[dt],ct=n.get(Ht);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Lt(i.TEXTURE_2D,Ht),St(B.__webglFramebuffer,L,Ht,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(Ht)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,W.__webglTexture),Lt(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)St(B.__webglFramebuffer[j],L,w,i.COLOR_ATTACHMENT0,dt,j);else St(B.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,dt,0);m(w)&&p(dt),e.unbindTexture()}L.depthBuffer&&Ft(L)}function U(L){const w=L.textures;for(let B=0,W=w.length;B<W;B++){const et=w[B];if(m(et)){const K=M(L),xt=n.get(et).__webglTexture;e.bindTexture(K,xt),p(K),e.unbindTexture()}}}const Q=[],D=[];function nt(L){if(L.samples>0){if(mt(L)===!1){const w=L.textures,B=L.width,W=L.height;let et=i.COLOR_BUFFER_BIT;const K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(L),dt=w.length>1;if(dt)for(let j=0;j<w.length;j++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let j=0;j<w.length;j++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[j]);const Ht=n.get(w[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,B,W,0,0,B,W,et,i.NEAREST),c===!0&&(Q.length=0,D.length=0,Q.push(i.COLOR_ATTACHMENT0+j),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let j=0;j<w.length;j++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,xt.__webglColorRenderbuffer[j]);const Ht=n.get(w[j]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function lt(L){return Math.min(s.maxSamples,L.samples)}function mt(L){const w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(L){const w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Ut(L,w){const B=L.colorSpace,W=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==vi&&B!==Yn&&(ne.getTransfer(B)===le?(W!==dn||et!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Rt,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=St,this.useMultisampledRTT=mt}function Jv(i,t){function e(n,s=Yn){let r;const a=ne.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===xu)return i.RGB;if(n===dn)return i.RGBA;if(n===Mu)return i.LUMINANCE;if(n===yu)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Su)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Ir||n===Nr||n===Ur||n===Fr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===Yo||n===qo||n===$o||n===Ko||n===jo||n===Zo||n===Jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Or)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wu||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new De,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new de({vertexShader:Qv,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends as{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=new e_,m=e.getContextAttributes();let p=null,M=null;const y=[],_=[],P=new ht;let b=null;const A=new Ue;A.viewport=new ue;const E=new Ue;E.viewport=new ue;const S=[A,E],x=new Sp;let T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let st=y[tt];return st===void 0&&(st=new Ca,y[tt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(tt){let st=y[tt];return st===void 0&&(st=new Ca,y[tt]=st),st.getGripSpace()},this.getHand=function(tt){let st=y[tt];return st===void 0&&(st=new Ca,y[tt]=st),st.getHandSpace()};function N(tt){const st=_.indexOf(tt.inputSource);if(st===-1)return;const St=y[st];St!==void 0&&(St.update(tt.inputSource,tt.frame,l||a),St.dispatchEvent({type:tt.type,data:tt.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let tt=0;tt<y.length;tt++){const st=_[tt];st!==null&&(_[tt]=null,y[tt].disconnect(st))}T=null,I=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,at=null,wt=null;m.depth&&(wt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=m.stencil?Gs:Hs,at=m.stencil?Vs:gi);const Ft={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ze(f.textureWidth,f.textureHeight,{format:dn,type:Fn,depthTexture:new Uc(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ze(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(tt){for(let st=0;st<tt.removed.length;st++){const St=tt.removed[st],at=_.indexOf(St);at>=0&&(_[at]=null,y[at].disconnect(St))}for(let st=0;st<tt.added.length;st++){const St=tt.added[st];let at=_.indexOf(St);if(at===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=_.length){_.push(St),at=Ft;break}else if(_[Ft]===null){_[Ft]=St,at=Ft;break}if(at===-1)break}const wt=y[at];wt&&wt.connect(St)}}const G=new C,q=new C;function H(tt,st,St){G.setFromMatrixPosition(st.matrixWorld),q.setFromMatrixPosition(St.matrixWorld);const at=G.distanceTo(q),wt=st.projectionMatrix.elements,Ft=St.projectionMatrix.elements,Rt=wt[14]/(wt[10]-1),Z=wt[14]/(wt[10]+1),U=(wt[9]+1)/wt[5],Q=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],nt=(Ft[8]+1)/Ft[0],lt=Rt*D,mt=Rt*nt,ut=at/(-D+nt),Ut=ut*-D;if(st.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ut),tt.translateZ(ut),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),wt[10]===-1)tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Mt=Rt+ut,L=Z+ut,w=lt-Ut,B=mt+(at-Ut),W=U*Z/L*Mt,et=Q*Z/L*Mt;tt.projectionMatrix.makePerspective(w,B,W,et,Mt,L),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ot(tt,st){st===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(st.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let st=tt.near,St=tt.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(St=v.depthFar)),x.near=E.near=A.near=st,x.far=E.far=A.far=St,(T!==x.near||I!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,I=x.far),A.layers.mask=tt.layers.mask|2,E.layers.mask=tt.layers.mask|4,x.layers.mask=A.layers.mask|E.layers.mask;const at=tt.parent,wt=x.cameras;ot(x,at);for(let Ft=0;Ft<wt.length;Ft++)ot(wt[Ft],at);wt.length===2?H(x,A,E):x.projectionMatrix.copy(A.projectionMatrix),rt(tt,x,at)};function rt(tt,st,St){St===null?tt.matrix.copy(st.matrixWorld):(tt.matrix.copy(St.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(st.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ws*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let pt=null;function Lt(tt,st){if(h=st.getViewerPose(l||a),g=st,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let at=!1;St.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let Rt=0;Rt<St.length;Rt++){const Z=St[Rt];let U=null;if(d!==null)U=d.getViewport(Z);else{const D=u.getViewSubImage(f,Z);U=D.viewport,Rt===0&&(t.setRenderTargetTextures(M,D.colorTexture,D.depthStencilTexture),t.setRenderTarget(M))}let Q=S[Rt];Q===void 0&&(Q=new Ue,Q.layers.enable(Rt),Q.viewport=new ue,S[Rt]=Q),Q.matrix.fromArray(Z.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Z.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(U.x,U.y,U.width,U.height),Rt===0&&(x.matrix.copy(Q.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(Q)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Rt=u.getDepthInformation(St[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let St=0;St<y.length;St++){const at=_[St],wt=y[St];at!==null&&wt!==void 0&&wt.update(at,st,l||a)}pt&&pt(tt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Ot=new ku;Ot.setAnimationLoop(Lt),this.setAnimationLoop=function(tt){pt=tt},this.dispose=function(){}}}const oi=new fn,i_=new te;function s_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Du(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,oi.copy(_),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function l(M,y){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(M,P);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){const y=u();M.__bindingPointIndex=y;const _=i.createBuffer(),P=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const y=s[M.id],_=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,A=_.length;b<A;b++){const E=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,x=E.length;S<x;S++){const T=E[S];if(d(T,b,S,P)===!0){const I=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let V=0;V<N.length;V++){const G=N[V],q=v(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+F,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,P){const b=M.value,A=y+"_"+_;if(P[A]===void 0)return typeof b=="number"||typeof b=="boolean"?P[A]=b:P[A]=b.clone(),!0;{const E=P[A];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return P[A]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(M){const y=M.uniforms;let _=0;const P=16;for(let A=0,E=y.length;A<E;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let x=0,T=S.length;x<T;x++){const I=S[x],N=Array.isArray(I.value)?I.value:[I.value];for(let F=0,V=N.length;F<V;F++){const G=N[F],q=v(G),H=_%P,ot=H%q.boundary,rt=H+ot;_+=ot,rt!==0&&P-rt<q.storage&&(_+=P-rt),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=q.storage}}}const b=_%P;return b>0&&(_+=P-b),M.__size=_,M.__cache={},this}function v(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class a_{constructor(t={}){const{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let P=!1;this._outputColorSpace=ye;let b=0,A=0,E=null,S=-1,x=null;const T=new ue,I=new ue;let N=null;const F=new vt(0);let V=0,G=e.width,q=e.height,H=1,ot=null,rt=null;const pt=new ue(0,0,G,q),Lt=new ue(0,0,G,q);let Ot=!1;const tt=new Nc;let st=!1,St=!1;const at=new te,wt=new te,Ft=new C,Rt=new ue,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let U=!1;function Q(){return E===null?H:1}let D=n;function nt(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),D===null){const z="webgl2";if(D=nt(z,R),D===null)throw nt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let lt,mt,ut,Ut,Mt,L,w,B,W,et,K,xt,dt,j,Ht,ct,gt,Ct,Nt,_t,Wt,Bt,Qt,O;function yt(){lt=new gg(D),lt.init(),Bt=new Jv(D,lt),mt=new lg(D,lt,t,Bt),ut=new jv(D,lt),mt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ut=new xg(D),Mt=new Ov,L=new Zv(D,lt,ut,Mt,mt,Bt,Ut),w=new ug(_),B=new mg(_),W=new Tp(D),Qt=new og(D,W),et=new vg(D,W,Ut,Qt),K=new yg(D,et,W,Ut),Nt=new Mg(D,mt,L),ct=new hg(Mt),xt=new Fv(_,w,B,lt,mt,Qt,ct),dt=new s_(_,Mt),j=new zv,Ht=new Xv(lt),Ct=new ag(_,w,B,ut,K,d,c),gt=new $v(_,K,mt),O=new r_(D,Ut,mt,ut),_t=new cg(D,lt,Ut),Wt=new _g(D,lt,Ut),Ut.programs=xt.programs,_.capabilities=mt,_.extensions=lt,_.properties=Mt,_.renderLists=j,_.shadowMap=gt,_.state=ut,_.info=Ut}yt();const J=new n_(_,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(G,q,!1))},this.getSize=function(R){return R.set(G,q)},this.setSize=function(R,z,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,q=z,e.width=Math.floor(R*H),e.height=Math.floor(z*H),X===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(G*H,q*H).floor()},this.setDrawingBufferSize=function(R,z,X){G=R,q=z,H=X,e.width=Math.floor(R*X),e.height=Math.floor(z*X),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,z,X,$){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,z,X,$),ut.viewport(T.copy(pt).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,z,X,$){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,z,X,$),ut.scissor(I.copy(Lt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(R){ut.setScissorTest(Ot=R)},this.setOpaqueSort=function(R){ot=R},this.setTransparentSort=function(R){rt=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,X=!0){let $=0;if(R){let k=!1;if(E!==null){const ft=E.texture.format;k=ft===Rc||ft===Cc||ft===Ac}if(k){const ft=E.texture.type,Et=ft===Fn||ft===gi||ft===ks||ft===Vs||ft===bc||ft===Tc,Pt=Ct.getClearColor(),It=Ct.getClearAlpha(),Xt=Pt.r,Gt=Pt.g,zt=Pt.b;Et?(g[0]=Xt,g[1]=Gt,g[2]=zt,g[3]=It,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Xt,v[1]=Gt,v[2]=zt,v[3]=It,D.clearBufferiv(D.COLOR,0,v))}else $|=D.COLOR_BUFFER_BIT}z&&($|=D.DEPTH_BUFFER_BIT),X&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Ct.dispose(),j.dispose(),Ht.dispose(),Mt.dispose(),w.dispose(),B.dispose(),K.dispose(),Qt.dispose(),O.dispose(),xt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Zc),J.removeEventListener("sessionend",Jc),ti.stop()};function it(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=Ut.autoReset,z=gt.enabled,X=gt.autoUpdate,$=gt.needsUpdate,k=gt.type;yt(),Ut.autoReset=R,gt.enabled=z,gt.autoUpdate=X,gt.needsUpdate=$,gt.type=k}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){const z=R.target;z.removeEventListener("dispose",$t),pe(z)}function pe(R){Ce(R),Mt.remove(R)}function Ce(R){const z=Mt.get(R).programs;z!==void 0&&(z.forEach(function(X){xt.releaseProgram(X)}),R.isShaderMaterial&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,X,$,k,ft){z===null&&(z=Z);const Et=k.isMesh&&k.matrixWorld.determinant()<0,Pt=dd(R,z,X,$,k);ut.setMaterial($,Et);let It=X.index,Xt=1;if($.wireframe===!0){if(It=et.getWireframeAttribute(X),It===void 0)return;Xt=2}const Gt=X.drawRange,zt=X.attributes.position;let ee=Gt.start*Xt,ae=(Gt.start+Gt.count)*Xt;ft!==null&&(ee=Math.max(ee,ft.start*Xt),ae=Math.min(ae,(ft.start+ft.count)*Xt)),It!==null?(ee=Math.max(ee,0),ae=Math.min(ae,It.count)):zt!=null&&(ee=Math.max(ee,0),ae=Math.min(ae,zt.count));const xe=ae-ee;if(xe<0||xe===1/0)return;Qt.setup(k,$,Pt,X,It);let me,se=_t;if(It!==null&&(me=W.get(It),se=Wt,se.setIndex(me)),k.isMesh)$.wireframe===!0?(ut.setLineWidth($.wireframeLinewidth*Q()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(k.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),ut.setLineWidth(Vt*Q()),k.isLineSegments?se.setMode(D.LINES):k.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else k.isPoints?se.setMode(D.POINTS):k.isSprite&&se.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))se.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Vt=k._multiDrawStarts,Ee=k._multiDrawCounts,oe=k._multiDrawCount,nn=It?W.get(It).bytesPerElement:1,bi=Mt.get($).currentProgram.getUniforms();for(let Ve=0;Ve<oe;Ve++)bi.setValue(D,"_gl_DrawID",Ve),se.render(Vt[Ve]/nn,Ee[Ve])}else if(k.isInstancedMesh)se.renderInstances(ee,xe,k.count);else if(X.isInstancedBufferGeometry){const Vt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Vt);se.renderInstances(ee,xe,Ee)}else se.render(ee,xe)};function ce(R,z,X){R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=Be,R.needsUpdate=!0,Qs(R,z,X),R.side=Zn,R.needsUpdate=!0,Qs(R,z,X),R.side=Fe):Qs(R,z,X)}this.compile=function(R,z,X=null){X===null&&(X=R),p=Ht.get(X),p.init(z),y.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),R!==X&&R.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const $=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){const Pt=ft[Et];ce(Pt,X,k),$.add(Pt)}else ce(ft,X,k),$.add(ft)}),p=y.pop(),$},this.compileAsync=function(R,z,X=null){const $=this.compile(R,z,X);return new Promise(k=>{function ft(){if($.forEach(function(Et){Mt.get(Et).currentProgram.isReady()&&$.delete(Et)}),$.size===0){k(R);return}setTimeout(ft,10)}lt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let en=null;function yn(R){en&&en(R)}function Zc(){ti.stop()}function Jc(){ti.start()}const ti=new ku;ti.setAnimationLoop(yn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(R){en=R,J.setAnimationLoop(R),R===null?ti.stop():ti.start()},J.addEventListener("sessionstart",Zc),J.addEventListener("sessionend",Jc),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,z,E),p=Ht.get(R,y.length),p.init(z),y.push(p),wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),tt.setFromProjectionMatrix(wt),St=this.localClippingEnabled,st=ct.init(this.clippingPlanes,St),m=j.get(R,M.length),m.init(),M.push(m),J.enabled===!0&&J.isPresenting===!0){const ft=_.xr.getDepthSensingMesh();ft!==null&&ra(ft,z,-1/0,_.sortObjects)}ra(R,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,rt),U=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,U&&Ct.addToRenderList(m,R),this.info.render.frame++,st===!0&&ct.beginShadows();const X=p.state.shadowsArray;gt.render(X,R,z),st===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ft=z.cameras;if(k.length>0)for(let Et=0,Pt=ft.length;Et<Pt;Et++){const It=ft[Et];tl($,k,R,It)}U&&Ct.render(R);for(let Et=0,Pt=ft.length;Et<Pt;Et++){const It=ft[Et];Qc(m,R,It,It.viewport)}}else k.length>0&&tl($,k,R,z),U&&Ct.render(R),Qc(m,R,z);E!==null&&A===0&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,z),Qt.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ra(R,z,X,$){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||tt.intersectsSprite(R)){$&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);const Et=K.update(R),Pt=R.material;Pt.visible&&m.push(R,Et,Pt,X,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||tt.intersectsObject(R))){const Et=K.update(R),Pt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Rt.copy(Et.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(Pt)){const It=Et.groups;for(let Xt=0,Gt=It.length;Xt<Gt;Xt++){const zt=It[Xt],ee=Pt[zt.materialIndex];ee&&ee.visible&&m.push(R,Et,ee,X,Rt.z,zt)}}else Pt.visible&&m.push(R,Et,Pt,X,Rt.z,null)}}const ft=R.children;for(let Et=0,Pt=ft.length;Et<Pt;Et++)ra(ft[Et],z,X,$)}function Qc(R,z,X,$){const k=R.opaque,ft=R.transmissive,Et=R.transparent;p.setupLightsView(X),st===!0&&ct.setGlobalState(_.clippingPlanes,X),$&&ut.viewport(T.copy($)),k.length>0&&Js(k,z,X),ft.length>0&&Js(ft,z,X),Et.length>0&&Js(Et,z,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function tl(R,z,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ze(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?xn:Fn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ft=p.state.transmissionRenderTarget[$.id],Et=$.viewport||T;ft.setSize(Et.z*_.transmissionResolutionScale,Et.w*_.transmissionResolutionScale);const Pt=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(F),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),U&&Ct.render(X);const It=_.toneMapping;_.toneMapping=Kn;const Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),st===!0&&ct.setGlobalState(_.clippingPlanes,$),Js(R,X,$),L.updateMultisampleRenderTarget(ft),L.updateRenderTargetMipmap(ft),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let zt=0,ee=z.length;zt<ee;zt++){const ae=z[zt],xe=ae.object,me=ae.geometry,se=ae.material,Vt=ae.group;if(se.side===Fe&&xe.layers.test($.layers)){const Ee=se.side;se.side=Be,se.needsUpdate=!0,el(xe,X,$,me,se,Vt),se.side=Ee,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(L.updateMultisampleRenderTarget(ft),L.updateRenderTargetMipmap(ft))}_.setRenderTarget(Pt),_.setClearColor(F,V),Xt!==void 0&&($.viewport=Xt),_.toneMapping=It}function Js(R,z,X){const $=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ft=R.length;k<ft;k++){const Et=R[k],Pt=Et.object,It=Et.geometry,Xt=Et.group;let Gt=Et.material;Gt.allowOverride===!0&&$!==null&&(Gt=$),Pt.layers.test(X.layers)&&el(Pt,z,X,It,Gt,Xt)}}function el(R,z,X,$,k,ft){R.onBeforeRender(_,z,X,$,k,ft),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(_,z,X,$,R,ft),k.transparent===!0&&k.side===Fe&&k.forceSinglePass===!1?(k.side=Be,k.needsUpdate=!0,_.renderBufferDirect(X,z,$,k,R,ft),k.side=Zn,k.needsUpdate=!0,_.renderBufferDirect(X,z,$,k,R,ft),k.side=Fe):_.renderBufferDirect(X,z,$,k,R,ft),R.onAfterRender(_,z,X,$,k,ft)}function Qs(R,z,X){z.isScene!==!0&&(z=Z);const $=Mt.get(R),k=p.state.lights,ft=p.state.shadowsArray,Et=k.state.version,Pt=xt.getParameters(R,k.state,ft,z,X),It=xt.getProgramCacheKey(Pt);let Xt=$.programs;$.environment=R.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(R.isMeshStandardMaterial?B:w).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",$t),Xt=new Map,$.programs=Xt);let Gt=Xt.get(It);if(Gt!==void 0){if($.currentProgram===Gt&&$.lightsStateVersion===Et)return il(R,Pt),Gt}else Pt.uniforms=xt.getUniforms(R),R.onBeforeCompile(Pt,_),Gt=xt.acquireProgram(Pt,It),Xt.set(It,Gt),$.uniforms=Pt.uniforms;const zt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=ct.uniform),il(R,Pt),$.needsLights=pd(R),$.lightsStateVersion=Et,$.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=Gt,$.uniformsList=null,Gt}function nl(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function il(R,z){const X=Mt.get(R);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function dd(R,z,X,$,k){z.isScene!==!0&&(z=Z),L.resetTextureUnits();const ft=z.fog,Et=$.isMeshStandardMaterial?z.environment:null,Pt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vi,It=($.isMeshStandardMaterial?B:w).get($.envMap||Et),Xt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),zt=!!X.morphAttributes.position,ee=!!X.morphAttributes.normal,ae=!!X.morphAttributes.color;let xe=Kn;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(xe=_.toneMapping);const me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,se=me!==void 0?me.length:0,Vt=Mt.get($),Ee=p.state.lights;if(st===!0&&(St===!0||R!==x)){const Le=R===x&&$.id===S;ct.setState($,R,Le)}let oe=!1;$.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ee.state.version||Vt.outputColorSpace!==Pt||k.isBatchedMesh&&Vt.batching===!1||!k.isBatchedMesh&&Vt.batching===!0||k.isBatchedMesh&&Vt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Vt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Vt.instancing===!1||!k.isInstancedMesh&&Vt.instancing===!0||k.isSkinnedMesh&&Vt.skinning===!1||!k.isSkinnedMesh&&Vt.skinning===!0||k.isInstancedMesh&&Vt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Vt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Vt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Vt.instancingMorph===!1&&k.morphTexture!==null||Vt.envMap!==It||$.fog===!0&&Vt.fog!==ft||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ct.numPlanes||Vt.numIntersection!==ct.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==Gt||Vt.morphTargets!==zt||Vt.morphNormals!==ee||Vt.morphColors!==ae||Vt.toneMapping!==xe||Vt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Vt.__version=$.version);let nn=Vt.currentProgram;oe===!0&&(nn=Qs($,z,k));let bi=!1,Ve=!1,ps=!1;const fe=nn.getUniforms(),Ye=Vt.uniforms;if(ut.useProgram(nn.program)&&(bi=!0,Ve=!0,ps=!0),$.id!==S&&(S=$.id,Ve=!0),bi||x!==R){ut.buffers.depth.getReversed()?(at.copy(R.projectionMatrix),bf(at),Tf(at),fe.setValue(D,"projectionMatrix",at)):fe.setValue(D,"projectionMatrix",R.projectionMatrix),fe.setValue(D,"viewMatrix",R.matrixWorldInverse);const ze=fe.map.cameraPosition;ze!==void 0&&ze.setValue(D,Ft.setFromMatrixPosition(R.matrixWorld)),mt.logarithmicDepthBuffer&&fe.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&fe.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),x!==R&&(x=R,Ve=!0,ps=!0)}if(k.isSkinnedMesh){fe.setOptional(D,k,"bindMatrix"),fe.setOptional(D,k,"bindMatrixInverse");const Le=k.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),fe.setValue(D,"boneTexture",Le.boneTexture,L))}k.isBatchedMesh&&(fe.setOptional(D,k,"batchingTexture"),fe.setValue(D,"batchingTexture",k._matricesTexture,L),fe.setOptional(D,k,"batchingIdTexture"),fe.setValue(D,"batchingIdTexture",k._indirectTexture,L),fe.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&fe.setValue(D,"batchingColorTexture",k._colorsTexture,L));const qe=X.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Nt.update(k,X,nn),(Ve||Vt.receiveShadow!==k.receiveShadow)&&(Vt.receiveShadow=k.receiveShadow,fe.setValue(D,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ye.envMap.value=It,Ye.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(Ye.envMapIntensity.value=z.environmentIntensity),Ve&&(fe.setValue(D,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&fd(Ye,ps),ft&&$.fog===!0&&dt.refreshFogUniforms(Ye,ft),dt.refreshMaterialUniforms(Ye,$,H,q,p.state.transmissionRenderTarget[R.id]),zr.upload(D,nl(Vt),Ye,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(zr.upload(D,nl(Vt),Ye,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&fe.setValue(D,"center",k.center),fe.setValue(D,"modelViewMatrix",k.modelViewMatrix),fe.setValue(D,"normalMatrix",k.normalMatrix),fe.setValue(D,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Le=$.uniformsGroups;for(let ze=0,aa=Le.length;ze<aa;ze++){const ei=Le[ze];O.update(ei,nn),O.bind(ei,nn)}}return nn}function fd(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function pd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,z,X){const $=Mt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Mt.get(R.texture).__webglTexture=z,Mt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){const X=Mt.get(R);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const md=D.createFramebuffer();this.setRenderTarget=function(R,z=0,X=0){E=R,b=z,A=X;let $=!0,k=null,ft=!1,Et=!1;if(R){const It=Mt.get(R);if(It.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(It.__hasExternalTextures)L.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const zt=R.depthTexture;if(It.__boundDepthTexture!==zt){if(zt!==null&&Mt.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Et=!0);const Gt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?k=Gt[z][X]:k=Gt[z],ft=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?k=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[X]:k=Gt,T.copy(R.viewport),I.copy(R.scissor),N=R.scissorTest}else T.copy(pt).multiplyScalar(H).floor(),I.copy(Lt).multiplyScalar(H).floor(),N=Ot;if(X!==0&&(k=md),ut.bindFramebuffer(D.FRAMEBUFFER,k)&&$&&ut.drawBuffers(R,k),ut.viewport(T),ut.scissor(I),ut.setScissorTest(N),ft){const It=Mt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,X)}else if(Et){const It=Mt.get(R.texture),Xt=z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,X,Xt)}else if(R!==null&&X!==0){const It=Mt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(R,z,X,$,k,ft,Et){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){ut.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const It=R.texture,Xt=It.format,Gt=It.type;if(!mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-$&&X>=0&&X<=R.height-k&&D.readPixels(z,X,$,k,Bt.convert(Xt),Bt.convert(Gt),ft)}finally{const It=E!==null?Mt.get(E).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,z,X,$,k,ft,Et){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt)if(z>=0&&z<=R.width-$&&X>=0&&X<=R.height-k){ut.bindFramebuffer(D.FRAMEBUFFER,Pt);const It=R.texture,Xt=It.format,Gt=It.type;if(!mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,ft.byteLength,D.STREAM_READ),D.readPixels(z,X,$,k,Bt.convert(Xt),Bt.convert(Gt),0);const ee=E!==null?Mt.get(E).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,ee);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wf(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ft),D.deleteBuffer(zt),D.deleteSync(ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,X=0){const $=Math.pow(2,-X),k=Math.floor(R.image.width*$),ft=Math.floor(R.image.height*$),Et=z!==null?z.x:0,Pt=z!==null?z.y:0;L.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Et,Pt,k,ft),ut.unbindTexture()};const gd=D.createFramebuffer(),vd=D.createFramebuffer();this.copyTextureToTexture=function(R,z,X=null,$=null,k=0,ft=null){ft===null&&(k!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=k,k=0):ft=0);let Et,Pt,It,Xt,Gt,zt,ee,ae,xe;const me=R.isCompressedTexture?R.mipmaps[ft]:R.image;if(X!==null)Et=X.max.x-X.min.x,Pt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Xt=X.min.x,Gt=X.min.y,zt=X.isBox3?X.min.z:0;else{const qe=Math.pow(2,-k);Et=Math.floor(me.width*qe),Pt=Math.floor(me.height*qe),R.isDataArrayTexture?It=me.depth:R.isData3DTexture?It=Math.floor(me.depth*qe):It=1,Xt=0,Gt=0,zt=0}$!==null?(ee=$.x,ae=$.y,xe=$.z):(ee=0,ae=0,xe=0);const se=Bt.convert(z.format),Vt=Bt.convert(z.type);let Ee;z.isData3DTexture?(L.setTexture3D(z,0),Ee=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(L.setTexture2DArray(z,0),Ee=D.TEXTURE_2D_ARRAY):(L.setTexture2D(z,0),Ee=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const oe=D.getParameter(D.UNPACK_ROW_LENGTH),nn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bi=D.getParameter(D.UNPACK_SKIP_PIXELS),Ve=D.getParameter(D.UNPACK_SKIP_ROWS),ps=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const fe=R.isDataArrayTexture||R.isData3DTexture,Ye=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){const qe=Mt.get(R),Le=Mt.get(z),ze=Mt.get(qe.__renderTarget),aa=Mt.get(Le.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,ze.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,aa.__webglFramebuffer);for(let ei=0;ei<It;ei++)fe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,k,zt+ei),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(z).__webglTexture,ft,xe+ei)),D.blitFramebuffer(Xt,Gt,Et,Pt,ee,ae,Et,Pt,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||Mt.has(R)){const qe=Mt.get(R),Le=Mt.get(z);ut.bindFramebuffer(D.READ_FRAMEBUFFER,gd),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,vd);for(let ze=0;ze<It;ze++)fe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,k,zt+ze):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,k),Ye?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.__webglTexture,ft,xe+ze):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Le.__webglTexture,ft),k!==0?D.blitFramebuffer(Xt,Gt,Et,Pt,ee,ae,Et,Pt,D.COLOR_BUFFER_BIT,D.NEAREST):Ye?D.copyTexSubImage3D(Ee,ft,ee,ae,xe+ze,Xt,Gt,Et,Pt):D.copyTexSubImage2D(Ee,ft,ee,ae,Xt,Gt,Et,Pt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ye?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ee,ft,ee,ae,xe,Et,Pt,It,se,Vt,me.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,ft,ee,ae,xe,Et,Pt,It,se,me.data):D.texSubImage3D(Ee,ft,ee,ae,xe,Et,Pt,It,se,Vt,me):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ft,ee,ae,Et,Pt,se,Vt,me.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ft,ee,ae,me.width,me.height,se,me.data):D.texSubImage2D(D.TEXTURE_2D,ft,ee,ae,Et,Pt,se,Vt,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,oe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ps),ft===0&&z.generateMipmaps&&D.generateMipmap(Ee),ut.unbindTexture()},this.copyTextureToTexture3D=function(R,z,X=null,$=null,k=0){return Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,X,$,k)},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),ut.unbindTexture()},this.resetState=function(){b=0,A=0,E=null,ut.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const o_=new Vc(-1,1,1,-1,0,1);class c_ extends re{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const l_=new c_;class Gc{constructor(t){this._mesh=new Yt(l_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,o_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wc extends us{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xs.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Gc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fh extends us{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class h_ extends us{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class u_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wc(kr),this.copyPass.material.blending=In,this.clock=new zu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fh!==void 0&&(a instanceof fh?n=!0:a instanceof h_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Cr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class d_ extends us{constructor(){super(),this.uniforms=Xs.clone(Cr.uniforms),this.material=new mp({name:Cr.name,uniforms:this.uniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader}),this._fsQuad=new Gc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===du?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===uu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const qn=2.55,Fs=16.8,di=-.44,Os=1.46,ln=(i,t,e)=>Math.min(e,Math.max(t,i));function ke(i,t,e){const n=ln((e-i)/(t-i),0,1);return n*n*(3-2*n)}function f_(i,t,e,n){const s=ln(i,qn,Fs),r=ln(t,di,Os),a=ke(0,di,r),o=ke(.12,Os,r),c=ke(6.1,qn,s),l=a*c,h=e+a*.45+o*(2.55-e)-l*(e+.24),u=s+c*ke(.22,1.15,r)*1.35,f=r<0?e+(.21+c*.14-e)*Math.sin(-r*Math.PI/(-2*di)):h+u*Math.sin(r),d=r<0?Math.sqrt(Math.max(0,u**2-(h-f)**2)):u*Math.cos(r),g=ln(11.4/s,.68,3.8)**.145,v=Math.atan(Math.tan(n*Math.PI/360)*g)*360/Math.PI;return{y:f,forward:d,lookY:h,fov:v,macro:c,gift:l,high:o}}function p_(i,t,e){const n=1.34+.55*ke(.28,.83,t)-1.56*ke(.72,4.9,t),s=n+(2.12-n)*ke(.6,1.44,e);return Math.max(.6,i-s*ke(8.5,3.5,i))}function m_(i,t){return ln(i*Math.exp(t*.0016),qn,Fs)}const g_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rs extends us{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Ze(r,a,{type:xn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Ze(r,a,{type:xn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=g_;this.highPassUniforms=Xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xs.clone(kr.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader,blending:Oe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new vt,this._oldClearAlpha=1,this._basic=new _i,this._fsQuad=new Gc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}rs.BlurDirectionX=new ht(1,0);rs.BlurDirectionY=new ht(0,1);const cn=i=>440*2**((i-69)/12),Bs=(i,t,e)=>Math.max(t,Math.min(e,i)),Ke=()=>typeof document<"u"&&document.visibilityState==="hidden",Xu=.72,v_=[[1,1,1],[2,.31,.48],[3.008,.2,.26],[4.02,.115,.15],[5.41,.132,.115]],Ha=[74,76,78,81,83,85,86,88,90,93,98],ph=[55,57,59,62,64,66,69,71,73,74,76,78,81,83,85],Rr=[[74,81],[76,83],[78,86],[81,85],[83,90],[74,85]],uc=.875,Yu=[{harp:[50,57,64],melody:[[.13,78,.048,2.1],[1.54,81,.037,1.5],[2.1,83,.043,1.8]]},{harp:[49,57,64],melody:[[.08,81,.046,2.3],[2.03,76,.032,1.6]]},{harp:[47,54,62],melody:[[.16,74,.042,1.9],[1.04,78,.046,1.8],[2.22,81,.035,1.5]]},{harp:[45,52],melody:[[.09,76,.039,2.4]]},{harp:[43,50,59],melody:[[.18,83,.045,2.1],[1.53,86,.046,1.6],[2.14,81,.034,1.6]]},{harp:[42,50,57],melody:[[.12,78,.044,2.2],[1.97,74,.033,1.7]]},{harp:[45,52,55],melody:[[.06,71,.036,1.6],[1.09,76,.042,1.8],[2.18,73,.031,1.6]]},{harp:[50,57],melody:[[.17,74,.042,2.15]]}];function __(i){const t=i.sampleRate,e=Math.round(2.4*t),n=i.createBuffer(2,e,t),s=Math.max(2,Math.round(t/5400)),r=.001**(s/e),a=[.31,-.24,.19,.14,-.11];let o=1729;for(let c=0;c<2;c++){const l=n.getChannelData(c);(c?[.014,.023,.041,.053,.077]:[.011,.027,.035,.058,.072]).forEach((f,d)=>{l[Math.round(f*t)]=a[d]});let u=1;for(let f=Math.round(.027*t);f<l.length-s-4;f+=s){o=Math.imul(o,1664525)+1013904223>>>0;const d=f+Math.floor(o/4294967296*s),g=(o&65536?.042:-.042)*u,v=.33-.21*u,m=g*v*v,p=g*v-m;l[d]+=m,l[d+1]+=p,l[d+2]+=g*(1-2*v),l[d+3]+=p,l[d+4]+=m,u*=r}}return n}function mh(i,t){const e=i.createGain();return e.connect(t),{input:e,voices:new Set}}function x_(i){const t=i.createGain(),e=i.createConvolver();e.normalize=!1,e.buffer=__(i);const n=i.createGain();n.gain.value=.3;const s=i.createDynamicsCompressor();s.threshold.value=-16,s.knee.value=12,s.ratio.value=12,s.attack.value=.003,s.release.value=.24,t.connect(s),t.connect(e),e.connect(n),n.connect(s);const r=i.createWaveShaper(),a=new Float32Array(4097);for(let v=0;v<a.length;v++){const m=2*v/(a.length-1)-1,p=Math.max(0,Math.abs(m)-.65);a[v]=p===0?m:Math.sign(m)*(.65+.3*Math.tanh(p/.3))}r.curve=a;const o=i.createGain();o.gain.value=Xu,s.connect(r),r.connect(o),o.connect(i.destination);const c=i.createBuffer(1,Math.round(i.sampleRate*.012),i.sampleRate),l=c.getChannelData(0);let h=271828;for(let v=0;v<l.length;v++){h=Math.imul(h,1664525)+1013904223>>>0;const m=v/l.length;l[v]=(h/2147483648-1)*Math.min(1,12*m)*(1-m)**2}const u=new Float32Array(24);for(let v=1;v<u.length;v++)u[v]=Math.sin(v*Math.PI/6)/v**1.32;const f=i.createPeriodicWave(u,new Float32Array(u.length)),d=Float32Array.of(0,1,.56,.28,.19,.09,.075,.061,.055,.03,.018),g=i.createPeriodicWave(new Float32Array(d.length),d);return{ctx:i,master:o,felt:c,string:f,cello:g,fx:mh(i,t),music:mh(i,t)}}function qu(i,t,e,n){if(!i.createStereoPanner)return t.input;const s=i.createStereoPanner(),r=.65*Bs(e/840,.08,1),a=n??Math.sin(e*.014)*r;return s.pan.value=Number.isFinite(a)?Bs(a,-r,r):0,s.connect(t.input),s}function dc(i,t,e,n){i.voices.add(t),t.onended=()=>i.voices.delete(t),t.start(e),t.stop(e+n+.008)}function Ga(i,t){for(const e of i.voices)e.stop(t+.09);i.voices.clear()}function $u(i,t,e,n,s,r){const a=i.createGain();return a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+s),a.gain.exponentialRampToValueAtTime(n*.42,e+r*.18),a.gain.exponentialRampToValueAtTime(n*.001,e+r),a.gain.linearRampToValueAtTime(0,e+r+.006),a.connect(t),a}function Ps(i,t,e,n,s,r,a){const{ctx:o,felt:c}=i,l=qu(o,t,e,a),h=o.createBiquadFilter();h.type="peaking",h.frequency.value=e,h.Q.value=12,h.gain.value=2.6/(1+e/1e3),h.connect(l);const u=o.createBufferSource();u.buffer=c;const f=o.createBiquadFilter();f.type="bandpass",f.frequency.value=Math.sqrt(1800*4200),f.Q.value=f.frequency.value/2400;const d=o.createGain();d.gain.value=.92*n,u.connect(f),f.connect(d),d.connect(h),dc(t,u,r,c.duration);for(const[g,v,m]of v_){if(e*g>=o.sampleRate*.48)break;const p=o.createOscillator();p.frequency.value=e*g;const M=Math.max(.04,s*m);p.connect($u(o,h,r,n*v,.0045/Math.sqrt(g),M)),dc(t,p,r,M)}}function fc(i,t,e,n,s,r,a){const{ctx:o,string:c}=i,l=cn(e),h=qu(o,t,l,a),u=o.createBiquadFilter();u.type="lowpass",u.Q.value=.65,u.frequency.setValueAtTime(l*1.2,r),u.frequency.exponentialRampToValueAtTime(Math.min(6200,l*9),r+.006),u.frequency.exponentialRampToValueAtTime(260+l*1.45,r+.33),u.connect($u(o,h,r,n*.55,.006,s));for(const f of[-2.5,2.5]){const d=o.createOscillator();d.setPeriodicWave(c),d.frequency.value=l,d.detune.value=f,d.connect(u),dc(t,d,r,s)}}function M_(i,t){const{ctx:e,fx:n}=i,s=e.createGain();s.gain.value=0,s.connect(n.input);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=250,r.Q.value=.6,r.connect(s);const a=[];for(const[o,c]of[[50,1],[57,.73],[66,.48]]){const l=e.createGain();l.gain.value=c*.5,l.connect(r);for(const h of[-3,3]){const u=e.createOscillator();h<0&&u.setPeriodicWave(i.cello),u.frequency.value=cn(o),u.detune.value=h,u.connect(l),u.start(t),a.push(u)}}return{gain:s,filter:r,voices:a}}function y_(i,t,e){const{music:n}=i,{harp:s,melody:r}=Yu[t];s.forEach((a,o)=>fc(i,n,a,[.053,.034,.026][o],2.75-o*.36,e+[0,.91,2.04][o]*uc,-.19));for(const[a,o,c,l]of r)Ps(i,n,cn(o),c,l,e+a*uc,.2*Math.sin(t+a+.6))}class S_{constructor(){Y(this,"graph",null);Y(this,"pad",null);Y(this,"muted",!1);Y(this,"lastChargeStep",-1);Y(this,"ambientTimer",null);Y(this,"ambientActive",!1);Y(this,"sleepTimer",null);Y(this,"syncPlayback",()=>{const t=this.graph;if(!t)return;const{ctx:e,master:n}=t,s=e.currentTime;if(this.sleepTimer!==null&&(window.clearTimeout(this.sleepTimer),this.sleepTimer=null),!this.muted&&!Ke()){n.gain.setTargetAtTime(Xu,s,.025),this.unlock();return}n.gain.setTargetAtTime(0,s,.012),this.stopChargeSwell(),this.pauseCarol(),Ga(t.fx,s),Ke()&&(this.sleepTimer=window.setTimeout(()=>{this.sleepTimer=null,!(this.graph!==t||!Ke()||e.state!=="running")&&e.suspend().then(()=>{this.graph===t&&!Ke()&&this.unlock()}).catch(()=>{})},120))});Y(this,"lastChime",-1);Y(this,"lastChimeAt",-1)}unlock(){if(this.muted||Ke()||typeof window>"u")return;if(!this.graph){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;let n;try{n=new e,this.graph=x_(n)}catch{n?.close().catch(()=>{});return}typeof document<"u"&&document.addEventListener("visibilitychange",this.syncPlayback)}const{ctx:t}=this.graph;t.state==="running"?this.scheduleCarol():t.state!=="closed"&&t.resume().then(()=>this.scheduleCarol()).catch(()=>{})}setMuted(t){this.muted!==t&&(this.muted=t,this.syncPlayback())}isMuted(){return this.muted}playCelestaNote(t,e=.14,n=1.9,s=0,r){const a=this.graph;!a||this.muted||Ke()||[t,e,n,s].every(Number.isFinite)&&(t<20||t>=a.ctx.sampleRate*.48||e<=0||n<=0||Ps(a,a.fx,t,Bs(e,1e-4,1),Bs(n,.08,15),a.ctx.currentTime+Math.max(0,s),r))}updateChargeSwell(t){if(this.muted||Ke())return;if(!Number.isFinite(t)||t<=0){this.stopChargeSwell();return}if(this.unlock(),!this.graph)return;const e=this.graph.ctx.currentTime,n=Math.min(1,t),s=this.pad??(this.pad=M_(this.graph,e));s.gain.gain.setTargetAtTime(.012+n*.09,e,.085),s.filter.frequency.setTargetAtTime(250+n*n*2400,e,.09);const r=Math.min(Ha.length-1,Math.floor(n*Ha.length));n>.04&&r>this.lastChargeStep&&(this.lastChargeStep=r,this.playCelestaNote(cn(Ha[r]),.048+n*.022,1.22,0,.65*Math.sin(r*1.35-1)))}stopChargeSwell(){if(this.lastChargeStep=-1,!this.graph||!this.pad)return;const t=this.graph.ctx.currentTime,e=this.muted||Ke()?.012:.075;this.pad.gain.gain.setTargetAtTime(0,t,e);for(const n of this.pad.voices)n.stop(t+8*e);this.pad=null}playIgnitionFinale(){this.unlock();const t=this.graph;if(!t||this.muted||Ke())return;this.stopChargeSwell();const e=t.ctx.currentTime,{fx:n}=t;ph.forEach((r,a)=>{const o=a/(ph.length-1),c=e+1.36*o*(1.28-.28*o),l=Math.sin(4.5*Math.PI*o-.9)*.65;(a<9||a%2===0)&&fc(t,n,r,.097-.045*o,2.15,c,l),a>=4&&Ps(t,n,cn(r),.048+.026*o,1.95,c+.009,l)});const s=e+1.45;[50,57,66].forEach((r,a)=>fc(t,n,r,.132-a*.018,4.7,s+a*.009,-.16)),[73,76,81,86].forEach((r,a)=>Ps(t,n,cn(r),[.055,.062,.053,.081][a],4.1,s+a*.013,[-.32,.35,-.48,.08][a])),[93,88,90,98].forEach((r,a)=>Ps(t,n,cn(r),.037-a*.006,2.8,s+[.36,.64,1.05,1.64][a],a%2?.61:-.61))}playWindChime(t){if(!this.graph||this.muted||Ke()||!Number.isFinite(t))return;const e=Math.round(Bs(t,0,1)*5),n=this.graph.ctx.currentTime;if(e===this.lastChime||n-this.lastChimeAt<.24)return;this.lastChimeAt=n,this.lastChime=e;const s=(e/5-.5)*1.1,r=[74,76,78,81,83,86][e];this.playCelestaNote(cn(r),.032,1.65,0,s),this.playCelestaNote(cn(r+7),.014,1.2,.072,-s)}playOrnamentChime(t){if(!Number.isFinite(t))return;this.unlock();const e=(Math.trunc(t)%Rr.length+Rr.length)%Rr.length,[n,s]=Rr[e],r=(e%2?1:-1)*(.3+e*.065);this.playCelestaNote(cn(n),.098,2.05,0,r),this.playCelestaNote(cn(s),.057,2.45,.085+.012*e,-r)}startAmbientCarol(){this.ambientActive=!0,this.scheduleCarol()}scheduleCarol(){const t=this.graph;if(!this.ambientActive||this.ambientTimer!==null||this.muted||Ke()||!t||t.ctx.state!=="running")return;const{ctx:e,music:n}=t;let s=0,r=e.currentTime+2.8;const a=()=>{if(this.graph!==t||!this.ambientActive||this.muted||Ke()||e.state!=="running"){this.ambientTimer=null;return}r=Math.max(r,e.currentTime+.012),s===0&&n.input.gain.setTargetAtTime(1,e.currentTime,.025),y_(t,s,r),s=(s+1)%Yu.length,r+=3*uc,this.ambientTimer=window.setTimeout(a,(r-e.currentTime-.16)*1e3)};this.ambientTimer=window.setTimeout(a,(r-e.currentTime-.16)*1e3)}pauseCarol(){if(this.ambientTimer!==null&&window.clearTimeout(this.ambientTimer),this.ambientTimer=null,!this.graph)return;const{music:t,ctx:e}=this.graph;t.input.gain.setTargetAtTime(0,e.currentTime,.012),Ga(t,e.currentTime)}stopAmbientCarol(){this.ambientActive=!1,this.pauseCarol()}createRecordingAudioTracks(){if(this.setMuted(!1),this.unlock(),!this.graph||typeof this.graph.ctx.createMediaStreamDestination!="function")return[];try{const t=this.graph.ctx.createMediaStreamDestination();return this.graph.master.connect(t),t.stream.getAudioTracks()}catch{return[]}}dispose(){this.stopAmbientCarol(),this.stopChargeSwell(),this.sleepTimer!==null&&window.clearTimeout(this.sleepTimer),this.sleepTimer=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.syncPlayback);const t=this.graph;this.graph=null,t&&(Ga(t.fx,t.ctx.currentTime),t.ctx.close().catch(()=>{}))}}const gh={connected:!1,calibrated:!1,wearing:!1,yaw:0,pitch:0,roll:0,yawDeg:0,pitchDeg:0,rollDeg:0,q:[0,0,0,1],hz:0,modeEvent:0,transport:"idle"};class w_{constructor(t){Y(this,"state",{...gh});Y(this,"active",!1);Y(this,"ws",null);Y(this,"es",null);Y(this,"pollTimer",null);Y(this,"retryTimer",null);Y(this,"onStatus");Y(this,"onModeButton");Y(this,"lastModeEvent",-1);Y(this,"lastStatusEmit",0);this.onStatus=t?.onStatus,this.onModeButton=t?.onModeButton}start(){this.active||(this.active=!0,this.connectWS())}stop(){this.active=!1,this.clearTimers(),this.ws?.close(),this.ws=null,this.es?.close(),this.es=null,this.state={...gh},this.emitStatus(!0)}recenter(){this.ws&&this.ws.readyState===WebSocket.OPEN?this.ws.send("recenter"):fetch("http://127.0.0.1:8765/recenter",{method:"POST"}).catch(()=>{})}clearTimers(){this.pollTimer!==null&&(clearInterval(this.pollTimer),this.pollTimer=null),this.retryTimer!==null&&(clearTimeout(this.retryTimer),this.retryTimer=null)}applyPacket(t,e){const n=Number(t.modeEvent??0);this.lastModeEvent>=0&&n>this.lastModeEvent&&this.onModeButton?.(),this.lastModeEvent=n;const s=Array.isArray(t.q)&&t.q.length===4?t.q:[0,0,0,1];this.state={connected:!!t.connected,calibrated:!!t.calibrated,wearing:!!t.wearing,yaw:Number(t.yaw??0),pitch:Number(t.pitch??0),roll:Number(t.roll??0),yawDeg:Number(t.yawDeg??0),pitchDeg:Number(t.pitchDeg??0),rollDeg:Number(t.rollDeg??0),q:[Number(s[0]),Number(s[1]),Number(s[2]),Number(s[3])],hz:Number(t.hz??0),modeEvent:n,transport:e},this.emitStatus(!1)}emitStatus(t){const e=performance.now();!t&&e-this.lastStatusEmit<250||(this.lastStatusEmit=e,this.onStatus?.({...this.state}))}connectWS(){if(this.active)try{const t=new WebSocket("ws://127.0.0.1:8765/ws");this.ws=t,t.onmessage=e=>{try{const n=JSON.parse(String(e.data));this.applyPacket(n,"ws")}catch{}},t.onerror=()=>{},t.onclose=()=>{this.ws=null,this.active&&(this.state.connected=!1,this.state.transport="idle",this.emitStatus(!0),this.startSSEFallback())}}catch{this.startSSEFallback()}}startSSEFallback(){if(!(!this.active||this.es))try{const t=new EventSource("http://127.0.0.1:8765/imu/stream");this.es=t,t.onmessage=e=>{try{const n=JSON.parse(e.data);this.applyPacket(n,"sse")}catch{}},t.onerror=()=>{t.close(),this.es=null,this.active&&(this.retryTimer=window.setTimeout(()=>{this.probeOnce().finally(()=>{this.active&&this.connectWS()})},2500))}}catch{this.retryTimer=window.setTimeout(()=>this.connectWS(),3e3)}}async probeOnce(){try{const t=await fetch("http://127.0.0.1:8765/imu",{cache:"no-store"});if(!t.ok)return;const e=await t.json();this.applyPacket(e,"poll")}catch{}}}function $n(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}const ji=15,fi=160,vh=(()=>{const i=new Float64Array(fi+1);let t=0;i[0]=0;const e=r=>{const a=.42+.16*$n(0,2.2,r)*(1-.35*$n(11.5,15,r)),o=1.65*Math.exp(-.5*Math.pow((r-7.45)/1.05,2)),c=1-.62*$n(13,15,r);return(a+o)*c},n=ji/fi;let s=e(0);for(let r=1;r<=fi;r+=1){const a=e(r*n);t+=.5*(s+a)*n,i[r]=t,s=a}for(let r=1;r<=fi;r+=1)i[r]/=t;return i})();function b_(i){const e=Math.max(0,Math.min(ji,i))/ji*fi,n=Math.min(fi-1,Math.floor(e)),s=e-n,r=vh[n],a=vh[n+1],o=ji/fi;return{s:r+(a-r)*s,dsdt:(a-r)/o}}function Ts(i,t,e){const n=i.length;if(t<=i[0].s)return{val:e(i[0]),dValDs:0};if(t>=i[n-1].s)return{val:e(i[n-1]),dValDs:0};const s=new Array(n).fill(0);for(let E=0;E<n;E+=1)if(E===0)s[E]=(e(i[1])-e(i[0]))/(i[1].s-i[0].s)*.65;else if(E===n-1)s[E]=0;else{const S=(e(i[E])-e(i[E-1]))/(i[E].s-i[E-1].s),x=(e(i[E+1])-e(i[E]))/(i[E+1].s-i[E].s),T=i[E+1].s-i[E].s,I=i[E].s-i[E-1].s;s[E]=(T*S+I*x)/(T+I)}let r=0;for(let E=0;E<n-1;E+=1)if(t>=i[E].s&&t<=i[E+1].s){r=E;break}const a=i[r],o=i[r+1],c=o.s-a.s,l=(t-a.s)/c,h=l*l,u=h*l,f=e(a),d=e(o),g=s[r]*c,v=s[r+1]*c,m=2*u-3*h+1,p=u-2*h+l,M=-2*u+3*h,y=u-h,_=6*h-6*l,P=3*h-4*l+1,b=-6*h+6*l,A=3*h-2*l;return{val:m*f+p*g+M*d+y*v,dValDs:(_*f+P*g+b*d+A*v)/c}}function T_(i,t,e){const n=Math.max(0,Math.min(ji,i)),s=t==="9:16",r=s?1.24:1,a=e?.camRadius??(s?14.2:11.4),o=e?.camY??(s?2.7:2.66),c=e?.lookY??(s?2.02:2.06),l=e?.fov??(s?44:40),h=[{s:0,angle:-.42,radius:3.15*r,camY:1.48,lookY:1.76,fov:36},{s:.16,angle:.28,radius:2.95*r,camY:2.52,lookY:2.48,fov:34},{s:.36,angle:1.58,radius:4.45*r,camY:2.05,lookY:2.28,fov:35},{s:.78,angle:4.95,radius:Math.min(a*.86,8.8*r),camY:2.58,lookY:2.22,fov:45},{s:1,angle:Math.PI*2,radius:a,camY:o,lookY:c,fov:l}],{s:u,dsdt:f}=b_(n),d=Ts(h,u,T=>T.angle),g=Ts(h,u,T=>T.radius),v=Ts(h,u,T=>T.camY),m=Ts(h,u,T=>T.lookY),p=Ts(h,u,T=>T.fov),M=d.dValDs*f,y=$n(0,1.2,n)*(1-$n(12.8,14.9,n)),_=Math.max(-.068,Math.min(.068,-.042*g.val*M*y));let P="closeup",b="暗夜初雪 · 静候微光",A=0,E=-1,S=0,x=!1;if(n<3)P="closeup",b="暗夜初雪 · 静候微光";else if(n<7){P="charge",b="汇聚星尘 · 掌心蓄光";const T=(n-3)/4;A=$n(0,.98,T)}else if(n<11){P="ignite",b="螺旋点亮 · 圣诞奇迹";const T=(n-7)/4;A=Math.max(0,1-$n(0,.46,T)),E=Math.min(1.32,T*1.48),S=$n(.24,.82,T)}else{P="hero",b="愿你所愿 · 皆成星光";const T=(n-11)/4;S=1,E=-1,x=T>.14}return{active:!0,elapsed:n,duration:ji,phase:P,camAngle:d.val,camRadius:g.val,camY:v.val,lookY:m.val,fov:p.val,bankRoll:_,charge:A,waveProgress:E,lit:S,showWishCard:x,caption:b}}function E_(i=18){const t=new Wc({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uLens:{value:new ue},uTexel:{value:new ht},uStereo:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tDiffuse, tDepth;
      uniform vec4 uLens;
      uniform vec2 uTexel;
      uniform float uStereo;

      float circleOfConfusion(vec2 p) {
        float z = texture2D(tDepth, p).r;
        float invDepth = mix(1.0 / uLens.x, 1.0 / uLens.y, z);
        return clamp((1.0 - uLens.z * invDepth) * uLens.w, -14., 14.);
      }

      void main() {
        vec3 center = texture2D(tDiffuse, vUv).rgb;
        float coc = circleOfConfusion(vUv);
        float radius = abs(coc);
        if (radius < 0.48) {
          gl_FragColor = vec4(center, 1.);
          return;
        }
        vec2 edges = vec2(0., 1.);
        if (uStereo > 0.5) edges = vec2(0., 0.5) + step(0.5, vUv.x) * 0.5;
        vec3 sum = center;
        float count = 1.;
        float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
        float angle = grain * 6.283185;
        vec2 dir = vec2(cos(angle), sin(angle));
        const mat2 turn = mat2(-0.737369, 0.675490, -0.675490, -0.737369);
        for (int i = 0; i < ${i}; i++) {
          dir = turn * dir;
          vec2 uv = vUv + uTexel * dir * radius * sqrt((float(i) + grain) / ${i}.0);
          uv.x = clamp(uv.x, edges.x + uTexel.x, edges.y - uTexel.x);
          float other = circleOfConfusion(uv);
          // Prevent silhouettes in focus bleeding into the background.
          float w = smoothstep(-0.6, 0.6, sign(coc) * other);
          vec3 rgb = texture2D(tDiffuse, uv).rgb;
          w *= 1. + 0.38 * min(dot(rgb, vec3(0.25, 0.65, 0.10)), 2.0);
          sum += w * rgb;
          count += w;
        }
        gl_FragColor = vec4(mix(center, sum / count, smoothstep(0.48, 1.5, radius)), 1.);
      }
    `});return t.material.depthTest=t.material.depthWrite=!1,t}function A_(i){const t=new lc(i);t.compileEquirectangularShader();const e=new Nu;e.background=new vt("#090d1a");const n=new yi(1,1),s=(c,l,h,u,f)=>{const d=new vt(c).multiplyScalar(l),g=new _i({color:d,side:Fe}),v=new Yt(n,g);v.position.set(h[0],h[1],h[2]),v.scale.set(f[0],f[1],1),v.lookAt(u[0],u[1],u[2]),e.add(v)};s("#ff9a42",5.2,[6.5,1.4,5],[0,2,0],[4.2,2.2]),s("#ffd58a",6.4,[6.2,1,4.7],[0,2,0],[2.2,1.1]),s("#9dc3ff",2.8,[-7,4.5,4.5],[0,2,0],[3.6,5.8]),s("#d7e7ff",3.4,[-6.8,5.2,-3.5],[0,2,0],[3,4.5]),s("#6c9be0",2.1,[.5,5.5,-8.5],[0,2,0],[7.5,4]),s("#ffe3a3",4.6,[0,8.2,2.2],[0,1.5,0],[3.8,3.8]),s("#ffbe6a",3.6,[3.2,6.8,-3.8],[0,1.5,0],[2.6,2.6]),s("#d93b55",2,[5.5,2.8,-4.5],[0,2,0],[2.6,2.6]),s("#2da878",1.6,[-4.5,1.6,-5],[0,2,0],[2.4,2.4]);const r=new _i({color:new vt("#3a2719").multiplyScalar(.85),side:Fe}),a=new Yt(new Ys(14,24),r);a.rotation.x=-Math.PI/2,a.position.y=-2.2,e.add(a);const o=t.fromScene(e,.035);return n.dispose(),e.traverse(c=>{if(c instanceof Yt){c.geometry.dispose();const l=c.material;Array.isArray(l)?l.forEach(h=>h.dispose()):l.dispose()}}),t.dispose(),o.texture}function ds(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function C_(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const a=r.getContext("2d");e.clearRect(0,0,512,512),s.fillStyle="#000000",s.fillRect(0,0,512,512),a.fillStyle="#a8a8a8",a.fillRect(0,0,512,512);const o=ds(12252026),c=(m,p,M,y,_,P,b,A)=>{const E=m+Math.cos(M)*y*.56,S=p+Math.sin(M)*y*.56-2.2,x=m+Math.cos(M)*y,T=p+Math.sin(M)*y,I=-Math.sin(M),N=Math.cos(M),F=Math.round(9+P*14+b*12),V=Math.round(38+P*46+b*34),G=Math.round(25+P*22+b*14),q=Math.round(F+15+b*20),H=Math.round(V+34+b*26),ot=Math.round(G+16+b*12),rt=e.createLinearGradient(m,p,x,T);rt.addColorStop(0,`rgb(${F},${V},${G})`),rt.addColorStop(.68,`rgb(${Math.min(255,q-6)},${Math.min(255,H-4)},${Math.min(255,ot-3)})`),rt.addColorStop(1,`rgb(${Math.min(255,q+8)},${Math.min(255,H+14)},${Math.min(255,ot+9)})`),e.beginPath(),e.moveTo(m+I*_*.54,p+N*_*.54),e.quadraticCurveTo(E+I*_*.44,S+N*_*.44,x,T),e.quadraticCurveTo(E-I*_*.44,S-N*_*.44,m-I*_*.54,p-N*_*.54),e.closePath(),e.fillStyle=rt,e.fill(),e.beginPath(),e.moveTo(m+I*_*.14,p+N*_*.14),e.quadraticCurveTo(E,S,x*.93+m*.07,T*.93+p*.07),e.strokeStyle=`rgba(148, 206, 178, ${(.14+b*.14)*(.7+A*.6)})`,e.lineWidth=Math.max(.55,_*.22),e.stroke();const pt=Math.round(110+P*130);s.beginPath(),s.moveTo(m,p),s.lineTo(x,T),s.strokeStyle=`rgb(${pt},${pt},${pt})`,s.lineWidth=Math.max(1,_*.88),s.lineCap="round",s.stroke();const Lt=Math.round(78+(1-b)*68);a.beginPath(),a.moveTo(m,p),a.lineTo(x,T),a.strokeStyle=`rgb(${Lt},${Lt},${Lt})`,a.lineWidth=Math.max(1,_*.88),a.stroke()},l=(m,p,M,y,_)=>{const P=m+Math.cos(M)*y,b=p+Math.sin(M)*y,A=Math.round(y/6.1);for(let E=0;E<2;E+=1)for(let S=0;S<=A;S+=1){const x=S/Math.max(1,A),T=m+(P-m)*x,I=p+(b-p)*x,F=(44+Math.sin(Math.pow(x,.72)*Math.PI*.94+.14)*42)*_*(.84+o()*.32),V=(1.58+o()*1)*_,G=E===0?.2+o()*.28:.58+o()*.42;for(const q of[-1,1]){const H=.58+(1-x)*.44+(o()-.5)*.18,ot=M+q*H;c(T,I,ot,F*(.85+x*.2),V,G,x,E===0?.85:.45)}E===1&&o()>.22&&c(T,I,M+(o()-.5)*.42,F*.76,V*.9,G*1.06,x,.55)}e.beginPath(),e.moveTo(m,p),e.lineTo(P,b),e.strokeStyle="#3b2619",e.lineWidth=5.6*_,e.lineCap="round",e.stroke(),e.beginPath(),e.moveTo(m,p),e.lineTo(P,b),e.strokeStyle="#5e3f2a",e.lineWidth=2.1*_,e.stroke()},h=512*.5,u=512*.96,f=-Math.PI/2;l(h,u-34,f-.64,215,.88),l(h,u-34,f+.64,215,.88),l(h,u-125,f-.52,185,.84),l(h,u-125,f+.52,185,.84),l(h,u-215,f-.38,130,.74),l(h,u-215,f+.38,130,.74),l(h,u,f,418,1);const d=new Je(t);d.colorSpace=ye,d.anisotropy=4;const g=new Je(n);g.anisotropy=2;const v=new Je(r);return v.anisotropy=2,{map:d,bumpMap:g,roughnessMap:v}}function R_(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=256,s.height=512;const r=s.getContext("2d");n.fillStyle="#332219",n.fillRect(0,0,256,512),r.fillStyle="#404040",r.fillRect(0,0,256,512);const a=ds(4242);for(let l=0;l<420;l+=1){const h=a()*256,u=a()*512,f=3+a()*14,d=30+a()*120,g=Math.round(32+a()*44);n.fillStyle=`rgb(${g+14}, ${g}, ${Math.round(g*.7)})`,n.fillRect(h,u,f,d);const v=Math.round(60+a()*165);r.fillStyle=`rgb(${v},${v},${v})`,r.fillRect(h,u,f*.85,d)}for(let l=0;l<160;l+=1)n.fillStyle=`rgba(18,10,6,${.45+a()*.35})`,n.fillRect(a()*256,a()*512,1.5+a()*2.5,25+a()*85);const o=new Je(e);o.wrapS=un,o.wrapT=un,o.repeat.set(2,4),o.colorSpace=ye;const c=new Je(s);return c.wrapS=un,c.wrapT=un,c.repeat.set(2,4),{map:o,bumpMap:c}}function P_(){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d"),s=document.createElement("canvas");s.width=512,s.height=128;const r=s.getContext("2d");n.clearRect(0,0,512,128);const a=n.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(255, 236, 178, 0.98)"),a.addColorStop(.09,"rgba(242, 206, 128, 0.92)"),a.addColorStop(.2,"rgba(214, 168, 86, 0.62)"),a.addColorStop(.5,"rgba(238, 198, 118, 0.52)"),a.addColorStop(.8,"rgba(214, 168, 86, 0.62)"),a.addColorStop(.91,"rgba(242, 206, 128, 0.92)"),a.addColorStop(1,"rgba(255, 236, 178, 0.98)"),n.fillStyle=a,n.fillRect(0,0,512,128),r.fillStyle="#484848",r.fillRect(0,0,512,128),n.strokeStyle="rgba(255, 245, 210, 0.16)",n.lineWidth=1;for(let h=10;h<118;h+=4)n.beginPath(),n.moveTo(0,h),n.lineTo(512,h),n.stroke();n.strokeStyle="rgba(255, 242, 198, 0.11)";for(let h=0;h<512;h+=6)n.beginPath(),n.moveTo(h,8),n.lineTo(h+14,120),n.stroke();const o=ds(9901);for(let h=0;h<480;h+=1){const u=o()*512,f=10+o()*108,d=.16+o()*.42;n.fillStyle=`rgba(255, 250, 226, ${d})`,n.fillRect(u,f,1.4,1.4),r.fillStyle="#202020",r.fillRect(u,f,1.6,1.6)}n.fillStyle="rgba(255, 246, 208, 0.98)",n.fillRect(0,1,512,6),n.fillRect(0,121,512,6),r.fillStyle="#1c1c1c",r.fillRect(0,0,512,9),r.fillRect(0,119,512,9);const c=new Je(e);c.wrapS=un,c.wrapT=Rn,c.repeat.set(12,1),c.colorSpace=ye,c.anisotropy=4;const l=new Je(s);return l.wrapS=un,l.wrapT=Rn,l.repeat.set(12,1),{map:c,roughnessMap:l}}function D_(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=e.createRadialGradient(512/2,512/2,20,512/2,512/2,512*.5);r.addColorStop(0,"#2a344c"),r.addColorStop(.28,"#1e273c"),r.addColorStop(.65,"#111829"),r.addColorStop(1,"#070a14"),e.fillStyle=r,e.fillRect(0,0,512,512),s.fillStyle="#d4d4d4",s.fillRect(0,0,512,512);const a=ds(202612);for(let l=0;l<360;l+=1){const h=a()*512,u=a()*512,f=18+a()*52,d=e.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,`rgba(170, 198, 232, ${.018+a()*.025})`),d.addColorStop(1,"rgba(170, 198, 232, 0)"),e.fillStyle=d,e.beginPath(),e.arc(h,u,f,0,Math.PI*2),e.fill()}for(let l=0;l<900;l+=1){const h=a()*512,u=a()*512;e.fillStyle=`rgba(235, 245, 255, ${.14+a()*.25})`,e.fillRect(h,u,1.2,1.2)}const o=new Je(t);o.colorSpace=ye;const c=new Je(n);return{map:o,roughnessMap:c}}function L_(i=1.92,t=[]){const n=document.createElement("canvas");n.width=512,n.height=512;const s=n.getContext("2d"),r=512/2,a=s.createRadialGradient(r,r,16,r,r,r);a.addColorStop(0,"rgba(46, 8, 16, 1)"),a.addColorStop(.58,"rgba(84, 15, 28, 1)"),a.addColorStop(.76,"rgba(68, 12, 23, 0.94)"),a.addColorStop(.84,"rgba(128, 76, 38, 0.42)"),a.addColorStop(.88,"rgba(176, 134, 64, 0.28)"),a.addColorStop(.94,"rgba(92, 46, 26, 0.10)"),a.addColorStop(1,"rgba(28, 6, 12, 0)"),s.fillStyle=a,s.fillRect(0,0,512,512);const o=ds(7312);for(let h=0;h<1800;h+=1){const u=o()*Math.PI*2,f=Math.sqrt(o())*r*.9,d=r+Math.cos(u)*f,g=r+Math.sin(u)*f;s.fillStyle=o()>.5?"rgba(135, 32, 52, 0.08)":"rgba(22, 3, 8, 0.10)",s.fillRect(d,g,1.5,1.5)}s.save(),s.translate(r,r),s.strokeStyle="rgba(196, 154, 82, 0.26)",s.lineWidth=1.4,s.beginPath(),s.arc(0,0,r*.84,0,Math.PI*2),s.stroke();for(let h=0;h<24;h+=1){const u=h/24*Math.PI*2;s.save(),s.rotate(u),s.beginPath(),s.moveTo(r*.72,0),s.lineTo(r*.82,0),s.stroke(),s.beginPath(),s.arc(r*.84,0,2.2,0,Math.PI*2),s.fillStyle="rgba(214, 174, 98, 0.30)",s.fill(),s.restore()}s.restore();const c=s.createRadialGradient(r,r,4,r,r,r*.22);c.addColorStop(0,"rgba(6, 2, 4, 0.82)"),c.addColorStop(1,"rgba(6, 2, 4, 0)"),s.fillStyle=c,s.beginPath(),s.arc(r,r,r*.22,0,Math.PI*2),s.fill();for(const h of t){const u=(.5+h.x/(2*i))*512,f=(.5+h.z/(2*i))*512,d=h.w/(2*i)*512*1.42,g=h.d/(2*i)*512*1.42,v=Math.max(d,g,4);s.save(),s.translate(u,f),s.rotate(-h.rotY),s.scale(d/v,g/v);const m=s.createRadialGradient(0,0,v*.18,0,0,v);m.addColorStop(0,"rgba(5, 2, 4, 0.78)"),m.addColorStop(.62,"rgba(8, 3, 6, 0.48)"),m.addColorStop(1,"rgba(8, 3, 6, 0)"),s.fillStyle=m,s.beginPath(),s.arc(0,0,v,0,Math.PI*2),s.fill(),s.restore()}const l=new Je(n);return l.colorSpace=ye,l}function I_(i,t){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256);const r=ds(i.charCodeAt(1)*137+19);for(let c=0;c<900;c+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)",s.fillRect(r()*256,r()*256,1.5,1.5);s.strokeStyle=t,s.globalAlpha=.38,s.lineWidth=1.15;const a=32;for(let c=-256;c<256*2;c+=a)s.beginPath(),s.moveTo(c,0),s.lineTo(c+256,256),s.stroke(),s.beginPath(),s.moveTo(c+256,0),s.lineTo(c,256),s.stroke();s.globalAlpha=.58,s.fillStyle=t;for(let c=a/2;c<256;c+=a)for(let l=a/2;l<256;l+=a)s.beginPath(),s.moveTo(l,c-4.2),s.lineTo(l+1.3,c-1.3),s.lineTo(l+4.2,c),s.lineTo(l+1.3,c+1.3),s.lineTo(l,c+4.2),s.lineTo(l-1.3,c+1.3),s.lineTo(l-4.2,c),s.lineTo(l-1.3,c-1.3),s.closePath(),s.fill();s.globalAlpha=1;const o=new Je(n);return o.colorSpace=ye,o.wrapS=un,o.wrapT=un,o.repeat.set(2,2),o}function Ku(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),s=n.data;for(let a=0;a<256;a+=1)for(let o=0;o<256;o+=1){const c=(o+.5)/256-.5,l=(a+.5)/256-.5,h=Math.hypot(c,l);if(h>=.48)continue;const u=Math.max(0,1-h/.48),f=u*u*(3-2*u),d=Math.exp(-h*18.5)*.92,g=Math.pow(Math.max(0,1-Math.abs(c)/.47),2.35),v=Math.pow(Math.max(0,1-Math.abs(l)/.47),2.35),m=g*Math.exp(-Math.abs(l)*165)*.88,p=v*Math.exp(-Math.abs(c)*165)*.82,M=(c+l)*.70710678,y=(c-l)*.70710678,_=Math.pow(Math.max(0,1-Math.abs(M)/.34),2.5),P=Math.pow(Math.max(0,1-Math.abs(y)/.34),2.5),b=_*Math.exp(-Math.abs(y)*195)*.4,A=P*Math.exp(-Math.abs(M)*195)*.4,E=Math.min(1,(d+m+p+b+A)*f),S=Math.round(E*255);if(S<=0)continue;const x=(a*256+o)*4,T=Math.min(1,d*1.1+(m+p)*.45);s[x]=255,s[x+1]=Math.round(216+T*36),s[x+2]=Math.round(146+T*94),s[x+3]=S}e.putImageData(n,0,0);const r=new Je(t);return r.colorSpace=ye,r}const Cn=`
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
`;function N_(i,t,e,n,s,r,a){const o=Math.hypot(i.x,i.z),c=Math.max(.18,1.85*(1-t*.88)),l=kt.clamp(o/c,0,1.25),h=l*l*(1.5-.5*Math.min(l,1)),u=o>.001?i.x/o:1,f=o>.001?i.z/o:0,d=-f,g=u,v=(i.x*.85+i.z*.52)*1.35+i.y*.9-e*1.35,m=(Math.sin(v)*.65+Math.sin(v*2.1+1.3)*.35)*.025*(.45+.55*t),p=.046*(.35+.65*t)*h,y=kt.clamp(r,-4.5,4.5)*.022*o*h,_=n*p+d*y,P=s*p+g*y,b=Math.hypot(n,s),A=b>.001?n/b:1,E=b>.001?s/b:0,S=(m-b*.013*(u*A+f*E))*h;return a.set(_,S,P)}const Vr=`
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
`;function _h(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zi(i){return i<=0?1.85:i>=1?.08:1.82*Math.pow(1-i*.94,.88)+Math.sin(i*Math.PI*5.2)*.05*(1-i)}function U_(){const i=(l,h,u,f)=>{const d=new yi(u,f,2,3);d.translate(0,f*.45,0);const g=d.attributes.position;for(let M=0;M<g.count;M+=1){const y=g.getX(M),P=g.getY(M)/f,b=-P*P*.1+y*y*.34;g.setZ(M,b)}d.rotateX(h),d.rotateY(l),d.computeVertexNormals();const v=d.attributes.normal,m=new C,p=new C;for(let M=0;M<g.count;M+=1)m.fromBufferAttribute(v,M),p.set(g.getX(M)*1.35,g.getY(M)*.55+.22,g.getZ(M)*1.35+.24).normalize(),m.lerp(p,.65).normalize(),v.setXYZ(M,m.x,m.y,m.z);return d},t=[i(0,-.18,.34,.4),i(Math.PI*.38,.14,.29,.36),i(-Math.PI*.38,.2,.28,.35)],e=t.reduce((l,h)=>l+h.attributes.position.count,0),n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),a=[];let o=0;for(const l of t){const h=l.attributes.position.count;n.set(l.attributes.position.array,o*3),s.set(l.attributes.normal.array,o*3),r.set(l.attributes.uv.array,o*2);for(const u of Array.from(l.index.array))a.push(u+o);o+=h,l.dispose()}const c=new re;return c.setAttribute("position",new ie(n,3)),c.setAttribute("normal",new ie(s,3)),c.setAttribute("uv",new ie(r,2)),c.setIndex(a),c}function xh(i,t,e,n=.011){const s=new _n(i,t,e,3,3,3),r=s.attributes.position,a=Math.max(.001,i*.5-n),o=Math.max(.001,t*.5-n),c=Math.max(.001,e*.5-n),l=new C,h=new C;for(let u=0;u<r.count;u+=1){const f=r.getX(u),d=r.getY(u),g=r.getZ(u);l.set(kt.clamp(f,-a,a),kt.clamp(d,-o,o),kt.clamp(g,-c,c)),h.set(f-l.x,d-l.y,g-l.z);const v=h.length();v>1e-5&&(h.multiplyScalar(n/v),r.setXYZ(u,l.x+h.x,l.y+h.y,l.z+h.z))}return s.computeVertexNormals(),s}function F_(){const i=new ls([new C(0,0,0),new C(.038,.044,.016),new C(.082,.036,0),new C(.072,.006,-.014),new C(.004,.002,0)]),t=22,e=[],n=[],s=new C(0,0,1);for(let a=0;a<=t;a+=1){const o=a/t,c=i.getPoint(o),l=i.getTangent(o).normalize(),h=new C().crossVectors(l,s).normalize(),f=.017*(.25+.75*Math.sin(o*Math.PI));if(e.push(c.x,c.y,c.z-f+h.z*.002,c.x,c.y,c.z+f+h.z*.002),a<t){const d=a*2;n.push(d,d+1,d+2,d+1,d+3,d+2)}}const r=new re;return r.setAttribute("position",new qt(e,3)),r.setIndex(n),r.computeVertexNormals(),r}function Mh(i,t){const e=new ls([new C(0,.006,0),new C(i*.45,.012,.015),new C(i*.85,-t*.35,.025),new C(i,-t,.032)]),n=14,s=[],r=[];for(let o=0;o<=n;o+=1){const c=o/n,l=e.getPoint(c),h=.014*(.75+.35*c);if(s.push(l.x,l.y,l.z-h,l.x,l.y,l.z+h),o<n){const u=o*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const a=new re;return a.setAttribute("position",new qt(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function O_(i=1.92){const s=[],r=[],a=[];for(let l=0;l<=14;l+=1){const h=l/14;for(let u=0;u<=72;u+=1){const f=u/72*Math.PI*2,d=1+.014*Math.cos(f*13)*Math.pow(h,1.5),g=kt.lerp(.09,i,h)*d,v=Math.cos(f)*g,m=Math.sin(f)*g,p=Math.sin(f*13+Math.sin(h*4.5)*.42)*.013*Math.sin(h*Math.PI),M=.008+.036*Math.pow(1-h,1.35)+p;s.push(v,M,m),r.push(.5+v/(2*i),.5-m/(2*i))}}const o=73;for(let l=0;l<14;l+=1)for(let h=0;h<72;h+=1){const u=l*o+h,f=u+1,d=(l+1)*o+h,g=d+1;a.push(u,f,d,f,g,d)}const c=new re;return c.setAttribute("position",new qt(s,3)),c.setAttribute("uv",new qt(r,2)),c.setIndex(a),c.computeVertexNormals(),c}const B_=[{pos:[1.04,.87],size:[.54,.35,.46],rotY:.38,wrap:"#7d1424",stripe:"#d45a6c",ribbon:"#ecc878",metalness:.22},{pos:[-.93,1.03],size:[.45,.46,.45],rotY:-.46,wrap:"#173a31",stripe:"#468c76",ribbon:"#f2d082",metalness:.25},{pos:[.12,1.32],size:[.42,.24,.38],rotY:.14,wrap:"#a41229",stripe:"#ed8a75",ribbon:"#f3c66c",metalness:.46},{pos:[-1.37,.26],size:[.5,.33,.42],rotY:.82,wrap:"#efe8dd",stripe:"#cab89e",ribbon:"#a51d30",metalness:.15},{pos:[1.32,-.22],size:[.44,.4,.44],rotY:-.75,wrap:"#1f3052",stripe:"#5678b2",ribbon:"#f3d48c",metalness:.32},{pos:[-.54,-1.12],size:[.48,.31,.4],rotY:.22,wrap:"#8d1b2d",stripe:"#d66072",ribbon:"#f5dfa0",metalness:.22},{pos:[.69,-1.11],size:[.38,.27,.36],rotY:-.35,wrap:"#d5bb86",stripe:"#f2e3bd",ribbon:"#1c4d3e",metalness:.44}];function z_(){const i=new Ae,t=[],e=[],n=F_(),s=new Jn(.022,10,8),r=Mh(.11,.065),a=Mh(-.095,.058);t.push(n,s,r,a);for(const o of B_){const[c,l,h]=o.size;e.push({x:o.pos[0],z:o.pos[1],w:c,d:h,rotY:o.rotY});const u=I_(o.wrap,o.stripe);t.push(u);const f=new Qe({map:u,roughness:.4,metalness:o.metalness}),d=new Ln({color:o.ribbon,metalness:.68,roughness:.22,clearcoat:.65,clearcoatRoughness:.14,side:Fe});t.push(f,d);const g=new Ae,v=Math.min(c,h)*.153,m=xh(c,l*.88,h,.011),p=xh(c*1.045,l*.18,h*1.045,.009),M=new _n(c*1.018,l*.86,v),y=new _n(v,l*.86,h*1.018),_=new _n(c*1.062,l*.194,v*1.04),P=new _n(v*1.02,l*.2,h*1.062);t.push(m,p,M,y,_,P);const b=new Yt(m,f);b.position.y=l*.44,b.castShadow=!0,b.receiveShadow=!0;const A=new Yt(p,f);A.position.y=l*.94,A.castShadow=!0,A.receiveShadow=!0;const E=new Yt(M,d);E.position.y=l*.435;const S=new Yt(y,d);S.position.y=l*.435;const x=new Yt(_,d);x.position.y=l*.942;const T=new Yt(P,d);T.position.y=l*.942;const I=new Ae;I.position.y=l*1.044,I.scale.setScalar(1.36);for(let G=0;G<6;G+=1){const q=new Yt(n,d);q.rotation.y=G/6*Math.PI*2+.25,q.rotation.z=G%2===0?.08:.24;const H=G%2===0?1.05:.86;q.scale.setScalar(H),I.add(q)}const N=new Yt(s,d);N.scale.set(1.2,.72,1.2),N.position.y=.012;const F=new Yt(r,d);F.rotation.y=.42;const V=new Yt(a,d);V.rotation.y=.15,I.add(N,F,V),g.add(b,A,E,S,x,T,I),g.position.set(o.pos[0],.016,o.pos[1]),g.rotation.y=o.rotY,i.add(g)}return{group:i,footprints:e,disposables:t}}function k_(){const i=_h(25122026),t=new Ae;t.name="nordmann-fir-root";const e=4.72,n=.98,s=[],r={uTime:{value:0},uLit:{value:0},uWaveY:{value:-1.2},uWave:{value:-1},uTreeHeight:{value:e},uGustVel:{value:0},uWindTree:{value:new ht(0,0)},uTreeOmega:{value:0},uRayNeo:{value:0},uWishPos:{value:Array.from({length:6},()=>new C(0,2,0))},uWishCol:{value:Array.from({length:6},()=>new vt("#ffd175"))},uWishPower:{value:[0,0,0,0,0,0]}},a=R_();s.push(a.map,a.bumpMap);const o=new Qe({map:a.map,bumpMap:a.bumpMap,bumpScale:.04,roughness:.92,metalness:.02});s.push(o);const c=new qs(.038,.175,e-.15,16,12);c.translate(0,(e-.15)/2+.06,0);const l=c.attributes.position;for(let Z=0;Z<l.count;Z+=1){const U=l.getY(Z),Q=Math.sin(U*1.15)*.028*(U/e),D=Math.cos(U*.9)*.022*(U/e);l.setX(Z,l.getX(Z)+Q),l.setZ(Z,l.getZ(Z)+D)}c.computeVertexNormals(),s.push(c);const h=new Yt(c,o);h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=new Ae,f=z_(),d=1.92,g=L_(d,f.footprints);s.push(g);const v=O_(d),m=new Ln({map:g,color:new vt("#8c1d34"),roughness:.86,metalness:.05,sheen:1,sheenRoughness:.36,sheenColor:new vt("#cf3e58")});s.push(v,m);const p=new Yt(v,m);p.receiveShadow=!0,u.add(p),u.add(f.group),s.push(...f.disposables);const M=new Us("#ffbd72",.04,4.6,1.5);M.position.set(-1.42,.83,1.93);const y=new Us("#ffaa58",.04,4.6,1.5);y.position.set(1.35,.83,1.87);const _=new Us("#ffd296",.03,4.2,1.5);_.position.set(0,.64,-1.94),u.add(M,y,_),t.add(u);const P=[],b=[],A=[],E=[],S=[],x=[],T=new _e,I=new C(0,1,0),N=19;for(let Z=0;Z<N;Z+=1){const U=Z/(N-1),Q=n+U*(e-n-.18),D=Zi(U),nt=Math.max(4,Math.round(13-U*8.5)),lt=Z*2.39996+(i()-.5)*.28;for(let mt=0;mt<nt;mt+=1){const ut=lt+mt/nt*Math.PI*2+(i()-.5)*.24,Ut=D*(.86+i()*.28),Mt=(.34-U*.28)*Ut*(.8+i()*.35),L=Math.cos(ut),w=Math.sin(ut),B=new C(0,Q,0),W=new C(L*Ut*.56,Q-Mt*.65,w*Ut*.56),et=new C(L*Ut,Q-Mt*.42+(U>.72?.08:0),w*Ut),K=new Oc(B,W,et);for(let gt=0;gt<3;gt+=1){const Ct=K.getPoint(gt/3),Nt=K.getPoint((gt+1)/3),_t=Ct.clone().add(Nt).multiplyScalar(.5),Wt=Nt.clone().sub(Ct),Bt=Wt.length();T.position.copy(_t),T.quaternion.setFromUnitVectors(I,Wt.clone().normalize());const Qt=(1-gt*.26)*(.028-U*.015);T.scale.set(Qt,Bt*1.04,Qt),T.updateMatrix(),S.push(T.matrix.clone()),x.push(U)}const xt=K.getPoint(.92),dt=.23+(1-U)*.13;xt.x+=L*dt,xt.z+=w*dt,xt.y-=.028;const j={position:xt.clone(),tierNorm:U,tierIndex:Z,angle:ut,radius:Math.hypot(xt.x,xt.z)};A.push(j),(mt%2===0||Ut>.92)&&P.push(j);const Ht=K.getPoint(.45+i()*.34);b.push({position:Ht,tierNorm:U,tierIndex:Z,angle:ut,radius:Ut*.55});const ct=Math.max(7,Math.round(14+Ut*10));for(let gt=0;gt<ct;gt+=1){const Ct=.18+gt/Math.max(1,ct-1)*.84,Nt=K.getPoint(Math.min(1,Ct)),_t=K.getTangent(Math.min(1,Ct)).normalize(),Wt=new C(-w,0,L),Bt=gt%3===0?0:gt%2===0?1:-1,Qt=Bt*(.07+Ct*.22*(1-U*.35))*(.55+i()*.6),O=Nt.clone().addScaledVector(Wt,Qt).add(new C((i()-.5)*.07,(i()-.42)*.09,(i()-.5)*.07)),yt=_t.clone().addScaledVector(Wt,Bt*(.38+i()*.35)).add(new C(0,.22+(i()-.35)*.36+U*.28,0)).normalize();T.position.copy(O),T.quaternion.setFromUnitVectors(I,yt),T.rotateY((i()-.5)*1.15);const J=(.58+(1-U)*.27)*(.76+Ct*.28)*(.8+i()*.34);T.scale.set(J*(.9+i()*.25),J*(.92+i()*.25),J),T.updateMatrix();const it=kt.clamp((Ct-.15)*.95,0,1),At=new vt().setRGB(.54+it*.44+(i()-.5)*.08,.62+it*.42+(i()-.5)*.1,.58+it*.32+(i()-.5)*.08),Tt=kt.smoothstep(Ct,.5,.96)*(.55+.45*U);E.push({matrix:T.matrix.clone(),tint:At,tierNorm:kt.clamp(O.y/e,0,1),seed:i(),frostExposure:Tt})}}}for(let Z=0;Z<42;Z+=1){const U=Z/42,Q=Z*2.39996,D=(1-U)*.26,nt=e-.72+U*.62;T.position.set(Math.cos(Q)*D,nt,Math.sin(Q)*D);const lt=new C(Math.cos(Q)*(.65-U*.4),.75+U*.35,Math.sin(Q)*(.65-U*.4)).normalize();T.quaternion.setFromUnitVectors(I,lt);const mt=.66-U*.22+i()*.14;T.scale.set(mt,mt,mt),T.updateMatrix(),E.push({matrix:T.matrix.clone(),tint:new vt(.82,.96,.86),tierNorm:kt.clamp(nt/e,0,1),seed:i(),frostExposure:.72})}for(let Z=0;Z<480;Z+=1){const U=Math.pow(i(),.86)*.9,Q=n+.1+U*(e-n-.55),D=Zi(U)*.46,nt=i()*Math.PI*2,lt=D*(.28+i()*.72);T.position.set(Math.cos(nt)*lt,Q,Math.sin(nt)*lt);const mt=new C(Math.cos(nt)*.85,.35+(i()-.4)*.3,Math.sin(nt)*.85).normalize();T.quaternion.setFromUnitVectors(I,mt);const ut=.85+(1-U)*.48,Ut=new vt(.24,.34,.29);T.scale.set(ut,ut*.88,ut),T.updateMatrix(),E.push({matrix:T.matrix.clone(),tint:Ut,tierNorm:U,seed:i(),frostExposure:0})}const F=new qs(.65,1,1,6);F.setAttribute("aTier",new We(new Float32Array(x),1));const V=new Qe({color:"#3c291d",roughness:.9,metalness:.04});V.onBeforeCompile=Z=>{Z.uniforms.uTime=r.uTime,Z.uniforms.uWindTree=r.uWindTree,Z.uniforms.uTreeOmega=r.uTreeOmega,Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        ${Cn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`)};const G=new Dn(F,V,S.length);S.forEach((Z,U)=>G.setMatrixAt(U,Z)),G.instanceMatrix.needsUpdate=!0,G.castShadow=!1,G.receiveShadow=!0,t.add(G),s.push(F,V);const q=C_();s.push(q.map,q.bumpMap,q.roughnessMap);const H=U_(),ot=new Float32Array(E.length),rt=new Float32Array(E.length),pt=new Float32Array(E.length);for(let Z=0;Z<E.length;Z+=1)ot[Z]=E[Z].tierNorm,rt[Z]=E[Z].seed,pt[Z]=E[Z].frostExposure;H.setAttribute("aTier",new We(ot,1)),H.setAttribute("aSeed",new We(rt,1)),H.setAttribute("aFrostExposure",new We(pt,1)),s.push(H);const Lt=new Qe({map:q.map,bumpMap:q.bumpMap,bumpScale:.026,roughnessMap:q.roughnessMap,roughness:.6,metalness:.04,alphaTest:.42,envMapIntensity:.34,side:Fe});Lt.onBeforeCompile=Z=>{Z.uniforms.uTime=r.uTime,Z.uniforms.uLit=r.uLit,Z.uniforms.uWaveY=r.uWaveY,Z.uniforms.uWave=r.uWave,Z.uniforms.uTreeHeight=r.uTreeHeight,Z.uniforms.uGustVel=r.uGustVel,Z.uniforms.uWindTree=r.uWindTree,Z.uniforms.uTreeOmega=r.uTreeOmega,Z.uniforms.uRayNeo=r.uRayNeo,Z.uniforms.uWishPos=r.uWishPos,Z.uniforms.uWishCol=r.uWishCol,Z.uniforms.uWishPower=r.uWishPower,Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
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
        ${Cn}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
        gl_Position = projectionMatrix * mvPosition;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uLit;
        uniform float uWaveY;
        uniform float uWave;
        uniform float uTreeHeight;
        uniform float uRayNeo;
        uniform vec3 uWishPos[6];
        uniform vec3 uWishCol[6];
        uniform float uWishPower[6];
        varying vec3 vTreePos;
        varying vec3 vTreeNormal;
        varying vec2 vSprayUv;
        varying float vSeed;
        varying float vTier;
        varying float vFrostExposure;
        ${Vr}`).replace("#include <color_fragment>",`#include <color_fragment>
        // Procedural outer-tip snow frosting AFTER instanceColor so snow stays crisp winter white (never dyed muddy green!)
        vec2 xmasHelix = evalHelixWave(vTreePos, uWave, uTreeHeight);
        float xmasLitState = max(uLit, xmasHelix.x * 0.95);
        float upFacing = smoothstep(-0.06, 0.58, normalize(vTreeNormal).y);
        float tipMask = vFrostExposure * smoothstep(0.30, 0.88, vSprayUv.y) * upFacing;
        float frostHash = fract(sin(dot(floor(vSprayUv * 108.0), vec2(12.9898, 78.233))) * 43758.5453);
        float xmasFrost = smoothstep(0.18, 0.50, tipMask + (frostHash - 0.44) * 0.21);
        vec3 coolSnow = vec3(0.86, 0.93, 1.0);
        vec3 warmSnow = vec3(1.0, 0.93, 0.82);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(coolSnow, warmSnow, xmasLitState * 0.46), xmasFrost * 0.88);
        // Volumetric radial Ambient Occlusion: deep velvety emerald core vs luminous outer bough tips!
        float xmasTierR = max(0.22, 1.82 * pow(max(0.02, 1.0 - vTier * 0.94), 0.88));
        float xmasRadialNorm = clamp(length(vTreePos.xz) / xmasTierR, 0.0, 1.2);
        float xmasRadialAO = mix(0.22, 1.0, smoothstep(0.24, 0.94, xmasRadialNorm));
        float xmasBaseAO = mix(0.70, 1.04, smoothstep(0.0, 0.65, vSprayUv.y));
        float xmasCrownAO = mix(0.68, 1.0, smoothstep(0.0, 0.22, vTier));
        float xmasAO = xmasRadialAO * xmasBaseAO * xmasCrownAO;
        diffuseColor.rgb *= mix(0.32, 1.06, xmasAO);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.24, xmasFrost);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 xmasNTree = normalize(vTreeNormal);
        float viewDot = clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0);
        float fresnelRim = pow(1.0 - viewDot, 2.25);

        // Crisp cool-silver moonlight rim on outer shoots (preserved subtly even when lit for cinematic 3D separation!)
        float outerMask = smoothstep(0.38, 0.94, xmasRadialNorm);
        vec3 moonDirTree = normalize(vec3(-0.55, 0.72, 0.42));
        float moonWrap = smoothstep(-0.18, 0.85, dot(xmasNTree, moonDirTree));
        vec3 moonRim = vec3(0.088, 0.168, 0.310) * fresnelRim * outerMask * (0.42 + 0.58 * moonWrap)
          * mix(1.08, 0.36, xmasLitState) * (1.0 - uRayNeo * 0.38);

        // Subtle diamond-dust ice crystal micro-glints on frosted outer bough tips
        float glintSpark = step(0.962, fract(sin(dot(floor(vSprayUv * 140.0 + vSeed * 13.0), vec2(39.346, 11.135))) * 95112.1));
        vec3 frostGlint = mix(vec3(0.42, 0.64, 0.95), vec3(1.0, 0.86, 0.54), xmasLitState) * xmasFrost * glintSpark * (0.25 + fresnelRim) * 1.15;

        // Restrained subsurface emerald-amber bounce concentrated on outer shoots (keeps rich dark Nordmann Fir interior!)
        float warmTwinkle = 0.88 + 0.12 * sin(uTime * 2.2 + vSeed * 25.0);
        vec3 innerGlow = mix(vec3(0.012, 0.068, 0.032), vec3(0.38, 0.21, 0.05), fresnelRim)
          * xmasLitState * (0.06 + 0.20 * xmasAO) * warmTwinkle;

        // Tightly focused localized 3D volumetric bounce from the 6 glowing Wish Ornaments onto immediate neighbor needles!
        vec3 wishBounce = vec3(0.0);
        for (int wi = 0; wi < 6; wi++) {
          float wPow = uWishPower[wi];
          if (wPow > 0.005) {
            vec3 toW = uWishPos[wi] - vTreePos;
            float distSq = dot(toW, toW);
            if (distSq < 1.15) {
              float d2 = distSq + 0.045;
              float fall = max(0.0, 1.0 - distSq * 0.8695);
              float atten = wPow * fall * fall / (d2 * 2.6 + 0.16);
              vec3 wDir = toW * inversesqrt(d2);
              float ndw = dot(xmasNTree, wDir);
              float wrapDiff = max(0.0, ndw * 0.55 + 0.45);
              float backVal = max(0.0, -ndw);
              float backSSS = backVal * backVal * 0.35;
              vec3 warmOrnam = mix(uWishCol[wi], vec3(1.0, 0.78, 0.42), 0.38);
              wishBounce += warmOrnam * atten * (wrapDiff + backSSS) * mix(0.6, 1.2, xmasFrost * 0.5 + fresnelRim * 0.5);
            }
          }
        }
        // 2.6-turn helical golden ignition crest sweeping around each azimuth!
        vec3 crestGlow = vec3(1.60, 0.94, 0.30) * xmasHelix.y * (0.55 + fresnelRim * 0.90);
        totalEmissiveRadiance += moonRim + frostGlint + innerGlow + wishBounce * 0.34 + crestGlow;`)},s.push(Lt);const Ot=new Dn(H,Lt,E.length);Ot.name="nordmann-fir-needles";for(let Z=0;Z<E.length;Z+=1)Ot.setMatrixAt(Z,E[Z].matrix),Ot.setColorAt(Z,E[Z].tint);Ot.instanceMatrix.needsUpdate=!0,Ot.instanceColor&&(Ot.instanceColor.needsUpdate=!0),Ot.castShadow=!0,Ot.receiveShadow=!0,t.add(Ot);const tt=E.filter(Z=>Z.frostExposure>.44&&Z.seed>.18),st=new na(1),St=new Float32Array(tt.length*3);st.setAttribute("aTier",new We(St,1));const at=new de({uniforms:{uTime:r.uTime,uLit:r.uLit,uWind:r.uWindTree,uOmega:r.uTreeOmega},vertexShader:`
      attribute float aTier;
      uniform float uTime, uOmega;
      uniform vec2 uWind;
      varying vec3 vEye;
      varying float vPulse;
      ${Cn}
      void main() {
        vec3 p = (instanceMatrix * vec4(position, 1.)).xyz;
        p += evalBoughDisplacement(p, aTier, uTime, uWind, uOmega);
        vPulse = sin(2.8 * uTime + dot(instanceMatrix[3].xyz, vec3(17.,29.,53.)));
        vEye = (modelViewMatrix * vec4(p, 1.)).xyz;
        gl_Position = projectionMatrix * vec4(vEye, 1.);
      }
    `,fragmentShader:`
      uniform float uLit;
      varying vec3 vEye;
      varying float vPulse;
      void main() {
        vec3 N = normalize(cross(dFdx(vEye), dFdy(vEye)));
        vec3 R = reflect(normalize(vEye), N);
        float glint = pow(max(dot(R, normalize(vec3(-0.4, 0.7, 0.3))), 0.), 9.);
        vec3 ice = vec3(0.12,0.32,0.53) * (0.52 + 0.45 * R.y);
        vec3 gleam = mix(vec3(0.62,0.81,1.),vec3(1.,0.86,0.6),uLit);
        gl_FragColor = vec4(ice + gleam * (0.04 + glint * (1.9 + 1.6 * vPulse)), 1.);
      }
    `}),wt=new Dn(st,at,St.length),Ft=new te,Rt=_h(1225);for(const[Z,U]of tt.entries())for(let Q=0;Q<3;Q++){const D=.006+.013*Rt();T.position.set((Q-1)*.032,.27+Rt()*.08,-.097),T.rotation.set(.15+Rt()*.66,Rt()*3.14,(1-Q)*.48),T.scale.set(D*.56,D*(1.5+Rt()),D*.54),T.updateMatrix(),wt.setMatrixAt(3*Z+Q,Ft.multiplyMatrices(U.matrix,T.matrix)),St[3*Z+Q]=U.tierNorm}return t.add(wt),s.push(wt,at,st),{group:t,baseDecorGroup:u,uniforms:r,outerAnchors:P,innerAnchors:b,allBoughTips:A,treeHeight:e,updateBaseLights:(Z,U)=>{const Q=kt.smoothstep(U-.55,-.35,.45),D=Math.max(Z,Q);M.intensity=.04+1.65*D,y.intensity=.04+1.55*D,_.intensity=.03+1.32*D},dispose:()=>{s.forEach(Z=>Z.dispose())}}}function V_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function H_(i,t,e,n,s){const a=[-1,-.5,0,.5,1],o=[],c=[],l=[],h=[],u=[];for(let d=0;d<=e;d+=1){const g=d/e,v=i.getPoint(g),m=i.getTangent(g).normalize(),p=Math.hypot(v.x,v.z),M=p>1e-4?new C(v.x/p,0,v.z/p):new C(1,0,0),y=new C(M.x*.55,.835,M.z*.55).normalize(),_=y.clone().addScaledVector(m,-y.dot(m)).normalize(),P=Math.sin(g*Math.PI*15+n)*.48+Math.cos(g*Math.PI*6)*.18;_.applyAxisAngle(m,P).normalize();const b=new C().crossVectors(m,_).normalize();b.dot(M)<0&&b.negate();const A=t*(.86+.18*Math.sin(g*Math.PI*14+n)),E=kt.clamp((v.y-.55)/Math.max(1,s-.7),0,1);for(let S=0;S<5;S+=1){const x=a[S],T=(1-x*x)*.0042,I=v.x+_.x*(x*A)+b.x*T,N=v.y+_.y*(x*A)+b.y*T,F=v.z+_.z*(x*A)+b.z*T;o.push(I,N,F),c.push(g*2.4,(x+1)*.5),l.push(m.x,m.y,m.z),h.push(E)}if(d<e){const S=d*5,x=(d+1)*5;for(let T=0;T<4;T+=1)u.push(S+T,S+T+1,x+T),u.push(S+T+1,x+T+1,x+T)}}const f=new re;return f.setAttribute("position",new qt(o,3)),f.setAttribute("uv",new qt(c,2)),f.setAttribute("aTangent",new qt(l,3)),f.setAttribute("aTier",new qt(h,1)),f.setIndex(u),f.computeVertexNormals(),f}function yh(i,t,e,n,s,r,a,o){const c=[];for(let u=0;u<=t;u+=1){const f=u/t,d=s+f*r,g=.79+d*(i-.95),v=n+f*Math.PI*2*e,m=u%3===1?o*.955:o,p=Zi(d)*m+.245;c.push({t:d,ang:v,r:p,y:g})}const l=[],h=5;for(let u=0;u<t;u+=1){const f=c[u],d=c[u+1],g=u===t-1?h:h-1;for(let v=0;v<=g;v+=1){const m=v/h,p=kt.lerp(f.t,d.t,m),M=kt.lerp(f.ang,d.ang,m),y=4*m*(1-m),_=a*(1-p*.54),P=kt.lerp(f.y,d.y,m)-_*y,b=kt.lerp(f.r,d.r,m)-.022*y;l.push(new C(Math.cos(M)*b,P,Math.sin(M)*b))}}return new ls(l,!1,"centripetal",.38)}function G_(i,t){const n=[],s=[],r=[],a=[];let o=0;const c=new C(0,1,0);for(const h of i){const u=h.pts;if(!(u.length<2)){for(let f=0;f<u.length;f+=1){const d=u[f],g=u[Math.max(0,f-1)],m=u[Math.min(u.length-1,f+1)].clone().sub(g).normalize();let p=new C().crossVectors(m,c);p.lengthSq()<1e-5&&(p=new C(1,0,0)),p.normalize();const M=new C().crossVectors(p,m).normalize();for(let y=0;y<4;y+=1){const _=y/4*Math.PI*2,P=p.x*Math.cos(_)+M.x*Math.sin(_),b=p.y*Math.cos(_)+M.y*Math.sin(_),A=p.z*Math.cos(_)+M.z*Math.sin(_);n.push(d.x+P*t,d.y+b*t,d.z+A*t),s.push(P,b,A),r.push(h.tierNorm)}}for(let f=0;f<u.length-1;f+=1){const d=o+f*4,g=o+(f+1)*4;for(let v=0;v<4;v+=1){const m=(v+1)%4;a.push(d+v,g+v,d+m),a.push(d+m,g+v,g+m)}}o+=u.length*4}}const l=new re;return l.setAttribute("position",new qt(n,3)),l.setAttribute("normal",new qt(s,3)),l.setAttribute("aTier",new qt(r,1)),l.setIndex(a),l}function W_(i,t=[]){const e=V_(771225),n=new Ae;n.name="garlands-and-lights";const s=[],r={uTime:{value:0},uLit:{value:0},uWaveY:{value:-1.2},uWave:{value:-1},uTreeHeight:{value:i},uWindTree:{value:new ht(0,0)},uTreeOmega:{value:0}},a=P_();s.push(a.map,a.roughnessMap);const o=new Ln({map:a.map,roughnessMap:a.roughnessMap,color:new vt("#eac985"),emissive:new vt("#6b4512"),emissiveIntensity:.06,metalness:.56,roughness:.32,clearcoat:.72,clearcoatRoughness:.18,envMapIntensity:1.55,transparent:!0,opacity:.92,depthWrite:!1,side:Fe});o.onBeforeCompile=U=>{U.uniforms.uTime=r.uTime,U.uniforms.uLit=r.uLit,U.uniforms.uWave=r.uWave,U.uniforms.uTreeHeight=r.uTreeHeight,U.uniforms.uWindTree=r.uWindTree,U.uniforms.uTreeOmega=r.uTreeOmega,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aTangent;
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        varying vec3 vTreePos;
        varying vec3 vRibTangentView;
        ${Cn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        vTreePos = mvPosition.xyz;
        vRibTangentView = normalize(normalMatrix * aTangent);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uLit;
        uniform float uWave;
        uniform float uTreeHeight;
        varying vec3 vTreePos;
        varying vec3 vRibTangentView;
        ${Vr}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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

        vec3 silkSheen = vec3(1.0, 0.85, 0.48) * anisoSpec * (0.12 + ribLit * 0.36);
        totalEmissiveRadiance += silkSheen
          + vec3(0.28, 0.17, 0.04) * (0.03 + ribLit * 0.20)
          + vec3(1.18, 0.78, 0.28) * ribHelix.y;`)},s.push(o);const c=[{halfW:.026,pins:16,turns:2.95,phase:.35,tStart:.05,tSpan:.82,sag:.095,radScale:1.025},{halfW:.016,pins:15,turns:2.85,phase:.35+Math.PI,tStart:.07,tSpan:.8,sag:.082,radScale:1.015}];for(const U of c){const Q=yh(i,U.pins,U.turns,U.phase,U.tStart,U.tSpan,U.sag,U.radScale),D=H_(Q,U.halfW,240,U.phase,i),nt=new Yt(D,o);n.add(nt),s.push(D)}const l=yh(i,20,3.85,1.65,.06,.81,.078,1.02),h=new js(l,260,.0023,5,!1),u=h.attributes.position,f=new Float32Array(u.count);for(let U=0;U<u.count;U+=1)f[U]=kt.clamp((u.getY(U)-.55)/Math.max(1,i-.7),0,1);h.setAttribute("aTier",new ie(f,1));const d=new Qe({color:"#e7c272",metalness:.88,roughness:.24});d.onBeforeCompile=U=>{U.uniforms.uTime=r.uTime,U.uniforms.uWindTree=r.uWindTree,U.uniforms.uTreeOmega=r.uTreeOmega,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        ${Cn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`)};const g=new Yt(h,d);n.add(g),s.push(h,d);const v=380,m=new _e,p=new vt("#fbf4e6"),M=new vt("#f2deb0"),y=new vt("#e5ba60"),_=[],P=[],b=new Float32Array(v);for(let U=0;U<v;U+=1){const Q=U/(v-1),D=l.getPoint(Q);m.position.copy(D);const nt=U%6;let lt=.0102,mt=p;nt===0?(lt=.0168,mt=M):nt===1||nt===5?(lt=.0076,mt=y):nt===3&&(lt=.0126,mt=p),m.scale.setScalar(lt),m.updateMatrix(),_.push(m.matrix.clone()),P.push(mt),b[U]=kt.clamp((D.y-.55)/Math.max(1,i-.7),0,1)}const A=new Jn(1,10,8);A.setAttribute("aTier",new We(b,1));const E=new Ln({color:"#ffffff",metalness:.48,roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2.1});E.onBeforeCompile=U=>{U.uniforms.uTime=r.uTime,U.uniforms.uWindTree=r.uWindTree,U.uniforms.uTreeOmega=r.uTreeOmega,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
        attribute float aTier;
        uniform float uTime;
        uniform vec2 uWindTree;
        uniform float uTreeOmega;
        ${Cn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`)};const S=new Dn(A,E,v);_.forEach((U,Q)=>{S.setMatrixAt(Q,U),S.setColorAt(Q,P[Q])}),S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),n.add(S),s.push(A,E);const x=Math.PI*2,T=[...t].filter(U=>U.tierNorm<=.94).sort((U,Q)=>{if(U.tierIndex!==Q.tierIndex)return U.tierIndex-Q.tierIndex;const D=(U.angle%x+x)%x,nt=(Q.angle%x+x)%x;return D-nt}),I=[];for(let U=0;U<T.length;U+=1){const Q=T[U];if(Q.tierNorm>.88&&U%3!==0)continue;const D=.988+e()*.058;I.push({pos:new C(Q.position.x*D,Q.position.y+.012,Q.position.z*D),tierNorm:Q.tierNorm,tierIndex:Q.tierIndex})}const N=[],F=[],V=1.65,G=Math.cosh(V)-1;for(let U=0;U<I.length-1;U+=1){const Q=I[U],D=I[U+1],nt=Q.pos.distanceTo(D.pos);if(nt>1.85||Math.abs(D.tierIndex-Q.tierIndex)>1)continue;const lt=.048+.078*nt,mt=[],ut=6;for(let L=0;L<=ut;L+=1){const w=L/ut,B=new C().lerpVectors(Q.pos,D.pos,w),W=lt*(Math.cosh(V)-Math.cosh(V*(2*w-1)))/G;B.y-=W;const et=1-.032*(4*w*(1-w));B.x*=et,B.z*=et,mt.push(B)}const Ut=.5*(Q.tierNorm+D.tierNorm);F.push({pts:mt,tierNorm:Ut});const Mt=Ut>.86?1:Math.max(2,Math.min(4,Math.round(nt*3.3)));for(let L=0;L<Mt;L+=1){const w=(L+.4+(e()-.5)*.22)/Mt,B=kt.clamp(w,.06,.94),W=new C().lerpVectors(Q.pos,D.pos,B),et=lt*(Math.cosh(V)-Math.cosh(V*(2*B-1)))/G;W.y-=et+.006;const K=.98+(e()-.5)*.09;W.x*=K,W.z*=K,N.push({pos:W,scale:.86+e()*.32,tierNorm:Ut,isInner:!1})}}const q=128;for(let U=0;U<q;U+=1){const Q=U/(q-1),D=Math.pow(Q,.92)*.86+.03,nt=.68+D*(i-.88)+(e()-.5)*.08,lt=Zi(D)*(.46+e()*.22),mt=U*2.39996+(e()-.5)*.35;N.push({pos:new C(Math.cos(mt)*lt,nt,Math.sin(mt)*lt),scale:1.14+e()*.26,tierNorm:D,isInner:!0})}if(N.length===0)for(let U=0;U<320;U+=1){const Q=U/320*.88+.03,D=.68+Q*(i-.88),nt=Zi(Q)*.84,lt=U*2.39996;N.push({pos:new C(Math.cos(lt)*nt,D,Math.sin(lt)*nt),scale:.9,tierNorm:Q,isInner:!1})}if(F.length>0){const U=G_(F,.0028),Q=new Qe({color:"#112218",roughness:.78,metalness:.12});Q.onBeforeCompile=nt=>{nt.uniforms.uTime=r.uTime,nt.uniforms.uWindTree=r.uWindTree,nt.uniforms.uTreeOmega=r.uTreeOmega,nt.vertexShader=nt.vertexShader.replace("#include <common>",`#include <common>
          attribute float aTier;
          uniform float uTime;
          uniform vec2 uWindTree;
          uniform float uTreeOmega;
          ${Cn}`).replace("#include <project_vertex>",`vec4 mvPosition = vec4( transformed, 1.0 );
          mvPosition.xyz += evalBoughDisplacement(mvPosition.xyz, aTier, uTime, uWindTree, uTreeOmega);
          mvPosition = modelViewMatrix * mvPosition;
          gl_Position = projectionMatrix * mvPosition;`)};const D=new Yt(U,Q);D.name="fairy-catenary-wires",n.add(D),s.push(U,Q)}const H=N.length,ot=new Jn(.012,10,8);ot.scale(.72,1.36,.72);const rt=new Float32Array(H),pt=new Float32Array(H),Lt=new Float32Array(H*2),Ot=new Float32Array(H*3),tt=[];for(let U=0;U<H;U+=1){const Q=N[U];Ot[U*3]=Q.pos.x,Ot[U*3+1]=Q.pos.y,Ot[U*3+2]=Q.pos.z,m.position.copy(Q.pos),m.rotation.set((e()-.5)*.25,e()*Math.PI*2,(e()-.5)*.25),m.scale.setScalar(Q.scale),m.updateMatrix(),tt.push(m.matrix.clone()),rt[U]=Q.tierNorm,pt[U]=e()*Math.PI*2,Lt[U*2]=e(),Lt[U*2+1]=Q.isInner?.35+e()*.35:e()}m.rotation.set(0,0,0),ot.setAttribute("aTier",new We(rt,1)),ot.setAttribute("aPhase",new We(pt,1)),ot.setAttribute("aSeed",new We(Lt,2));const st=new de({uniforms:r,toneMapped:!1,vertexShader:`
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
      ${Cn}
      ${Vr}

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
    `}),St=new Dn(ot,st,H);St.name="fairy-lights-2200k",tt.forEach((U,Q)=>St.setMatrixAt(Q,U)),St.instanceMatrix.needsUpdate=!0,n.add(St),s.push(ot,st);const at=new re;at.setAttribute("position",new ie(Ot,3)),at.setAttribute("aTier",new ie(rt,1)),at.setAttribute("aPhase",new ie(pt,1)),at.setAttribute("aSeed",new ie(Lt,2));const wt=new de({uniforms:{uTime:r.uTime,uLit:r.uLit,uWave:r.uWave,uTreeHeight:r.uTreeHeight,uWindTree:r.uWindTree,uTreeOmega:r.uTreeOmega,uPixelRatio:{value:1},uFocus:{value:11.4}},transparent:!0,depthWrite:!1,blending:Oe,toneMapped:!1,vertexShader:`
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
      uniform float uFocus;
      varying float vAlpha;
      varying float vTwinkle;
      varying float vGlintStrength;
      varying float vGlintRot;
      varying float vBlur;
      ${Cn}
      ${Vr}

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
        float depth = max(0.1, -mvPos.z);
        vBlur = (1. - smoothstep(1.2, 6., uFocus)) * smoothstep(0.09, 0.66, abs(depth - uFocus) / depth);
        gl_PointSize = clamp(px * 1.56 / max(1.85, depth) + vBlur * 35.0 * uPixelRatio, 4., 90.);
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vTwinkle;
      varying float vGlintStrength;
      varying float vGlintRot;
      varying float vBlur;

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
        float disc = (1. - smoothstep(0.66, 0.98, d)) * (0.21 + 0.12 * smoothstep(0.2, 0.76, d));
        lum = mix(lum * 1.45, disc * vAlpha, vBlur);
        gl_FragColor = vec4(col * lum, clamp(lum + 0.22, 0.0, 1.0));
      }
    `}),Ft=new Xi(at,wt);Ft.name="fairy-lights-halo",n.add(Ft),s.push(at,wt);const Rt=[.9,1.65,2.45,3.25,4.02],Z=[];for(let U=0;U<Rt.length;U+=1){const Q=Rt[U],D=U*1.9,nt=Math.max(.28,Zi(Q/i)*.36),lt=new Us("#ffaa52",0,5.8,1.65);lt.position.set(Math.cos(D)*nt,Q,Math.sin(D)*nt),n.add(lt),Z.push(lt)}return{group:n,update:(U,Q,D,nt,lt,mt,ut,Ut,Mt)=>{wt.uniforms.uFocus.value=Ut,wt.uniforms.uPixelRatio.value=Mt,r.uTime.value=U,r.uLit.value=Q,r.uWaveY.value=D,r.uWave.value=nt,r.uWindTree.value.copy(lt),r.uTreeOmega.value=mt;const L=ut?1.15:1;for(let w=0;w<Z.length;w+=1){const B=Z[w].position.y,W=kt.smoothstep(D-B+.25,-.35,.55),et=Math.exp(-Math.pow((B-D)*1.9,2))*(D>-.5&&D<5.2?1:0),K=Math.max(Q,W),xt=.92+.08*Math.sin(U*2+w*1.3);Z[w].intensity=(K*2.25*xt+et*5.6)*L}},dispose:()=>{s.forEach(U=>U.dispose())}}}const Xc=[{id:0,title:"初雪许愿球",to:"此刻抬头的你",message:"这一年辛苦啦。愿所有未竟的奔赴都在年末落下温柔句点，而你的心里永远亮着一盏不熄的暖灯。",from:"民航AI工程师",colorName:"香槟金珀",accentHex:"#f4c76e"},{id:1,title:"微醺红丝绒",to:"热爱生活的旅人",message:"圣诞老人说你今年的勇气值拉满了，所以特批一份：少一点内耗，多一点刚好凑巧的好运。",from:"民航AI工程师",colorName:"宝石绯红",accentHex:"#e24f63"},{id:2,title:"极光松语",to:"永远保持好奇的你",message:"雪落在松枝上很轻，风吹过远山很慢。愿你新岁有风可追、有梦可栖，也有随时停下来的底气。",from:"民航AI工程师",colorName:"祖母绿璃",accentHex:"#43c995"},{id:3,title:"珍珠星屑",to:"闪闪发光的旧友",message:"哪怕相隔千里、各自忙碌，只要抬头看看同一片冬夜，这份烫金色的祝福就能准时降落。",from:"民航AI工程师",colorName:"月白珍珠",accentHex:"#e8edf8"},{id:4,title:"琥珀壁炉",to:"怕冷的浪漫派",message:"壁炉柴火噼啪作响，热红酒刚好微温。祝你今晚吃好喝好睡个好觉，明天醒来全世界都温柔。",from:"民航AI工程师",colorName:"琥珀古铜",accentHex:"#ea9b52"},{id:5,title:"平流层星航",to:"逆风飞行的追梦者",message:"飞越所有颠簸与积雨云之后，万米高空永远是澄澈晴空。愿你起落安妥，所愿皆成航路。",from:"民航AI工程师",colorName:"星河湛蓝",accentHex:"#79b8ff"}];function X_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Y_(i){const t=i.map(o=>o.index?o.toNonIndexed():o.clone());let e=0;for(const o of t)e+=o.attributes.position.count;const n=new Float32Array(e*3),s=new Float32Array(e*3);let r=0;for(const o of t)o.attributes.normal||o.computeVertexNormals(),n.set(o.attributes.position.array,r*3),s.set(o.attributes.normal.array,r*3),r+=o.attributes.position.count,o.dispose();const a=new re;return a.setAttribute("position",new ie(n,3)),a.setAttribute("normal",new ie(s,3)),a}function Sh(i){const n=new qs(.18,.3,.24,24,4,!1),s=n.attributes.position;for(let u=0;u<s.count;u+=1){const f=s.getX(u),d=s.getY(u),g=s.getZ(u),v=Math.atan2(g,f),m=1+.045*Math.cos(v*10),M=kt.clamp((.04-d)/.16,0,1)*.095*Math.pow(Math.abs(Math.sin(v*5)),.72);s.setXYZ(u,f*m,d-M,g*m)}n.computeVertexNormals();const r=new Zr(.185,.028,6,18);r.rotateX(Math.PI/2),r.translate(0,.12,0);const a=new Zr(.115,.024,6,16);a.translate(0,.23,0);const o=Math.max(.36,i),c=new ls([new C(0,.21,-.02),new C(0,.31,.015),new C(0,o*.68,0),new C(0,o-.03,-.035),new C(0,o+.045,.01),new C(0,o-.01,.065)]),l=new js(c,16,.017,5,!1),h=Y_([n,r,a,l]);return n.dispose(),r.dispose(),a.dispose(),l.dispose(),h}function q_(){const i=new Jn(1,36,24),t=i.attributes.position;for(let e=0;e<t.count;e+=1){const n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.atan2(r,n),o=Math.sqrt(Math.max(0,1-s*s)),c=1+.044*Math.cos(a*18)*Math.pow(o,1.35);t.setXYZ(e,n*c,s*1.04,r*c)}return i.computeVertexNormals(),i}function $_(){const i=new Bc([new ht(0,-1.58),new ht(.11,-1.18),new ht(.36,-.62),new ht(.6,-.05),new ht(.56,.42),new ht(.28,.8),new ht(.16,.96),new ht(0,1.02)],28),t=i.attributes.position;for(let e=0;e<t.count;e+=1){const n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.atan2(r,n),o=Math.hypot(n,r),c=1+.036*Math.cos(a*14)*kt.smoothstep(o,.12,.55);t.setXYZ(e,n*c,s,r*c)}return i.computeVertexNormals(),i}function K_(i,t){const e=X_(8881225),n=new Ae;n.name="ornaments-system";const s=[],r=[],a=[],o=[],c=new Jn(1,28,22),l=q_(),h=$_(),u=Sh(.56),f=Sh(.72),d=new na(.36,1),g=Ku();s.push(c,l,h,u,f,d,g);const v=new Qe({color:"#e8c374",metalness:.94,roughness:.2});s.push(v);const m=[{tier:.36,angle:1.82},{tier:.56,angle:.94},{tier:.24,angle:-.92},{tier:.64,angle:-1.95},{tier:.42,angle:2.38},{tier:.72,angle:.12}],p=new Set,M=Z=>{let U=0,Q=1/0;for(let D=0;D<i.length;D+=1){if(p.has(D))continue;const nt=i[D],lt=Math.abs(nt.tierNorm-Z.tier)*2.2,mt=Math.abs(Math.atan2(Math.sin(nt.angle-Z.angle),Math.cos(nt.angle-Z.angle))),ut=lt+mt*.45;ut<Q&&(Q=ut,U=D)}return p.add(U),i[U]},y=Xc.map(Z=>({...Z}));m.forEach((Z,U)=>{const Q=M(Z),D=y[U],nt=Math.atan2(Q.position.x,Q.position.z),lt=new Ae;lt.position.copy(Q.position),lt.rotation.order="YXZ",lt.rotation.y=nt;const mt=.082,ut=.148,Ut=new Ln({color:new vt(D.accentHex),metalness:.1,roughness:.03,ior:1.54,reflectivity:1,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:3.4,transparent:!0,opacity:.65,depthWrite:!1});Ut.onBeforeCompile=_t=>{_t.fragmentShader=_t.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
        float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.7);
        gl_FragColor.a = mix(0.14, 0.92, fres);`)};const Mt=new Qe({color:new vt(D.accentHex),emissive:new vt(D.accentHex),emissiveIntensity:.16,roughness:.16,metalness:.35,flatShading:!0,toneMapped:!1}),L=new jr({map:g,color:new vt("#ffe8af"),blending:Oe,transparent:!0,opacity:.14,depthWrite:!1,toneMapped:!1});s.push(Ut,Mt,L);const w=new Yt(c,Ut);w.scale.setScalar(ut),w.position.y=-.22999999999999998,w.userData.wishIndex=U;const B=new Yt(d,Mt);B.scale.setScalar(ut*.88),B.position.copy(w.position);const W=12,et=new Float32Array(W*3);for(let _t=0;_t<W;_t+=1){const Wt=e()*Math.PI*2,Bt=Math.acos(2*e()-1),Qt=ut*(.32+e()*.45);et[_t*3]=Math.sin(Bt)*Math.cos(Wt)*Qt,et[_t*3+1]=w.position.y+Math.cos(Bt)*Qt,et[_t*3+2]=Math.sin(Bt)*Math.sin(Wt)*Qt}const K=new re;K.setAttribute("position",new ie(et,3));const xt=new Fu({color:"#ffe8ad",map:g,size:.042,transparent:!0,opacity:.88,alphaTest:.01,blending:Oe,depthWrite:!1}),dt=new Xi(K,xt);s.push(K,xt);const j=new ac(L);j.position.copy(w.position),j.scale.setScalar(ut*2.4);const Ht=new Yt(u,v);Ht.scale.setScalar(ut),Ht.position.y=-mt,lt.add(w,B,dt,j,Ht),n.add(lt),o.push(w);const ct=new _i({visible:!1}),gt=new Yt(c,ct);gt.scale.setScalar(ut*1.9),gt.position.copy(w.position),gt.userData.wishIndex=U,lt.add(gt),o.push(gt),s.push(ct);const Ct=mt+ut,Nt=9.81/Ct;r.push({basePos:Q.position.clone(),tierNorm:Q.tierNorm,radialYaw:nt,radius:Q.radius,lengthEff:Ct,omega0Sq:Nt,damp:2*.088*Math.sqrt(Nt),windGain:.75,thetaR:0,thetaT:0,velR:0,velT:0,pivot:lt,ornRadius:ut,dropLen:mt}),a.push({index:U,wish:D,hitMesh:w,pivot:lt,glowSpriteMat:L,coreMat:Mt,getWorldPosition:_t=>w.getWorldPosition(_t)})});const _=[new vt("#df1c3f"),new vt("#1eb37d"),new vt("#fff7ea"),new vt("#9ec7f7")],P=[new vt("#fae096"),new vt("#e6a255"),new vt("#d81e3c")],b=[new vt("#f7df9d"),new vt("#eef5ff"),new vt("#d92445")],A=new Ln({color:"#ffffff",emissive:"#381a08",emissiveIntensity:.1,metalness:.34,roughness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.8}),E=new Ln({color:"#ffffff",emissive:"#42280a",emissiveIntensity:.1,metalness:.8,roughness:.16,clearcoat:.92,clearcoatRoughness:.06,envMapIntensity:2.9}),S=new Ln({color:"#ffffff",emissive:"#3b240c",emissiveIntensity:.1,metalness:.56,roughness:.1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.8});s.push(A,E,S);const x=[],T=i.length;for(let Z=0;Z<i.length&&x.length<T;Z+=1){if(p.has(Z))continue;const U=i[Z];if(U.tierNorm>.91||U.tierNorm<.06||Z%5===1)continue;const Q=e(),D=Q<.22?"finial":Q<.56?"fluted":"smooth",nt=D==="finial"?.064+e()*.018:.078+(1-U.tierNorm)*.034+e()*.018,lt=nt*.72,mt=D==="finial"?b:D==="fluted"?P:_,ut=mt[(Z+Math.floor(e()*mt.length))%mt.length];x.push({anchor:U,kind:D,ornRadius:nt,dropLen:lt,color:ut})}const I=x.filter(Z=>Z.kind==="smooth").length,N=x.filter(Z=>Z.kind==="fluted").length,F=x.filter(Z=>Z.kind==="finial").length,V=new Dn(c,A,Math.max(1,I)),G=new Dn(l,E,Math.max(1,N)),q=new Dn(h,S,Math.max(1,F)),H=new Dn(f,v,Math.max(1,x.length));V.count=I,G.count=N,q.count=F,H.count=x.length,n.add(V,G,q,H);let ot=0,rt=0,pt=0;for(let Z=0;Z<x.length;Z+=1){const U=x[Z],Q=Math.atan2(U.anchor.position.x,U.anchor.position.z);let D=0;U.kind==="smooth"?(D=ot++,V.setColorAt(D,U.color)):U.kind==="fluted"?(D=rt++,G.setColorAt(D,U.color)):(D=pt++,q.setColorAt(D,U.color));const nt=U.dropLen+U.ornRadius,lt=9.81/nt*(.9+e()*.22),mt=.08+e()*.03;r.push({basePos:U.anchor.position.clone(),tierNorm:U.anchor.tierNorm,radialYaw:Q,radius:U.anchor.radius,lengthEff:nt,omega0Sq:lt,damp:2*mt*Math.sqrt(lt),windGain:.72+e()*.35,thetaR:0,thetaT:0,velR:0,velT:0,bodyKind:U.kind,bodyInstIdx:D,hwInstIdx:Z,ornRadius:U.ornRadius,dropLen:U.dropLen})}V.instanceColor&&(V.instanceColor.needsUpdate=!0),G.instanceColor&&(G.instanceColor.needsUpdate=!0),q.instanceColor&&(q.instanceColor.needsUpdate=!0);const Lt=new C,Ot=new fn(0,0,0,"YXZ"),tt=new os,st=new C,St=new C(1,1,1),at=new te,wt=new te,Ft=new te,Rt=new C;return{group:n,wishHandles:a,hitTargets:o,updateWishes:Z=>{for(let U=0;U<a.length;U+=1){const Q=Z[U];Q&&(a[U].wish=Q,a[U].coreMat.color.set(Q.accentHex),a[U].coreMat.emissive.set(Q.accentHex))}},update:(Z,U,Q,D,nt,lt,mt,ut,Ut,Mt,L)=>{const w=Math.min(Z,.04),B=2,W=w/B,et=kt.clamp(D,-5.5,5.5),K=kt.clamp(Q,-18,18);for(let dt=0;dt<r.length;dt+=1){const j=r[dt],Ht=j.radialYaw+nt,ct=Math.sin(Ht),gt=Math.cos(Ht),Ct=lt*ct+mt*gt,Nt=lt*gt-mt*ct,_t=Math.min(4.2,et*et*j.radius/j.lengthEff),Wt=kt.clamp(-K*j.radius/j.lengthEff,-6.5,6.5);for(let yt=0;yt<B;yt+=1){const J=-j.omega0Sq*Math.sin(j.thetaR)-j.damp*j.velR+_t*Math.cos(j.thetaR)+Ct*j.windGain,it=-j.omega0Sq*Math.sin(j.thetaT)-j.damp*j.velT+Wt*Math.cos(j.thetaT)+Nt*j.windGain;j.velR+=J*W,j.velT+=it*W,j.thetaR+=j.velR*W,j.thetaT+=j.velT*W}const Bt=Math.sin(U*1.15+dt*.8)*.012,Qt=-.5*Math.tanh(j.thetaR/.5)+Bt*.45,O=.5*Math.tanh(j.thetaT/.5)+Bt;if(N_(j.basePos,j.tierNorm,U,ut.x,ut.y,et,Lt),st.copy(j.basePos).add(Lt),j.pivot)j.pivot.position.copy(st),j.pivot.rotation.y=j.radialYaw,j.pivot.rotation.x=Qt,j.pivot.rotation.z=O;else if(j.bodyKind!==void 0&&j.bodyInstIdx!==void 0&&j.hwInstIdx!==void 0){Ot.set(Qt,j.radialYaw,O,"YXZ"),tt.setFromEuler(Ot),at.compose(st,tt,St);const yt=-(j.dropLen+(j.bodyKind==="finial"?j.ornRadius*1.02:j.ornRadius));wt.makeScale(j.ornRadius,j.ornRadius,j.ornRadius),wt.setPosition(0,yt,0),Ft.multiplyMatrices(at,wt),j.bodyKind==="smooth"?V.setMatrixAt(j.bodyInstIdx,Ft):j.bodyKind==="fluted"?G.setMatrixAt(j.bodyInstIdx,Ft):q.setMatrixAt(j.bodyInstIdx,Ft);const J=j.ornRadius*(j.bodyKind==="finial"?.78:1);wt.makeScale(J,j.ornRadius,J),wt.setPosition(0,-j.dropLen,0),Ft.multiplyMatrices(at,wt),H.setMatrixAt(j.hwInstIdx,Ft)}}V.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,q.instanceMatrix.needsUpdate=!0,H.instanceMatrix.needsUpdate=!0;const xt=.05+Ut*.28;A.emissiveIntensity=xt,E.emissiveIntensity=xt,S.emissiveIntensity=xt;for(let dt=0;dt<a.length;dt+=1){const j=a[dt];j.pivot.getWorldPosition(Rt);const Ht=Rt.y,ct=kt.smoothstep(Mt-Ht+.35,-.25,.5),gt=Math.max(Ut,ct),Ct=L===dt?1:0,Nt=.86+.14*Math.sin(U*2.4+dt*1.1),_t=j.wish.isPersonal?.48:0;j.coreMat.emissiveIntensity=.16+gt*1.85*Nt+Ct*1.15+_t,j.glowSpriteMat.opacity=.08+gt*.42*Nt+Ct*.32+(j.wish.isPersonal?.14:0)}},dispose:()=>{s.forEach(Z=>Z.dispose())}}}function j_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wh(i){const t=Math.max(1e-5,i()),e=i();return Math.sqrt(-2*Math.log(t))*Math.cos(Math.PI*2*e)}function Z_(i){const t=j_(551225),e=new Ae;e.name="miracle-particles";const n=[],s=2480,r=new yp,a=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]);r.setAttribute("position",new ie(a,3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=s;const o=new Float32Array(s*4),c=new Float32Array(s*3);for(let nt=0;nt<s;nt+=1){const lt=wh(t),mt=t()<.18?2.25:1;o[nt*4+0]=nt/s,o[nt*4+1]=nt%5<3?0:nt%2?-.19:.16,o[nt*4+2]=kt.clamp(lt*mt,-3.1,3.1),o[nt*4+3]=t(),c[nt*3+0]=t()*Math.PI*2,c[nt*3+1]=t(),c[nt*3+2]=(t()-.5)*.45}r.setAttribute("aRibbon",new We(o,4)),r.setAttribute("aMeta",new We(c,3));const l={uTime:{value:0},uCharge:{value:0},uChargeTarget:{value:new C(0,1.8,1.4)},uWave:{value:-1},uLit:{value:0},uWind:{value:0},uSwirlOffset:{value:0},uTreeHeight:{value:i},uFocusDist:{value:11.4},uAperture:{value:.085},uResolution:{value:new ht(1440,900)},uFovRad:{value:40*Math.PI/180},uRayNeo:{value:0}},h=new de({uniforms:l,transparent:!0,depthWrite:!1,blending:Oe,toneMapped:!1,vertexShader:`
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
        float s = fract(s0 + t * (0.047 + 0.005 * pSeed) + 0.048 * uLit);
        // Capped cleanly at treeHeight + 0.18m so stardust crowns Bethlehem Star and NEVER invades top UI title!
        float y = 0.42 + s * (uTreeHeight + 0.13);
        float rFir = 1.9 * pow(max(0.02, 1.0 - s * 0.975), 0.84);
        // Float 18-32cm outside bough tips so the 3 ascending golden ribbons frame the tree gracefully!
        float rSpine = rFir * 1.24 + 0.32 * pow(1.0 - s, 0.48) + 0.12;
        float theta = streamPhi + 6.2831853 * 3.62 * pow(s, 1.03) - t * 0.29
                    - uSwirlOffset + gaussR * 0.056;

        float loose = step(0.001, abs(streamPhi));
        float sigmaR = (0.022 + 0.073 * loose) * gaussR;
        vec3 spinePos = vec3(
          cos(theta) * (rSpine + sigmaR),
          y + gaussR * (0.014 + 0.049 * loose),
          sin(theta) * (rSpine + sigmaR)
        );
        vec3 base = spinePos + curlFlow(spinePos, t) * (0.031 + 0.085 * loose);
        base.x += uWind * 0.22 * s;

        // Smooth birth & crown dissolve (eliminates mod(y, 5.8) teleportation pops!)
        streamEnv = smoothstep(0.0, 0.085, s) * (1.0 - smoothstep(0.91, 0.998, s));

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
          float hRad = (2.34 * pow(max(0.03, 1.0 - s0 * 0.96), 0.79)) + 0.2 + gaussR * 0.047;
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
        float baseWorldR = 0.017 + magPow * 0.047 + helixMask * 0.026 + activeCharge * 0.014;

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
        float rawStretch = clamp(1.0 + speedPx * 0.085 * motionGain, 1.0, 4.2);
        // Keep out-of-focus bokeh discs softly circular instead of flattened flying saucers!
        float stretch = mix(rawStretch, 1.0, vBokehFactor * 0.85);
        vEnergyScale /= sqrt(stretch);

        vec2 quadPx = (dir2D * (position.x * stretch) + perp2D * position.y) * (finalRadiusPx * 2.0);
        clipNow.xy += (quadPx / max(vec2(1.0), uResolution * 0.5)) * clipNow.w;
        gl_Position = clipNow;

        float twinkle = 0.74 + 0.26 * sin(uTime * (2.2 + aMeta.y * 1.8) + aMeta.x * 7.0);
        float envMix = mix(streamEnv, 1.0, clamp(activeCharge + helixMask, 0.0, 1.0));
        // Localized diorama envelope in RayNeo AR mode so outer corners remain pure #000000
        float arBound = uRayNeo > 0.5 ? (1.0 - smoothstep(2.35, 3.05, length(posNow.xz))) : 1.0;

        // Gaussian spine concentration so the 3 helical ribbons read clearly with soft outer mist
        float spineCore = exp(-aRibbon.z * aRibbon.z * 0.22);
        float pulse = pow(0.5 + 0.5 * cos(10.6 * posNow.y - uTime * 3.4), 5.0);
        float lead = mix(0.5, 1.2 + 0.65 * pulse, 1.0 - step(0.001, abs(aRibbon.y)));
        float nearFade = uRayNeo > 0.5 ? smoothstep(0.52, 0.8, zView / uFocusDist) : smoothstep(0.22, 1.12, zView);
        vAlpha = arBound * envMix * nearFade * (
          mix(0.115, 1.16, uLit) * lead * (0.38 + 0.72 * magPow) * (0.48 + 0.62 * spineCore) * twinkle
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

        vec3 deepGold  = vec3(1.0, 0.38, 0.046);
        vec3 champagne = vec3(1.0, 0.78, 0.36);
        vec3 ivoryCore = vec3(1.0, 0.97, 0.88);
        vec3 baseCol = mix(deepGold, champagne, vWarm);
        vec3 col = mix(baseCol, ivoryCore, clamp(sharpPSF * (1.0 - vBokehFactor) * 0.55 + glint * 0.5, 0.0, 1.0));

        float energy = (psf + glint) * vAlpha * vEnergyScale;
        gl_FragColor = vec4(col * energy * 1.35, clamp(energy, 0.0, 1.0));
      }
    `}),u=new Yt(r,h);u.name="golden-stardust",u.frustumCulled=!1,e.add(u),n.push(r,h);const f=740,d=new Float32Array(f*3),g=new Float32Array(f*3);for(let nt=0;nt<f;nt+=1){d[nt*3]=(t()-.5)*14.5,d[nt*3+1]=t()*9.2-.4,d[nt*3+2]=(t()-.5)*13-.6;const lt=t();g[nt*3]=.34+lt*.46,g[nt*3+1]=t()*Math.PI*2,g[nt*3+2]=.008+Math.pow(t(),1.8)*.015}const v=new re;v.setAttribute("position",new ie(d,3)),v.setAttribute("aMeta",new ie(g,3));const m={uTime:{value:0},uWindOffset:{value:0},uLit:{value:0},uFocusDist:{value:11.4},uAperture:{value:.085},uViewportHeight:{value:900},uFovRad:{value:40*Math.PI/180},uRayNeo:{value:0}},p=new de({uniforms:m,transparent:!0,depthWrite:!1,blending:Oe,vertexShader:`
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
        float face = uRayNeo > 0.5 ? smoothstep(0.58, 0.84, zView / uFocusDist) : 1.0;
        float edge = 1.0 - smoothstep(0.84, 1., abs(gl_Position.x / max(0.1, gl_Position.w)));
        vAlpha = vertEnv * arMask * face * edge * (0.28 + 0.27 * abs(sin(phase + uTime)));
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
    `}),M=new Xi(v,p);M.name="bokeh-snow",e.add(M),n.push(v,p);const y=55,_=new Float32Array(y*3),P=new Float32Array(y*4);for(let nt=0;nt<y;nt+=1){const mt=(nt%2===0?1:-1)*(.52+Math.pow(t(),.72)*3.15);_[nt*3+0]=mt,_[nt*3+1]=t()*6.4,_[nt*3+2]=2.2+t()*2.3,P[nt*4+0]=.26+t()*.42,P[nt*4+1]=t()*Math.PI*2,P[nt*4+2]=.032+Math.pow(t(),1.3)*.038,P[nt*4+3]=.16+t()*.28}const b=new re;b.setAttribute("position",new ie(_,3)),b.setAttribute("aMeta",new ie(P,4));const A={uTime:{value:0},uWindOffset:{value:0},uLit:{value:0},uViewportHeight:{value:900},uFovRad:{value:40*Math.PI/180},uRayNeo:{value:0},uFocusDist:l.uFocusDist,uCamPos:{value:new C(0,2.66,11.4)},uCamRight:{value:new C(1,0,0)},uCamUp:{value:new C(0,1,0)},uCamForward:{value:new C(0,0,-1)}},E=new de({uniforms:A,transparent:!0,depthWrite:!1,blending:Oe,vertexShader:`
      attribute vec4 aMeta;
      uniform float uTime;
      uniform float uWindOffset;
      uniform float uViewportHeight;
      uniform float uFovRad;
      uniform float uRayNeo;
      uniform float uFocusDist;
      uniform vec3 uCamPos;
      uniform vec3 uCamRight;
      uniform vec3 uCamUp;
      uniform vec3 uCamForward;
      varying float vAlpha;
      varying float vWarmMix;
      varying float vDepthNorm;

      void main() {
        float speed = aMeta.x;
        float phase = aMeta.y;
        float worldR = aMeta.z;
        float swayAmp = aMeta.w;

        // Project a world-space drift onto the local shell. Translation and
        // tilt now move the near flakes independently of the background.
        float layer = (position.z - 2.2) / 2.3;
        float zShell = uRayNeo > 0.5 ? mix(0.76, 0.94, layer) * uFocusDist
          : min(position.z, max(0.65, uFocusDist * (0.63 + 0.45 * layer)));
        float spreadX = uRayNeo > 0.5 ? 2.4 : 3.8;
        vec2 slide = vec2(dot(uCamPos, uCamRight), dot(uCamPos, uCamUp));
        slide += vec2(uCamForward.x, uCamForward.y) * 1.45;
        float localX = mod(position.x - 0.66 * slide.x + uWindOffset * (0.72 + speed * 0.4)
          + sin(uTime * 0.55 + phase) * swayAmp + spreadX, spreadX * 2.0) - spreadX;
        float localY = mod(position.y - 0.68 * slide.y - uTime * speed + 3.2, 6.4) - 3.2;
        float localZ = zShell + sin(uTime * 0.35 + phase * 1.4) * min(0.14, 0.03 * zShell);
        vec3 worldPos = uCamPos + uCamForward * localZ + uCamRight * localX + uCamUp * localY;
        vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float zView = max(1.8, -mvPos.z);
        // Stronger defocus at 2.2m -> creamy macro aperture bokeh discs!
        float depthNorm = uRayNeo > 0.5
          ? (1.0 - smoothstep(5.8, 8.8, zView))
          : (1.0 - smoothstep(2.2, 4.5, zView));
        float sizeGain = uRayNeo > 0.5 ? 1.45 : (1.85 + 1.55 * depthNorm);
        float pxDiam = ((worldR * sizeGain) * uViewportHeight) / (zView * 2.0 * tan(0.5 * uFovRad));
        gl_PointSize = clamp(pxDiam * 2.0, uRayNeo > 0.5 ? 10.0 : 12.0, uRayNeo > 0.5 ? 28.0 : 48.0);

        float edgeFade = smoothstep(spreadX, spreadX * 0.62, abs(localX)) * smoothstep(3.2, 1.9, abs(localY));
        // Gentle attenuation right at center axis so foreground bokeh never blocks the star or wish orbs
        float centerClear = mix(0.42, 1.0, smoothstep(0.32, 1.15, length(vec2(localX, localY))));
        // Keep RayNeo stereo edges clean (never harsh against black Micro-OLED center divider)
        float arGuard = uRayNeo > 0.5 ? smoothstep(2.4, 0.9, abs(localX)) * 0.45 : 1.0;

        vDepthNorm = depthNorm;
        vWarmMix = fract(phase * 1.37);
        float screenEdge = 1. - smoothstep(0.79, 1.0, abs(gl_Position.x / max(0.1, gl_Position.w)));
        vAlpha = edgeFade * centerClear * arGuard * screenEdge * mix(0.095, 0.215, 1.0 - depthNorm * 0.35);
      }
    `,fragmentShader:`
      uniform float uLit;
      varying float vAlpha;
      varying float vWarmMix;
      varying float vDepthNorm;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float r = length(uv) * 2.0;
        if (r > 1.0 || vAlpha <= 0.002) discard;

        // Soft optical aperture disc with delicate bright spherical-aberration ring edge
        float body = smoothstep(1.0, 0.38, r) * (0.64 + 0.28 * (1.0 - vDepthNorm));
        float rimRing = exp(-pow((r - 0.72) * 5.0, 2.0)) * 0.38;
        float shape = mix(body + rimRing, smoothstep(1.0, 0.12, r), 0.25);

        vec3 icy = vec3(0.84, 0.92, 1.0);
        vec3 amber = vec3(1.0, 0.89, 0.62);
        vec3 col = mix(icy, amber, uLit * (0.30 + 0.46 * vWarmMix));
        float a = shape * vAlpha * 1.45;
        gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
      }
    `}),S=new Xi(b,E);S.name="foreground-bokeh-snow",S.frustumCulled=!1,S.renderOrder=10,e.add(S),n.push(b,E);const x=85,T=new Float32Array(x*3),I=new Float32Array(x*4);for(let nt=0;nt<x;nt+=1){const lt=nt/x*Math.PI*2+(t()-.5)*.18,mt=11.5+t()*10.5,ut=.25+Math.pow(t(),1.25)*8.2;T[nt*3+0]=Math.cos(lt)*mt,T[nt*3+1]=ut,T[nt*3+2]=Math.sin(lt)*mt;const Ut=t()>.72;I[nt*4+0]=Ut?.55+t()*.45:.22+t()*.28,I[nt*4+1]=t()*Math.PI*2,I[nt*4+2]=t(),I[nt*4+3]=Ut?.65+t()*.35:.3+t()*.4}const N=new re;N.setAttribute("position",new ie(T,3)),N.setAttribute("aMeta",new ie(I,4));const F={uTime:{value:0},uLit:{value:0},uViewportHeight:{value:900},uFovRad:{value:40*Math.PI/180}},V=new de({uniforms:F,transparent:!0,depthWrite:!1,blending:Oe,vertexShader:`
      attribute vec4 aMeta;
      uniform float uTime;
      uniform float uLit;
      uniform float uViewportHeight;
      uniform float uFovRad;
      varying float vAlpha;
      varying float vWarmSeed;

      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.28 + aMeta.y) * 0.22;
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float zView = max(4.0, -mvPos.z);
        float pxDiam = (aMeta.x * uViewportHeight) / (zView * 2.0 * tan(0.5 * uFovRad));
        gl_PointSize = clamp(pxDiam * 2.0, 14.0, 86.0);

        float breath = 0.74 + 0.26 * sin(uTime * (0.45 + aMeta.z * 0.55) + aMeta.y);
        // Keep backdrop calm behind top UI title text
        float highCalm = smoothstep(8.2, 4.8, p.y);
        vWarmSeed = aMeta.z;
        float edge = 1.0 - smoothstep(0.78, 1.0, abs(gl_Position.x / max(0.1, gl_Position.w)));
        vAlpha = aMeta.w * breath * highCalm * edge * mix(0.06, 0.36, uLit);
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying float vWarmSeed;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float r = length(uv) * 2.0;
        if (r > 1.0 || vAlpha <= 0.002) discard;

        // Creamy distant prime-lens bokeh orb with warm luminous halo (never dull grey!)
        float orb = smoothstep(1.0, 0.68, r) * (0.68 + 0.34 * smoothstep(0.42, 0.86, r));
        float core = exp(-r * r * 3.8) * 0.34;
        vec3 champagne = vec3(1.0, 0.76, 0.30);
        vec3 honeyAmber = vec3(1.0, 0.54, 0.16);
        vec3 winterBlue = vec3(0.36, 0.64, 1.0);
        vec3 col = vWarmSeed < 0.82
          ? mix(champagne, honeyAmber, vWarmSeed / 0.82)
          : mix(champagne, winterBlue, (vWarmSeed - 0.82) / 0.18);

        float a = (orb + core) * vAlpha;
        gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
      }
    `}),G=new Xi(N,V);G.name="warm-backdrop-bokeh",G.frustumCulled=!1,n.push(N,V);const q=new Ae;q.name="celestial-starfield-dome",q.add(G);const H=3500,ot=new Float32Array(H*3),rt=new Float32Array(H*4),pt=new Float32Array(H*4),Lt=new C(.26,.8,.2).normalize(),Ot=new C().crossVectors(Lt,new C(0,1,0)).normalize(),tt=new C().crossVectors(Lt,Ot).normalize(),st=new C,St=30.5;let at=0,wt=0;for(;at<H&&wt<H*8;){if(wt+=1,t()<.64){const W=t()*Math.PI*2,et=kt.clamp(wh(t)*.22,-.68,.68),K=Math.cos(et);st.set(0,0,0).addScaledVector(Ot,Math.cos(W)*K).addScaledVector(tt,Math.sin(W)*K).addScaledVector(Lt,Math.sin(et)).normalize()}else{const W=t()*Math.PI*2,K=1-t()*.96,xt=Math.sqrt(Math.max(0,1-K*K));st.set(Math.cos(W)*xt,K,Math.sin(W)*xt).normalize()}if(st.y<.055)continue;const lt=st.y>.22&&st.y<.56&&Math.abs(st.x)<.28&&st.z<-.2;if(lt&&t()<.43)continue;let mt=t();(lt||st.y<.18)&&(mt*=.82);let ut=0,Ut=.1,Mt=1.4;if(mt<.84){const W=mt/.84;Ut=.15+.32*Math.pow(W,2),Mt=1.25+1.15*Math.pow(W,1.6)}else if(mt<.968){ut=1;const W=(mt-.84)/.128;Ut=.52+.62*Math.pow(W,1.6),Mt=2.6+2.6*W}else{ut=2;const W=(mt-.968)/.032;Ut=1.28+1.15*Math.pow(W,1.3),Mt=12+13*W}const L=kt.smoothstep(st.y,.05,.19),w=st.y<.24&&Math.abs(st.x)>.42?.32:1;Ut*=L*w;const B=at;ot[B*3+0]=st.x*St,ot[B*3+1]=st.y*St,ot[B*3+2]=st.z*St,rt[B*4+0]=Ut,rt[B*4+1]=Mt,rt[B*4+2]=ut,rt[B*4+3]=t(),pt[B*4+0]=(t()-.5)*.35,pt[B*4+1]=t(),pt[B*4+2]=.08+t()*.24,pt[B*4+3]=t()*Math.PI*2,at+=1}const Ft=new re;Ft.setAttribute("position",new ie(ot.subarray(0,at*3),3)),Ft.setAttribute("aStarA",new ie(rt.subarray(0,at*4),4)),Ft.setAttribute("aStarB",new ie(pt.subarray(0,at*4),4));const Rt={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},Z=new de({uniforms:Rt,transparent:!0,depthWrite:!1,blending:Oe,toneMapped:!1,vertexShader:`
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
        float edge = 1.0 - smoothstep(0.84, 1.0, abs(gl_Position.x / max(0.1, gl_Position.w)));
        vLuminosity *= edge;
        gl_PointSize = aStarA.y * uPixelRatio * (vTier < 1.5 ? 1.42 : 1.0);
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
        gl_FragColor = vec4(col * energy, 0.82);
      }
    `}),U=new Xi(Ft,Z);U.frustumCulled=!1,q.add(U),n.push(Ft,Z);let Q=0,D=0;return{group:e,backdropBokehGroup:q,update:({dt:nt,time:lt,charge:mt,chargeTarget:ut,waveProgress:Ut,lit:Mt,windVel:L,treeOmega:w,absoluteSwirl:B,focusDist:W,aperture:et,viewportWidth:K,viewportHeight:xt,fovRad:dt,rayNeo:j,camPos:Ht,camForward:ct,camRight:gt,camUp:Ct})=>{const Nt=Math.min(nt,.05);Q+=L*Nt,D=B??D+(w*.42+L*.16)*Nt,l.uTime.value=lt,l.uCharge.value=mt,l.uChargeTarget.value.copy(ut),l.uWave.value=Ut,l.uLit.value=Mt,l.uWind.value=L,l.uSwirlOffset.value=D,l.uFocusDist.value=W,l.uAperture.value=et,l.uResolution.value.set(K,xt),l.uFovRad.value=dt,l.uRayNeo.value=j?1:0,m.uTime.value=lt,m.uWindOffset.value=Q,m.uLit.value=Mt,m.uFocusDist.value=W,m.uAperture.value=et,m.uViewportHeight.value=xt,m.uFovRad.value=dt,m.uRayNeo.value=j?1:0,A.uTime.value=lt,A.uWindOffset.value=Q,A.uLit.value=Mt,A.uViewportHeight.value=xt,A.uFovRad.value=dt,A.uRayNeo.value=j?1:0,A.uCamPos.value.copy(Ht),A.uCamRight.value.copy(gt),A.uCamUp.value.copy(Ct),A.uCamForward.value.copy(ct),F.uTime.value=lt,F.uLit.value=Mt,F.uViewportHeight.value=xt,F.uFovRad.value=dt,Rt.uTime.value=lt,Rt.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2),q.visible=!j},dispose:()=>{n.forEach(nt=>nt.dispose())}}}function bh(i=1){const t=[],e=(o,c,l,h,u,f,d,g,v)=>{t.push(o*i,c*i,l*i,h*i,u*i,f*i,d*i,g*i,v*i)},n=(o,c,l,h,u,f=.28)=>{const d=o.clone().normalize();let g=new C().crossVectors(d,c);g.lengthSq()<1e-5&&(g=new C().crossVectors(d,new C(1,0,0))),g.normalize();const v=new C().crossVectors(g,d).normalize(),m=d.clone().multiplyScalar(l),p=l*f,M=d.clone().multiplyScalar(p),y=M.clone().addScaledVector(g,h),_=M.clone().addScaledVector(v,u),P=M.clone().addScaledVector(g,-h),b=M.clone().addScaledVector(v,-u),A=g.clone().multiplyScalar(h*.62).addScaledVector(d,.018),E=v.clone().multiplyScalar(u*.62).addScaledVector(d,.018),S=g.clone().multiplyScalar(-h*.62).addScaledVector(d,.018),x=v.clone().multiplyScalar(-u*.62).addScaledVector(d,.018),T=[A,E,S,x],I=[y,_,P,b];for(let N=0;N<4;N+=1){const F=(N+1)%4;e(T[N].x,T[N].y,T[N].z,T[F].x,T[F].y,T[F].z,I[F].x,I[F].y,I[F].z),e(T[N].x,T[N].y,T[N].z,I[F].x,I[F].y,I[F].z,I[N].x,I[N].y,I[N].z),e(I[N].x,I[N].y,I[N].z,I[F].x,I[F].y,I[F].z,m.x,m.y,m.z)}},s=new C(0,0,1),r=new C(0,1,0);n(new C(0,1,0),s,.5,.064,.058,.24),n(new C(0,-1,0),s,.41,.058,.054,.25),n(new C(1,0,0),s,.36,.054,.05,.26),n(new C(-1,0,0),s,.36,.054,.05,.26),n(new C(1,1,0),s,.24,.038,.036,.28),n(new C(-1,1,0),s,.24,.038,.036,.28),n(new C(1,-1,0),s,.23,.038,.036,.28),n(new C(-1,-1,0),s,.23,.038,.036,.28),n(new C(0,0,1),r,.26,.044,.044,.27),n(new C(0,0,-1),r,.26,.044,.044,.27);for(const o of[-1,1])for(const c of[-1,1])n(new C(o*.7,c*.8,1),r,.145,.024,.024,.3),n(new C(o*.7,c*.8,-1),r,.145,.024,.024,.3);const a=new re;return a.setAttribute("position",new qt(t,3)),a.computeVertexNormals(),a}function J_(){const i=[];for(let s=0;s<=64;s+=1){const r=s/64,a=-.34+r*.22,o=kt.lerp(.046,.015,Math.pow(r,.85)),c=r*Math.PI*2*3.5;i.push(new C(Math.cos(c)*o,a,Math.sin(c)*o))}i.push(new C(0,-.09,0)),i.push(new C(0,-.03,0));const n=new ls(i);return new js(n,72,.0062,7,!1)}function Q_(i){const t=new Ae;t.name="crystal-bethlehem-star",t.position.set(0,i+.285,0);const e=[],n={uActive:{value:0}},s=new Ln({color:new vt("#fff7e2"),emissive:new vt("#f5b955"),emissiveIntensity:.16,metalness:.08,roughness:.03,ior:2.15,reflectivity:1,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:3.5,transparent:!0,opacity:.85,flatShading:!0,toneMapped:!1});s.onBeforeCompile=I=>{I.uniforms.uActive=n.uActive,I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
uniform float uActive;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 xmasFacetN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        float ndv = clamp(abs(dot(xmasFacetN, normalize(vViewPosition))), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 2.4);
        vec3 prismWarm = vec3(1.0, 0.84, 0.48);
        vec3 prismIce  = vec3(0.96, 0.98, 1.0);
        vec3 prismRim  = mix(prismWarm, prismIce, fresnel * 0.55) * fresnel * (0.28 + uActive * 1.35);
        totalEmissiveRadiance += prismRim;`)};const r=new Qe({color:new vt("#f3ce7b"),emissive:new vt("#b87d28"),emissiveIntensity:.1,metalness:.94,roughness:.17,flatShading:!0}),a=new Qe({color:new vt("#fff9e6"),emissive:new vt("#ffd87d"),emissiveIntensity:.65,metalness:.25,roughness:.06,flatShading:!0,toneMapped:!1});e.push(s,r,a);const o=J_(),c=new Yt(o,r);t.add(c),e.push(o);const l=new Ae;t.add(l);const h=bh(1),u=new Yt(h,s);l.add(u),e.push(h);const f=bh(.54),d=new Yt(f,r);l.add(d),e.push(f);const g=new zc(.054,0),v=new Yt(g,a);l.add(v),e.push(g);const m=Ku(),p=new yi(1.18,1.18),M=new _i({map:m,color:new vt("#ffe7ad"),blending:Oe,transparent:!0,opacity:.04,depthWrite:!1,side:Fe,toneMapped:!1}),y=new Yt(p,M),_=new Yt(p,M);_.rotation.y=Math.PI/2,l.add(y,_),e.push(p,M);const P=new jr({map:m,color:new vt("#ffe7ad"),blending:Oe,transparent:!0,opacity:.05,depthWrite:!1,toneMapped:!1}),b=new ac(P);b.scale.set(.95,.95,1),t.add(b);const A=new jr({map:m,color:new vt("#ffdca0"),blending:Oe,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),E=new ac(A);E.scale.set(2.15,.34,1),t.add(E),e.push(m,P,A);const S=new Us("#ffd27c",0,6.2,1.6);S.position.set(0,.02,0),t.add(S);let x=0,T=0;return{group:t,update:(I,N,F,V,G=0,q)=>{const H=Math.max(0,Math.min(.05,I-T));T=I;const ot=kt.smoothstep(F-(i-.15),-.3,.45),rt=Math.max(N,ot),pt=.93+.07*Math.sin(I*2.1);n.uActive.value=rt+V*.8,s.emissiveIntensity=(.08+rt*.53+V*2.1)*pt,r.emissiveIntensity=.05+rt*.44+V*.95,a.emissiveIntensity=(.22+rt*1.45+V*2.2)*pt,P.opacity=.03+rt*.38*pt+V*.36;const Lt=.95+rt*.93*pt+V*1.05;b.scale.set(Lt,Lt,1),M.opacity=rt*.22*pt+V*.25;const Ot=.85+rt*.32*pt+V*.65;y.scale.setScalar(Ot),_.scale.setScalar(Ot),A.opacity=rt*.2*pt+V*.28,E.scale.set((2.15+V*1.1)*Math.max(.2,rt),(.32+V*.12)*Math.max(.2,rt),1),S.intensity=rt*1.18*pt+V*4.2;const tt=.14+V*1.85;x=q??x+tt*H,l.rotation.y=x,v.rotation.y=-x*2.2,t.rotation.z=kt.clamp(-G*.024+Math.sin(I*1.15)*.012,-.1,.1)},dispose:()=>{e.forEach(I=>I.dispose())}}}function Pr(i,t,e,n,s){const r=Math.exp(-n*s),a=i.x-e.x,o=i.y-e.y,c=i.z-e.z,l=t.x+n*a,h=t.y+n*o,u=t.z+n*c;i.set(e.x+(a+l*s)*r,e.y+(o+h*s)*r,e.z+(c+u*s)*r),t.set((t.x-l*n*s)*r,(t.y-h*n*s)*r,(t.z-u*n*s)*r)}function Es(i,t,e,n,s){const r=Math.exp(-n*s),a=i-e,o=t+n*a;return[e+(a+o*s)*r,(t-o*n*s)*r]}const tx={uniforms:{tDiffuse:{value:null},uStrength:{value:.4},uStereoDivider:{value:0},uFullWidth:{value:1440}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uStereoDivider;
    uniform float uFullWidth;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec2 centered = vUv - 0.5;
      float vig = 1.0 - dot(centered, centered) * uStrength * 1.45;
      vec3 col = tex.rgb * clamp(vig, 0.0, 1.0);
      // Hard 2-physical-pixel zero-light Micro-OLED divider applied POST-BLOOM in SBS 3D mode!
      if (uStereoDivider > 0.5) {
        float halfPx = 1.0 / max(2.0, uFullWidth);
        float seam = step(halfPx, abs(vUv.x - 0.5));
        col *= seam;
      }
      gl_FragColor = vec4(col, 1.0);
    }
  `};class ex extends us{constructor(e,n){super();Y(this,"scene");Y(this,"camera");Y(this,"leftCam",new Ue);Y(this,"rightCam",new Ue);Y(this,"rightAxis",new C);Y(this,"reference",new C);Y(this,"sample",new C);Y(this,"focus",11.4);Y(this,"enabledSBS",!1);Y(this,"depthScale",Mo.standard);Y(this,"lastDebugInfo",{eyeWidth:0,eyeHeight:0,ipdMeters:0,convergenceMeters:0,leftBounds:[0,0],rightBounds:[0,0],verticalParallaxMaxDiff:0});this.scene=e,this.camera=n,this.needsSwap=!1}pickCamera(e){if(!this.enabledSBS)return this.camera;const n=e.x<0;return e.x=e.x*2+(n?1:-1),n?this.leftCam:this.rightCam}measureVerticalParallax(){let e=0;for(const n of[.7,1,1.4]){this.reference.set(.28*n,.43-n*.34,-n*this.focus).applyMatrix4(this.camera.matrixWorld);const s=this.sample.copy(this.reference).project(this.leftCam).y,r=this.sample.copy(this.reference).project(this.rightCam).y;e=Math.max(e,Math.abs(s-r))}return e}render(e,n,s){if(!this.enabledSBS){e.setRenderTarget(s),e.render(this.scene,this.camera);return}const r=bd(s.width,s.height),a=r.eyeWidth/r.eyeHeight,{ipdMeters:o,convergenceMeters:c}=Td(this.focus,this.depthScale),l=sl({eye:"left",ipdMeters:o,convergenceMeters:c,verticalFovDeg:this.camera.fov,eyeAspect:a,nearMeters:this.camera.near,farMeters:this.camera.far}),h=sl({eye:"right",ipdMeters:o,convergenceMeters:c,verticalFovDeg:this.camera.fov,eyeAspect:a,nearMeters:this.camera.near,farMeters:this.camera.far});this.camera.updateMatrixWorld(),this.rightAxis.setFromMatrixColumn(this.camera.matrixWorld,0).normalize(),this.leftCam.position.copy(this.camera.position).addScaledVector(this.rightAxis,l.eyeOffsetX),this.leftCam.quaternion.copy(this.camera.quaternion),this.leftCam.near=this.camera.near,this.leftCam.far=this.camera.far,this.leftCam.aspect=a,this.leftCam.projectionMatrix.fromArray(l.elements),this.leftCam.projectionMatrixInverse.copy(this.leftCam.projectionMatrix).invert(),this.leftCam.updateMatrixWorld(!0),this.rightCam.position.copy(this.camera.position).addScaledVector(this.rightAxis,h.eyeOffsetX),this.rightCam.quaternion.copy(this.camera.quaternion),this.rightCam.near=this.camera.near,this.rightCam.far=this.camera.far,this.rightCam.aspect=a,this.rightCam.projectionMatrix.fromArray(h.elements),this.rightCam.projectionMatrixInverse.copy(this.rightCam.projectionMatrix).invert(),this.rightCam.updateMatrixWorld(!0),this.lastDebugInfo={eyeWidth:r.eyeWidth,eyeHeight:r.eyeHeight,ipdMeters:Number(o.toFixed(4)),convergenceMeters:Number(c.toFixed(3)),leftBounds:[Number(l.left.toFixed(5)),Number(l.right.toFixed(5))],rightBounds:[Number(h.left.toFixed(5)),Number(h.right.toFixed(5))],verticalParallaxMaxDiff:this.measureVerticalParallax()};const u=e.shadowMap.autoUpdate;s.scissorTest=!0;try{for(const f of[this.leftCam,this.rightCam]){const d=f===this.leftCam?r.left:r.right;s.viewport.set(d.x,d.y,d.width,d.height),s.scissor.copy(s.viewport),e.setRenderTarget(s),e.render(this.scene,f),e.shadowMap.autoUpdate=!1}}finally{e.shadowMap.autoUpdate=u,s.viewport.set(0,0,s.width,s.height),s.scissor.copy(s.viewport),s.scissorTest=!1,e.setRenderTarget(s)}}}class nx{constructor(t,e={},n=!1){Y(this,"renderer");Y(this,"scene");Y(this,"camera");Y(this,"celesta");Y(this,"imuClient");Y(this,"composer");Y(this,"renderPass");Y(this,"defocus");Y(this,"bloomPass");Y(this,"vignettePass");Y(this,"envMap");Y(this,"firTree");Y(this,"garlands");Y(this,"ornaments");Y(this,"topStar");Y(this,"particles");Y(this,"skyDome");Y(this,"floorMesh");Y(this,"haloRing");Y(this,"moonLight");Y(this,"rimLight");Y(this,"hemiLight");Y(this,"treePivot",new Ae);Y(this,"phase","dark");Y(this,"chargeRaw",0);Y(this,"charge",0);Y(this,"lit",0);Y(this,"waveProgress",-1);Y(this,"waveY",-1.2);Y(this,"burstPulse",0);Y(this,"pointerDown",!1);Y(this,"pointerDownTime",0);Y(this,"pointerStartX",0);Y(this,"pointerStartYInit",0);Y(this,"pointerMovedDist",0);Y(this,"lastPointerX",0);Y(this,"lastPointerY",0);Y(this,"lastPointerTime",0);Y(this,"dragOmegaEMA",0);Y(this,"activePointers",new Map);Y(this,"lastPinchDist",0);Y(this,"pointerNDC",new ht(0,0));Y(this,"pickNDC",new ht);Y(this,"chargeTarget",new C(0,1.8,1.5));Y(this,"raycaster",new wp);Y(this,"hoveredWishId",-1);Y(this,"treeAngle",.25);Y(this,"treeOmega",.14);Y(this,"treeOmegaVel",0);Y(this,"prevTreeOmega",.14);Y(this,"alphaSmooth",0);Y(this,"windVel",0);Y(this,"gustVel",0);Y(this,"windTreeVec",new ht(0,0));Y(this,"baseCamRadius",11.4);Y(this,"baseCamY",2.66);Y(this,"baseLookY",2.06);Y(this,"baseFov",40);Y(this,"orbitDistanceTarget",11.4);Y(this,"orbitDistanceCurrent",11.4);Y(this,"orbitDistanceVel",0);Y(this,"elevationTarget",0);Y(this,"elevation",0);Y(this,"elevationVel",0);Y(this,"parallaxTargetX",0);Y(this,"parallaxTargetY",0);Y(this,"parallaxCurrentX",0);Y(this,"parallaxCurrentY",0);Y(this,"parallaxVelX",0);Y(this,"parallaxVelY",0);Y(this,"camYawOffset",0);Y(this,"camPitchOffset",0);Y(this,"camYawTarget",0);Y(this,"camPitchTarget",0);Y(this,"focusedWishIndex",-1);Y(this,"camPosCurrent",new C(0,2.66,11.4));Y(this,"camPosVel",new C(0,0,0));Y(this,"camLookCurrent",new C(0,2.06,0));Y(this,"camLookVel",new C(0,0,0));Y(this,"customCameraOverride",null);Y(this,"camForwardScratch",new C(0,0,-1));Y(this,"camRightScratch",new C(1,0,0));Y(this,"camUpScratch",new C(0,1,0));Y(this,"wishWorldScratch",new C);Y(this,"wishLocalScratch",new C);Y(this,"dbSizeScratch",new ht);Y(this,"rayNeoMode",!1);Y(this,"rayNeoView","2d");Y(this,"stereoDepthScale",Mo.standard);Y(this,"directorActive",!1);Y(this,"directorAspect","9:16");Y(this,"directorElapsed",0);Y(this,"afterRenderHook",null);Y(this,"clock",new zu);Y(this,"totalTime",0);Y(this,"rafId",null);Y(this,"container");Y(this,"callbacks");Y(this,"deviceOrientationHandler",null);Y(this,"lastDeviceGamma",0);Y(this,"lastDeviceBeta",0);Y(this,"floorUniforms",{uLit:{value:0}});Y(this,"skyUniforms",{uLit:{value:0},uFogColor:{value:new vt("#0a1226")},uTime:{value:0}});Y(this,"frameCount",0);Y(this,"disposed",!1);Y(this,"manual");Y(this,"cleanupEvents",()=>{});Y(this,"orbitEye",new C);Y(this,"orbitAim",new C);Y(this,"returningFromWish",!1);this.manual=n,this.defocus=E_(n?44:18),this.container=t,this.callbacks=e,this.celesta=new S_,this.imuClient=new w_({onStatus:M=>this.callbacks.onIMUStatus?.(M),onModeButton:()=>this.callbacks.onModeButton?.()});const s=Math.max(2,t.clientWidth||window.innerWidth),r=Math.max(2,t.clientHeight||window.innerHeight);this.renderer=new a_({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(this.pixelRatio(s,r)),this.renderer.setSize(s,r),this.renderer.outputColorSpace=ye,this.renderer.toneMapping=Sc,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=au,t.appendChild(this.renderer.domElement),this.scene=new Nu,this.scene.background=new vt("#040814"),this.scene.fog=new $r("#0a1226",.039),this.camera=new Ue(40,s/r,.1,80),this.envMap=A_(this.renderer),this.scene.environment=this.envMap,this.hemiLight=new _p("#5c7eb8","#22150c",.34),this.scene.add(this.hemiLight),this.moonLight=new zl("#a9cdfa",.96),this.moonLight.position.set(-5.8,9.6,5.4),this.moonLight.castShadow=!0,this.moonLight.shadow.mapSize.set(1024,1024),this.moonLight.shadow.camera.near=1,this.moonLight.shadow.camera.far=24,this.moonLight.shadow.camera.left=-3.8,this.moonLight.shadow.camera.right=3.8,this.moonLight.shadow.camera.top=5.8,this.moonLight.shadow.camera.bottom=-1,this.moonLight.shadow.bias=-45e-5,this.scene.add(this.moonLight),this.rimLight=new zl("#ffc070",.72),this.rimLight.position.set(5.4,4.8,-5),this.scene.add(this.rimLight);const a=new Jn(34,32,24),o=new de({side:Be,depthWrite:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uLit;
        uniform vec3 uFogColor;
        uniform float uTime;
        varying vec3 vPos;

        float hash(vec2 p) {
          vec3 q = fract(p.xyx * vec3(0.103, 0.097, 0.109));
          q += dot(q, q.yzx + 33.33);
          return fract((q.x + q.y) * q.z);
        }

        float cloud(vec2 p) {
          vec2 cell = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(cell), hash(cell+vec2(1,0)), f.x),
                     mix(hash(cell+vec2(0,1)), hash(cell+vec2(1)), f.x), f.y);
        }

        void main() {
          vec3 dir = normalize(vPos);
          float height = dir.y;
          float time = uTime * 0.087;
          float above = smoothstep(-0.08, 0.22, height);
          vec3 col = mix(uFogColor, vec3(0.004, 0.012, 0.039), above);
          col = mix(col, vec3(0.002, 0.004, 0.018), smoothstep(0.25, 0.86, height));

          // Sample the dome in 3D direction coordinates to avoid a seam on
          // a full orbit. Two undulating curtains share the same slow wind.
          float phase = dot(dir.xz, vec2(5.6, 3.1)) + time;
          float fold = sin(phase) + 0.42 * sin(phase * 2.8 - time * 1.3);
          float arc = height - 0.198 - 0.085 * fold;
          float veil = exp(-abs(arc) * 8.0) * smoothstep(-0.062, 0.018, arc);
          float fringe = exp(-abs(arc + 0.002) * 56.) * 0.43;
          float blue = exp(-abs(arc - 0.13 + 0.056 * cos(phase * 2.0)) * 14.);
          vec2 axis = dir.xz * 7.5 + vec2(0.07 * time, height * 0.5);
          float silk = 0.54 + 0.26 * cloud(axis * 5.0) + 0.2 * cloud(axis * 21.0);
          float clouds = 0.58 * cloud(axis + height * 2.) + 0.28 * cloud(axis * 2.7) + 0.14 * cloud(axis * 7.3);
          float strength = (0.48 + uLit * 0.52) * above * (0.28 + clouds);
          col += ((veil + fringe) * vec3(0.009, 0.105, 0.105) * silk
            + blue * vec3(0.046, 0.022, 0.11)) * strength;
          float nebula = 0.28 * dir.x + 0.8 * height + 0.2 * dir.z + 0.16 * (clouds - 0.5);
          col += vec3(0.028, 0.038, 0.087) * clouds * clouds * exp(-nebula * nebula * 46.) * above;
          col += vec3(0.007, 0.013, 0.028) * exp(-abs(height - 0.046) * 15.0);
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new Yt(a,o),this.scene.add(this.skyDome);const c=D_(),l=new Ys(28,64);l.rotateX(-Math.PI/2);const h=new Qe({map:c.map,roughnessMap:c.roughnessMap,color:new vt("#36476a"),roughness:.8,metalness:.04,envMapIntensity:.22,transparent:!0});h.onBeforeCompile=M=>{M.uniforms.uLit=this.floorUniforms.uLit,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFloorXZ;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vFloorXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;
varying vec2 vFloorXZ;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float d = length(vFloorXZ);
          float warmPool = exp(-d * d * 0.31) * (0.003 + uLit * 0.105);
          float farIce = smoothstep(1.7, 4.5, d) * exp(-0.11 * d);
          totalEmissiveRadiance += vec3(0.010, 0.027, 0.066) * farIce * (0.36 + 0.64 * uLit);
          // Delicate sub-pixel circular diamond-dust snow glints (ZERO blocky square grid!)
          vec2 sgUV = vFloorXZ * 46.0;
          vec2 sgId = floor(sgUV);
          vec2 sgF = fract(sgUV) - 0.5;
          float h1 = fract(sin(dot(sgId, vec2(127.1, 311.7))) * 43758.5453);
          float h2 = fract(sin(dot(sgId, vec2(269.5, 183.3))) * 43758.5453);
          vec2 jitter = (vec2(h1, h2) - 0.5) * 0.62;
          float dotDist = length(sgF - jitter);
          float glintDot = (1.0 - smoothstep(0.02, 0.18, dotDist)) * step(0.958, h1);
          float twinkleFloor = 0.55 + 0.45 * sin(h2 * 62.0 + d * 1.4);
          float snowSpark = glintDot * twinkleFloor * exp(-d * d * 0.055) * (0.14 + uLit * 0.42);
          totalEmissiveRadiance += vec3(0.96, 0.60, 0.22) * warmPool
            + mix(vec3(0.55, 0.76, 1.0), vec3(1.0, 0.90, 0.68), uLit * 0.65) * snowSpark;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          float edgeFade = 1.0 - smoothstep(7.5, 22.0, length(vFloorXZ));
          gl_FragColor.a *= edgeFade;`)},this.floorMesh=new Yt(l,h),this.floorMesh.receiveShadow=!0,this.scene.add(this.floorMesh);const u=new Ys(1.98,64);u.rotateX(-Math.PI/2);const f=new de({transparent:!0,depthWrite:!1,blending:Oe,uniforms:{uLit:this.floorUniforms.uLit},vertexShader:`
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
      `});this.haloRing=new Yt(u,f),this.haloRing.position.y=.006,this.haloRing.visible=!1,this.scene.add(this.haloRing),this.firTree=k_(),this.garlands=W_(this.firTree.treeHeight,this.firTree.allBoughTips),this.ornaments=K_(this.firTree.outerAnchors,this.firTree.treeHeight),this.topStar=Q_(this.firTree.treeHeight),this.particles=Z_(this.firTree.treeHeight),this.treePivot.add(this.firTree.group,this.garlands.group,this.ornaments.group,this.topStar.group),this.scene.add(this.treePivot,this.particles.group,this.particles.backdropBokehGroup);const d=this.pixelRatio(s,r);this.renderer.setPixelRatio(d),this.renderer.getDrawingBufferSize(this.dbSizeScratch);const g=Math.max(2,Math.floor(this.dbSizeScratch.x)),v=Math.max(1,Math.floor(this.dbSizeScratch.y)),m=new Ze(g,v,{type:xn,colorSpace:vi});m.depthTexture=new Uc(g,v),this.composer=new u_(this.renderer,m),this.composer.setPixelRatio(1),this.renderPass=new ex(this.scene,this.camera),this.renderPass.depthScale=this.stereoDepthScale,this.composer.addPass(this.renderPass),this.composer.addPass(this.defocus),this.bloomPass=new rs(new ht(g,v),.52,.46,.88),this.composer.addPass(this.bloomPass),this.vignettePass=new Wc(tx),this.vignettePass.uniforms.uFullWidth.value=g,this.composer.addPass(this.vignettePass);const p=new d_;this.composer.addPass(p),this.updateResponsiveFraming(s,r),this.orbitDistanceTarget=this.baseCamRadius,this.orbitDistanceCurrent=this.baseCamRadius,this.elevationTarget=this.homePitch,this.elevation=this.homePitch,this.camPosCurrent.set(0,this.baseCamY,this.baseCamRadius),this.camLookCurrent.set(0,this.baseLookY,0),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent),n||(this.bindEvents(),this.exposeQABridge(),this.startLoop())}get homePitch(){return Math.asin((this.baseCamY-this.baseLookY)/this.baseCamRadius)}setAfterRenderHook(t){this.afterRenderHook=t}exposeQABridge(){const t=window;t.__XMAS__={getState:()=>({phase:this.phase,lit:Number(this.lit.toFixed(3)),charge:Number(this.charge.toFixed(3)),waveY:Number(this.waveY.toFixed(3)),rayNeoMode:this.rayNeoMode,rayNeoView:this.rayNeoView,stereoDepthScale:Number(this.stereoDepthScale.toFixed(2)),stereoDepthLabel:oa(this.stereoDepthScale),stereoDebug:this.renderPass.lastDebugInfo,directorActive:this.directorActive,treeAngle:Number(this.treeAngle.toFixed(3)),orbitDistance:Number(this.orbitDistanceCurrent.toFixed(3)),orbitCamY:Number(this.camera.position.y.toFixed(3)),pitch:this.elevation,fov:this.camera.fov,focus:this.renderPass.focus,frames:this.frameCount,camPos:[Number(this.camera.position.x.toFixed(3)),Number(this.camera.position.y.toFixed(3)),Number(this.camera.position.z.toFixed(3))],drawingBufferSize:[Math.floor(this.renderer.getDrawingBufferSize(this.dbSizeScratch).x),Math.floor(this.renderer.getDrawingBufferSize(this.dbSizeScratch).y)],wishCount:this.ornaments.wishHandles.length,webglErrors:this.renderer.getContext().getError()}),setOrbit:e=>{if(this.customCameraOverride=null,typeof e.distance=="number"&&(this.orbitDistanceTarget=ln(e.distance,qn,Fs),e.instant!==!1&&(this.orbitDistanceCurrent=this.orbitDistanceTarget,this.orbitDistanceVel=0)),typeof e.pitch=="number"||typeof e.camY=="number"){const n=(e.camY??this.baseCamY)-this.baseLookY,s=n<0?di*n/(.21-this.baseLookY):Math.asin(ln(n/this.orbitDistanceTarget,0,1));this.elevationTarget=ln(e.pitch??s,di,Os),e.instant!==!1&&(this.elevation=this.elevationTarget,this.elevationVel=0)}typeof e.parallaxX=="number"&&(this.parallaxTargetX=kt.clamp(e.parallaxX,-.7,.7),e.instant!==!1&&(this.parallaxCurrentX=this.parallaxTargetX)),typeof e.parallaxY=="number"&&(this.parallaxTargetY=kt.clamp(e.parallaxY,-.4,.4),e.instant!==!1&&(this.parallaxCurrentY=this.parallaxTargetY)),typeof e.treeAngle=="number"&&(this.treeAngle=e.treeAngle,this.treeOmega=0,this.treeOmegaVel=0),e.instant!==!1&&(this.camPosVel.set(0,0,0),this.camLookVel.set(0,0,0),this.placeOrbitCamera(0,!0)),this.renderFrame(.016)},setStereoDepth:e=>{typeof e=="string"?this.setStereoDepthPreset(e):this.setStereoDepthScale(e),this.renderFrame(.016)},setInstantLit:e=>{this.directorActive=!1,this.customCameraOverride=null,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.phase=e?"lit":"dark",this.lit=e?1:0,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=e?6:-1.2,this.burstPulse=0,this.treeAngle=.25,this.treeOmega=0,this.treeOmegaVel=0,this.alphaSmooth=0,this.focusedWishIndex=-1,this.camYawOffset=0,this.camPitchOffset=0,this.camYawTarget=0,this.camPitchTarget=0,this.orbitDistanceTarget=this.baseCamRadius,this.orbitDistanceCurrent=this.baseCamRadius,this.orbitDistanceVel=0,this.elevationTarget=this.homePitch,this.elevation=this.homePitch,this.elevationVel=0,this.parallaxTargetX=0,this.parallaxTargetY=0,this.parallaxCurrentX=0,this.parallaxCurrentY=0,this.camPosCurrent.set(0,this.baseCamY,this.baseCamRadius),this.camPosVel.set(0,0,0),this.camLookCurrent.set(0,this.baseLookY,0),this.camLookVel.set(0,0,0),this.callbacks.onPhaseChange?.(this.phase,this.charge)},setCameraPose:e=>{if(!e){this.customCameraOverride=null,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.camPosCurrent.set(0,this.baseCamY,this.baseCamRadius),this.camPosVel.set(0,0,0),this.camLookCurrent.set(0,this.baseLookY,0),this.camLookVel.set(0,0,0);return}this.customCameraOverride={pos:new C(...e.pos),look:new C(...e.look),fov:e.fov??36},this.camPosCurrent.copy(this.customCameraOverride.pos),this.camLookCurrent.copy(this.customCameraOverride.look),this.camera.fov=this.customCameraOverride.fov,this.camera.updateProjectionMatrix()},advanceDirectorTo:e=>{this.directorElapsed=e,this.renderFrame(.016)},triggerIgnition:()=>this.triggerIgnition(),setRayNeo:(e,n="sbs3d")=>{this.setRayNeoMode(e),this.setRayNeoView(n),this.callbacks.onViewChange?.(e,n)},openWish:e=>{const n=this.ornaments.wishHandles[e];return n?(this.focusWish(e),this.callbacks.onWishTap?.(n.wish),n.wish):null},clearWishFocus:()=>this.clearWishFocus(),forceRender:()=>this.renderFrame(.016)}}updateResponsiveFraming(t,e){const n=t/Math.max(1,e),s=Math.abs(this.orbitDistanceTarget-this.baseCamRadius)<.001,r=Math.abs(this.elevationTarget-this.homePitch)<.001;this.rayNeoMode&&this.rayNeoView==="sbs3d"?(this.baseCamRadius=11.4,this.baseCamY=2.7,this.baseLookY=2.48,this.baseFov=40):n<.72?(this.baseCamRadius=Math.min(15.8,Math.max(13.15,6.96/n)),this.baseCamY=2.7,this.baseLookY=2.24,this.baseFov=44):n<1.1?(this.baseCamRadius=12.2,this.baseCamY=2.68,this.baseLookY=2.1,this.baseFov=42):(this.baseCamRadius=11.4,this.baseCamY=2.66,this.baseLookY=2.245,this.baseFov=40),!this.directorActive&&!this.customCameraOverride&&(this.camera.fov=this.baseFov),s&&(this.orbitDistanceTarget=this.baseCamRadius),r&&(this.elevationTarget=this.homePitch),this.camera.aspect=n,this.camera.updateProjectionMatrix()}pixelRatio(t,e){const n=Math.min(window.devicePixelRatio||1,2);return Math.min(n,Math.max(1,Math.sqrt(3840*1080/(t*e))))}resize(){const t=Math.max(2,this.container.clientWidth||window.innerWidth),e=Math.max(2,this.container.clientHeight||window.innerHeight),n=this.pixelRatio(t,e);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e),this.renderer.getDrawingBufferSize(this.dbSizeScratch);const s=Math.max(2,Math.floor(this.dbSizeScratch.x)),r=Math.max(1,Math.floor(this.dbSizeScratch.y));this.composer.setSize(s,r),this.vignettePass.uniforms.uFullWidth.value=s,this.updateResponsiveFraming(t,e)}setStereoDepthPreset(t){this.setStereoDepthScale(Mo[t])}setStereoDepthScale(t){this.stereoDepthScale=su(t),this.renderPass.depthScale=this.stereoDepthScale,this.callbacks.onStereoDepthChange?.(this.stereoDepthScale,oa(this.stereoDepthScale))}adjustStereoDepthScale(t){this.setStereoDepthScale(this.stereoDepthScale+t)}getStereoDepthState(){return{scale:this.stereoDepthScale,label:oa(this.stereoDepthScale)}}setWishes(t){this.ornaments.updateWishes(t)}getWishes(){return this.ornaments.wishHandles.map(t=>t.wish)}setRayNeoMode(t){this.rayNeoMode=t,this.skyDome.visible=!t,this.floorMesh.visible=!t,this.firTree.baseDecorGroup.visible=!0,this.haloRing.visible=t,this.firTree.uniforms.uRayNeo.value=t?1:0,t?(this.scene.background=new vt("#000000"),this.scene.fog=null,this.renderer.setClearColor("#000000",1),this.vignettePass.uniforms.uStrength.value=0,this.vignettePass.uniforms.uStereoDivider.value=this.rayNeoView==="sbs3d"?1:0,this.renderPass.enabledSBS=this.rayNeoView==="sbs3d",this.bloomPass.strength=.46,this.bloomPass.radius=.4,this.bloomPass.threshold=.9,this.orbitDistanceTarget=11.4,this.elevationTarget=this.homePitch,this.parallaxTargetX=0,this.parallaxTargetY=0,["localhost","127.0.0.1","[::1]"].includes(location.hostname)||new URLSearchParams(location.search).get("imu")==="1"?this.imuClient.start():this.callbacks.onIMUStatus?.(this.imuClient.state),this.phase==="dark"&&this.triggerIgnition()):(this.scene.background=new vt("#040814"),this.scene.fog=new $r("#0a1226",.039),this.vignettePass.uniforms.uStrength.value=.4,this.vignettePass.uniforms.uStereoDivider.value=0,this.renderPass.enabledSBS=!1,this.bloomPass.strength=.52,this.bloomPass.radius=.48,this.bloomPass.threshold=.88,this.imuClient.stop(),this.camYawTarget=0,this.camPitchTarget=0),this.resize()}setRayNeoView(t){this.rayNeoView=t,this.rayNeoMode&&(this.renderPass.enabledSBS=t==="sbs3d",this.vignettePass.uniforms.uStereoDivider.value=t==="sbs3d"?1:0,this.resize())}recenterView(){this.imuClient.state.connected&&this.imuClient.recenter(),this.camYawTarget=0,this.camPitchTarget=0,this.orbitDistanceTarget=this.baseCamRadius,this.elevationTarget=this.homePitch,this.parallaxTargetX=0,this.parallaxTargetY=0,this.lastDeviceGamma=0,this.lastDeviceBeta=0}extinguishTree(){this.directorActive=!1,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.phase="dark",this.lit=0,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=-1.2,this.burstPulse=0,this.focusedWishIndex=-1,this.celesta.stopAmbientCarol(),this.callbacks.onPhaseChange?.("dark",0)}triggerIgnition(){if(this.phase==="igniting")return;this.phase="igniting",this.waveProgress=0,this.waveY=.15,this.treeOmega+=.95,this.gustVel+=1.6,this.celesta.playIgnitionFinale();const t=navigator.userActivation;if(navigator.vibrate&&(!t||t.hasBeenActive))try{navigator.vibrate([24,30,48])}catch{}this.callbacks.onPhaseChange?.("igniting",1)}focusWish(t){this.focusedWishIndex=t,this.celesta.playOrnamentChime(t)}clearWishFocus(){this.returningFromWish=this.focusedWishIndex>=0,this.focusedWishIndex=-1}startDirector(t){this.directorAspect=t,this.directorActive=!0,this.recenterView(),this.elevation=this.elevationTarget,this.orbitDistanceCurrent=this.orbitDistanceTarget,this.orbitDistanceVel=this.elevationVel=0,this.parallaxCurrentX=this.parallaxCurrentY=0,this.parallaxVelX=this.parallaxVelY=0,this.directorElapsed=0,this.customCameraOverride=null,this.focusedWishIndex=-1,this.phase="dark",this.lit=0,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=-1.2,this.burstPulse=0,this.celesta.unlock()}stopDirector(){this.directorActive=!1,this.lit=1,this.phase="lit",this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=6,this.camera.up.set(0,1,0),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.camPosVel.set(0,0,0),this.camLookVel.set(0,0,0),this.callbacks.onPhaseChange?.("lit",0),this.callbacks.onDirectorEnd?.()}getCanvas(){return this.renderer.domElement}updateRayTarget(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.pointerNDC.x=(t-n.left)/Math.max(1,n.width)*2-1,this.pointerNDC.y=-((e-n.top)/Math.max(1,n.height))*2+1,this.pickNDC.copy(this.pointerNDC);const s=this.renderPass.pickCamera(this.pickNDC);this.raycaster.setFromCamera(this.pickNDC,s);const r=new Xn(new C(0,0,1),-1.3),a=new C;this.raycaster.ray.intersectPlane(r,a)&&(a.x=kt.clamp(a.x,-2.5,2.5),a.y=kt.clamp(a.y,.7,4.3),this.chargeTarget.lerp(a,.35))}setDolly(t){const e=this.orbitDistanceTarget;this.orbitDistanceTarget=ln(t,qn,Fs),this.phase==="lit"&&e!==this.orbitDistanceTarget&&this.celesta.playWindChime(1-(this.orbitDistanceTarget-qn)/(Fs-qn))}bindEvents(){const t=this.renderer.domElement,e=h=>{if(!this.directorActive&&(this.celesta.unlock(),this.activePointers.set(h.pointerId,{x:h.clientX,y:h.clientY}),t.hasPointerCapture?.(h.pointerId)===!1&&h.isTrusted&&t.setPointerCapture(h.pointerId),!(this.activePointers.size>2))){if(this.activePointers.size===2){const u=Array.from(this.activePointers.values());this.lastPinchDist=Math.hypot(u[1].x-u[0].x,u[1].y-u[0].y),this.pointerDown=!1,this.phase==="charging"&&(this.phase="dark",this.celesta.stopChargeSwell(),this.callbacks.onPhaseChange?.("dark",this.charge));return}this.pointerDown=!0,this.pointerDownTime=performance.now(),this.pointerStartX=h.clientX,this.pointerStartYInit=h.clientY,this.lastPointerX=h.clientX,this.lastPointerY=h.clientY,this.lastPointerTime=this.pointerDownTime,this.pointerMovedDist=0,this.dragOmegaEMA=0,this.updateRayTarget(h.clientX,h.clientY),this.phase==="dark"&&(this.phase="charging",this.callbacks.onPhaseChange?.("charging",this.charge))}},n=h=>{if(this.updateRayTarget(h.clientX,h.clientY),this.activePointers.has(h.pointerId)&&this.activePointers.set(h.pointerId,{x:h.clientX,y:h.clientY}),this.activePointers.size>=2&&!this.directorActive){const M=Array.from(this.activePointers.values()),y=Math.hypot(M[1].x-M[0].x,M[1].y-M[0].y);if(this.lastPinchDist>8&&y>8){const _=this.lastPinchDist/y;this.setDolly(this.orbitDistanceTarget*_)}this.lastPinchDist=y;return}if(!this.pointerDown){if(this.activePointers.size>0||h.pointerType==="touch")return;!this.directorActive&&!this.customCameraOverride&&!this.imuClient.state.connected&&(this.parallaxTargetX=kt.clamp(this.pickNDC.x*.62,-.62,.62),this.parallaxTargetY=kt.clamp(this.pointerNDC.y*.3,-.3,.3));const M=this.raycaster.intersectObjects(this.ornaments.hitTargets,!1),y=M.length>0?Number(M[0].object.userData.wishIndex??-1):-1;this.hoveredWishId=y,t.style.cursor=y>=0?"pointer":"grab";return}const u=performance.now(),f=Math.max(.004,(u-this.lastPointerTime)/1e3),d=h.clientX-this.lastPointerX,g=h.clientY-this.lastPointerY;this.pointerMovedDist+=Math.hypot(d,g),this.lastPointerX=h.clientX,this.lastPointerY=h.clientY,this.lastPointerTime=u;const v=t.getBoundingClientRect();if(Math.abs(d)>.2){const M=d/Math.max(320,v.width)*3.4;this.treeAngle+=M;const y=kt.clamp(M/f,-6.2,6.2),_=1-Math.exp(-f/.034);this.dragOmegaEMA+=(y-this.dragOmegaEMA)*_,this.treeOmega=this.dragOmegaEMA,this.windVel+=(kt.clamp(y*1.15,-5.8,5.8)-this.windVel)*_,this.gustVel+=(kt.clamp(y*.65,-2.5,2.5)-this.gustVel)*_}if(Math.abs(g)>.1&&!this.directorActive&&!this.customCameraOverride){const M=g*2.48/Math.max(320,v.height);this.elevationTarget=ln(this.elevationTarget+M,di,Os)}const m=Math.abs(h.clientX-this.pointerStartX),p=Math.abs(h.clientY-this.pointerStartYInit);this.phase==="charging"&&(m>14||p>14)&&(this.phase="dark",this.celesta.stopChargeSwell(),this.callbacks.onPhaseChange?.("dark",this.charge)),this.rayNeoMode&&!this.imuClient.state.connected&&(this.camYawTarget=kt.clamp(this.camYawTarget-d*.0032,-.75,.75))},s=h=>{if(!this.activePointers.delete(h.pointerId))return;if(this.activePointers.size===2){const[f,d]=[...this.activePointers.values()];this.lastPinchDist=Math.hypot(f.x-d.x,f.y-d.y)}if(this.activePointers.size<2&&(this.lastPinchDist=0),!this.pointerDown)return;if(this.pointerDown=!1,h.type==="pointercancel"){this.phase==="charging"&&(this.phase="dark",this.celesta.stopChargeSwell(),this.callbacks.onPhaseChange?.("dark",this.charge));return}this.treeOmega=this.dragOmegaEMA;const u=(performance.now()-this.pointerDownTime)/1e3;if(u<.42&&this.pointerMovedDist<16&&!this.directorActive){this.updateRayTarget(h.clientX,h.clientY);const f=this.raycaster.intersectObjects(this.ornaments.hitTargets,!1);if(f.length>0){const d=Number(f[0].object.userData.wishIndex??-1),g=this.ornaments.wishHandles[d];if(g){this.focusWish(d),this.callbacks.onWishTap?.(g.wish),this.phase==="charging"&&(this.phase="dark",this.celesta.stopChargeSwell());return}}}this.phase==="charging"&&(this.charge>=.45||u>=1.05?this.triggerIgnition():(this.phase="dark",this.celesta.stopChargeSwell(),this.callbacks.onPhaseChange?.("dark",this.charge)))},r=h=>{if(!this.directorActive){if(h.ctrlKey||Math.abs(h.deltaY)>=Math.abs(h.deltaX)*.65){if(Math.abs(h.deltaY)<.3)return;h.preventDefault();const u=h.deltaMode===1?16:h.deltaMode===2?t.clientHeight:1;this.setDolly(m_(this.orbitDistanceTarget,h.deltaY*u*(h.ctrlKey?5:1)));return}Math.abs(h.deltaX)<.5||(h.preventDefault(),this.treeOmega=kt.clamp(this.treeOmega-h.deltaX*.0045,-5,5),this.windVel=kt.clamp(this.windVel-h.deltaX*.008,-5.8,5.8),this.gustVel=kt.clamp(this.gustVel-h.deltaX*.005,-2.5,2.5))}},a=()=>{this.pointerDown||(this.parallaxTargetX=0,this.parallaxTargetY=0)},o=()=>this.resize(),c=h=>{h.key==="Escape"&&this.directorActive&&this.stopDirector()},l=h=>{if(!this.imuClient.state.connected&&h.gamma!==null&&h.beta!==null){this.lastDeviceGamma===0&&this.lastDeviceBeta===0&&(this.lastDeviceGamma=h.gamma,this.lastDeviceBeta=h.beta);const u=(h.gamma-this.lastDeviceGamma)*Math.PI/180,f=(h.beta-this.lastDeviceBeta)*Math.PI/180;this.rayNeoMode?(this.camYawTarget=kt.clamp(u,-.55,.55),this.camPitchTarget=kt.clamp(f*.45,-.3,.3)):(this.parallaxTargetX=kt.clamp(Math.sin(u)*1.15,-.68,.68),this.parallaxTargetY=kt.clamp(Math.sin(f)*.65,-.34,.34))}};this.deviceOrientationHandler=l,t.addEventListener("pointerdown",e),t.addEventListener("pointerleave",a),t.addEventListener("wheel",r,{passive:!1}),window.addEventListener("pointermove",n),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),window.addEventListener("resize",o),window.addEventListener("keydown",c),window.addEventListener("deviceorientation",l),this.cleanupEvents=()=>{t.removeEventListener("pointerdown",e),t.removeEventListener("pointerleave",a),t.removeEventListener("wheel",r),window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),window.removeEventListener("resize",o),window.removeEventListener("keydown",c),this.deviceOrientationHandler&&window.removeEventListener("deviceorientation",this.deviceOrientationHandler)}}placeOrbitCamera(t,e=!1){const n=ln(this.elevation+this.camPitchOffset,di,Os),s=f_(this.orbitDistanceCurrent,n,this.baseLookY,this.baseFov),r=(1-.82*s.macro)*(1-.66*s.high),a=this.parallaxCurrentX*r,o=this.parallaxCurrentY*r;this.orbitEye.set(Math.sin(this.camYawOffset)*s.forward+a,Math.max(.14,s.y+o),Math.cos(this.camYawOffset)*s.forward),this.orbitAim.set(a*.16,s.lookY+o*.12,0),this.returningFromWish&&!e?(Pr(this.camPosCurrent,this.camPosVel,this.orbitEye,7.5,t),Pr(this.camLookCurrent,this.camLookVel,this.orbitAim,7.5,t),this.camPosCurrent.distanceToSquared(this.orbitEye)<1e-4&&(this.returningFromWish=!1)):(this.camPosCurrent.copy(this.orbitEye),this.camLookCurrent.copy(this.orbitAim),this.camPosVel.set(0,0,0),this.camLookVel.set(0,0,0)),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent);const c=this.orbitDistanceCurrent<this.baseCamRadius*.86||this.elevation<-.085;this.container.classList.toggle("closeup",c),Math.abs(this.camera.fov-s.fov)>.001&&(this.camera.fov=s.fov,this.camera.updateProjectionMatrix())}startLoop(){const t=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(t);const e=Math.min(this.clock.getDelta(),.05);this.renderFrame(e)};this.rafId=requestAnimationFrame(t)}renderFilmFrame(t){if(!this.manual)throw new Error("Requires a manual render context");this.renderFrame(0,t)}renderFrame(t,e){this.totalTime=e?.time??this.totalTime+t;let n=null;if(e)this.lit=e.lit,this.waveProgress=e.wave,this.waveY=e.wave>=0?.15+e.wave*4.85:e.lit>=.99?6:-1.2,this.burstPulse=e.burst,this.treeAngle=e.treeAngle,this.treeOmega=this.prevTreeOmega=0,this.gustVel=.88*e.burst;else if(this.directorActive){const y=this.phase;this.directorElapsed+=t,n=T_(this.directorElapsed,this.directorAspect,{camRadius:this.baseCamRadius,camY:this.baseCamY,lookY:this.baseLookY,fov:this.baseFov}),this.charge=n.charge,this.chargeRaw=n.charge,this.waveProgress=n.waveProgress,this.lit=n.lit,this.waveY=this.waveProgress>=0?.15+this.waveProgress*4.85:this.lit>=.99?6:-1.2,n.phase==="charge"&&this.charge>.05?(this.chargeTarget.set(0,1.55,.9),this.celesta.updateChargeSwell(this.charge)):n.phase==="ignite"&&y!=="igniting"?(this.phase="igniting",this.treeOmega+=.88,this.gustVel+=1.48,this.celesta.playIgnitionFinale()):n.phase==="hero"&&(this.phase="lit"),n.phase==="ignite"&&this.waveProgress>.85&&this.waveProgress<1.18&&(this.burstPulse=Math.max(this.burstPulse,1.1-Math.abs(this.waveProgress-.96)*5)),this.callbacks.onDirectorTick?.(n),this.directorElapsed>=n.duration&&this.stopDirector()}else this.phase==="charging"?(this.chargeRaw=Math.min(1,this.chargeRaw+t/1.22),this.charge=this.chargeRaw*this.chargeRaw*(3-2*this.chargeRaw),this.celesta.updateChargeSwell(this.charge),this.chargeRaw>=1?this.triggerIgnition():this.callbacks.onPhaseChange?.("charging",this.charge)):this.phase==="igniting"?(this.waveProgress+=t/1.82,this.waveY=.15+Math.min(1.22,this.waveProgress)*4.75,this.charge=Math.max(0,this.charge-t*1.55),this.chargeRaw=this.charge,this.lit=Math.min(1,Math.max(this.lit,(this.waveProgress-.28)/.76)),this.waveProgress>=.88&&this.waveProgress<=1.2&&(this.burstPulse=Math.max(this.burstPulse,1.25-Math.abs(this.waveProgress-.98)*5.5)),this.waveProgress>=1.32&&(this.phase="lit",this.lit=1,this.charge=0,this.chargeRaw=0,this.waveProgress=-1,this.waveY=6.2,this.celesta.startAmbientCarol(),this.callbacks.onPhaseChange?.("lit",0))):this.phase==="dark"&&this.charge>0&&(this.charge*=Math.exp(-t*4.2),this.charge<.002&&(this.charge=0),this.chargeRaw=this.charge);this.burstPulse=Math.max(0,this.burstPulse-t*1.35);const s=this.focusedWishIndex>=0||this.customCameraOverride?0:(this.phase==="lit"?.14:.08)*(1-.84*ke(6,qn,this.orbitDistanceCurrent));if(this.pointerDown)performance.now()-this.lastPointerTime>32&&(this.dragOmegaEMA*=Math.exp(-t*18),this.treeOmega=this.dragOmegaEMA);else{const[y,_]=Es(this.treeOmega,this.treeOmegaVel,s,1.7,t);this.treeOmega=y,this.treeOmegaVel=_,this.treeAngle+=this.treeOmega*t}const r=(this.treeOmega-this.prevTreeOmega)/Math.max(.008,t);this.alphaSmooth+=(r-this.alphaSmooth)*(1-Math.exp(-t*22)),this.prevTreeOmega=this.treeOmega,this.treePivot.rotation.y=this.treeAngle,this.windVel*=Math.exp(-t*1.75),this.gustVel*=Math.exp(-t*3.1);const a=Math.cos(this.treeAngle),o=Math.sin(this.treeAngle),c=this.windVel,l=this.gustVel*.45;if(this.windTreeVec.set(c*a-l*o,c*o+l*a),e)this.camera.position.fromArray(e.eye),this.camLookCurrent.fromArray(e.aim),this.camera.lookAt(this.camLookCurrent),this.camera.rotateZ(e.roll),this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.camera.projectionMatrix.elements[8]=e.shift,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();else if(this.customCameraOverride)this.camPosCurrent.copy(this.customCameraOverride.pos),this.camLookCurrent.copy(this.customCameraOverride.look),this.camera.position.copy(this.camPosCurrent),this.camera.up.set(0,1,0),this.camera.lookAt(this.camLookCurrent);else if(n)this.camera.position.set(Math.sin(n.camAngle)*n.camRadius,n.camY,Math.cos(n.camAngle)*n.camRadius),this.camera.up.set(Math.sin(n.bankRoll),Math.cos(n.bankRoll),0),Math.abs(this.camera.fov-n.fov)>.01&&(this.camera.fov=n.fov,this.camera.updateProjectionMatrix()),this.camLookCurrent.set(0,n.lookY,0),this.camPosCurrent.copy(this.camera.position),this.camPosVel.set(0,0,0),this.camLookVel.set(0,0,0),this.camYawOffset=0,this.camPitchOffset=0,this.camera.lookAt(this.camLookCurrent);else if(this.focusedWishIndex>=0){const y=this.ornaments.wishHandles[this.focusedWishIndex],_=new C;y.getWorldPosition(_);const P=new C(_.x,0,_.z).normalize();P.lengthSq()<.01&&P.set(0,0,1);const b=_.clone().addScaledVector(P,1.55).add(new C(0,.14,0));Pr(this.camPosCurrent,this.camPosVel,b,5.4,t),Pr(this.camLookCurrent,this.camLookVel,_,6,t),this.camera.position.copy(this.camPosCurrent),this.camera.lookAt(this.camLookCurrent)}else{let y=this.camYawTarget,_=this.camPitchTarget;this.rayNeoMode&&this.imuClient.state.connected&&this.imuClient.state.calibrated&&(y=kt.clamp(-this.imuClient.state.yaw,-1.35,1.35),_=kt.clamp(this.imuClient.state.pitch,-.55,.55));const P=1-Math.exp(-t*8.5);this.camYawOffset+=(y-this.camYawOffset)*P,this.camPitchOffset+=(_-this.camPitchOffset)*P,[this.orbitDistanceCurrent,this.orbitDistanceVel]=Es(this.orbitDistanceCurrent,this.orbitDistanceVel,this.orbitDistanceTarget,13.5,t),[this.elevation,this.elevationVel]=Es(this.elevation,this.elevationVel,this.elevationTarget,14,t),[this.parallaxCurrentX,this.parallaxVelX]=Es(this.parallaxCurrentX,this.parallaxVelX,this.parallaxTargetX,6.2,t),[this.parallaxCurrentY,this.parallaxVelY]=Es(this.parallaxCurrentY,this.parallaxVelY,this.parallaxTargetY,6.2,t),this.placeOrbitCamera(t)}const h=this.camera.position.distanceTo(this.camLookCurrent),u=this.focusedWishIndex>=0||this.customCameraOverride,f=e?.focus??(u?h:p_(h,this.camLookCurrent.y,n?0:this.elevation)),d=ke(.38,.96,(this.camera.position.y-this.camLookCurrent.y)/Math.max(.1,h));this.renderer.toneMappingExposure=e?.exposure??1.04-.27*d,this.bloomPass.strength=(this.rayNeoMode?.44:.45)-d*.19-ke(5,1.2,f)*.105,this.renderPass.focus=f,this.camera.updateMatrixWorld(),this.camRightScratch.setFromMatrixColumn(this.camera.matrixWorld,0).normalize(),this.camUpScratch.setFromMatrixColumn(this.camera.matrixWorld,1).normalize(),this.camForwardScratch.setFromMatrixColumn(this.camera.matrixWorld,2).negate().normalize(),this.firTree.uniforms.uTime.value=this.totalTime,this.firTree.uniforms.uLit.value=this.lit,this.firTree.uniforms.uWaveY.value=this.waveY,this.firTree.uniforms.uWave.value=this.waveProgress,this.firTree.uniforms.uGustVel.value=this.gustVel,this.firTree.uniforms.uWindTree.value.copy(this.windTreeVec),this.firTree.uniforms.uTreeOmega.value=this.treeOmega,this.firTree.updateBaseLights(this.lit,this.waveY),this.garlands.update(this.totalTime,this.lit,this.waveY,this.waveProgress,this.windTreeVec,this.treeOmega,this.rayNeoMode,f,this.renderer.domElement.height/900),this.ornaments.update(t,this.totalTime,this.alphaSmooth,this.treeOmega,this.treeAngle,c,l,this.windTreeVec,this.lit,this.waveY,this.hoveredWishId),this.topStar.update(this.totalTime,this.lit,this.waveY,this.burstPulse,this.gustVel,e?e.time*.19+.7*ke(1.3,2.5,e.time):void 0),this.treePivot.updateMatrixWorld(!0);for(let y=0;y<Math.min(6,this.ornaments.wishHandles.length);y+=1){const _=this.ornaments.wishHandles[y];_.getWorldPosition(this.wishWorldScratch),this.wishLocalScratch.copy(this.wishWorldScratch),this.treePivot.worldToLocal(this.wishLocalScratch),this.firTree.uniforms.uWishPos.value[y].copy(this.wishLocalScratch),this.firTree.uniforms.uWishCol.value[y].set(_.wish.accentHex);const P=kt.smoothstep(this.waveY-this.wishWorldScratch.y+.35,-.25,.5),b=Math.max(this.lit,P),A=this.hoveredWishId===y?.65:0,E=_.wish.isPersonal?.35:0;this.firTree.uniforms.uWishPower.value[y]=b*(.95+E)+A}const g=Math.max(2,this.container.clientWidth||window.innerWidth),v=Math.max(2,this.container.clientHeight||window.innerHeight),m=this.rayNeoMode&&this.rayNeoView==="sbs3d"?g*.5:g,p=.026+.076*ke(8.5,1.5,f);this.particles.update({dt:t,time:this.totalTime,charge:this.charge,chargeTarget:this.chargeTarget,waveProgress:this.waveProgress,lit:this.lit,windVel:this.windVel,treeOmega:this.treeOmega,absoluteSwirl:e?this.treeAngle*.42:void 0,focusDist:f,aperture:p,viewportWidth:m,viewportHeight:v,fovRad:this.camera.fov*Math.PI/180,rayNeo:this.rayNeoMode,camPos:this.camera.position,camForward:this.camForwardScratch,camRight:this.camRightScratch,camUp:this.camUpScratch}),this.floorUniforms.uLit.value=this.lit,this.skyUniforms.uLit.value=this.lit,this.skyUniforms.uTime.value=this.totalTime,this.moonLight.intensity=.96-this.lit*.24,this.rimLight.intensity=.48+this.lit*1.18,this.hemiLight.intensity=this.rayNeoMode?.34:.22+this.lit*.22,this.haloRing.scale.setScalar(1+Math.sin(this.totalTime*1.8)*.015);const M=e?.aperture??ke(6,1.05,f)*Math.min(8,v*.008);if(this.defocus.enabled=M>.35,this.defocus.enabled){const y=this.defocus.uniforms,_=this.composer.readBuffer;y.tDepth.value=_.depthTexture,y.uTexel.value.set(1/_.width,1/_.height),y.uLens.value.set(this.camera.near,this.camera.far,f,M),y.uStereo.value=this.renderPass.enabledSBS?1:0}this.composer.render(t),this.frameCount++,this.afterRenderHook?.()}dispose(){this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.afterRenderHook=null,this.cleanupEvents(),this.imuClient.stop(),this.celesta.dispose(),this.firTree.dispose(),this.garlands.dispose(),this.ornaments.dispose(),this.topStar.dispose(),this.particles.dispose(),this.envMap.dispose();for(const t of this.composer.passes)t.dispose();this.composer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function ix(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Wi={},Wa,Th;function sx(){return Th||(Th=1,Wa=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Wa}var Xa={},Wn={},Eh;function Si(){if(Eh)return Wn;Eh=1;let i;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Wn.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17},Wn.getSymbolTotalCodewords=function(n){return t[n]},Wn.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n},Wn.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');i=n},Wn.isKanjiModeEnabled=function(){return typeof i<"u"},Wn.toSJIS=function(n){return i(n)},Wn}var Ya={},Ah;function Yc(){return Ah||(Ah=1,(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+e)}}i.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},i.from=function(n,s){if(i.isValid(n))return n;try{return t(n)}catch{return s}}})(Ya)),Ya}var qa,Ch;function rx(){if(Ch)return qa;Ch=1;function i(){this.buffer=[],this.length=0}return i.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let n=0;n<e;n++)this.putBit((t>>>e-n-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},qa=i,qa}var $a,Rh;function ax(){if(Rh)return $a;Rh=1;function i(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return i.prototype.set=function(t,e,n,s){const r=t*this.size+e;this.data[r]=n,s&&(this.reservedBit[r]=!0)},i.prototype.get=function(t,e){return this.data[t*this.size+e]},i.prototype.xor=function(t,e,n){this.data[t*this.size+e]^=n},i.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},$a=i,$a}var Ka={},Ph;function ox(){return Ph||(Ph=1,(function(i){const t=Si().getSymbolSize;i.getRowColCoords=function(n){if(n===1)return[];const s=Math.floor(n/7)+2,r=t(n),a=r===145?26:Math.ceil((r-13)/(2*s-2))*2,o=[r-7];for(let c=1;c<s-1;c++)o[c]=o[c-1]-a;return o.push(6),o.reverse()},i.getPositions=function(n){const s=[],r=i.getRowColCoords(n),a=r.length;for(let o=0;o<a;o++)for(let c=0;c<a;c++)o===0&&c===0||o===0&&c===a-1||o===a-1&&c===0||s.push([r[o],r[c]]);return s}})(Ka)),Ka}var ja={},Dh;function cx(){if(Dh)return ja;Dh=1;const i=Si().getSymbolSize,t=7;return ja.getPositions=function(n){const s=i(n);return[[0,0],[s-t,0],[0,s-t]]},ja}var Za={},Lh;function lx(){return Lh||(Lh=1,(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};i.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},i.from=function(s){return i.isValid(s)?parseInt(s,10):void 0},i.getPenaltyN1=function(s){const r=s.size;let a=0,o=0,c=0,l=null,h=null;for(let u=0;u<r;u++){o=c=0,l=h=null;for(let f=0;f<r;f++){let d=s.get(u,f);d===l?o++:(o>=5&&(a+=t.N1+(o-5)),l=d,o=1),d=s.get(f,u),d===h?c++:(c>=5&&(a+=t.N1+(c-5)),h=d,c=1)}o>=5&&(a+=t.N1+(o-5)),c>=5&&(a+=t.N1+(c-5))}return a},i.getPenaltyN2=function(s){const r=s.size;let a=0;for(let o=0;o<r-1;o++)for(let c=0;c<r-1;c++){const l=s.get(o,c)+s.get(o,c+1)+s.get(o+1,c)+s.get(o+1,c+1);(l===4||l===0)&&a++}return a*t.N2},i.getPenaltyN3=function(s){const r=s.size;let a=0,o=0,c=0;for(let l=0;l<r;l++){o=c=0;for(let h=0;h<r;h++)o=o<<1&2047|s.get(l,h),h>=10&&(o===1488||o===93)&&a++,c=c<<1&2047|s.get(h,l),h>=10&&(c===1488||c===93)&&a++}return a*t.N3},i.getPenaltyN4=function(s){let r=0;const a=s.data.length;for(let c=0;c<a;c++)r+=s.data[c];return Math.abs(Math.ceil(r*100/a/5)-10)*t.N4};function e(n,s,r){switch(n){case i.Patterns.PATTERN000:return(s+r)%2===0;case i.Patterns.PATTERN001:return s%2===0;case i.Patterns.PATTERN010:return r%3===0;case i.Patterns.PATTERN011:return(s+r)%3===0;case i.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case i.Patterns.PATTERN101:return s*r%2+s*r%3===0;case i.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case i.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}i.applyMask=function(s,r){const a=r.size;for(let o=0;o<a;o++)for(let c=0;c<a;c++)r.isReserved(c,o)||r.xor(c,o,e(s,c,o))},i.getBestMask=function(s,r){const a=Object.keys(i.Patterns).length;let o=0,c=1/0;for(let l=0;l<a;l++){r(l),i.applyMask(l,s);const h=i.getPenaltyN1(s)+i.getPenaltyN2(s)+i.getPenaltyN3(s)+i.getPenaltyN4(s);i.applyMask(l,s),h<c&&(c=h,o=l)}return o}})(Za)),Za}var Dr={},Ih;function ju(){if(Ih)return Dr;Ih=1;const i=Yc(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Dr.getBlocksCount=function(s,r){switch(r){case i.L:return t[(s-1)*4+0];case i.M:return t[(s-1)*4+1];case i.Q:return t[(s-1)*4+2];case i.H:return t[(s-1)*4+3];default:return}},Dr.getTotalCodewordsCount=function(s,r){switch(r){case i.L:return e[(s-1)*4+0];case i.M:return e[(s-1)*4+1];case i.Q:return e[(s-1)*4+2];case i.H:return e[(s-1)*4+3];default:return}},Dr}var Ja={},As={},Nh;function hx(){if(Nh)return As;Nh=1;const i=new Uint8Array(512),t=new Uint8Array(256);return(function(){let n=1;for(let s=0;s<255;s++)i[s]=n,t[n]=s,n<<=1,n&256&&(n^=285);for(let s=255;s<512;s++)i[s]=i[s-255]})(),As.log=function(n){if(n<1)throw new Error("log("+n+")");return t[n]},As.exp=function(n){return i[n]},As.mul=function(n,s){return n===0||s===0?0:i[t[n]+t[s]]},As}var Uh;function ux(){return Uh||(Uh=1,(function(i){const t=hx();i.mul=function(n,s){const r=new Uint8Array(n.length+s.length-1);for(let a=0;a<n.length;a++)for(let o=0;o<s.length;o++)r[a+o]^=t.mul(n[a],s[o]);return r},i.mod=function(n,s){let r=new Uint8Array(n);for(;r.length-s.length>=0;){const a=r[0];for(let c=0;c<s.length;c++)r[c]^=t.mul(s[c],a);let o=0;for(;o<r.length&&r[o]===0;)o++;r=r.slice(o)}return r},i.generateECPolynomial=function(n){let s=new Uint8Array([1]);for(let r=0;r<n;r++)s=i.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Ja)),Ja}var Qa,Fh;function dx(){if(Fh)return Qa;Fh=1;const i=ux();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(n){this.degree=n,this.genPoly=i.generateECPolynomial(this.degree)},t.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(n.length+this.degree);s.set(n);const r=i.mod(s,this.genPoly),a=this.degree-r.length;if(a>0){const o=new Uint8Array(this.degree);return o.set(r,a),o}return r},Qa=t,Qa}var to={},eo={},no={},Oh;function Zu(){return Oh||(Oh=1,no.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),no}var pn={},Bh;function Ju(){if(Bh)return pn;Bh=1;const i="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const n="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;pn.KANJI=new RegExp(e,"g"),pn.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),pn.BYTE=new RegExp(n,"g"),pn.NUMERIC=new RegExp(i,"g"),pn.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+i+"$"),a=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return pn.testKanji=function(c){return s.test(c)},pn.testNumeric=function(c){return r.test(c)},pn.testAlphanumeric=function(c){return a.test(c)},pn}var zh;function wi(){return zh||(zh=1,(function(i){const t=Zu(),e=Ju();i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(r,a){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(a))throw new Error("Invalid version: "+a);return a>=1&&a<10?r.ccBits[0]:a<27?r.ccBits[1]:r.ccBits[2]},i.getBestModeForData=function(r){return e.testNumeric(r)?i.NUMERIC:e.testAlphanumeric(r)?i.ALPHANUMERIC:e.testKanji(r)?i.KANJI:i.BYTE},i.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},i.isValid=function(r){return r&&r.bit&&r.ccBits};function n(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+s)}}i.from=function(r,a){if(i.isValid(r))return r;try{return n(r)}catch{return a}}})(eo)),eo}var kh;function fx(){return kh||(kh=1,(function(i){const t=Si(),e=ju(),n=Yc(),s=wi(),r=Zu(),a=7973,o=t.getBCHDigit(a);function c(f,d,g){for(let v=1;v<=40;v++)if(d<=i.getCapacity(v,g,f))return v}function l(f,d){return s.getCharCountIndicator(f,d)+4}function h(f,d){let g=0;return f.forEach(function(v){const m=l(v.mode,d);g+=m+v.getBitsLength()}),g}function u(f,d){for(let g=1;g<=40;g++)if(h(f,g)<=i.getCapacity(g,d,s.MIXED))return g}i.from=function(d,g){return r.isValid(d)?parseInt(d,10):g},i.getCapacity=function(d,g,v){if(!r.isValid(d))throw new Error("Invalid QR Code version");typeof v>"u"&&(v=s.BYTE);const m=t.getSymbolTotalCodewords(d),p=e.getTotalCodewordsCount(d,g),M=(m-p)*8;if(v===s.MIXED)return M;const y=M-l(v,d);switch(v){case s.NUMERIC:return Math.floor(y/10*3);case s.ALPHANUMERIC:return Math.floor(y/11*2);case s.KANJI:return Math.floor(y/13);case s.BYTE:default:return Math.floor(y/8)}},i.getBestVersionForData=function(d,g){let v;const m=n.from(g,n.M);if(Array.isArray(d)){if(d.length>1)return u(d,m);if(d.length===0)return 1;v=d[0]}else v=d;return c(v.mode,v.getLength(),m)},i.getEncodedBits=function(d){if(!r.isValid(d)||d<7)throw new Error("Invalid QR Code version");let g=d<<12;for(;t.getBCHDigit(g)-o>=0;)g^=a<<t.getBCHDigit(g)-o;return d<<12|g}})(to)),to}var io={},Vh;function px(){if(Vh)return io;Vh=1;const i=Si(),t=1335,e=21522,n=i.getBCHDigit(t);return io.getEncodedBits=function(r,a){const o=r.bit<<3|a;let c=o<<10;for(;i.getBCHDigit(c)-n>=0;)c^=t<<i.getBCHDigit(c)-n;return(o<<10|c)^e},io}var so={},ro,Hh;function mx(){if(Hh)return ro;Hh=1;const i=wi();function t(e){this.mode=i.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){let s,r,a;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),a=parseInt(r,10),n.put(a,10);const o=this.data.length-s;o>0&&(r=this.data.substr(s),a=parseInt(r,10),n.put(a,o*3+1))},ro=t,ro}var ao,Gh;function gx(){if(Gh)return ao;Gh=1;const i=wi(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(n){this.mode=i.ALPHANUMERIC,this.data=n}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let a=t.indexOf(this.data[r])*45;a+=t.indexOf(this.data[r+1]),s.put(a,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},ao=e,ao}var oo,Wh;function vx(){if(Wh)return oo;Wh=1;const i=wi();function t(e){this.mode=i.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(n){return n*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let n=0,s=this.data.length;n<s;n++)e.put(this.data[n],8)},oo=t,oo}var co,Xh;function _x(){if(Xh)return co;Xh=1;const i=wi(),t=Si();function e(n){this.mode=i.KANJI,this.data=n}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(n){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),n.put(r,13)}},co=e,co}var lo={exports:{}},Yh;function xx(){return Yh||(Yh=1,(function(i){var t={single_source_shortest_paths:function(e,n,s){var r={},a={};a[n]=0;var o=t.PriorityQueue.make();o.push(n,0);for(var c,l,h,u,f,d,g,v,m;!o.empty();){c=o.pop(),l=c.value,u=c.cost,f=e[l]||{};for(h in f)f.hasOwnProperty(h)&&(d=f[h],g=u+d,v=a[h],m=typeof a[h]>"u",(m||v>g)&&(a[h]=g,o.push(h,g),r[h]=l))}if(typeof s<"u"&&typeof a[s]>"u"){var p=["Could not find a path from ",n," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var s=[],r=n;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,n,s){var r=t.single_source_shortest_paths(e,n,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var n=t.PriorityQueue,s={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(s[r]=n[r]);return s.queue=[],s.sorter=e.sorter||n.default_sorter,s},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var s={value:e,cost:n};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=t})(lo)),lo.exports}var qh;function Mx(){return qh||(qh=1,(function(i){const t=wi(),e=mx(),n=gx(),s=vx(),r=_x(),a=Ju(),o=Si(),c=xx();function l(p){return unescape(encodeURIComponent(p)).length}function h(p,M,y){const _=[];let P;for(;(P=p.exec(y))!==null;)_.push({data:P[0],index:P.index,mode:M,length:P[0].length});return _}function u(p){const M=h(a.NUMERIC,t.NUMERIC,p),y=h(a.ALPHANUMERIC,t.ALPHANUMERIC,p);let _,P;return o.isKanjiModeEnabled()?(_=h(a.BYTE,t.BYTE,p),P=h(a.KANJI,t.KANJI,p)):(_=h(a.BYTE_KANJI,t.BYTE,p),P=[]),M.concat(y,_,P).sort(function(A,E){return A.index-E.index}).map(function(A){return{data:A.data,mode:A.mode,length:A.length}})}function f(p,M){switch(M){case t.NUMERIC:return e.getBitsLength(p);case t.ALPHANUMERIC:return n.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function d(p){return p.reduce(function(M,y){const _=M.length-1>=0?M[M.length-1]:null;return _&&_.mode===y.mode?(M[M.length-1].data+=y.data,M):(M.push(y),M)},[])}function g(p){const M=[];for(let y=0;y<p.length;y++){const _=p[y];switch(_.mode){case t.NUMERIC:M.push([_,{data:_.data,mode:t.ALPHANUMERIC,length:_.length},{data:_.data,mode:t.BYTE,length:_.length}]);break;case t.ALPHANUMERIC:M.push([_,{data:_.data,mode:t.BYTE,length:_.length}]);break;case t.KANJI:M.push([_,{data:_.data,mode:t.BYTE,length:l(_.data)}]);break;case t.BYTE:M.push([{data:_.data,mode:t.BYTE,length:l(_.data)}])}}return M}function v(p,M){const y={},_={start:{}};let P=["start"];for(let b=0;b<p.length;b++){const A=p[b],E=[];for(let S=0;S<A.length;S++){const x=A[S],T=""+b+S;E.push(T),y[T]={node:x,lastCount:0},_[T]={};for(let I=0;I<P.length;I++){const N=P[I];y[N]&&y[N].node.mode===x.mode?(_[N][T]=f(y[N].lastCount+x.length,x.mode)-f(y[N].lastCount,x.mode),y[N].lastCount+=x.length):(y[N]&&(y[N].lastCount=x.length),_[N][T]=f(x.length,x.mode)+4+t.getCharCountIndicator(x.mode,M))}}P=E}for(let b=0;b<P.length;b++)_[P[b]].end=0;return{map:_,table:y}}function m(p,M){let y;const _=t.getBestModeForData(p);if(y=t.from(M,_),y!==t.BYTE&&y.bit<_.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(y)+`.
 Suggested mode is: `+t.toString(_));switch(y===t.KANJI&&!o.isKanjiModeEnabled()&&(y=t.BYTE),y){case t.NUMERIC:return new e(p);case t.ALPHANUMERIC:return new n(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}i.fromArray=function(M){return M.reduce(function(y,_){return typeof _=="string"?y.push(m(_,null)):_.data&&y.push(m(_.data,_.mode)),y},[])},i.fromString=function(M,y){const _=u(M,o.isKanjiModeEnabled()),P=g(_),b=v(P,y),A=c.find_path(b.map,"start","end"),E=[];for(let S=1;S<A.length-1;S++)E.push(b.table[A[S]].node);return i.fromArray(d(E))},i.rawSplit=function(M){return i.fromArray(u(M,o.isKanjiModeEnabled()))}})(so)),so}var $h;function yx(){if($h)return Xa;$h=1;const i=Si(),t=Yc(),e=rx(),n=ax(),s=ox(),r=cx(),a=lx(),o=ju(),c=dx(),l=fx(),h=px(),u=wi(),f=Mx();function d(b,A){const E=b.size,S=r.getPositions(A);for(let x=0;x<S.length;x++){const T=S[x][0],I=S[x][1];for(let N=-1;N<=7;N++)if(!(T+N<=-1||E<=T+N))for(let F=-1;F<=7;F++)I+F<=-1||E<=I+F||(N>=0&&N<=6&&(F===0||F===6)||F>=0&&F<=6&&(N===0||N===6)||N>=2&&N<=4&&F>=2&&F<=4?b.set(T+N,I+F,!0,!0):b.set(T+N,I+F,!1,!0))}}function g(b){const A=b.size;for(let E=8;E<A-8;E++){const S=E%2===0;b.set(E,6,S,!0),b.set(6,E,S,!0)}}function v(b,A){const E=s.getPositions(A);for(let S=0;S<E.length;S++){const x=E[S][0],T=E[S][1];for(let I=-2;I<=2;I++)for(let N=-2;N<=2;N++)I===-2||I===2||N===-2||N===2||I===0&&N===0?b.set(x+I,T+N,!0,!0):b.set(x+I,T+N,!1,!0)}}function m(b,A){const E=b.size,S=l.getEncodedBits(A);let x,T,I;for(let N=0;N<18;N++)x=Math.floor(N/3),T=N%3+E-8-3,I=(S>>N&1)===1,b.set(x,T,I,!0),b.set(T,x,I,!0)}function p(b,A,E){const S=b.size,x=h.getEncodedBits(A,E);let T,I;for(T=0;T<15;T++)I=(x>>T&1)===1,T<6?b.set(T,8,I,!0):T<8?b.set(T+1,8,I,!0):b.set(S-15+T,8,I,!0),T<8?b.set(8,S-T-1,I,!0):T<9?b.set(8,15-T-1+1,I,!0):b.set(8,15-T-1,I,!0);b.set(S-8,8,1,!0)}function M(b,A){const E=b.size;let S=-1,x=E-1,T=7,I=0;for(let N=E-1;N>0;N-=2)for(N===6&&N--;;){for(let F=0;F<2;F++)if(!b.isReserved(x,N-F)){let V=!1;I<A.length&&(V=(A[I]>>>T&1)===1),b.set(x,N-F,V),T--,T===-1&&(I++,T=7)}if(x+=S,x<0||E<=x){x-=S,S=-S;break}}}function y(b,A,E){const S=new e;E.forEach(function(F){S.put(F.mode.bit,4),S.put(F.getLength(),u.getCharCountIndicator(F.mode,b)),F.write(S)});const x=i.getSymbolTotalCodewords(b),T=o.getTotalCodewordsCount(b,A),I=(x-T)*8;for(S.getLengthInBits()+4<=I&&S.put(0,4);S.getLengthInBits()%8!==0;)S.putBit(0);const N=(I-S.getLengthInBits())/8;for(let F=0;F<N;F++)S.put(F%2?17:236,8);return _(S,b,A)}function _(b,A,E){const S=i.getSymbolTotalCodewords(A),x=o.getTotalCodewordsCount(A,E),T=S-x,I=o.getBlocksCount(A,E),N=S%I,F=I-N,V=Math.floor(S/I),G=Math.floor(T/I),q=G+1,H=V-G,ot=new c(H);let rt=0;const pt=new Array(I),Lt=new Array(I);let Ot=0;const tt=new Uint8Array(b.buffer);for(let Ft=0;Ft<I;Ft++){const Rt=Ft<F?G:q;pt[Ft]=tt.slice(rt,rt+Rt),Lt[Ft]=ot.encode(pt[Ft]),rt+=Rt,Ot=Math.max(Ot,Rt)}const st=new Uint8Array(S);let St=0,at,wt;for(at=0;at<Ot;at++)for(wt=0;wt<I;wt++)at<pt[wt].length&&(st[St++]=pt[wt][at]);for(at=0;at<H;at++)for(wt=0;wt<I;wt++)st[St++]=Lt[wt][at];return st}function P(b,A,E,S){let x;if(Array.isArray(b))x=f.fromArray(b);else if(typeof b=="string"){let V=A;if(!V){const G=f.rawSplit(b);V=l.getBestVersionForData(G,E)}x=f.fromString(b,V||40)}else throw new Error("Invalid data");const T=l.getBestVersionForData(x,E);if(!T)throw new Error("The amount of data is too big to be stored in a QR Code");if(!A)A=T;else if(A<T)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+T+`.
`);const I=y(A,E,x),N=i.getSymbolSize(A),F=new n(N);return d(F,A),g(F),v(F,A),p(F,E,0),A>=7&&m(F,A),M(F,I),isNaN(S)&&(S=a.getBestMask(F,p.bind(null,F,E))),a.applyMask(S,F),p(F,E,S),{modules:F,version:A,errorCorrectionLevel:E,maskPattern:S,segments:x}}return Xa.create=function(A,E){if(typeof A>"u"||A==="")throw new Error("No input text");let S=t.M,x,T;return typeof E<"u"&&(S=t.from(E.errorCorrectionLevel,t.M),x=l.from(E.version),T=a.from(E.maskPattern),E.toSJISFunc&&i.setToSJISFunction(E.toSJISFunc)),P(A,x,S,T)},Xa}var ho={},uo={},Kh;function Qu(){return Kh||(Kh=1,(function(i){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");const s=parseInt(n.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+n.slice(0,6).join("")}}i.getOptions=function(n){n||(n={}),n.color||(n.color={});const s=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,a=n.scale||4;return{width:r,scale:r?4:a,margin:s,color:{dark:t(n.color.dark||"#000000ff"),light:t(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},i.getScale=function(n,s){return s.width&&s.width>=n+s.margin*2?s.width/(n+s.margin*2):s.scale},i.getImageWidth=function(n,s){const r=i.getScale(n,s);return Math.floor((n+s.margin*2)*r)},i.qrToImageData=function(n,s,r){const a=s.modules.size,o=s.modules.data,c=i.getScale(a,r),l=Math.floor((a+r.margin*2)*c),h=r.margin*c,u=[r.color.light,r.color.dark];for(let f=0;f<l;f++)for(let d=0;d<l;d++){let g=(f*l+d)*4,v=r.color.light;if(f>=h&&d>=h&&f<l-h&&d<l-h){const m=Math.floor((f-h)/c),p=Math.floor((d-h)/c);v=u[o[m*a+p]?1:0]}n[g++]=v.r,n[g++]=v.g,n[g++]=v.b,n[g]=v.a}}})(uo)),uo}var jh;function Sx(){return jh||(jh=1,(function(i){const t=Qu();function e(s,r,a){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=a,r.width=a,r.style.height=a+"px",r.style.width=a+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(r,a,o){let c=o,l=a;typeof c>"u"&&(!a||!a.getContext)&&(c=a,a=void 0),a||(l=n()),c=t.getOptions(c);const h=t.getImageWidth(r.modules.size,c),u=l.getContext("2d"),f=u.createImageData(h,h);return t.qrToImageData(f.data,r,c),e(u,l,h),u.putImageData(f,0,0),l},i.renderToDataURL=function(r,a,o){let c=o;typeof c>"u"&&(!a||!a.getContext)&&(c=a,a=void 0),c||(c={});const l=i.render(r,a,c),h=c.type||"image/png",u=c.rendererOpts||{};return l.toDataURL(h,u.quality)}})(ho)),ho}var fo={},Zh;function wx(){if(Zh)return fo;Zh=1;const i=Qu();function t(s,r){const a=s.a/255,o=r+'="'+s.hex+'"';return a<1?o+" "+r+'-opacity="'+a.toFixed(2).slice(1)+'"':o}function e(s,r,a){let o=s+r;return typeof a<"u"&&(o+=" "+a),o}function n(s,r,a){let o="",c=0,l=!1,h=0;for(let u=0;u<s.length;u++){const f=Math.floor(u%r),d=Math.floor(u/r);!f&&!l&&(l=!0),s[u]?(h++,u>0&&f>0&&s[u-1]||(o+=l?e("M",f+a,.5+d+a):e("m",c,0),c=0,l=!1),f+1<r&&s[u+1]||(o+=e("h",h),h=0)):c++}return o}return fo.render=function(r,a,o){const c=i.getOptions(a),l=r.modules.size,h=r.modules.data,u=l+c.margin*2,f=c.color.light.a?"<path "+t(c.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",d="<path "+t(c.color.dark,"stroke")+' d="'+n(h,l,c.margin)+'"/>',g='viewBox="0 0 '+u+" "+u+'"',m='<svg xmlns="http://www.w3.org/2000/svg" '+(c.width?'width="'+c.width+'" height="'+c.width+'" ':"")+g+' shape-rendering="crispEdges">'+f+d+`</svg>
`;return typeof o=="function"&&o(null,m),m},fo}var Jh;function bx(){if(Jh)return Wi;Jh=1;const i=sx(),t=yx(),e=Sx(),n=wx();function s(r,a,o,c,l){const h=[].slice.call(arguments,1),u=h.length,f=typeof h[u-1]=="function";if(!f&&!i())throw new Error("Callback required as last argument");if(f){if(u<2)throw new Error("Too few arguments provided");u===2?(l=o,o=a,a=c=void 0):u===3&&(a.getContext&&typeof l>"u"?(l=c,c=void 0):(l=c,c=o,o=a,a=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(o=a,a=c=void 0):u===2&&!a.getContext&&(c=o,o=a,a=void 0),new Promise(function(d,g){try{const v=t.create(o,c);d(r(v,a,c))}catch(v){g(v)}})}try{const d=t.create(o,c);l(null,r(d,a,c))}catch(d){l(d)}}return Wi.create=t.create,Wi.toCanvas=s.bind(null,e.render),Wi.toDataURL=s.bind(null,e.renderToDataURL),Wi.toString=s.bind(null,function(r,a,o){return n.render(r,o)}),Wi}var Tx=bx();const Qh=ix(Tx),Ex="#wish=",td=24,ed=24,nd=200;function Ji(i,t){return typeof i!="string"?"":Array.from(i.replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim()).slice(0,t).join("")}function Ax(i){let t="";for(let n=0;n<i.length;n+=1)t+=String.fromCharCode(i[n]);return(typeof btoa=="function"?btoa(t):Buffer.from(i).toString("base64")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Cx(i){const t=i.replace(/-/g,"+").replace(/_/g,"/"),e=(4-t.length%4)%4,n=t+"=".repeat(e);if(typeof atob=="function"){const s=atob(n),r=new Uint8Array(s.length);for(let a=0;a<s.length;a+=1)r[a]=s.charCodeAt(a);return r}return new Uint8Array(Buffer.from(n,"base64"))}function Rx(i){const t={to:Ji(i.to,td)||"亲爱的朋友",message:Ji(i.message,nd)||"愿你今夜被温柔与星光拥抱，圣诞快乐。",from:Ji(i.from,ed)||"神秘圣诞老人",ts:i.ts??Math.floor(Date.now()/1e3)},e=JSON.stringify({t:t.to,m:t.message,f:t.from,d:t.ts}),n=new TextEncoder().encode(e);return`${Ex}${Ax(n)}`}function Px(i){if(!i)return null;const t=i.match(/(?:^#|&)wish=([A-Za-z0-9\-_]+)(?:&|$)/);if(!t)return null;const e=t[1];if(!e||e.length>1600)return null;try{const n=Cx(e),s=new TextDecoder("utf-8",{fatal:!0}).decode(n),r=JSON.parse(s),a=Ji(r.t??r.to,td),o=Ji(r.m??r.message,nd),c=Ji(r.f??r.from,ed);if(!a||!o)return null;const l=Number(r.d??r.ts);return{to:a,message:o,from:c||"远方的朋友",ts:Number.isFinite(l)&&l>0?Math.floor(l):void 0}}catch{return null}}const Dx="https://lilpki.github.io/xmas-miracle-3d/";function Lx(i,t=Dx){return t.split("#")[0]+Rx(i)}function Ix(i,t,e,n){const s=Array.from(t),r=[];let a="",o=!1;for(let c=0;c<s.length;c+=1){const l=s[c];if(l===`
`){if(a&&r.push(a),a="",r.length>=n){o=c<s.length-1;break}continue}const h=a+l;if(i.measureText(h).width>e&&a.length>0){const u=Array.from(a),f=u.length>1&&/[、。，！？：；）》」』”’]/u.test(l)?u.pop():"";if(r.push(u.join("")),a=f+l,r.length>=n){o=!0;break}}else a=h}if(!o&&a&&r.length<n&&r.push(a),o&&r.length>0){const c=r.length-1;let l=r[c];for(;l.length>0&&i.measureText(`${l}…`).width>e;)l=Array.from(l).slice(0,-1).join("");r[c]=`${l}…`}return r}async function Nx(i,t,e){const r=Lx(t,e),a=document.createElement("canvas");a.width=1080,a.height=1920;const o=a.getContext("2d"),c=o.createLinearGradient(0,0,0,1920);c.addColorStop(0,"#070b18"),c.addColorStop(.55,"#0b1224"),c.addColorStop(1,"#050711"),o.fillStyle=c,o.fillRect(0,0,1080,1920);const l=o.createRadialGradient(1080/2,760,40,1080/2,760,560);l.addColorStop(0,"rgba(255, 196, 102, 0.2)"),l.addColorStop(.6,"rgba(255, 148, 62, 0.06)"),l.addColorStop(1,"rgba(7, 11, 24, 0)"),o.fillStyle=l,o.fillRect(0,0,1080,1400);const h=i.width,u=i.height,f=1080/1220,d=h/Math.max(1,u);let g=0,v=0,m=h,p=u;d>f?(m=u*f,g=(h-m)/2):(p=h/f,v=(u-p)*.34),o.drawImage(i,g,v,m,p,0,120,1080,1220);const M=o.createLinearGradient(0,100,0,320);M.addColorStop(0,"#070b18"),M.addColorStop(1,"rgba(7,11,24,0)"),o.fillStyle=M,o.fillRect(0,100,1080,240);const y=o.createLinearGradient(0,980,0,1920);y.addColorStop(0,"rgba(7,11,24,0)"),y.addColorStop(.3,"rgba(7,11,24,0.88)"),y.addColorStop(.38,"#080e1c"),y.addColorStop(1,"#050711"),o.fillStyle=y,o.fillRect(0,980,1080,940),o.strokeStyle="rgba(240, 204, 126, 0.55)",o.lineWidth=2,o.strokeRect(42,42,996,1836),o.strokeStyle="rgba(240, 204, 126, 0.25)",o.lineWidth=1,o.strokeRect(56,56,968,1808);const _=(F,V,G)=>{o.save(),o.translate(F,V),o.fillStyle="#f5d48a",o.beginPath();for(let q=0;q<8;q+=1){const H=q*Math.PI/4,ot=q%2===0?G:G*.24,rt=Math.cos(H)*ot,pt=Math.sin(H)*ot;q===0?o.moveTo(rt,pt):o.lineTo(rt,pt)}o.closePath(),o.fill(),o.restore()};_(56,56,13),_(1024,56,13),_(56,1864,13),_(1024,1864,13),o.textAlign="center",o.fillStyle="rgba(246, 214, 140, 0.88)",o.font='500 28px "PingFang SC", "Noto Serif SC", Georgia, serif',o.fillText("MERRY CHRISTMAS · 2026.12.25",1080/2,136),o.fillStyle="#fff6e0",o.font='600 62px "Noto Serif SC", "Songti SC", "PingFang SC", Georgia, serif',o.fillText("掌心圣诞 · 一点微光",1080/2,218),o.fillStyle="rgba(244, 206, 128, 0.96)",o.font='600 38px "Noto Serif SC", "Songti SC", "PingFang SC", serif',o.fillText(`致 ${t.to}`,1080/2,1260,916),o.strokeStyle="rgba(244, 206, 128, 0.45)",o.lineWidth=1.5,o.beginPath(),o.moveTo(1080/2-120,1286),o.lineTo(1080/2+120,1286),o.stroke(),o.fillStyle="rgba(255, 248, 234, 0.94)",o.font='400 33px "Noto Serif SC", "Songti SC", "PingFang SC", serif';const P=Ix(o,t.message,780,4);P.forEach((F,V)=>{o.fillText(F,1080/2,1342+V*51)});const b=1356+Math.max(2,P.length)*51;o.fillStyle="rgba(235, 198, 120, 0.88)",o.font='500 30px "Noto Serif SC", "Songti SC", "PingFang SC", serif',o.fillText(`—— ${t.from}`,1080/2,b,916);const A=document.createElement("canvas"),E=Qh.create(r,{errorCorrectionLevel:"M"}).modules.size;await Qh.toCanvas(A,r,{scale:Math.max(2,Math.floor(274/(E+8))),margin:4,color:{dark:"#14192a",light:"#fbf6eb"},errorCorrectionLevel:"M"});const S=A.width,x=Math.round(236-S/2),T=Math.round(1720-S/2);o.fillStyle="#fbf6eb",o.beginPath(),o.roundRect(x-4,T-4,S+8,S+8,10),o.fill(),o.drawImage(A,x,T),o.textAlign="left",o.fillStyle="#f8dfa4",o.font='600 31px "PingFang SC", "Noto Serif SC", sans-serif',o.fillText("长按识别二维码",414,1681),o.fillStyle="rgba(255, 246, 228, 0.86)",o.font='400 26px "PingFang SC", sans-serif',o.fillText("这棵圣诞树，等你亲手点亮",414,1732),o.fillStyle="rgba(240, 204, 126, 0.68)",o.font='400 21px "PingFang SC", sans-serif',o.fillText("民航AI工程师",414,1786);const I=a.toDataURL("image/png"),N=await new Promise(F=>{a.toBlob(V=>F(V),"image/png")});return{dataUrl:I,shareUrl:r,blob:N}}const Ux=113.1;function Dt(i){const t=document.getElementById(i);if(!t)throw new Error(`Missing DOM element: #${i}`);return t}const Fx=Dt("canvas-root"),po=Dt("personal-banner"),mo=Dt("charge-prompt"),tu=document.getElementById("ring-progress"),eu=Dt("prompt-main"),Ox=Dt("btn-reignite"),nu=Dt("reignite-label"),id=Dt("btn-rayneo"),Bx=Dt("rayneo-bar"),zx=Dt("sbs-hud-left"),kx=Dt("sbs-hud-right"),Lr=Dt("imu-badge"),qc=Dt("btn-rayneo-2d"),sd=Dt("btn-rayneo-sbs"),Hr=Dt("btn-rayneo-depth"),Vx=Dt("btn-rayneo-fullscreen"),Hx=Dt("btn-rayneo-recenter"),Gx=Dt("btn-rayneo-hide"),Wx=document.querySelectorAll(".sbs-depth-pill"),Mn=Dt("sbs-guide-modal"),$c=Dt("btn-restore-chrome"),Xx=Dt("btn-mute"),Yx=Dt("ico-sound-on"),qx=Dt("ico-sound-off"),$x=Dt("btn-gift"),Kx=Dt("btn-director"),jn=Dt("wish-modal"),go=Dt("wish-badge"),jx=Dt("wish-title"),Zx=Dt("wish-to"),Jx=Dt("wish-message"),Qx=Dt("wish-from"),Qi=Dt("gift-modal"),tM=Dt("gift-form"),eM=Dt("input-to"),nM=Dt("input-msg"),iM=Dt("input-from"),sM=Dt("share-result"),pc=Dt("share-url-input"),rM=Dt("poster-preview-img"),aM=Dt("btn-download-poster"),mc=Dt("copy-toast"),ts=Dt("director-modal"),rd=Dt("director-hud"),ad=Dt("director-caption"),oM=Dt("director-timer"),Jr=Dt("director-ending-card"),gc=Dt("ending-to"),vc=Dt("ending-msg"),_c=Dt("ending-from"),xc=Dt("btn-aspect-916"),Mc=Dt("btn-aspect-169"),zs=Dt("toast");let vo=null;function Te(i){zs.textContent=i,zs.classList.remove("hidden"),vo!==null&&clearTimeout(vo),vo=window.setTimeout(()=>zs.classList.add("hidden"),2400)}let on=null;const Gr=Xc.map(i=>({...i}));function od(i){on=Px(window.location.hash),on?(Gr[0]={id:0,title:"专属点亮星愿",to:on.to,message:on.message,from:on.from,colorName:"专属鎏金球",accentHex:"#ffd16e",isPersonal:!0},po.textContent=`致 ${on.to}，这棵圣诞树等你亲手点亮`,po.classList.remove("hidden"),gc.textContent=`致 ${on.to}`,vc.textContent=on.message,_c.textContent=`—— ${on.from}`):(Gr[0]={...Xc[0]},po.classList.add("hidden"),gc.textContent="致 此刻抬头的你",vc.textContent="愿你今夜被温柔与星光拥抱，圣诞快乐。",_c.textContent="—— 民航AI工程师"),i&&(jn.classList.contains("hidden")||fs(),Jt.setWishes(Gr),Jt.extinguishTree())}od(!1);const cd=new URLSearchParams(window.location.search);let ge=cd.get("rayneo")==="1";const $s=cd.get("view");let ve=$s!=="2d"&&mi()?"sbs3d":"2d",Qn=$s!=="2d",Qr=!1,qi="9:16",Wr="standard",pi=null,_o=[],Cs=null,xo=null;function Kc(){if(xo?.remove(),xo=null,!ge||ve!=="sbs3d"||jn.classList.contains("hidden"))return;const i=jn.cloneNode(!0);i.id="wish-right",i.setAttribute("aria-hidden","true"),i.querySelectorAll("[id]").forEach(t=>t.removeAttribute("id")),i.querySelectorAll("button").forEach(t=>t.tabIndex=-1),i.addEventListener("click",t=>{(t.target===i||t.target instanceof Element&&t.target.closest("button"))&&fs()}),jn.after(i),xo=i}function cM(i){go.textContent=i.colorName,go.style.borderColor=i.accentHex,go.style.color=i.accentHex,jx.textContent=i.title,Zx.textContent=`致 ${i.to}`,Jx.textContent=i.message,Qx.textContent=`—— ${i.from}`,jn.classList.remove("hidden"),Kc()}function fs(){jn.classList.add("hidden"),Kc(),Jt.clearWishFocus()}function jc(i,t){if(tu){const e=Ux*(1-Math.max(0,Math.min(1,t)));tu.style.strokeDashoffset=String(e)}i==="dark"?(mo.classList.remove("fade-out"),eu.textContent=on?`长按屏幕 · 为「${on.to}」点亮圣诞树`:"长按屏幕 · 汇聚星光点亮圣诞树",nu.textContent=window.innerWidth<=520?"点亮":"一键点亮"):i==="charging"?(mo.classList.remove("fade-out"),eu.textContent=`汇聚星光中 ${Math.round(t*100)}%`):(mo.classList.add("fade-out"),nu.textContent=window.innerWidth<=520?"重燃":"熄灯重燃")}function tn(){const i=ge&&ve==="sbs3d";document.body.classList.toggle("rayneo-mode",ge),document.body.classList.toggle("rayneo-sbs",i),Kc(),id.classList.toggle("active",ge),Bx.classList.toggle("hidden",!ge||i),zx.classList.toggle("hidden",!i),kx.classList.toggle("hidden",!i),qc.classList.toggle("active",ve==="2d"),sd.classList.toggle("active",ve==="sbs3d"),i||(Qr=!1),(!ge||i)&&Mn.classList.add("hidden"),ge||(document.body.classList.remove("chrome-hidden"),$c.classList.add("hidden"),zs.classList.add("hidden"))}function lM(i,t){const e=`景深 · ${t}`;Wr=i<.75?"soft":i>=1.24?"pop":"standard",Hr.textContent=e,Hr.dataset.scale=i.toFixed(2),Hr.classList.toggle("active",t==="出屏震撼"),Wx.forEach(n=>{n.textContent=e,n.classList.toggle("is-pop",t==="出屏震撼")})}function ld(){Wr=wd(Wr),Jt.setStereoDepthPreset(Wr);const i=Jt.getStereoDepthState();Te(`立体景深：${i.label} (${i.scale.toFixed(2)}×) · [ / ] 可微调`)}function hd(){Jt.setAfterRenderHook(null),pi&&pi.state!=="inactive"&&pi.stop()}function hM(i){ad.textContent=i.caption,oM.textContent=`${i.elapsed.toFixed(1).padStart(4,"0")} / 15.0s`,Jr.classList.toggle("hidden",!i.showWishCard)}const Jt=new nx(Fx,{onPhaseChange:jc,onWishTap:cM,onIMUStatus:i=>{i.connected?(Lr.classList.remove("fallback"),Lr.textContent=`雷鸟 IMU ${Math.round(i.hz||500)}Hz · ${i.wearing?"佩戴中":"待佩戴"} · yaw ${i.yawDeg.toFixed(0)}°`):(Lr.classList.add("fallback"),Lr.textContent=i.transport==="idle"?"未接眼镜 · 拖拽/陀螺仪兜底":"桥接已连 · 等待插上雷鸟眼镜")},onViewChange:(i,t)=>{ge=i,ve=t,tn()},onModeButton:()=>{ge&&(ve==="sbs3d"?qc.click():sa())},onStereoDepthChange:lM,onDirectorTick:hM,onDirectorEnd:()=>{document.body.classList.remove("director-active"),rd.classList.add("hidden"),Jr.classList.add("hidden"),hd()}});Jt.setWishes(Gr);jc("dark",0);window.addEventListener("hashchange",()=>od(!0));ge&&(Jt.setRayNeoMode(!0),Jt.setRayNeoView(ve),tn(),$s==="sbs3d"&&ve==="2d"&&sa());Ox.addEventListener("click",()=>{const i=window.__XMAS__.getState();i.phase==="dark"||i.phase==="charging"?Jt.triggerIgnition():Jt.extinguishTree()});function mi(){const i=window.devicePixelRatio||1;return rl(window.innerWidth,window.innerHeight,i)||rl(window.screen.width,window.screen.height,i)}async function Zs(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Te("请按浏览器全屏快捷键 Control+Command+F 铺满眼镜屏幕")}}id.addEventListener("click",()=>{ge=!ge,ge&&(Qn=$s!=="2d",ve=Qn&&mi()?"sbs3d":"2d"),Jt.setRayNeoMode(ge),ge&&(Jt.setRayNeoView(ve),Te(ve==="sbs3d"?"已开启双眼 3D 立体（请确保浏览器已全屏铺满 3840×1080）":"已开启 AR 透视黑底（纯黑背景在眼镜里即透明 · 按 P 隐藏按钮）")),tn(),ge&&$s==="sbs3d"&&ve==="2d"&&sa()});qc.addEventListener("click",()=>{Qn=!1,ve="2d",Jt.setRayNeoView("2d"),tn(),Te("已切回 AR 单画面透视（拍视频 / 普通 1080p 眼镜模式专用）")});function sa(){if(Qn=!0,!mi()){Dt("sbs-size").textContent=`${window.innerWidth}×${window.innerHeight}`,zs.classList.add("hidden"),Mn.classList.remove("hidden");return}Mn.classList.add("hidden"),ve="sbs3d",Jt.setRayNeoView("sbs3d"),tn(),document.fullscreenElement||Zs()}sd.addEventListener("click",sa);Vx.addEventListener("click",()=>{Zs()});Hr.addEventListener("click",()=>{ld()});Dt("btn-sbs-guide-close").addEventListener("click",()=>Mn.classList.add("hidden"));Mn.addEventListener("click",i=>{i.target===Mn&&Mn.classList.add("hidden")});Dt("btn-sbs-fullscreen-wait").addEventListener("click",()=>{Qn=!0,Mn.classList.add("hidden"),Zs(),Te("切换眼镜到 3840×1080 后，网页会自动进入双眼 3D")});Dt("btn-sbs-force").addEventListener("click",()=>{Qr=!0,Mn.classList.add("hidden"),ve="sbs3d",Jt.setRayNeoView("sbs3d"),tn(),Te("已强制开启左右分屏（若眼镜仍在 1920×1080 模式会看到两棵树）")});Hx.addEventListener("click",()=>{Jt.recenterView(),Te("视线已回中")});function Ks(i){document.body.classList.toggle("chrome-hidden",i),$c.classList.toggle("hidden",!i),i&&Te("已隐藏所有按钮 · 双击画面或按 P / Esc 恢复")}Gx.addEventListener("click",()=>Ks(!0));$c.addEventListener("click",()=>Ks(!1));window.addEventListener("dblclick",()=>{document.body.classList.contains("chrome-hidden")&&Ks(!1)});window.addEventListener("keydown",i=>{if(!(i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement)){if(i.key==="p"||i.key==="P")ge||(ge=!0,ve=mi()?"sbs3d":"2d",Jt.setRayNeoMode(!0),Jt.setRayNeoView(ve),tn()),Ks(!document.body.classList.contains("chrome-hidden"));else if(i.key==="Escape"&&document.body.classList.contains("chrome-hidden"))Ks(!1);else if(i.key==="h"||i.key==="H")Jt.recenterView(),Te("视线已回中");else if(i.key==="f"||i.key==="F")Zs();else if(i.key==="["){Jt.adjustStereoDepthScale(-.08);const t=Jt.getStereoDepthState();Te(`立体景深减弱：${t.label} (${t.scale.toFixed(2)}×)`)}else if(i.key==="]"){Jt.adjustStereoDepthScale(.08);const t=Jt.getStereoDepthState();Te(`立体景深增强：${t.label} (${t.scale.toFixed(2)}×)`)}}});Xx.addEventListener("click",()=>{const i=!Jt.celesta.isMuted();Jt.celesta.setMuted(i),Yx.classList.toggle("hidden",i),qx.classList.toggle("hidden",!i),i||Jt.celesta.unlock()});document.querySelectorAll("[data-sbs-action]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.sbsAction;t==="depth"?ld():t==="fullscreen"?Zs():t==="recenter"?(Jt.recenterView(),Te("视线已回中")):t==="to2d"?(Qn=!1,ve="2d",Jt.setRayNeoView("2d"),tn()):t==="exit"&&(Qn=!1,ge=!1,Jt.setRayNeoMode(!1),tn())})});window.addEventListener("resize",()=>{ge&&Qn&&(mi()&&(Qr=!1),mi()&&ve!=="sbs3d"?(Mn.classList.add("hidden"),ve="sbs3d",Jt.setRayNeoView("sbs3d"),tn(),Te("已匹配 3840×1080，进入双眼 3D")):!mi()&&ve==="sbs3d"&&!Qr&&(ve="2d",Jt.setRayNeoView("2d"),tn(),Te(`窗口已变为 ${window.innerWidth}×${window.innerHeight}，已恢复单画面`)));const i=window.__XMAS__?.getState();i&&jc(i.phase,i.charge)});Dt("btn-wish-close").addEventListener("click",fs);Dt("btn-wish-ok").addEventListener("click",fs);jn.addEventListener("click",i=>{i.target===jn&&fs()});Dt("btn-wish-share-cta").addEventListener("click",()=>{fs(),Qi.classList.remove("hidden")});$x.addEventListener("click",()=>{Qi.classList.remove("hidden")});Dt("btn-gift-close").addEventListener("click",()=>Qi.classList.add("hidden"));Qi.addEventListener("click",i=>{i.target===Qi&&Qi.classList.add("hidden")});tM.addEventListener("submit",async i=>{i.preventDefault();const t={to:eM.value.trim(),message:nM.value.trim(),from:iM.value.trim()};if(!t.to||!t.message||!t.from)return;const e=Dt("btn-gen-link");e.disabled=!0,e.textContent="正在渲染 1080×1920 专属海报…";try{const n=await Nx(Jt.getCanvas(),t);pc.value=n.shareUrl,rM.src=n.dataUrl,aM.href=n.dataUrl,sM.classList.remove("hidden"),mc.classList.add("hidden")}catch(n){console.error("Poster generation error:",n),Te("海报生成失败，请稍后重试")}finally{e.disabled=!1,e.textContent="重新生成链接与海报"}});Dt("btn-copy-url").addEventListener("click",async()=>{const i=pc.value;if(i)try{await navigator.clipboard.writeText(i),mc.classList.remove("hidden")}catch{pc.select(),document.execCommand?.("copy"),mc.classList.remove("hidden")}});Kx.addEventListener("click",()=>{ts.classList.remove("hidden")});Dt("btn-director-close").addEventListener("click",()=>ts.classList.add("hidden"));ts.addEventListener("click",i=>{i.target===ts&&ts.classList.add("hidden")});xc.addEventListener("click",()=>{qi="9:16",xc.classList.add("active"),Mc.classList.remove("active")});Mc.addEventListener("click",()=>{qi="16:9",Mc.classList.add("active"),xc.classList.remove("active")});function ud(i){if(ts.classList.add("hidden"),document.body.classList.add("director-active"),rd.classList.remove("hidden"),Jr.classList.add("hidden"),ge&&(ge=!1,Jt.setRayNeoMode(!1),tn()),Jt.startDirector(qi),!!i)try{const t=qi==="9:16"?1080:1920,e=qi==="9:16"?1920:1080;Cs=document.createElement("canvas"),Cs.width=t,Cs.height=e;const n=Cs.getContext("2d"),s=Jt.getCanvas(),r=()=>{const d=s.width,g=s.height,v=d/Math.max(1,g),m=t/e;let p=0,M=0,y=d,_=g;if(v>m?(y=g*m,p=(d-y)/2):(_=d/m,M=(g-_)/2),n.drawImage(s,p,M,y,_,0,0,t,e),n.textAlign="center",n.fillStyle="rgba(255, 243, 212, 0.92)",n.font=`600 ${Math.round(t*.036)}px "Noto Serif SC", "PingFang SC", serif`,n.fillText(ad.textContent||"",t/2,Math.round(e*.1)),!Jr.classList.contains("hidden")){n.fillStyle="rgba(10, 14, 28, 0.78)";const P=t*.78,b=e*.22,A=(t-P)/2,E=e*.68;n.beginPath(),n.roundRect(A,E,P,b,20),n.fill(),n.strokeStyle="rgba(240, 203, 122, 0.65)",n.lineWidth=2,n.stroke(),n.fillStyle="#f2ce7e",n.font=`600 ${Math.round(t*.034)}px "Noto Serif SC", serif`,n.fillText(gc.textContent||"",t/2,E+b*.3),n.fillStyle="#fff7e6",n.font=`400 ${Math.round(t*.025)}px "Noto Serif SC", serif`,n.fillText((vc.textContent||"").slice(0,28),t/2,E+b*.58),n.fillStyle="#e7c270",n.font=`400 ${Math.round(t*.022)}px "Noto Serif SC", serif`,n.fillText(_c.textContent||"",t/2,E+b*.82)}};Jt.setAfterRenderHook(r),r();const a=Cs.captureStream(60),o=Jt.celesta.createRecordingAudioTracks(),c=new MediaStream([...a.getVideoTracks(),...o]),h=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp9","video/webm"].find(d=>MediaRecorder.isTypeSupported(d))||"",f=h.startsWith("video/mp4")?"mp4":"webm";_o=[],pi=h?new MediaRecorder(c,{mimeType:h,videoBitsPerSecond:1e7}):new MediaRecorder(c,{videoBitsPerSecond:1e7}),pi.ondataavailable=d=>{d.data&&d.data.size>0&&_o.push(d.data)},pi.onstop=()=>{const d=new Blob(_o,{type:h||"video/mp4"}),g=URL.createObjectURL(d),v=document.createElement("a");v.href=g,v.download=`掌心圣诞-15s-1080p-${qi.replace(":","x")}.${f}`,v.click(),setTimeout(()=>URL.revokeObjectURL(g),5e3),Te(`15s 1080p 宣传片 (.${f.toUpperCase()} 含配乐) 已导出下载`)},pi.start(),Te(`正在录制 15s 1080p 宣传片 (.${f.toUpperCase()} 含空间配乐)…`)}catch{Te("当前环境不支持自动录制，已开启纯净预览")}}Dt("btn-director-play").addEventListener("click",()=>ud(!1));Dt("btn-director-record").addEventListener("click",()=>ud(!0));Dt("btn-director-stop").addEventListener("click",()=>{Jt.stopDirector(),hd()});window.addEventListener("beforeunload",()=>Jt.dispose());
