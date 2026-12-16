var vg=Object.defineProperty;var xg=(r,t,e)=>t in r?vg(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var v=(r,t,e)=>xg(r,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Au="170",yg=0,pd=1,_g=2,b0=1,w0=2,Rn=3,zn=0,li=1,we=2,ei=0,gr=1,md=2,gd=3,vd=4,E0=5,Zi=100,Mg=101,Sg=102,bg=103,wg=104,go=200,Eg=201,Tg=202,Ag=203,uh=204,dh=205,fh=206,Rg=207,ph=208,Cg=209,Pg=210,Lg=211,Ig=212,Dg=213,Ng=214,mh=0,gh=1,vh=2,br=3,xh=4,yh=5,_h=6,Mh=7,Ru=0,Ug=1,kg=2,us=0,T0=1,A0=2,R0=3,Cu=4,Og=5,C0=6,P0=7,xd="attached",Fg="detached",L0=300,wr=301,Er=302,Sh=303,bh=304,El=306,mi=1e3,Ln=1001,ul=1002,ze=1003,I0=1004,vo=1005,_i=1006,Qa=1007,pn=1008,mn=1009,D0=1010,N0=1011,Co=1012,Pu=1013,Us=1014,tn=1015,Bn=1016,Lu=1017,Iu=1018,ks=1020,U0=35902,k0=1021,O0=1022,Ti=1023,F0=1024,z0=1025,vr=1026,Os=1027,Du=1028,Nu=1029,B0=1030,Uu=1031,ku=1033,tl=33776,el=33777,il=33778,nl=33779,wh=35840,Eh=35841,Th=35842,Ah=35843,Rh=36196,Ch=37492,Ph=37496,Lh=37808,Ih=37809,Dh=37810,Nh=37811,Uh=37812,kh=37813,Oh=37814,Fh=37815,zh=37816,Bh=37817,Hh=37818,Vh=37819,Gh=37820,Wh=37821,sl=36492,Xh=36494,$h=36495,H0=36283,qh=36284,jh=36285,Yh=36286,Po=2300,Lo=2301,Vl=2302,yd=2400,_d=2401,Md=2402,zg=2500,Bg=0,V0=1,Kh=2,Hg=3200,Vg=3201,Tl=0,Gg=1,os="",Me="srgb",gi="srgb-linear",Al="linear",ge="srgb",Gs=7680,Sd=519,Wg=512,Xg=513,$g=514,G0=515,qg=516,jg=517,Yg=518,Kg=519,Zh=35044,bd=35048,wd="300 es",In=2e3,dl=2001;class Ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ed=1234567;const Mo=Math.PI/180,Tr=180/Math.PI;function Fi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Ge(r,t,e){return Math.max(t,Math.min(e,r))}function Ou(r,t){return(r%t+t)%t}function Zg(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function Jg(r,t,e){return r!==t?(e-r)/(t-r):0}function So(r,t,e){return(1-e)*r+e*t}function Qg(r,t,e,i){return So(r,t,1-Math.exp(-e*i))}function tv(r,t=1){return t-Math.abs(Ou(r,t*2)-t)}function ev(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function iv(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function nv(r,t){return r+Math.floor(Math.random()*(t-r+1))}function sv(r,t){return r+Math.random()*(t-r)}function rv(r){return r*(.5-Math.random())}function ov(r){r!==void 0&&(Ed=r);let t=Ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function av(r){return r*Mo}function lv(r){return r*Tr}function cv(r){return(r&r-1)===0&&r!==0}function hv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function uv(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function dv(r,t,e,i,n){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ji(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ve(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Q={DEG2RAD:Mo,RAD2DEG:Tr,generateUUID:Fi,clamp:Ge,euclideanModulo:Ou,mapLinear:Zg,inverseLerp:Jg,lerp:So,damp:Qg,pingpong:tv,smoothstep:ev,smootherstep:iv,randInt:nv,randFloat:sv,randFloatSpread:rv,seededRandom:ov,degToRad:av,radToDeg:lv,isPowerOfTwo:cv,ceilPowerOfTwo:hv,floorPowerOfTwo:uv,setQuaternionFromProperEuler:dv,normalize:ve,denormalize:Ji};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,i,n,s,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],y=n[1],M=n[4],_=n[7],R=n[2],A=n[5],C=n[8];return s[0]=o*x+a*y+l*R,s[3]=o*g+a*M+l*A,s[6]=o*p+a*_+l*C,s[1]=c*x+h*y+u*R,s[4]=c*g+h*M+u*A,s[7]=c*p+h*_+u*C,s[2]=d*x+f*y+m*R,s[5]=d*g+f*M+m*A,s[8]=d*p+f*_+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Gl=new qt;function W0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Io(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fv(){const r=Io("canvas");return r.style.display="block",r}const Td={};function xo(r){r in Td||(Td[r]=!0,console.warn(r))}function pv(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function mv(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gv(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===os?Al:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Ad=[.64,.33,.3,.6,.15,.06],Rd=[.2126,.7152,.0722],Cd=[.3127,.329],Pd=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[gi]:{primaries:Ad,whitePoint:Cd,transfer:Al,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:Rd,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Ad,whitePoint:Cd,transfer:ge,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:Rd,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});let Ws;class vv{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=Io("canvas")),Ws.width=t.width,Ws.height=t.height;const i=Ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Io("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(kn(e[i]/255)*255):e[i]=kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xv=0;class X0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Wl(n[o].image)):s.push(Wl(n[o]))}else s=Wl(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Wl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vv.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yv=0;class Xe extends Ir{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=Ln,n=Ln,s=_i,o=pn,a=Ti,l=mn,c=Xe.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Fi(),this.name="",this.source=new X0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==L0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=L0;Xe.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,i=0,n=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,R=(p+1)/2,A=(h+d)/4,C=(u+x)/4,I=(m+g)/4;return M>_&&M>R?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=A/i,s=C/i):_>R?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=A/n,s=I/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=C/s,n=I/s),this.set(i,n,s,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _v extends Ir{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Xe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new X0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends _v{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class $0 extends Xe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mv extends Xe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const R=Math.sqrt(M),A=Math.atan2(R,p*y);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}const _=a*y;if(l=l*g+d*_,c=c*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),m=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,i=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Id.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xl=new S,Id=new Bi;class pi{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),Jo.subVectors(this.max,Gr),Xs.subVectors(t.a,Gr),$s.subVectors(t.b,Gr),qs.subVectors(t.c,Gr),jn.subVectors($s,Xs),Yn.subVectors(qs,$s),xs.subVectors(Xs,qs);let e=[0,-jn.z,jn.y,0,-Yn.z,Yn.y,0,-xs.z,xs.y,jn.z,0,-jn.x,Yn.z,0,-Yn.x,xs.z,0,-xs.x,-jn.y,jn.x,0,-Yn.y,Yn.x,0,-xs.y,xs.x,0];return!$l(e,Xs,$s,qs,Jo)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,Xs,$s,qs,Jo))?!1:(Qo.crossVectors(jn,Yn),e=[Qo.x,Qo.y,Qo.z],$l(e,Xs,$s,qs,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new S,new S,new S,new S,new S,new S,new S,new S],$i=new S,Zo=new pi,Xs=new S,$s=new S,qs=new S,jn=new S,Yn=new S,xs=new S,Gr=new S,Jo=new S,Qo=new S,ys=new S;function $l(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){ys.fromArray(r,s);const a=n.x*Math.abs(ys.x)+n.y*Math.abs(ys.y)+n.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Sv=new pi,Wr=new S,ql=new S;class Gi{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Sv.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Wr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(ql)),this.expandByPoint(Wr.copy(t.center).sub(ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new S,jl=new S,ta=new S,Kn=new S,Yl=new S,ea=new S,Kl=new S;class Rl{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){jl.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(jl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ta),a=Kn.dot(this.direction),l=-Kn.dot(ta),c=Kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(jl).addScaledVector(ta,d),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const i=Sn.dot(this.direction),n=Sn.dot(Sn)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,i,n,s){Yl.subVectors(e,t),ea.subVectors(i,t),Kl.crossVectors(Yl,ea);let o=this.direction.dot(Kl),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);const l=a*this.direction.dot(ea.crossVectors(Kn,ea));if(l<0)return null;const c=a*this.direction.dot(Yl.cross(Kn));if(c<0||l+c>o)return null;const h=-a*Kn.dot(Kl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g)}set(t,e,i,n,s,o,a,l,c,h,u,d,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/js.setFromMatrixColumn(t,0).length(),s=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bv,t,wv)}lookAt(t,e,i){const n=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Zn.crossVectors(i,bi),Zn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Zn.crossVectors(i,bi)),Zn.normalize(),ia.crossVectors(bi,Zn),n[0]=Zn.x,n[4]=ia.x,n[8]=bi.x,n[1]=Zn.y,n[5]=ia.y,n[9]=bi.y,n[2]=Zn.z,n[6]=ia.z,n[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],M=i[7],_=i[11],R=i[15],A=n[0],C=n[4],I=n[8],E=n[12],w=n[1],L=n[5],O=n[9],F=n[13],W=n[2],K=n[6],$=n[10],et=n[14],G=n[3],st=n[7],ft=n[11],bt=n[15];return s[0]=o*A+a*w+l*W+c*G,s[4]=o*C+a*L+l*K+c*st,s[8]=o*I+a*O+l*$+c*ft,s[12]=o*E+a*F+l*et+c*bt,s[1]=h*A+u*w+d*W+f*G,s[5]=h*C+u*L+d*K+f*st,s[9]=h*I+u*O+d*$+f*ft,s[13]=h*E+u*F+d*et+f*bt,s[2]=m*A+x*w+g*W+p*G,s[6]=m*C+x*L+g*K+p*st,s[10]=m*I+x*O+g*$+p*ft,s[14]=m*E+x*F+g*et+p*bt,s[3]=y*A+M*w+_*W+R*G,s[7]=y*C+M*L+_*K+R*st,s[11]=y*I+M*O+_*$+R*ft,s[15]=y*E+M*F+_*et+R*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-n*c*u-s*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+s*o*d-n*o*f+n*c*h-s*l*h)+g*(+e*c*u-e*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*c-x*d*c+x*l*f-a*g*f-u*l*p+a*d*p,M=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,_=h*x*c-m*u*c+m*a*f-o*x*f-h*a*p+o*u*p,R=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,A=e*y+i*M+n*_+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=y*C,t[1]=(x*d*s-u*g*s-x*n*f+i*g*f+u*n*p-i*d*p)*C,t[2]=(a*g*s-x*l*s+x*n*c-i*g*c-a*n*p+i*l*p)*C,t[3]=(u*l*s-a*d*s-u*n*c+i*d*c+a*n*f-i*l*f)*C,t[4]=M*C,t[5]=(h*g*s-m*d*s+m*n*f-e*g*f-h*n*p+e*d*p)*C,t[6]=(m*l*s-o*g*s-m*n*c+e*g*c+o*n*p-e*l*p)*C,t[7]=(o*d*s-h*l*s+h*n*c-e*d*c-o*n*f+e*l*f)*C,t[8]=_*C,t[9]=(m*u*s-h*x*s-m*i*f+e*x*f+h*i*p-e*u*p)*C,t[10]=(o*x*s-m*a*s+m*i*c-e*x*c-o*i*p+e*a*p)*C,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*f-e*a*f)*C,t[12]=R*C,t[13]=(h*x*n-m*u*n+m*i*d-e*x*d-h*i*g+e*u*g)*C,t[14]=(m*a*n-o*x*n-m*i*l+e*x*l+o*i*g-e*a*g)*C,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*C,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,m=s*u,x=o*h,g=o*u,p=a*u,y=l*c,M=l*h,_=l*u,R=i.x,A=i.y,C=i.z;return n[0]=(1-(x+p))*R,n[1]=(f+_)*R,n[2]=(m-M)*R,n[3]=0,n[4]=(f-_)*A,n[5]=(1-(d+p))*A,n[6]=(g+y)*A,n[7]=0,n[8]=(m+M)*C,n[9]=(g-y)*C,n[10]=(1-(d+x))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=js.set(n[0],n[1],n[2]).length();const o=js.set(n[4],n[5],n[6]).length(),a=js.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],qi.copy(this);const c=1/s,h=1/o,u=1/a;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=In){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,m;if(a===In)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===dl)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=In){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),d=(e+t)*c,f=(i+n)*h;let m,x;if(a===In)m=(o+s)*u,x=-2*u;else if(a===dl)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const js=new S,qi=new Dt,bv=new S(0,0,0),wv=new S(1,1,1),Zn=new S,ia=new S,bi=new S,Dd=new Dt,Nd=new Bi;class Hi{constructor(t=0,e=0,i=0,n=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class q0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ev=0;const Ud=new S,Ys=new Bi,bn=new Dt,na=new S,Xr=new S,Tv=new S,Av=new Bi,kd=new S(1,0,0),Od=new S(0,1,0),Fd=new S(0,0,1),zd={type:"added"},Rv={type:"removed"},Ks={type:"childadded",child:null},Zl={type:"childremoved",child:null};class he extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new S,e=new Hi,i=new Bi,n=new S(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Dt},normalMatrix:{value:new qt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(kd,t)}rotateY(t){return this.rotateOnAxis(Od,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kd,t)}translateY(t){return this.translateOnAxis(Od,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Xr,na,this.up):bn.lookAt(na,Xr,this.up),this.quaternion.setFromRotationMatrix(bn),n&&(bn.extractRotation(n.matrixWorld),Ys.setFromRotationMatrix(bn),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rv),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Tv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}he.DEFAULT_UP=new S(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ji=new S,wn=new S,Jl=new S,En=new S,Zs=new S,Js=new S,Bd=new S,Ql=new S,tc=new S,ec=new S,ic=new se,nc=new se,sc=new se;class Oi{constructor(t=new S,e=new S,i=new S){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){ji.subVectors(n,e),wn.subVectors(i,e),Jl.subVectors(t,e);const o=ji.dot(ji),a=ji.dot(wn),l=ji.dot(Jl),c=wn.dot(wn),h=wn.dot(Jl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return ic.setScalar(0),nc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(ic,s.x),o.addScaledVector(nc,s.y),o.addScaledVector(sc,s.z),o}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),wn.subVectors(t,e),ji.cross(wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),ji.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Oi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,a;Zs.subVectors(n,i),Js.subVectors(s,i),Ql.subVectors(t,i);const l=Zs.dot(Ql),c=Js.dot(Ql);if(l<=0&&c<=0)return e.copy(i);tc.subVectors(t,n);const h=Zs.dot(tc),u=Js.dot(tc);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Zs,o);ec.subVectors(t,s);const f=Zs.dot(ec),m=Js.dot(ec);if(m>=0&&f<=m)return e.copy(s);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Js,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Bd.subVectors(s,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(Bd,a);const p=1/(g+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},sa={h:0,s:0,l:0};function rc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ne.workingColorSpace){if(t=Ou(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=rc(o,s,t+1/3),this.g=rc(o,s,t),this.b=rc(o,s,t-1/3)}return ne.toWorkingColorSpace(this,n),this}setStyle(t,e=Me){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const i=j0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return ne.fromWorkingColorSpace(oi.copy(this),t),Math.round(Ge(oi.r*255,0,255))*65536+Math.round(Ge(oi.g*255,0,255))*256+Math.round(Ge(oi.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(oi.copy(this),e);const i=oi.r,n=oi.g,s=oi.b,o=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Me){ne.fromWorkingColorSpace(oi.copy(this),t);const e=oi.r,i=oi.g,n=oi.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(sa);const i=So(Jn.h,sa.h,e),n=So(Jn.s,sa.s,e),s=So(Jn.l,sa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const oi=new pt;pt.NAMES=j0;let Cv=0;class Ai extends Ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Fi(),this.name="",this.blending=gr,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uh&&(i.blendSrc=this.blendSrc),this.blendDst!==dh&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new S,ra=new nt;class ci{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zh&&(t.usage=this.usage),t}}class Y0 extends ci{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class K0 extends ci{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Wt extends ci{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Pv=0;const Ii=new Dt,oc=new he,Qs=new S,wi=new pi,$r=new pi,je=new S;class Ce extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?K0:Y0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const i=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(wi.min,$r.min),wi.expandByPoint(je),je.addVectors(wi.max,$r.max),wi.expandByPoint(je)):(wi.expandByPoint($r.min),wi.expandByPoint($r.max))}wi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)je.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(je));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),je.add(Qs)),n=Math.max(n,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new S,l[I]=new S;const c=new S,h=new S,u=new S,d=new nt,f=new nt,m=new nt,x=new S,g=new S;function p(I,E,w){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,E),m.fromBufferAttribute(s,w),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[I].add(x),a[E].add(x),a[w].add(x),l[I].add(g),l[E].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,E=y.length;I<E;++I){const w=y[I],L=w.start,O=w.count;for(let F=L,W=L+O;F<W;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new S,_=new S,R=new S,A=new S;function C(I){R.fromBufferAttribute(n,I),A.copy(R);const E=a[I];M.copy(E),M.sub(R.multiplyScalar(R.dot(E))).normalize(),_.crossVectors(A,E);const L=_.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,E=y.length;I<E;++I){const w=y[I],L=w.start,O=w.count;for(let F=L,W=L+O;F<W;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new S,s=new S,o=new S,a=new S,l=new S,c=new S,h=new S,u=new S;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ci(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hd=new Dt,_s=new Rl,oa=new Gi,Vd=new S,aa=new S,la=new S,ca=new S,ac=new S,ha=new S,Gd=new S,ua=new S;class Mt extends he{constructor(t=new Ce,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){ha.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(ac.fromBufferAttribute(u,t),o?ha.addScaledVector(ac,h):ha.addScaledVector(ac.sub(e),h))}e.add(ha)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),_s.copy(t.ray).recast(t.near),!(oa.containsPoint(_s.origin)===!1&&(_s.intersectSphere(oa,Vd)===null||_s.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(s).invert(),_s.copy(t.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=M;_<R;_+=3){const A=a.getX(_),C=a.getX(_+1),I=a.getX(_+2);n=da(this,p,t,i,c,h,u,A,C,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const y=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);n=da(this,o,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,R=M;_<R;_+=3){const A=_,C=_+1,I=_+2;n=da(this,p,t,i,c,h,u,A,C,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const y=g,M=g+1,_=g+2;n=da(this,o,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Lv(r,t,e,i,n,s,o,a){let l;if(t.side===li?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===zn,a),l===null)return null;ua.copy(a),ua.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:r}}function da(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,aa),r.getVertexPosition(l,la),r.getVertexPosition(c,ca);const h=Lv(r,t,e,i,aa,la,ca,Gd);if(h){const u=new S;Oi.getBarycoord(Gd,aa,la,ca,u),n&&(h.uv=Oi.getInterpolatedAttribute(n,a,l,c,u,new nt)),s&&(h.uv1=Oi.getInterpolatedAttribute(s,a,l,c,u,new nt)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,u,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new S,materialIndex:0};Oi.getNormal(aa,la,ca,d.normal),h.face=d,h.barycoord=u}return h}class Ci extends Ce{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function m(x,g,p,y,M,_,R,A,C,I,E){const w=_/C,L=R/I,O=_/2,F=R/2,W=A/2,K=C+1,$=I+1;let et=0,G=0;const st=new S;for(let ft=0;ft<$;ft++){const bt=ft*L-F;for(let Bt=0;Bt<K;Bt++){const ae=Bt*w-O;st[x]=ae*y,st[g]=bt*M,st[p]=W,c.push(st.x,st.y,st.z),st[x]=0,st[g]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Bt/C),u.push(1-ft/I),et+=1}}for(let ft=0;ft<I;ft++)for(let bt=0;bt<C;bt++){const Bt=d+bt+K*ft,ae=d+bt+K*(ft+1),q=d+(bt+1)+K*(ft+1),rt=d+(bt+1)+K*ft;l.push(Bt,ae,rt),l.push(ae,q,rt),G+=6}a.addGroup(f,G,E),f+=G,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ar(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function di(r){const t={};for(let e=0;e<r.length;e++){const i=Ar(r[e]);for(const n in i)t[n]=i[n]}return t}function Iv(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Z0(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Qi={clone:Ar,merge:di};var Dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dv,this.fragmentShader=Nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=Iv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class J0 extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new S,Wd=new nt,Xd=new nt;class fi extends J0{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const tr=-90,er=1;class Uv extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new fi(tr,er,t,e);n.layers=this.layers,this.add(n);const s=new fi(tr,er,t,e);s.layers=this.layers,this.add(s);const o=new fi(tr,er,t,e);o.layers=this.layers,this.add(o);const a=new fi(tr,er,t,e);a.layers=this.layers,this.add(a);const l=new fi(tr,er,t,e);l.layers=this.layers,this.add(l);const c=new fi(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===In)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Q0 extends Xe{constructor(t,e,i,n,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:wr,super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kv extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Q0(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_i}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ci(5,5,5),s=new Ze({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:ei});s.uniforms.tEquirect.value=e;const o=new Mt(n,s),a=e.minFilter;return e.minFilter===pn&&(e.minFilter=_i),new Uv(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const lc=new S,Ov=new S,Fv=new qt;class Rs{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=lc.subVectors(i,e).cross(Ov.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(lc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Fv.getNormalMatrix(t),n=this.coplanarPoint(lc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Gi,fa=new S;class Fu{constructor(t=new Rs,e=new Rs,i=new Rs,n=new Rs,s=new Rs,o=new Rs){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=In){const i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],m=n[9],x=n[10],g=n[11],p=n[12],y=n[13],M=n[14],_=n[15];if(i[0].setComponents(l-s,d-c,g-f,_-p).normalize(),i[1].setComponents(l+s,d+c,g+f,_+p).normalize(),i[2].setComponents(l+o,d+h,g+m,_+y).normalize(),i[3].setComponents(l-o,d-h,g-m,_-y).normalize(),i[4].setComponents(l-a,d-u,g-x,_-M).normalize(),e===In)i[5].setComponents(l+a,d+u,g+x,_+M).normalize();else if(e===dl)i[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(fa.x=n.normal.x>0?t.max.x:t.min.x,fa.y=n.normal.y>0?t.max.y:t.min.y,fa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tm(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function zv(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}class vi extends Ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const y=p*d-o;for(let M=0;M<c;M++){const _=M*u-s;m.push(_,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+c*p,_=y+c*(p+1),R=y+1+c*(p+1),A=y+1+c*p;f.push(M,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$v=`#ifdef USE_AOMAP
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
#endif`,qv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,Yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Fx=`struct PhysicalMaterial {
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
}`,zx=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w1=`float getShadowMask() {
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
}`,E1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Bv,alphahash_pars_fragment:Hv,alphamap_fragment:Vv,alphamap_pars_fragment:Gv,alphatest_fragment:Wv,alphatest_pars_fragment:Xv,aomap_fragment:$v,aomap_pars_fragment:qv,batching_pars_vertex:jv,batching_vertex:Yv,begin_vertex:Kv,beginnormal_vertex:Zv,bsdfs:Jv,iridescence_fragment:Qv,bumpmap_pars_fragment:tx,clipping_planes_fragment:ex,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:nx,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ox,color_pars_vertex:ax,color_vertex:lx,common:cx,cube_uv_reflection_fragment:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:dx,displacementmap_vertex:fx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:vx,envmap_fragment:xx,envmap_common_pars_fragment:yx,envmap_pars_fragment:_x,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Ix,envmap_vertex:Sx,fog_vertex:bx,fog_pars_vertex:wx,fog_fragment:Ex,fog_pars_fragment:Tx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Rx,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Nx,lights_phong_fragment:Ux,lights_phong_pars_fragment:kx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Fx,lights_fragment_begin:zx,lights_fragment_maps:Bx,lights_fragment_end:Hx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:$x,map_pars_fragment:qx,map_particle_fragment:jx,map_particle_pars_fragment:Yx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:Jx,morphcolor_vertex:Qx,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:i1,normal_fragment_begin:n1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:d1,opaque_fragment:f1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:v1,dithering_pars_fragment:x1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:S1,shadowmap_vertex:b1,shadowmask_pars_fragment:w1,skinbase_vertex:E1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:P1,tonemapping_fragment:L1,tonemapping_pars_fragment:I1,transmission_fragment:D1,transmission_pars_fragment:N1,uv_pars_fragment:U1,uv_pars_vertex:k1,uv_vertex:O1,worldpos_vertex:F1,background_vert:z1,background_frag:B1,backgroundCube_vert:H1,backgroundCube_frag:V1,cube_vert:G1,cube_frag:W1,depth_vert:X1,depth_frag:$1,distanceRGBA_vert:q1,distanceRGBA_frag:j1,equirect_vert:Y1,equirect_frag:K1,linedashed_vert:Z1,linedashed_frag:J1,meshbasic_vert:Q1,meshbasic_frag:ty,meshlambert_vert:ey,meshlambert_frag:iy,meshmatcap_vert:ny,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:vy,sprite_frag:xy},ct={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},yi={basic:{uniforms:di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new pt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:di([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:di([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:di([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new pt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:di([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:di([ct.points,ct.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:di([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:di([ct.common,ct.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:di([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:di([ct.sprite,ct.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:di([ct.common,ct.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:di([ct.lights,ct.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yi.physical={uniforms:di([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const pa={r:0,b:0,g:0},Ss=new Hi,yy=new Dt;function _y(r,t,e,i,n,s,o){const a=new pt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1;const _=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),M=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,M){const _=m(M);_&&(_.isCubeTexture||_.mapping===El)?(h===void 0&&(h=new Mt(new Ci(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ar(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ss.copy(M.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(Ss)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ge,(u!==_||d!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Mt(new vi(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ar(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(pa,Z0(r)),i.buffers.color.setClear(pa.r,pa.g,pa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g}}function My(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,o=!1;function a(w,L,O,F,W){let K=!1;const $=u(F,O,L);s!==$&&(s=$,c(s.object)),K=f(w,F,O,W),K&&m(w,F,O,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(w,L,O,F),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,L,O){const F=O.wireframe===!0;let W=i[w.id];W===void 0&&(W={},i[w.id]=W);let K=W[L.id];K===void 0&&(K={},W[L.id]=K);let $=K[F];return $===void 0&&($=d(l()),K[F]=$),$}function d(w){const L=[],O=[],F=[];for(let W=0;W<e;W++)L[W]=0,O[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,L,O,F){const W=s.attributes,K=L.attributes;let $=0;const et=O.getAttributes();for(const G in et)if(et[G].location>=0){const ft=W[G];let bt=K[G];if(bt===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(bt=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(bt=w.instanceColor)),ft===void 0||ft.attribute!==bt||bt&&ft.data!==bt.data)return!0;$++}return s.attributesNum!==$||s.index!==F}function m(w,L,O,F){const W={},K=L.attributes;let $=0;const et=O.getAttributes();for(const G in et)if(et[G].location>=0){let ft=K[G];ft===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));const bt={};bt.attribute=ft,ft&&ft.data&&(bt.data=ft.data),W[G]=bt,$++}s.attributes=W,s.attributesNum=$,s.index=F}function x(){const w=s.newAttributes;for(let L=0,O=w.length;L<O;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){const O=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;O[w]=1,F[w]===0&&(r.enableVertexAttribArray(w),F[w]=1),W[w]!==L&&(r.vertexAttribDivisor(w,L),W[w]=L)}function y(){const w=s.newAttributes,L=s.enabledAttributes;for(let O=0,F=L.length;O<F;O++)L[O]!==w[O]&&(r.disableVertexAttribArray(O),L[O]=0)}function M(w,L,O,F,W,K,$){$===!0?r.vertexAttribIPointer(w,L,O,W,K):r.vertexAttribPointer(w,L,O,F,W,K)}function _(w,L,O,F){x();const W=F.attributes,K=O.getAttributes(),$=L.defaultAttributeValues;for(const et in K){const G=K[et];if(G.location>=0){let st=W[et];if(st===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(st=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(st=w.instanceColor)),st!==void 0){const ft=st.normalized,bt=st.itemSize,Bt=t.get(st);if(Bt===void 0)continue;const ae=Bt.buffer,q=Bt.type,rt=Bt.bytesPerElement,St=q===r.INT||q===r.UNSIGNED_INT||st.gpuType===Pu;if(st.isInterleavedBufferAttribute){const lt=st.data,Rt=lt.stride,Nt=st.offset;if(lt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,lt.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let Ft=0;Ft<G.locationSize;Ft++)M(G.location+Ft,bt/G.locationSize,q,ft,Rt*rt,(Nt+bt/G.locationSize*Ft)*rt,St)}else{if(st.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,st.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let lt=0;lt<G.locationSize;lt++)M(G.location+lt,bt/G.locationSize,q,ft,bt*rt,bt/G.locationSize*lt*rt,St)}}else if($!==void 0){const ft=$[et];if(ft!==void 0)switch(ft.length){case 2:r.vertexAttrib2fv(G.location,ft);break;case 3:r.vertexAttrib3fv(G.location,ft);break;case 4:r.vertexAttrib4fv(G.location,ft);break;default:r.vertexAttrib1fv(G.location,ft)}}}}y()}function R(){I();for(const w in i){const L=i[w];for(const O in L){const F=L[O];for(const W in F)h(F[W].object),delete F[W];delete L[O]}delete i[w]}}function A(w){if(i[w.id]===void 0)return;const L=i[w.id];for(const O in L){const F=L[O];for(const W in F)h(F[W].object),delete F[W];delete L[O]}delete i[w.id]}function C(w){for(const L in i){const O=i[L];if(O[w.id]===void 0)continue;const F=O[w.id];for(const W in F)h(F[W].object),delete F[W];delete O[w.id]}}function I(){E(),o=!0,s!==n&&(s=n,c(s.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Sy(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function by(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(C){return!(C!==Ti&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==mn&&i.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==tn&&!I)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function wy(r){const t=this;let e=null,i=0,n=!1,s=!1;const o=new Rs,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{const y=s?0:i,M=y*4;let _=p.clippingState||null;l.value=_,_=h(m,d,M,f);for(let R=0;R!==M;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ey(r){let t=new WeakMap;function e(o,a){return a===Sh?o.mapping=wr:a===bh&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sh||a===bh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new kv(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Cl extends J0{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const pr=4,$d=[.125,.215,.35,.446,.526,.582],Ps=20,cc=new Cl,qd=new pt;let hc=null,uc=0,dc=0,fc=!1;const Cs=(1+Math.sqrt(5))/2,ir=1/Cs,jd=[new S(-Cs,ir,0),new S(Cs,ir,0),new S(-ir,0,Cs),new S(ir,0,Cs),new S(0,Cs,-ir),new S(0,Cs,ir),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];class Jh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Bn,format:Ti,colorSpace:gi,depthBuffer:!1},n=Yd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ty(s)),this._blurMaterial=Ay(s,t,e)}return n}_compileMaterial(t){const e=new Mt(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,i,n){const a=new fi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(qd),h.toneMapping=us,h.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),m=new Mt(new Ci,f);let x=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(qd),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;ma(n,y*M,p>2?M:0,M,M),h.setRenderTarget(n),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===wr||t.mapping===Er;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ma(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,cc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jd[(n-s-1)%jd.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Mt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Ps;g>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ps}`);const p=[];let y=0;for(let C=0;C<Ps;++C){const I=C/x,E=Math.exp(-I*I/2);p.push(E),C===0?y+=E:C<g&&(y+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-i;const _=this._sizeLods[n],R=3*_*(n>M-pr?n-M+pr:0),A=4*(this._cubeSize-_);ma(e,R,A,3*_,2*_),l.setRenderTarget(e),l.render(u,cc)}}function Ty(r){const t=[],e=[],i=[];let n=r;const s=r-pr+1+$d.length;for(let o=0;o<s;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>r-pr?l=$d[o-r+pr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),M=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,I=A>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];y.set(E,x*m*A),M.set(d,g*m*A);const w=[A,A,A,A,A,A];_.set(w,p*m*A)}const R=new Ce;R.setAttribute("position",new ci(y,x)),R.setAttribute("uv",new ci(M,g)),R.setAttribute("faceIndex",new ci(_,p)),t.push(R),n>pr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yd(r,t,e){const i=new sn(r,t,e);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ma(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Ay(r,t,e){const i=new Float32Array(Ps),n=new S(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:zu(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Kd(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Zd(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function zu(){return`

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
	`}function Ry(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sh||l===bh,h=l===wr||l===Er;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Jh(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Jh(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Cy(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Py(r,t,e,i){const n={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete n[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],r.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){const R=y[M+0],A=y[M+1],C=y[M+2];d.push(R,A,A,C,C,R)}}else if(m!==void 0){const y=m.array;x=m.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const R=M+0,A=M+1,C=M+2;d.push(R,A,A,C,C,R)}}else return;const g=new(W0(d)?K0:Y0)(d,1);g.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ly(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Iy(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Dy(r,t,e){const i=new WeakMap,n=new se;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const A=new Float32Array(_*R*4*u),C=new $0(A,_,R,u);C.type=tn,C.needsUpdate=!0;const I=M*4;for(let w=0;w<u;w++){const L=g[w],O=p[w],F=y[w],W=_*R*4*w;for(let K=0;K<L.count;K++){const $=K*I;f===!0&&(n.fromBufferAttribute(L,K),A[W+$+0]=n.x,A[W+$+1]=n.y,A[W+$+2]=n.z,A[W+$+3]=0),m===!0&&(n.fromBufferAttribute(O,K),A[W+$+4]=n.x,A[W+$+5]=n.y,A[W+$+6]=n.z,A[W+$+7]=0),x===!0&&(n.fromBufferAttribute(F,K),A[W+$+8]=n.x,A[W+$+9]=n.y,A[W+$+10]=n.z,A[W+$+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:C,size:new nt(_,R)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Ny(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Pl extends Xe{constructor(t,e,i,n,s,o,a,l,c,h=vr){if(h!==vr&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vr&&(i=Us),i===void 0&&h===Os&&(i=ks),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ze,this.minFilter=l!==void 0?l:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const em=new Xe,Jd=new Pl(1,1),im=new $0,nm=new Mv,sm=new Q0,Qd=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Dr(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=Qd[n];if(s===void 0&&(s=new Float32Array(n),Qd[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function $e(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function qe(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ll(r,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Uy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function ky(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2fv(this.addr,t),qe(e,t)}}function Oy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;r.uniform3fv(this.addr,t),qe(e,t)}}function Fy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4fv(this.addr,t),qe(e,t)}}function zy(r,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;sf.set(i),r.uniformMatrix2fv(this.addr,!1,sf),qe(e,i)}}function By(r,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;nf.set(i),r.uniformMatrix3fv(this.addr,!1,nf),qe(e,i)}}function Hy(r,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,i))return;ef.set(i),r.uniformMatrix4fv(this.addr,!1,ef),qe(e,i)}}function Vy(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Gy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2iv(this.addr,t),qe(e,t)}}function Wy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3iv(this.addr,t),qe(e,t)}}function Xy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4iv(this.addr,t),qe(e,t)}}function $y(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function qy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2uiv(this.addr,t),qe(e,t)}}function jy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3uiv(this.addr,t),qe(e,t)}}function Yy(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4uiv(this.addr,t),qe(e,t)}}function Ky(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Jd.compareFunction=G0,s=Jd):s=em,e.setTexture2D(t||s,n)}function Zy(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||nm,n)}function Jy(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||sm,n)}function Qy(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||im,n)}function t_(r){switch(r){case 5126:return Uy;case 35664:return ky;case 35665:return Oy;case 35666:return Fy;case 35674:return zy;case 35675:return By;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return $y;case 36294:return qy;case 36295:return jy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function e_(r,t){r.uniform1fv(this.addr,t)}function i_(r,t){const e=Dr(t,this.size,2);r.uniform2fv(this.addr,e)}function n_(r,t){const e=Dr(t,this.size,3);r.uniform3fv(this.addr,e)}function s_(r,t){const e=Dr(t,this.size,4);r.uniform4fv(this.addr,e)}function r_(r,t){const e=Dr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function o_(r,t){const e=Dr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function a_(r,t){const e=Dr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function l_(r,t){r.uniform1iv(this.addr,t)}function c_(r,t){r.uniform2iv(this.addr,t)}function h_(r,t){r.uniform3iv(this.addr,t)}function u_(r,t){r.uniform4iv(this.addr,t)}function d_(r,t){r.uniform1uiv(this.addr,t)}function f_(r,t){r.uniform2uiv(this.addr,t)}function p_(r,t){r.uniform3uiv(this.addr,t)}function m_(r,t){r.uniform4uiv(this.addr,t)}function g_(r,t,e){const i=this.cache,n=t.length,s=Ll(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||em,s[o])}function v_(r,t,e){const i=this.cache,n=t.length,s=Ll(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||nm,s[o])}function x_(r,t,e){const i=this.cache,n=t.length,s=Ll(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||sm,s[o])}function y_(r,t,e){const i=this.cache,n=t.length,s=Ll(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||im,s[o])}function __(r){switch(r){case 5126:return e_;case 35664:return i_;case 35665:return n_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}class M_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}}class S_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}}class b_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const pc=/(\w+)(\])?(\[|\.)?/g;function rf(r,t){r.seq.push(t),r.map[t.id]=t}function w_(r,t,e){const i=r.name,n=i.length;for(pc.lastIndex=0;;){const s=pc.exec(i),o=pc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){rf(e,c===void 0?new M_(a,r,t):new S_(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new b_(a),rf(e,u)),e=u}}}class rl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);w_(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function of(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const E_=37297;let T_=0;function A_(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const af=new qt;function R_(r){ne._getMatrix(af,ne.workingColorSpace,r);const t=`mat3( ${af.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(r)){case Al:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function lf(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+A_(r.getShaderSource(t),o)}else return n}function C_(r,t){const e=R_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function P_(r,t){let e;switch(t){case T0:e="Linear";break;case A0:e="Reinhard";break;case R0:e="Cineon";break;case Cu:e="ACESFilmic";break;case C0:e="AgX";break;case P0:e="Neutral";break;case Og:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ga=new S;function L_(){ne.getLuminanceCoefficients(ga);const r=ga.x.toFixed(4),t=ga.y.toFixed(4),e=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function D_(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N_(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function yo(r){return r!==""}function cf(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(r){return r.replace(U_,O_)}const k_=new Map;function O_(r,t){let e=jt[t];if(e===void 0){const i=k_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qh(e)}const F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(r){return r.replace(F_,z_)}function z_(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function df(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===b0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===w0?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function H_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case wr:case Er:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Er:t="ENVMAP_MODE_REFRACTION";break}return t}function G_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case Ug:t="ENVMAP_BLENDING_MIX";break;case kg:t="ENVMAP_BLENDING_ADD";break}return t}function W_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function X_(r,t,e,i){const n=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=B_(e),c=H_(e),h=V_(e),u=G_(e),d=W_(e),f=I_(e),m=D_(s),x=n.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yo).join(`
`),p.length>0&&(p+=`
`)):(g=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),p=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?jt.tonemapping_pars_fragment:"",e.toneMapping!==us?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=Qh(o),o=cf(o,e),o=hf(o,e),a=Qh(a),a=cf(a,e),a=hf(a,e),o=uf(o),a=uf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+o,_=y+p+a,R=of(n,n.VERTEX_SHADER,M),A=of(n,n.FRAGMENT_SHADER,_);n.attachShader(x,R),n.attachShader(x,A),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function C(L){if(r.debug.checkShaderErrors){const O=n.getProgramInfoLog(x).trim(),F=n.getShaderInfoLog(R).trim(),W=n.getShaderInfoLog(A).trim();let K=!0,$=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,R,A);else{const et=lf(n,R,"vertex"),G=lf(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+et+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||W==="")&&($=!1);$&&(L.diagnostics={runnable:K,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:W,prefix:p}})}n.deleteShader(R),n.deleteShader(A),I=new rl(n,x),E=N_(n,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(x,E_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}let $_=0;class q_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new j_(t),e.set(t,i)),i}}class j_{constructor(t){this.id=$_++,this.code=t,this.usedTimes=0}}function Y_(r,t,e,i,n,s,o){const a=new q0,l=new q_,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,w,L,O,F){const W=O.fog,K=F.geometry,$=E.isMeshStandardMaterial?O.environment:null,et=(E.isMeshStandardMaterial?e:t).get(E.envMap||$),G=et&&et.mapping===El?et.image.height:null,st=m[E.type];E.precision!==null&&(f=n.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=ft!==void 0?ft.length:0;let Bt=0;K.morphAttributes.position!==void 0&&(Bt=1),K.morphAttributes.normal!==void 0&&(Bt=2),K.morphAttributes.color!==void 0&&(Bt=3);let ae,q,rt,St;if(st){const pe=yi[st];ae=pe.vertexShader,q=pe.fragmentShader}else ae=E.vertexShader,q=E.fragmentShader,l.update(E),rt=l.getVertexShaderID(E),St=l.getFragmentShaderID(E);const lt=r.getRenderTarget(),Rt=r.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Ft=F.isBatchedMesh===!0,Se=!!E.map,Qt=!!E.matcap,Ee=!!et,N=!!E.aoMap,ni=!!E.lightMap,Zt=!!E.bumpMap,Jt=!!E.normalMap,Lt=!!E.displacementMap,fe=!!E.emissiveMap,Pt=!!E.metalnessMap,P=!!E.roughnessMap,b=E.anisotropy>0,z=E.clearcoat>0,Y=E.dispersion>0,tt=E.iridescence>0,j=E.sheen>0,wt=E.transmission>0,ut=b&&!!E.anisotropyMap,mt=z&&!!E.clearcoatMap,Yt=z&&!!E.clearcoatNormalMap,it=z&&!!E.clearcoatRoughnessMap,yt=tt&&!!E.iridescenceMap,Ut=tt&&!!E.iridescenceThicknessMap,kt=j&&!!E.sheenColorMap,_t=j&&!!E.sheenRoughnessMap,ie=!!E.specularMap,zt=!!E.specularColorMap,le=!!E.specularIntensityMap,D=wt&&!!E.transmissionMap,ht=wt&&!!E.thicknessMap,X=!!E.gradientMap,J=!!E.alphaMap,xt=E.alphaTest>0,gt=!!E.alphaHash,Xt=!!E.extensions;let Ie=us;E.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ie=r.toneMapping);const si={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:ae,fragmentShader:q,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:gi,alphaToCoverage:!!E.alphaToCoverage,map:Se,matcap:Qt,envMap:Ee,envMapMode:Ee&&et.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:ni,bumpMap:Zt,normalMap:Jt,displacementMap:d&&Lt,emissiveMap:fe,normalMapObjectSpace:Jt&&E.normalMapType===Gg,normalMapTangentSpace:Jt&&E.normalMapType===Tl,metalnessMap:Pt,roughnessMap:P,anisotropy:b,anisotropyMap:ut,clearcoat:z,clearcoatMap:mt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:it,dispersion:Y,iridescence:tt,iridescenceMap:yt,iridescenceThicknessMap:Ut,sheen:j,sheenColorMap:kt,sheenRoughnessMap:_t,specularMap:ie,specularColorMap:zt,specularIntensityMap:le,transmission:wt,transmissionMap:D,thicknessMap:ht,gradientMap:X,opaque:E.transparent===!1&&E.blending===gr&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:xt,alphaHash:gt,combine:E.combine,mapUv:Se&&x(E.map.channel),aoMapUv:N&&x(E.aoMap.channel),lightMapUv:ni&&x(E.lightMap.channel),bumpMapUv:Zt&&x(E.bumpMap.channel),normalMapUv:Jt&&x(E.normalMap.channel),displacementMapUv:Lt&&x(E.displacementMap.channel),emissiveMapUv:fe&&x(E.emissiveMap.channel),metalnessMapUv:Pt&&x(E.metalnessMap.channel),roughnessMapUv:P&&x(E.roughnessMap.channel),anisotropyMapUv:ut&&x(E.anisotropyMap.channel),clearcoatMapUv:mt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(E.sheenRoughnessMap.channel),specularMapUv:ie&&x(E.specularMap.channel),specularColorMapUv:zt&&x(E.specularColorMap.channel),specularIntensityMapUv:le&&x(E.specularIntensityMap.channel),transmissionMapUv:D&&x(E.transmissionMap.channel),thicknessMapUv:ht&&x(E.thicknessMap.channel),alphaMapUv:J&&x(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Jt||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!K.attributes.uv&&(Se||J),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:F.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Bt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Se&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===ge,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&ne.getTransfer(E.emissiveMap.colorSpace)===ge,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===we,flipSided:E.side===li,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Xt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&E.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return si.vertexUv1s=c.has(1),si.vertexUv2s=c.has(2),si.vertexUv3s=c.has(3),c.clear(),si}function p(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)w.push(L),w.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(y(w,E),M(w,E),w.push(r.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function y(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function M(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const w=m[E.type];let L;if(w){const O=yi[w];L=Qi.clone(O.uniforms)}else L=E.uniforms;return L}function R(E,w){let L;for(let O=0,F=h.length;O<F;O++){const W=h[O];if(W.cacheKey===w){L=W,++L.usedTimes;break}}return L===void 0&&(L=new X_(r,w,E,s),h.push(L)),L}function A(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:I}}function K_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Z_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ff(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pf(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){const p=o(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,m,x,g){const p=o(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Z_),i.length>1&&i.sort(d||ff),n.length>1&&n.sort(d||ff)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function J_(){let r=new WeakMap;function t(i,n){const s=r.get(i);let o;return s===void 0?(o=new pf,r.set(i,[o])):n>=s.length?(o=new pf,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Q_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new pt};break;case"SpotLight":e={position:new S,direction:new S,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new S,halfWidth:new S,halfHeight:new S};break}return r[t.id]=e,e}}}function tM(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let eM=0;function iM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function nM(r){const t=new Q_,e=tM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new S);const n=new S,s=new Dt,o=new Dt;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,M=0,_=0,R=0,A=0,C=0;c.sort(iM);for(let E=0,w=c.length;E<w;E++){const L=c[E],O=L.color,F=L.intensity,W=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*F,u+=O.g*F,d+=O.b*F;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],F);C++}else if(L.isDirectionalLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,G=e.get(L);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=L.shadow.matrix,y++}i.directional[f]=$,f++}else if(L.isSpotLight){const $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(O).multiplyScalar(F),$.distance=W,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[x]=$;const et=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,et.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=et.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=K,_++}x++}else if(L.isRectAreaLight){const $=t.get(L);$.color.copy(O).multiplyScalar(F),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=$,g++}else if(L.isPointLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const et=L.shadow,G=e.get(L);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,G.shadowCameraNear=et.camera.near,G.shadowCameraFar=et.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=L.shadow.matrix,M++}i.point[m]=$,m++}else if(L.isHemisphereLight){const $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(F),$.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[p]=$,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==M||I.numSpotShadows!==_||I.numSpotMaps!==R||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=M,I.numSpotShadows=_,I.numSpotMaps=R,I.numLightProbes=C,i.version=eM++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(M.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function mf(r){const t=new nM(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function sM(r){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let a;return o===void 0?(a=new mf(r),t.set(n,[a])):s>=o.length?(a=new mf(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class rM extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class oM extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lM=`uniform sampler2D shadow_pass;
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
}`;function cM(r,t,e){let i=new Fu;const n=new nt,s=new nt,o=new se,a=new rM({depthPacking:Vg}),l=new oM,c={},h=e.maxTextureSize,u={[zn]:li,[li]:zn,[we]:we},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:aM,fragmentShader:lM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ce;m.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Mt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=b0;let p=this.type;this.render=function(A,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const E=r.getRenderTarget(),w=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),O=r.state;O.setBlending(ei),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=p!==Rn&&this.type===Rn,W=p===Rn&&this.type!==Rn;for(let K=0,$=A.length;K<$;K++){const et=A[K],G=et.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const st=G.getFrameExtents();if(n.multiply(st),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/st.x),n.x=s.x*st.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/st.y),n.y=s.y*st.y,G.mapSize.y=s.y)),G.map===null||F===!0||W===!0){const bt=this.type!==Rn?{minFilter:ze,magFilter:ze}:{};G.map!==null&&G.map.dispose(),G.map=new sn(n.x,n.y,bt),G.map.texture.name=et.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ft=G.getViewportCount();for(let bt=0;bt<ft;bt++){const Bt=G.getViewport(bt);o.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),O.viewport(o),G.updateMatrices(et,bt),i=G.getFrustum(),_(C,I,G.camera,et,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&y(G,I),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(E,w,L)};function y(A,C){const I=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new sn(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(C,null,I,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(C,null,I,f,x,null)}function M(A,C,I,E){let w=null;const L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)w=L;else if(w=I.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=w.uuid,F=C.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let K=W[F];K===void 0&&(K=w.clone(),W[F]=K,C.addEventListener("dispose",R)),w=K}if(w.visible=C.visible,w.wireframe=C.wireframe,E===Rn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const O=r.properties.get(w);O.light=I}return w}function _(A,C,I,E,w){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Rn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const F=t.update(A),W=A.material;if(Array.isArray(W)){const K=F.groups;for(let $=0,et=K.length;$<et;$++){const G=K[$],st=W[G.materialIndex];if(st&&st.visible){const ft=M(A,st,E,w);A.onBeforeShadow(r,A,C,I,F,ft,G),r.renderBufferDirect(I,null,F,ft,A,G),A.onAfterShadow(r,A,C,I,F,ft,G)}}}else if(W.visible){const K=M(A,W,E,w);A.onBeforeShadow(r,A,C,I,F,K,null),r.renderBufferDirect(I,null,F,K,A,null),A.onAfterShadow(r,A,C,I,F,K,null)}}const O=A.children;for(let F=0,W=O.length;F<W;F++)_(O[F],C,I,E,w)}function R(A){A.target.removeEventListener("dispose",R);for(const I in c){const E=c[I],w=A.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const hM={[mh]:gh,[vh]:_h,[xh]:Mh,[br]:yh,[gh]:mh,[_h]:vh,[Mh]:xh,[yh]:br};function uM(r,t){function e(){let D=!1;const ht=new se;let X=null;const J=new se(0,0,0,0);return{setMask:function(xt){X!==xt&&!D&&(r.colorMask(xt,xt,xt,xt),X=xt)},setLocked:function(xt){D=xt},setClear:function(xt,gt,Xt,Ie,si){si===!0&&(xt*=Ie,gt*=Ie,Xt*=Ie),ht.set(xt,gt,Xt,Ie),J.equals(ht)===!1&&(r.clearColor(xt,gt,Xt,Ie),J.copy(ht))},reset:function(){D=!1,X=null,J.set(-1,0,0,0)}}}function i(){let D=!1,ht=!1,X=null,J=null,xt=null;return{setReversed:function(gt){if(ht!==gt){const Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Ie=xt;xt=null,this.setClear(Ie)}ht=gt},getReversed:function(){return ht},setTest:function(gt){gt?lt(r.DEPTH_TEST):Rt(r.DEPTH_TEST)},setMask:function(gt){X!==gt&&!D&&(r.depthMask(gt),X=gt)},setFunc:function(gt){if(ht&&(gt=hM[gt]),J!==gt){switch(gt){case mh:r.depthFunc(r.NEVER);break;case gh:r.depthFunc(r.ALWAYS);break;case vh:r.depthFunc(r.LESS);break;case br:r.depthFunc(r.LEQUAL);break;case xh:r.depthFunc(r.EQUAL);break;case yh:r.depthFunc(r.GEQUAL);break;case _h:r.depthFunc(r.GREATER);break;case Mh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=gt}},setLocked:function(gt){D=gt},setClear:function(gt){xt!==gt&&(ht&&(gt=1-gt),r.clearDepth(gt),xt=gt)},reset:function(){D=!1,X=null,J=null,xt=null,ht=!1}}}function n(){let D=!1,ht=null,X=null,J=null,xt=null,gt=null,Xt=null,Ie=null,si=null;return{setTest:function(pe){D||(pe?lt(r.STENCIL_TEST):Rt(r.STENCIL_TEST))},setMask:function(pe){ht!==pe&&!D&&(r.stencilMask(pe),ht=pe)},setFunc:function(pe,Wi,yn){(X!==pe||J!==Wi||xt!==yn)&&(r.stencilFunc(pe,Wi,yn),X=pe,J=Wi,xt=yn)},setOp:function(pe,Wi,yn){(gt!==pe||Xt!==Wi||Ie!==yn)&&(r.stencilOp(pe,Wi,yn),gt=pe,Xt=Wi,Ie=yn)},setLocked:function(pe){D=pe},setClear:function(pe){si!==pe&&(r.clearStencil(pe),si=pe)},reset:function(){D=!1,ht=null,X=null,J=null,xt=null,gt=null,Xt=null,Ie=null,si=null}}}const s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,M=null,_=null,R=null,A=null,C=new pt(0,0,0),I=0,E=!1,w=null,L=null,O=null,F=null,W=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,et=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=et>=2);let st=null,ft={};const bt=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),ae=new se().fromArray(bt),q=new se().fromArray(Bt);function rt(D,ht,X,J){const xt=new Uint8Array(4),gt=r.createTexture();r.bindTexture(D,gt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xt=0;Xt<X;Xt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ht,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(ht+Xt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return gt}const St={};St[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),St[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),St[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(r.DEPTH_TEST),o.setFunc(br),Zt(!1),Jt(pd),lt(r.CULL_FACE),N(ei);function lt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Rt(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Nt(D,ht){return u[D]!==ht?(r.bindFramebuffer(D,ht),u[D]=ht,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ht),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ft(D,ht){let X=f,J=!1;if(D){X=d.get(ht),X===void 0&&(X=[],d.set(ht,X));const xt=D.textures;if(X.length!==xt.length||X[0]!==r.COLOR_ATTACHMENT0){for(let gt=0,Xt=xt.length;gt<Xt;gt++)X[gt]=r.COLOR_ATTACHMENT0+gt;X.length=xt.length,J=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,J=!0);J&&r.drawBuffers(X)}function Se(D){return m!==D?(r.useProgram(D),m=D,!0):!1}const Qt={[Zi]:r.FUNC_ADD,[Mg]:r.FUNC_SUBTRACT,[Sg]:r.FUNC_REVERSE_SUBTRACT};Qt[bg]=r.MIN,Qt[wg]=r.MAX;const Ee={[go]:r.ZERO,[Eg]:r.ONE,[Tg]:r.SRC_COLOR,[uh]:r.SRC_ALPHA,[Pg]:r.SRC_ALPHA_SATURATE,[ph]:r.DST_COLOR,[fh]:r.DST_ALPHA,[Ag]:r.ONE_MINUS_SRC_COLOR,[dh]:r.ONE_MINUS_SRC_ALPHA,[Cg]:r.ONE_MINUS_DST_COLOR,[Rg]:r.ONE_MINUS_DST_ALPHA,[Lg]:r.CONSTANT_COLOR,[Ig]:r.ONE_MINUS_CONSTANT_COLOR,[Dg]:r.CONSTANT_ALPHA,[Ng]:r.ONE_MINUS_CONSTANT_ALPHA};function N(D,ht,X,J,xt,gt,Xt,Ie,si,pe){if(D===ei){x===!0&&(Rt(r.BLEND),x=!1);return}if(x===!1&&(lt(r.BLEND),x=!0),D!==E0){if(D!==g||pe!==E){if((p!==Zi||_!==Zi)&&(r.blendEquation(r.FUNC_ADD),p=Zi,_=Zi),pe)switch(D){case gr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case md:r.blendFunc(r.ONE,r.ONE);break;case gd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vd:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case gr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case md:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vd:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,M=null,R=null,A=null,C.set(0,0,0),I=0,g=D,E=pe}return}xt=xt||ht,gt=gt||X,Xt=Xt||J,(ht!==p||xt!==_)&&(r.blendEquationSeparate(Qt[ht],Qt[xt]),p=ht,_=xt),(X!==y||J!==M||gt!==R||Xt!==A)&&(r.blendFuncSeparate(Ee[X],Ee[J],Ee[gt],Ee[Xt]),y=X,M=J,R=gt,A=Xt),(Ie.equals(C)===!1||si!==I)&&(r.blendColor(Ie.r,Ie.g,Ie.b,si),C.copy(Ie),I=si),g=D,E=!1}function ni(D,ht){D.side===we?Rt(r.CULL_FACE):lt(r.CULL_FACE);let X=D.side===li;ht&&(X=!X),Zt(X),D.blending===gr&&D.transparent===!1?N(ei):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const J=D.stencilWrite;a.setTest(J),J&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(r.SAMPLE_ALPHA_TO_COVERAGE):Rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(D){w!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),w=D)}function Jt(D){D!==yg?(lt(r.CULL_FACE),D!==L&&(D===pd?r.cullFace(r.BACK):D===_g?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Rt(r.CULL_FACE),L=D}function Lt(D){D!==O&&($&&r.lineWidth(D),O=D)}function fe(D,ht,X){D?(lt(r.POLYGON_OFFSET_FILL),(F!==ht||W!==X)&&(r.polygonOffset(ht,X),F=ht,W=X)):Rt(r.POLYGON_OFFSET_FILL)}function Pt(D){D?lt(r.SCISSOR_TEST):Rt(r.SCISSOR_TEST)}function P(D){D===void 0&&(D=r.TEXTURE0+K-1),st!==D&&(r.activeTexture(D),st=D)}function b(D,ht,X){X===void 0&&(st===null?X=r.TEXTURE0+K-1:X=st);let J=ft[X];J===void 0&&(J={type:void 0,texture:void 0},ft[X]=J),(J.type!==D||J.texture!==ht)&&(st!==X&&(r.activeTexture(X),st=X),r.bindTexture(D,ht||St[D]),J.type=D,J.texture=ht)}function z(){const D=ft[st];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(D){ae.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),ae.copy(D))}function _t(D){q.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function ie(D,ht){let X=c.get(ht);X===void 0&&(X=new WeakMap,c.set(ht,X));let J=X.get(D);J===void 0&&(J=r.getUniformBlockIndex(ht,D.name),X.set(D,J))}function zt(D,ht){const J=c.get(ht).get(D);l.get(ht)!==J&&(r.uniformBlockBinding(ht,J,D.__bindingPointIndex),l.set(ht,J))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,ft={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,M=null,_=null,R=null,A=null,C=new pt(0,0,0),I=0,E=!1,w=null,L=null,O=null,F=null,W=null,ae.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:Rt,bindFramebuffer:Nt,drawBuffers:Ft,useProgram:Se,setBlending:N,setMaterial:ni,setFlipSided:Zt,setCullFace:Jt,setLineWidth:Lt,setPolygonOffset:fe,setScissorTest:Pt,activeTexture:P,bindTexture:b,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:tt,texImage2D:yt,texImage3D:Ut,updateUBOMapping:ie,uniformBlockBinding:zt,texStorage2D:Yt,texStorage3D:it,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:mt,scissor:kt,viewport:_t,reset:le}}function gf(r,t,e,i){const n=dM(i);switch(e){case k0:return r*t;case F0:return r*t;case z0:return r*t*2;case Du:return r*t/n.components*n.byteLength;case Nu:return r*t/n.components*n.byteLength;case B0:return r*t*2/n.components*n.byteLength;case Uu:return r*t*2/n.components*n.byteLength;case O0:return r*t*3/n.components*n.byteLength;case Ti:return r*t*4/n.components*n.byteLength;case ku:return r*t*4/n.components*n.byteLength;case tl:case el:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case il:case nl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eh:case Ah:return Math.max(r,16)*Math.max(t,8)/4;case wh:case Th:return Math.max(r,8)*Math.max(t,8)/2;case Rh:case Ch:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ph:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case kh:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case zh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case sl:case Xh:case $h:return Math.ceil(r/4)*Math.ceil(t/4)*16;case H0:case qh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case jh:case Yh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dM(r){switch(r){case mn:case D0:return{byteLength:1,components:1};case Co:case N0:case Bn:return{byteLength:2,components:1};case Lu:case Iu:return{byteLength:2,components:4};case Us:case Pu:case tn:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function fM(r,t,e,i,n,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):Io("canvas")}function x(P,b,z){let Y=1;const tt=Pt(P);if((tt.width>z||tt.height>z)&&(Y=z/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Y*tt.width),wt=Math.floor(Y*tt.height);u===void 0&&(u=m(j,wt));const ut=b?m(j,wt):u;return ut.width=j,ut.height=wt,ut.getContext("2d").drawImage(P,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+wt+")."),ut}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,b,z,Y,tt=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===r.RED&&(z===r.FLOAT&&(j=r.R32F),z===r.HALF_FLOAT&&(j=r.R16F),z===r.UNSIGNED_BYTE&&(j=r.R8)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.R8UI),z===r.UNSIGNED_SHORT&&(j=r.R16UI),z===r.UNSIGNED_INT&&(j=r.R32UI),z===r.BYTE&&(j=r.R8I),z===r.SHORT&&(j=r.R16I),z===r.INT&&(j=r.R32I)),b===r.RG&&(z===r.FLOAT&&(j=r.RG32F),z===r.HALF_FLOAT&&(j=r.RG16F),z===r.UNSIGNED_BYTE&&(j=r.RG8)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RG8UI),z===r.UNSIGNED_SHORT&&(j=r.RG16UI),z===r.UNSIGNED_INT&&(j=r.RG32UI),z===r.BYTE&&(j=r.RG8I),z===r.SHORT&&(j=r.RG16I),z===r.INT&&(j=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGB8UI),z===r.UNSIGNED_SHORT&&(j=r.RGB16UI),z===r.UNSIGNED_INT&&(j=r.RGB32UI),z===r.BYTE&&(j=r.RGB8I),z===r.SHORT&&(j=r.RGB16I),z===r.INT&&(j=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),z===r.UNSIGNED_INT&&(j=r.RGBA32UI),z===r.BYTE&&(j=r.RGBA8I),z===r.SHORT&&(j=r.RGBA16I),z===r.INT&&(j=r.RGBA32I)),b===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),b===r.RGBA){const wt=tt?Al:ne.getTransfer(Y);z===r.FLOAT&&(j=r.RGBA32F),z===r.HALF_FLOAT&&(j=r.RGBA16F),z===r.UNSIGNED_BYTE&&(j=wt===ge?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(P,b){let z;return P?b===null||b===Us||b===ks?z=r.DEPTH24_STENCIL8:b===tn?z=r.DEPTH32F_STENCIL8:b===Co&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Us||b===ks?z=r.DEPTH_COMPONENT24:b===tn?z=r.DEPTH_COMPONENT32F:b===Co&&(z=r.DEPTH_COMPONENT16),z}function R(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ze&&P.minFilter!==_i?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&h.delete(b)}function C(P){const b=P.target;b.removeEventListener("dispose",C),w(b)}function I(P){const b=i.get(P);if(b.__webglInit===void 0)return;const z=P.source,Y=d.get(z);if(Y){const tt=Y[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(P),Object.keys(Y).length===0&&d.delete(z)}i.remove(P)}function E(P){const b=i.get(P);r.deleteTexture(b.__webglTexture);const z=P.source,Y=d.get(z);delete Y[b.__cacheKey],o.memory.textures--}function w(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let tt=0;tt<b.__webglFramebuffer[Y].length;tt++)r.deleteFramebuffer(b.__webglFramebuffer[Y][tt]);else r.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)r.deleteFramebuffer(b.__webglFramebuffer[Y]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=P.textures;for(let Y=0,tt=z.length;Y<tt;Y++){const j=i.get(z[Y]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(z[Y])}i.remove(P)}let L=0;function O(){L=0}function F(){const P=L;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),L+=1,P}function W(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function K(P,b){const z=i.get(P);if(P.isVideoTexture&&Lt(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,P,b);return}}e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function $(P,b){const z=i.get(P);if(P.version>0&&z.__version!==P.version){q(z,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function et(P,b){const z=i.get(P);if(P.version>0&&z.__version!==P.version){q(z,P,b);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function G(P,b){const z=i.get(P);if(P.version>0&&z.__version!==P.version){rt(z,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}const st={[mi]:r.REPEAT,[Ln]:r.CLAMP_TO_EDGE,[ul]:r.MIRRORED_REPEAT},ft={[ze]:r.NEAREST,[I0]:r.NEAREST_MIPMAP_NEAREST,[vo]:r.NEAREST_MIPMAP_LINEAR,[_i]:r.LINEAR,[Qa]:r.LINEAR_MIPMAP_NEAREST,[pn]:r.LINEAR_MIPMAP_LINEAR},bt={[Wg]:r.NEVER,[Kg]:r.ALWAYS,[Xg]:r.LESS,[G0]:r.LEQUAL,[$g]:r.EQUAL,[Yg]:r.GEQUAL,[qg]:r.GREATER,[jg]:r.NOTEQUAL};function Bt(P,b){if(b.type===tn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_i||b.magFilter===Qa||b.magFilter===vo||b.magFilter===pn||b.minFilter===_i||b.minFilter===Qa||b.minFilter===vo||b.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,st[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,st[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,st[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,ft[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,bt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ze||b.minFilter!==vo&&b.minFilter!==pn||b.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ae(P,b){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const Y=b.source;let tt=d.get(Y);tt===void 0&&(tt={},d.set(Y,tt));const j=W(b);if(j!==P.__cacheKey){tt[j]===void 0&&(tt[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[j].usedTimes++;const wt=tt[P.__cacheKey];wt!==void 0&&(tt[P.__cacheKey].usedTimes--,wt.usedTimes===0&&E(b)),P.__cacheKey=j,P.__webglTexture=tt[j].texture}return z}function q(P,b,z){let Y=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=r.TEXTURE_3D);const tt=ae(P,b),j=b.source;e.bindTexture(Y,P.__webglTexture,r.TEXTURE0+z);const wt=i.get(j);if(j.version!==wt.__version||tt===!0){e.activeTexture(r.TEXTURE0+z);const ut=ne.getPrimaries(ne.workingColorSpace),mt=b.colorSpace===os?null:ne.getPrimaries(b.colorSpace),Yt=b.colorSpace===os||ut===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let it=x(b.image,!1,n.maxTextureSize);it=fe(b,it);const yt=s.convert(b.format,b.colorSpace),Ut=s.convert(b.type);let kt=M(b.internalFormat,yt,Ut,b.colorSpace,b.isVideoTexture);Bt(Y,b);let _t;const ie=b.mipmaps,zt=b.isVideoTexture!==!0,le=wt.__version===void 0||tt===!0,D=j.dataReady,ht=R(b,it);if(b.isDepthTexture)kt=_(b.format===Os,b.type),le&&(zt?e.texStorage2D(r.TEXTURE_2D,1,kt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,kt,it.width,it.height,0,yt,Ut,null));else if(b.isDataTexture)if(ie.length>0){zt&&le&&e.texStorage2D(r.TEXTURE_2D,ht,kt,ie[0].width,ie[0].height);for(let X=0,J=ie.length;X<J;X++)_t=ie[X],zt?D&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,_t.width,_t.height,yt,Ut,_t.data):e.texImage2D(r.TEXTURE_2D,X,kt,_t.width,_t.height,0,yt,Ut,_t.data);b.generateMipmaps=!1}else zt?(le&&e.texStorage2D(r.TEXTURE_2D,ht,kt,it.width,it.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,yt,Ut,it.data)):e.texImage2D(r.TEXTURE_2D,0,kt,it.width,it.height,0,yt,Ut,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){zt&&le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,kt,ie[0].width,ie[0].height,it.depth);for(let X=0,J=ie.length;X<J;X++)if(_t=ie[X],b.format!==Ti)if(yt!==null)if(zt){if(D)if(b.layerUpdates.size>0){const xt=gf(_t.width,_t.height,b.format,b.type);for(const gt of b.layerUpdates){const Xt=_t.data.subarray(gt*xt/_t.data.BYTES_PER_ELEMENT,(gt+1)*xt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,gt,_t.width,_t.height,1,yt,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,_t.width,_t.height,it.depth,yt,_t.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,kt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,_t.width,_t.height,it.depth,yt,Ut,_t.data):e.texImage3D(r.TEXTURE_2D_ARRAY,X,kt,_t.width,_t.height,it.depth,0,yt,Ut,_t.data)}else{zt&&le&&e.texStorage2D(r.TEXTURE_2D,ht,kt,ie[0].width,ie[0].height);for(let X=0,J=ie.length;X<J;X++)_t=ie[X],b.format!==Ti?yt!==null?zt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,_t.width,_t.height,yt,_t.data):e.compressedTexImage2D(r.TEXTURE_2D,X,kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?D&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,_t.width,_t.height,yt,Ut,_t.data):e.texImage2D(r.TEXTURE_2D,X,kt,_t.width,_t.height,0,yt,Ut,_t.data)}else if(b.isDataArrayTexture)if(zt){if(le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ht,kt,it.width,it.height,it.depth),D)if(b.layerUpdates.size>0){const X=gf(it.width,it.height,b.format,b.type);for(const J of b.layerUpdates){const xt=it.data.subarray(J*X/it.data.BYTES_PER_ELEMENT,(J+1)*X/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,yt,Ut,xt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,Ut,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,kt,it.width,it.height,it.depth,0,yt,Ut,it.data);else if(b.isData3DTexture)zt?(le&&e.texStorage3D(r.TEXTURE_3D,ht,kt,it.width,it.height,it.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,Ut,it.data)):e.texImage3D(r.TEXTURE_3D,0,kt,it.width,it.height,it.depth,0,yt,Ut,it.data);else if(b.isFramebufferTexture){if(le)if(zt)e.texStorage2D(r.TEXTURE_2D,ht,kt,it.width,it.height);else{let X=it.width,J=it.height;for(let xt=0;xt<ht;xt++)e.texImage2D(r.TEXTURE_2D,xt,kt,X,J,0,yt,Ut,null),X>>=1,J>>=1}}else if(ie.length>0){if(zt&&le){const X=Pt(ie[0]);e.texStorage2D(r.TEXTURE_2D,ht,kt,X.width,X.height)}for(let X=0,J=ie.length;X<J;X++)_t=ie[X],zt?D&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,yt,Ut,_t):e.texImage2D(r.TEXTURE_2D,X,kt,yt,Ut,_t);b.generateMipmaps=!1}else if(zt){if(le){const X=Pt(it);e.texStorage2D(r.TEXTURE_2D,ht,kt,X.width,X.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Ut,it)}else e.texImage2D(r.TEXTURE_2D,0,kt,yt,Ut,it);g(b)&&p(Y),wt.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function rt(P,b,z){if(b.image.length!==6)return;const Y=ae(P,b),tt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+z);const j=i.get(tt);if(tt.version!==j.__version||Y===!0){e.activeTexture(r.TEXTURE0+z);const wt=ne.getPrimaries(ne.workingColorSpace),ut=b.colorSpace===os?null:ne.getPrimaries(b.colorSpace),mt=b.colorSpace===os||wt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,yt=[];for(let J=0;J<6;J++)!Yt&&!it?yt[J]=x(b.image[J],!0,n.maxCubemapSize):yt[J]=it?b.image[J].image:b.image[J],yt[J]=fe(b,yt[J]);const Ut=yt[0],kt=s.convert(b.format,b.colorSpace),_t=s.convert(b.type),ie=M(b.internalFormat,kt,_t,b.colorSpace),zt=b.isVideoTexture!==!0,le=j.__version===void 0||Y===!0,D=tt.dataReady;let ht=R(b,Ut);Bt(r.TEXTURE_CUBE_MAP,b);let X;if(Yt){zt&&le&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,ie,Ut.width,Ut.height);for(let J=0;J<6;J++){X=yt[J].mipmaps;for(let xt=0;xt<X.length;xt++){const gt=X[xt];b.format!==Ti?kt!==null?zt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,gt.width,gt.height,kt,gt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,ie,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,gt.width,gt.height,kt,_t,gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,ie,gt.width,gt.height,0,kt,_t,gt.data)}}}else{if(X=b.mipmaps,zt&&le){X.length>0&&ht++;const J=Pt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ht,ie,J.width,J.height)}for(let J=0;J<6;J++)if(it){zt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,yt[J].width,yt[J].height,kt,_t,yt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ie,yt[J].width,yt[J].height,0,kt,_t,yt[J].data);for(let xt=0;xt<X.length;xt++){const Xt=X[xt].image[J].image;zt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Xt.width,Xt.height,kt,_t,Xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,ie,Xt.width,Xt.height,0,kt,_t,Xt.data)}}else{zt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,kt,_t,yt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ie,kt,_t,yt[J]);for(let xt=0;xt<X.length;xt++){const gt=X[xt];zt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,kt,_t,gt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,ie,kt,_t,gt.image[J])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),j.__version=tt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function St(P,b,z,Y,tt,j){const wt=s.convert(z.format,z.colorSpace),ut=s.convert(z.type),mt=M(z.internalFormat,wt,ut,z.colorSpace),Yt=i.get(b),it=i.get(z);if(it.__renderTarget=b,!Yt.__hasExternalTextures){const yt=Math.max(1,b.width>>j),Ut=Math.max(1,b.height>>j);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,mt,yt,Ut,b.depth,0,wt,ut,null):e.texImage2D(tt,j,mt,yt,Ut,0,wt,ut,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,tt,it.__webglTexture,0,Zt(b)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,tt,it.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(P,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const Y=b.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,j=_(b.stencilBuffer,tt),wt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=Zt(b);Jt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,j,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,j,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,j,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,P)}else{const Y=b.textures;for(let tt=0;tt<Y.length;tt++){const j=Y[tt],wt=s.convert(j.format,j.colorSpace),ut=s.convert(j.type),mt=M(j.internalFormat,wt,ut,j.colorSpace),Yt=Zt(b);z&&Jt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,mt,b.width,b.height):Jt(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,mt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,mt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Rt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const tt=Y.__webglTexture,j=Zt(b);if(b.depthTexture.format===vr)Jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Os)Jt(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Nt(P){const b=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=Y}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Rt(b.__webglFramebuffer,P)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=r.createRenderbuffer(),lt(b.__webglDepthbuffer[Y],P,!1);else{const tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),lt(b.__webglDepthbuffer,P,!1);else{const Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(P,b,z){const Y=i.get(P);b!==void 0&&St(Y.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Nt(P)}function Se(P){const b=P.texture,z=i.get(P),Y=i.get(b);P.addEventListener("dispose",C);const tt=P.textures,j=P.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=b.version,o.memory.textures++),j){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let mt=0;mt<b.mipmaps.length;mt++)z.__webglFramebuffer[ut][mt]=r.createFramebuffer()}else z.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)z.__webglFramebuffer[ut]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(wt)for(let ut=0,mt=tt.length;ut<mt;ut++){const Yt=i.get(tt[ut]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Jt(P)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const mt=tt[ut];z.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Yt=s.convert(mt.format,mt.colorSpace),it=s.convert(mt.type),yt=M(mt.internalFormat,Yt,it,mt.colorSpace,P.isXRRenderTarget===!0),Ut=Zt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,yt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Bt(r.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)St(z.__webglFramebuffer[ut][mt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,mt);else St(z.__webglFramebuffer[ut],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,mt=tt.length;ut<mt;ut++){const Yt=tt[ut],it=i.get(Yt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),Bt(r.TEXTURE_2D,Yt),St(z.__webglFramebuffer,P,Yt,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),g(Yt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Bt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)St(z.__webglFramebuffer[mt],P,b,r.COLOR_ATTACHMENT0,ut,mt);else St(z.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,ut,0);g(b)&&p(ut),e.unbindTexture()}P.depthBuffer&&Nt(P)}function Qt(P){const b=P.textures;for(let z=0,Y=b.length;z<Y;z++){const tt=b[z];if(g(tt)){const j=y(P),wt=i.get(tt).__webglTexture;e.bindTexture(j,wt),p(j),e.unbindTexture()}}}const Ee=[],N=[];function ni(P){if(P.samples>0){if(Jt(P)===!1){const b=P.textures,z=P.width,Y=P.height;let tt=r.COLOR_BUFFER_BIT;const j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=i.get(P),ut=b.length>1;if(ut)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);const Yt=i.get(b[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,z,Y,0,0,z,Y,tt,r.NEAREST),l===!0&&(Ee.length=0,N.length=0,Ee.push(r.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ee.push(j),N.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);const Yt=i.get(b[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Zt(P){return Math.min(n.maxSamples,P.samples)}function Jt(P){const b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function fe(P,b){const z=P.colorSpace,Y=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==gi&&z!==os&&(ne.getTransfer(z)===ge?(Y!==Ti||tt!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=et,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=ni,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Jt}function pM(r,t){function e(i,n=os){let s;const o=ne.getTransfer(n);if(i===mn)return r.UNSIGNED_BYTE;if(i===Lu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Iu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===U0)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===D0)return r.BYTE;if(i===N0)return r.SHORT;if(i===Co)return r.UNSIGNED_SHORT;if(i===Pu)return r.INT;if(i===Us)return r.UNSIGNED_INT;if(i===tn)return r.FLOAT;if(i===Bn)return r.HALF_FLOAT;if(i===k0)return r.ALPHA;if(i===O0)return r.RGB;if(i===Ti)return r.RGBA;if(i===F0)return r.LUMINANCE;if(i===z0)return r.LUMINANCE_ALPHA;if(i===vr)return r.DEPTH_COMPONENT;if(i===Os)return r.DEPTH_STENCIL;if(i===Du)return r.RED;if(i===Nu)return r.RED_INTEGER;if(i===B0)return r.RG;if(i===Uu)return r.RG_INTEGER;if(i===ku)return r.RGBA_INTEGER;if(i===tl||i===el||i===il||i===nl)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===il)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wh||i===Eh||i===Th||i===Ah)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Ch||i===Ph)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rh||i===Ch)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ph)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lh||i===Ih||i===Dh||i===Nh||i===Uh||i===kh||i===Oh||i===Fh||i===zh||i===Bh||i===Hh||i===Vh||i===Gh||i===Wh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ih)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===Xh||i===$h)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===sl)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$h)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===H0||i===qh||i===jh||i===Yh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===sl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}class mM extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Kt extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gM={type:"move"};class mc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xM=`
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

}`;class yM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Xe,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ze({vertexShader:vM,fragmentShader:xM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _M extends Ir{constructor(t,e){super();const i=this;let n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const x=new yM,g=e.getContextAttributes();let p=null,y=null;const M=[],_=[],R=new nt;let A=null;const C=new fi;C.viewport=new se;const I=new fi;I.viewport=new se;const E=[C,I],w=new mM;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=M[q];return rt===void 0&&(rt=new mc,M[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=M[q];return rt===void 0&&(rt=new mc,M[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=M[q];return rt===void 0&&(rt=new mc,M[q]=rt),rt.getHandSpace()};function F(q){const rt=_.indexOf(q.inputSource);if(rt===-1)return;const St=M[rt];St!==void 0&&(St.update(q.inputSource,q.frame,c||o),St.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",K);for(let q=0;q<M.length;q++){const rt=_[q];rt!==null&&(_[q]=null,M[q].disconnect(rt))}L=null,O=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,y=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",W),n.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),n.renderState.layers===void 0){const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sn(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,St=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Os:vr,St=g.stencil?ks:Us);const Rt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Rt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new sn(d.textureWidth,d.textureHeight,{format:Ti,type:mn,depthTexture:new Pl(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),ae.setContext(n),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(q){for(let rt=0;rt<q.removed.length;rt++){const St=q.removed[rt],lt=_.indexOf(St);lt>=0&&(_[lt]=null,M[lt].disconnect(St))}for(let rt=0;rt<q.added.length;rt++){const St=q.added[rt];let lt=_.indexOf(St);if(lt===-1){for(let Nt=0;Nt<M.length;Nt++)if(Nt>=_.length){_.push(St),lt=Nt;break}else if(_[Nt]===null){_[Nt]=St,lt=Nt;break}if(lt===-1)break}const Rt=M[lt];Rt&&Rt.connect(St)}}const $=new S,et=new S;function G(q,rt,St){$.setFromMatrixPosition(rt.matrixWorld),et.setFromMatrixPosition(St.matrixWorld);const lt=$.distanceTo(et),Rt=rt.projectionMatrix.elements,Nt=St.projectionMatrix.elements,Ft=Rt[14]/(Rt[10]-1),Se=Rt[14]/(Rt[10]+1),Qt=(Rt[9]+1)/Rt[5],Ee=(Rt[9]-1)/Rt[5],N=(Rt[8]-1)/Rt[0],ni=(Nt[8]+1)/Nt[0],Zt=Ft*N,Jt=Ft*ni,Lt=lt/(-N+ni),fe=Lt*-N;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(fe),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Rt[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Pt=Ft+Lt,P=Se+Lt,b=Zt-fe,z=Jt+(lt-fe),Y=Qt*Se/P*Pt,tt=Ee*Se/P*Pt;q.projectionMatrix.makePerspective(b,z,Y,tt,Pt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function st(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let rt=q.near,St=q.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(St=x.depthFar)),w.near=I.near=C.near=rt,w.far=I.far=C.far=St,(L!==w.near||O!==w.far)&&(n.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,O=w.far),C.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,w.layers.mask=C.layers.mask|I.layers.mask;const lt=q.parent,Rt=w.cameras;st(w,lt);for(let Nt=0;Nt<Rt.length;Nt++)st(Rt[Nt],lt);Rt.length===2?G(w,C,I):w.projectionMatrix.copy(C.projectionMatrix),ft(q,w,lt)};function ft(q,rt,St){St===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(St.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Tr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let bt=null;function Bt(q,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let lt=!1;St.length!==w.cameras.length&&(w.cameras.length=0,lt=!0);for(let Nt=0;Nt<St.length;Nt++){const Ft=St[Nt];let Se=null;if(f!==null)Se=f.getViewport(Ft);else{const Ee=u.getViewSubImage(d,Ft);Se=Ee.viewport,Nt===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),t.setRenderTarget(y))}let Qt=E[Nt];Qt===void 0&&(Qt=new fi,Qt.layers.enable(Nt),Qt.viewport=new se,E[Nt]=Qt),Qt.matrix.fromArray(Ft.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ft.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Se.x,Se.y,Se.width,Se.height),Nt===0&&(w.matrix.copy(Qt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),lt===!0&&w.cameras.push(Qt)}const Rt=n.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Nt=u.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(t,Nt,n.renderState)}}for(let St=0;St<M.length;St++){const lt=_[St],Rt=M[St];lt!==null&&Rt!==void 0&&Rt.update(lt,rt,c||o)}bt&&bt(q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}const ae=new tm;ae.setAnimationLoop(Bt),this.setAnimationLoop=function(q){bt=q},this.dispose=function(){}}}const bs=new Hi,MM=new Dt;function SM(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Z0(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===li&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===li&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,bs.copy(_),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(bs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===li&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function bM(r,t,e,i){let n={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;i.uniformBlockBinding(y,_)}function c(y,M){let _=n[y.id];_===void 0&&(m(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));const R=M.program;i.updateUBOMapping(y,R);const A=t.render.frame;s[y.id]!==A&&(d(y),s[y.id]=A)}function h(y){const M=u();y.__bindingPointIndex=M;const _=r.createBuffer(),R=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,R,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=n[y.id],_=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let A=0,C=_.length;A<C;A++){const I=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,w=I.length;E<w;E++){const L=I[E];if(f(L,A,E,R)===!0){const O=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let K=0;K<F.length;K++){const $=F[K],et=x($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,O+W,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,W),W+=et.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,M,_,R){const A=y.value,C=M+"_"+_;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const I=R[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return R[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function m(y){const M=y.uniforms;let _=0;const R=16;for(let C=0,I=M.length;C<I;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,L=E.length;w<L;w++){const O=E[w],F=Array.isArray(O.value)?O.value:[O.value];for(let W=0,K=F.length;W<K;W++){const $=F[W],et=x($),G=_%R,st=G%et.boundary,ft=G+st;_+=st,ft!==0&&R-ft<et.storage&&(_+=R-ft),O.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=et.storage}}}const A=_%R;return A>0&&(_+=R-A),y.__size=_,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const y in n)r.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class wM{constructor(t={}){const{canvas:e=fv(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=us,this.toneMappingExposure=1;const _=this;let R=!1,A=0,C=0,I=null,E=-1,w=null;const L=new se,O=new se;let F=null;const W=new pt(0);let K=0,$=e.width,et=e.height,G=1,st=null,ft=null;const bt=new se(0,0,$,et),Bt=new se(0,0,$,et);let ae=!1;const q=new Fu;let rt=!1,St=!1;const lt=new Dt,Rt=new Dt,Nt=new S,Ft=new se,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qt=!1;function Ee(){return I===null?G:1}let N=i;function ni(T,U){return e.getContext(T,U)}try{const T={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Au}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){const U="webgl2";if(N=ni(U,T),N===null)throw ni(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Zt,Jt,Lt,fe,Pt,P,b,z,Y,tt,j,wt,ut,mt,Yt,it,yt,Ut,kt,_t,ie,zt,le,D;function ht(){Zt=new Cy(N),Zt.init(),zt=new pM(N,Zt),Jt=new by(N,Zt,t,zt),Lt=new uM(N,Zt),Jt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),fe=new Iy(N),Pt=new K_,P=new fM(N,Zt,Lt,Pt,Jt,zt,fe),b=new Ey(_),z=new Ry(_),Y=new zv(N),le=new My(N,Y),tt=new Py(N,Y,fe,le),j=new Ny(N,tt,Y,fe),kt=new Dy(N,Jt,P),it=new wy(Pt),wt=new Y_(_,b,z,Zt,Jt,le,it),ut=new SM(_,Pt),mt=new J_,Yt=new sM(Zt),Ut=new _y(_,b,z,Lt,j,f,l),yt=new cM(_,j,Jt),D=new bM(N,fe,Jt,Lt),_t=new Sy(N,Zt,fe),ie=new Ly(N,Zt,fe),fe.programs=wt.programs,_.capabilities=Jt,_.extensions=Zt,_.properties=Pt,_.renderLists=mt,_.shadowMap=yt,_.state=Lt,_.info=fe}ht();const X=new _M(_,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=Zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize($,et,!1))},this.getSize=function(T){return T.set($,et)},this.setSize=function(T,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,et=U,e.width=Math.floor(T*G),e.height=Math.floor(U*G),H===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set($*G,et*G).floor()},this.setDrawingBufferSize=function(T,U,H){$=T,et=U,G=H,e.width=Math.floor(T*H),e.height=Math.floor(U*H),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(bt)},this.setViewport=function(T,U,H,V){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,U,H,V),Lt.viewport(L.copy(bt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Bt)},this.setScissor=function(T,U,H,V){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,U,H,V),Lt.scissor(O.copy(Bt).multiplyScalar(G).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(T){Lt.setScissorTest(ae=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(T=!0,U=!0,H=!0){let V=0;if(T){let k=!1;if(I!==null){const ot=I.texture.format;k=ot===ku||ot===Uu||ot===Nu}if(k){const ot=I.texture.type,vt=ot===mn||ot===Us||ot===Co||ot===ks||ot===Lu||ot===Iu,Et=Ut.getClearColor(),Tt=Ut.getClearAlpha(),Vt=Et.r,$t=Et.g,At=Et.b;vt?(m[0]=Vt,m[1]=$t,m[2]=At,m[3]=Tt,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Vt,x[1]=$t,x[2]=At,x[3]=Tt,N.clearBufferiv(N.COLOR,0,x))}else V|=N.COLOR_BUFFER_BIT}U&&(V|=N.DEPTH_BUFFER_BIT),H&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),mt.dispose(),Yt.dispose(),Pt.dispose(),b.dispose(),z.dispose(),j.dispose(),le.dispose(),D.dispose(),wt.dispose(),X.dispose(),X.removeEventListener("sessionstart",od),X.removeEventListener("sessionend",ad),vs.stop()};function J(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=fe.autoReset,U=yt.enabled,H=yt.autoUpdate,V=yt.needsUpdate,k=yt.type;ht(),fe.autoReset=T,yt.enabled=U,yt.autoUpdate=H,yt.needsUpdate=V,yt.type=k}function gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){const U=T.target;U.removeEventListener("dispose",Xt),Ie(U)}function Ie(T){si(T),Pt.remove(T)}function si(T){const U=Pt.get(T).programs;U!==void 0&&(U.forEach(function(H){wt.releaseProgram(H)}),T.isShaderMaterial&&wt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,H,V,k,ot){U===null&&(U=Se);const vt=k.isMesh&&k.matrixWorld.determinant()<0,Et=pg(T,U,H,V,k);Lt.setMaterial(V,vt);let Tt=H.index,Vt=1;if(V.wireframe===!0){if(Tt=tt.getWireframeAttribute(H),Tt===void 0)return;Vt=2}const $t=H.drawRange,At=H.attributes.position;let ce=$t.start*Vt,be=($t.start+$t.count)*Vt;ot!==null&&(ce=Math.max(ce,ot.start*Vt),be=Math.min(be,(ot.start+ot.count)*Vt)),Tt!==null?(ce=Math.max(ce,0),be=Math.min(be,Tt.count)):At!=null&&(ce=Math.max(ce,0),be=Math.min(be,At.count));const Te=be-ce;if(Te<0||Te===1/0)return;le.setup(k,V,Et,H,Tt);let xi,ue=_t;if(Tt!==null&&(xi=Y.get(Tt),ue=ie,ue.setIndex(xi)),k.isMesh)V.wireframe===!0?(Lt.setLineWidth(V.wireframeLinewidth*Ee()),ue.setMode(N.LINES)):ue.setMode(N.TRIANGLES);else if(k.isLine){let Ct=V.linewidth;Ct===void 0&&(Ct=1),Lt.setLineWidth(Ct*Ee()),k.isLineSegments?ue.setMode(N.LINES):k.isLineLoop?ue.setMode(N.LINE_LOOP):ue.setMode(N.LINE_STRIP)}else k.isPoints?ue.setMode(N.POINTS):k.isSprite&&ue.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ue.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ct=k._multiDrawStarts,_n=k._multiDrawCounts,de=k._multiDrawCount,Xi=Tt?Y.get(Tt).bytesPerElement:1,Vs=Pt.get(V).currentProgram.getUniforms();for(let Si=0;Si<de;Si++)Vs.setValue(N,"_gl_DrawID",Si),ue.render(Ct[Si]/Xi,_n[Si])}else if(k.isInstancedMesh)ue.renderInstances(ce,Te,k.count);else if(H.isInstancedBufferGeometry){const Ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,_n=Math.min(H.instanceCount,Ct);ue.renderInstances(ce,Te,_n)}else ue.render(ce,Te)};function pe(T,U,H){T.transparent===!0&&T.side===we&&T.forceSinglePass===!1?(T.side=li,T.needsUpdate=!0,Ko(T,U,H),T.side=zn,T.needsUpdate=!0,Ko(T,U,H),T.side=we):Ko(T,U,H)}this.compile=function(T,U,H=null){H===null&&(H=T),p=Yt.get(H),p.init(U),M.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==H&&T.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ot=k.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){const Et=ot[vt];pe(Et,H,k),V.add(Et)}else pe(ot,H,k),V.add(ot)}),M.pop(),p=null,V},this.compileAsync=function(T,U,H=null){const V=this.compile(T,U,H);return new Promise(k=>{function ot(){if(V.forEach(function(vt){Pt.get(vt).currentProgram.isReady()&&V.delete(vt)}),V.size===0){k(T);return}setTimeout(ot,10)}Zt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Wi=null;function yn(T){Wi&&Wi(T)}function od(){vs.stop()}function ad(){vs.start()}const vs=new tm;vs.setAnimationLoop(yn),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(T){Wi=T,X.setAnimationLoop(T),T===null?vs.stop():vs.start()},X.addEventListener("sessionstart",od),X.addEventListener("sessionend",ad),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,U,I),p=Yt.get(T,M.length),p.init(U),M.push(p),Rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Rt),St=this.localClippingEnabled,rt=it.init(this.clippingPlanes,St),g=mt.get(T,y.length),g.init(),y.push(g),X.enabled===!0&&X.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&Hl(ot,U,-1/0,_.sortObjects)}Hl(T,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(st,ft),Qt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Qt&&Ut.addToRenderList(g,T),this.info.render.frame++,rt===!0&&it.beginShadows();const H=p.state.shadowsArray;yt.render(H,T,U),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,k=g.transmissive;if(p.setupLights(),U.isArrayCamera){const ot=U.cameras;if(k.length>0)for(let vt=0,Et=ot.length;vt<Et;vt++){const Tt=ot[vt];cd(V,k,T,Tt)}Qt&&Ut.render(T);for(let vt=0,Et=ot.length;vt<Et;vt++){const Tt=ot[vt];ld(g,T,Tt,Tt.viewport)}}else k.length>0&&cd(V,k,T,U),Qt&&Ut.render(T),ld(g,T,U);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,U),le.resetDefaultState(),E=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],rt===!0&&it.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Hl(T,U,H,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){V&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Rt);const vt=j.update(T),Et=T.material;Et.visible&&g.push(T,vt,Et,H,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const vt=j.update(T),Et=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(Rt)),Array.isArray(Et)){const Tt=vt.groups;for(let Vt=0,$t=Tt.length;Vt<$t;Vt++){const At=Tt[Vt],ce=Et[At.materialIndex];ce&&ce.visible&&g.push(T,vt,ce,H,Ft.z,At)}}else Et.visible&&g.push(T,vt,Et,H,Ft.z,null)}}const ot=T.children;for(let vt=0,Et=ot.length;vt<Et;vt++)Hl(ot[vt],U,H,V)}function ld(T,U,H,V){const k=T.opaque,ot=T.transmissive,vt=T.transparent;p.setupLightsView(H),rt===!0&&it.setGlobalState(_.clippingPlanes,H),V&&Lt.viewport(L.copy(V)),k.length>0&&Yo(k,U,H),ot.length>0&&Yo(ot,U,H),vt.length>0&&Yo(vt,U,H),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function cd(T,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?Bn:mn,minFilter:pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ot=p.state.transmissionRenderTarget[V.id],vt=V.viewport||L;ot.setSize(vt.z,vt.w);const Et=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(W),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Qt&&Ut.render(H);const Tt=_.toneMapping;_.toneMapping=us;const Vt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),rt===!0&&it.setGlobalState(_.clippingPlanes,V),Yo(T,H,V),P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let At=0,ce=U.length;At<ce;At++){const be=U[At],Te=be.object,xi=be.geometry,ue=be.material,Ct=be.group;if(ue.side===we&&Te.layers.test(V.layers)){const _n=ue.side;ue.side=li,ue.needsUpdate=!0,hd(Te,H,V,xi,ue,Ct),ue.side=_n,ue.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(ot),P.updateRenderTargetMipmap(ot))}_.setRenderTarget(Et),_.setClearColor(W,K),Vt!==void 0&&(V.viewport=Vt),_.toneMapping=Tt}function Yo(T,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ot=T.length;k<ot;k++){const vt=T[k],Et=vt.object,Tt=vt.geometry,Vt=V===null?vt.material:V,$t=vt.group;Et.layers.test(H.layers)&&hd(Et,U,H,Tt,Vt,$t)}}function hd(T,U,H,V,k,ot){T.onBeforeRender(_,U,H,V,k,ot),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,U,H,V,T,ot),k.transparent===!0&&k.side===we&&k.forceSinglePass===!1?(k.side=li,k.needsUpdate=!0,_.renderBufferDirect(H,U,V,k,T,ot),k.side=zn,k.needsUpdate=!0,_.renderBufferDirect(H,U,V,k,T,ot),k.side=we):_.renderBufferDirect(H,U,V,k,T,ot),T.onAfterRender(_,U,H,V,k,ot)}function Ko(T,U,H){U.isScene!==!0&&(U=Se);const V=Pt.get(T),k=p.state.lights,ot=p.state.shadowsArray,vt=k.state.version,Et=wt.getParameters(T,k.state,ot,U,H),Tt=wt.getProgramCacheKey(Et);let Vt=V.programs;V.environment=T.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(T.isMeshStandardMaterial?z:b).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",Xt),Vt=new Map,V.programs=Vt);let $t=Vt.get(Tt);if($t!==void 0){if(V.currentProgram===$t&&V.lightsStateVersion===vt)return dd(T,Et),$t}else Et.uniforms=wt.getUniforms(T),T.onBeforeCompile(Et,_),$t=wt.acquireProgram(Et,Tt),Vt.set(Tt,$t),V.uniforms=Et.uniforms;const At=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=it.uniform),dd(T,Et),V.needsLights=gg(T),V.lightsStateVersion=vt,V.needsLights&&(At.ambientLightColor.value=k.state.ambient,At.lightProbe.value=k.state.probe,At.directionalLights.value=k.state.directional,At.directionalLightShadows.value=k.state.directionalShadow,At.spotLights.value=k.state.spot,At.spotLightShadows.value=k.state.spotShadow,At.rectAreaLights.value=k.state.rectArea,At.ltc_1.value=k.state.rectAreaLTC1,At.ltc_2.value=k.state.rectAreaLTC2,At.pointLights.value=k.state.point,At.pointLightShadows.value=k.state.pointShadow,At.hemisphereLights.value=k.state.hemi,At.directionalShadowMap.value=k.state.directionalShadowMap,At.directionalShadowMatrix.value=k.state.directionalShadowMatrix,At.spotShadowMap.value=k.state.spotShadowMap,At.spotLightMatrix.value=k.state.spotLightMatrix,At.spotLightMap.value=k.state.spotLightMap,At.pointShadowMap.value=k.state.pointShadowMap,At.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=$t,V.uniformsList=null,$t}function ud(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=rl.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function dd(T,U){const H=Pt.get(T);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function pg(T,U,H,V,k){U.isScene!==!0&&(U=Se),P.resetTextureUnits();const ot=U.fog,vt=V.isMeshStandardMaterial?U.environment:null,Et=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:gi,Tt=(V.isMeshStandardMaterial?z:b).get(V.envMap||vt),Vt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,$t=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!H.morphAttributes.position,ce=!!H.morphAttributes.normal,be=!!H.morphAttributes.color;let Te=us;V.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Te=_.toneMapping);const xi=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ue=xi!==void 0?xi.length:0,Ct=Pt.get(V),_n=p.state.lights;if(rt===!0&&(St===!0||T!==w)){const Li=T===w&&V.id===E;it.setState(V,T,Li)}let de=!1;V.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==_n.state.version||Ct.outputColorSpace!==Et||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Tt||V.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Vt||Ct.vertexTangents!==$t||Ct.morphTargets!==At||Ct.morphNormals!==ce||Ct.morphColors!==be||Ct.toneMapping!==Te||Ct.morphTargetsCount!==ue)&&(de=!0):(de=!0,Ct.__version=V.version);let Xi=Ct.currentProgram;de===!0&&(Xi=Ko(V,U,k));let Vs=!1,Si=!1,Hr=!1;const Ae=Xi.getUniforms(),rn=Ct.uniforms;if(Lt.useProgram(Xi.program)&&(Vs=!0,Si=!0,Hr=!0),V.id!==E&&(E=V.id,Si=!0),Vs||w!==T){Lt.buffers.depth.getReversed()?(lt.copy(T.projectionMatrix),mv(lt),gv(lt),Ae.setValue(N,"projectionMatrix",lt)):Ae.setValue(N,"projectionMatrix",T.projectionMatrix),Ae.setValue(N,"viewMatrix",T.matrixWorldInverse);const $n=Ae.map.cameraPosition;$n!==void 0&&$n.setValue(N,Nt.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Si=!0,Hr=!0)}if(k.isSkinnedMesh){Ae.setOptional(N,k,"bindMatrix"),Ae.setOptional(N,k,"bindMatrixInverse");const Li=k.skeleton;Li&&(Li.boneTexture===null&&Li.computeBoneTexture(),Ae.setValue(N,"boneTexture",Li.boneTexture,P))}k.isBatchedMesh&&(Ae.setOptional(N,k,"batchingTexture"),Ae.setValue(N,"batchingTexture",k._matricesTexture,P),Ae.setOptional(N,k,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",k._indirectTexture,P),Ae.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(N,"batchingColorTexture",k._colorsTexture,P));const Vr=H.morphAttributes;if((Vr.position!==void 0||Vr.normal!==void 0||Vr.color!==void 0)&&kt.update(k,H,Xi),(Si||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,Ae.setValue(N,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(rn.envMap.value=Tt,rn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),Si&&(Ae.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&mg(rn,Hr),ot&&V.fog===!0&&ut.refreshFogUniforms(rn,ot),ut.refreshMaterialUniforms(rn,V,G,et,p.state.transmissionRenderTarget[T.id]),rl.upload(N,ud(Ct),rn,P)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rl.upload(N,ud(Ct),rn,P),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ae.setValue(N,"center",k.center),Ae.setValue(N,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(N,"normalMatrix",k.normalMatrix),Ae.setValue(N,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Li=V.uniformsGroups;for(let $n=0,qn=Li.length;$n<qn;$n++){const fd=Li[$n];D.update(fd,Xi),D.bind(fd,Xi)}}return Xi}function mg(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function gg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,U,H){Pt.get(T.texture).__webglTexture=U,Pt.get(T.depthTexture).__webglTexture=H;const V=Pt.get(T);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const H=Pt.get(T);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,H=0){I=T,A=U,C=H;let V=!0,k=null,ot=!1,vt=!1;if(T){const Tt=Pt.get(T);if(Tt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Tt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Tt.__hasExternalTextures)P.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const At=T.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Pt.has(At)&&(T.width!==At.image.width||T.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);const $t=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[U])?k=$t[U][H]:k=$t[U],ot=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?k=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?k=$t[H]:k=$t,L.copy(T.viewport),O.copy(T.scissor),F=T.scissorTest}else L.copy(bt).multiplyScalar(G).floor(),O.copy(Bt).multiplyScalar(G).floor(),F=ae;if(Lt.bindFramebuffer(N.FRAMEBUFFER,k)&&V&&Lt.drawBuffers(T,k),Lt.viewport(L),Lt.scissor(O),Lt.setScissorTest(F),ot){const Tt=Pt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Tt.__webglTexture,H)}else if(vt){const Tt=Pt.get(T.texture),Vt=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.__webglTexture,H||0,Vt)}E=-1},this.readRenderTargetPixels=function(T,U,H,V,k,ot,vt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){Lt.bindFramebuffer(N.FRAMEBUFFER,Et);try{const Tt=T.texture,Vt=Tt.format,$t=Tt.type;if(!Jt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&H>=0&&H<=T.height-k&&N.readPixels(U,H,V,k,zt.convert(Vt),zt.convert($t),ot)}finally{const Tt=I!==null?Pt.get(I).__webglFramebuffer:null;Lt.bindFramebuffer(N.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(T,U,H,V,k,ot,vt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){const Tt=T.texture,Vt=Tt.format,$t=Tt.type;if(!Jt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-V&&H>=0&&H<=T.height-k){Lt.bindFramebuffer(N.FRAMEBUFFER,Et);const At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),N.readPixels(U,H,V,k,zt.convert(Vt),zt.convert($t),0);const ce=I!==null?Pt.get(I).__webglFramebuffer:null;Lt.bindFramebuffer(N.FRAMEBUFFER,ce);const be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await pv(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.deleteBuffer(At),N.deleteSync(be),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,H=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const V=Math.pow(2,-H),k=Math.floor(T.image.width*V),ot=Math.floor(T.image.height*V),vt=U!==null?U.x:0,Et=U!==null?U.y:0;P.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,vt,Et,k,ot),Lt.unbindTexture()},this.copyTextureToTexture=function(T,U,H=null,V=null,k=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1],U=arguments[2],k=arguments[3]||0,H=null);let ot,vt,Et,Tt,Vt,$t,At,ce,be;const Te=T.isCompressedTexture?T.mipmaps[k]:T.image;H!==null?(ot=H.max.x-H.min.x,vt=H.max.y-H.min.y,Et=H.isBox3?H.max.z-H.min.z:1,Tt=H.min.x,Vt=H.min.y,$t=H.isBox3?H.min.z:0):(ot=Te.width,vt=Te.height,Et=Te.depth||1,Tt=0,Vt=0,$t=0),V!==null?(At=V.x,ce=V.y,be=V.z):(At=0,ce=0,be=0);const xi=zt.convert(U.format),ue=zt.convert(U.type);let Ct;U.isData3DTexture?(P.setTexture3D(U,0),Ct=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),Ct=N.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),Ct=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const _n=N.getParameter(N.UNPACK_ROW_LENGTH),de=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xi=N.getParameter(N.UNPACK_SKIP_PIXELS),Vs=N.getParameter(N.UNPACK_SKIP_ROWS),Si=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Te.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Tt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$t);const Hr=T.isDataArrayTexture||T.isData3DTexture,Ae=U.isDataArrayTexture||U.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const rn=Pt.get(T),Vr=Pt.get(U),Li=Pt.get(rn.__renderTarget),$n=Pt.get(Vr.__renderTarget);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,Li.__webglFramebuffer),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let qn=0;qn<Et;qn++)Hr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,k,$t+qn),T.isDepthTexture?(Ae&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,k,be+qn),N.blitFramebuffer(Tt,Vt,ot,vt,At,ce,ot,vt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ae?N.copyTexSubImage3D(Ct,k,At,ce,be+qn,Tt,Vt,ot,vt):N.copyTexSubImage2D(Ct,k,At,ce,be+qn,Tt,Vt,ot,vt);Lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ae?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ct,k,At,ce,be,ot,vt,Et,xi,ue,Te.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,k,At,ce,be,ot,vt,Et,xi,Te.data):N.texSubImage3D(Ct,k,At,ce,be,ot,vt,Et,xi,ue,Te):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,At,ce,ot,vt,xi,ue,Te.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,At,ce,Te.width,Te.height,xi,Te.data):N.texSubImage2D(N.TEXTURE_2D,k,At,ce,ot,vt,xi,ue,Te);N.pixelStorei(N.UNPACK_ROW_LENGTH,_n),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Vs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Si),k===0&&U.generateMipmaps&&N.generateMipmap(Ct),Lt.unbindTexture()},this.copyTextureToTexture3D=function(T,U,H=null,V=null,k=0){return T.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,T=arguments[2],U=arguments[3],k=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,H,V,k)},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Lt.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,Lt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Bu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new Bu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rm extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hi=new S;class en{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ve(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),i=ve(i,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new en(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class om extends Ai{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let nr;const qr=new S,sr=new S,rr=new S,or=new nt,jr=new nt,am=new Dt,va=new S,Yr=new S,xa=new S,vf=new nt,gc=new nt,xf=new nt;class EM extends he{constructor(t=new om){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hu(e,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new en(i,3,0,!1)),nr.setAttribute("uv",new en(i,2,3,!1))}this.geometry=nr,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),am.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;ya(va.set(-.5,-.5,0),rr,o,sr,n,s),ya(Yr.set(.5,-.5,0),rr,o,sr,n,s),ya(xa.set(.5,.5,0),rr,o,sr,n,s),vf.set(0,0),gc.set(1,0),xf.set(1,1);let a=t.ray.intersectTriangle(va,Yr,xa,!1,qr);if(a===null&&(ya(Yr.set(-.5,.5,0),rr,o,sr,n,s),gc.set(0,1),a=t.ray.intersectTriangle(va,xa,Yr,!1,qr),a===null))return;const l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:Oi.getInterpolation(qr,va,Yr,xa,vf,gc,xf,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ya(r,t,e,i,n,s){or.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(jr.x=s*or.x-n*or.y,jr.y=n*or.x+s*or.y):jr.copy(or),r.copy(t),r.x+=jr.x,r.y+=jr.y,r.applyMatrix4(am)}const _a=new S,yf=new S;class TM extends he{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let i=0,n=e.length;i<n;i++){const s=e[i];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);const n=this.levels;let s;for(s=0;s<n.length&&!(e<n[s].distance);s++);return n.splice(s,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){const n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let s=e[i].distance;if(e[i].object.visible&&(s-=s*e[i].hysteresis),t<s)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){_a.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(_a);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){_a.setFromMatrixPosition(t.matrixWorld),yf.setFromMatrixPosition(this.matrixWorld);const i=_a.distanceTo(yf)/t.zoom;e[0].object.visible=!0;let n,s;for(n=1,s=e.length;n<s;n++){let o=e[n].distance;if(e[n].object.visible&&(o-=o*e[n].hysteresis),i>=o)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}for(this._currentLevel=n-1;n<s;n++)e[n].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const i=this.levels;for(let n=0,s=i.length;n<s;n++){const o=i[n];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}const _f=new S,Mf=new se,Sf=new se,AM=new S,bf=new Dt,Ma=new S,vc=new Gi,wf=new Dt,xc=new Rl;class RM extends Mt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xd,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ma),this.boundingSphere.expandByPoint(Ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(n),t.ray.intersectsSphere(vc)!==!1&&(wf.copy(n).invert(),xc.copy(t.ray).applyMatrix4(wf),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;Mf.fromBufferAttribute(n.attributes.skinIndex,t),Sf.fromBufferAttribute(n.attributes.skinWeight,t),_f.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Sf.getComponent(s);if(o!==0){const a=Mf.getComponent(s);bf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(AM.copy(_f).applyMatrix4(bf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class lm extends he{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wo extends Xe{constructor(t=null,e=1,i=1,n,s,o,a,l,c=ze,h=ze,u,d){super(null,o,a,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ef=new Dt,CM=new Dt;class Vu{constructor(t=[],e=[]){this.uuid=Fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Dt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:CM;Ef.multiplyMatrices(a,e[s]),Ef.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Vu(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Wo(e,t,t,Ti,tn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new lm),this.bones.push(o),this.boneInverses.push(new Dt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const o=e[n];t.bones.push(o.uuid);const a=i[n];t.boneInverses.push(a.toArray())}return t}}class tu extends ci{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ar=new Dt,Tf=new Dt,Sa=[],Af=new pi,PM=new Dt,Kr=new Mt,Zr=new Gi;class gn extends Mt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,PM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),Af.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Af)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),Zr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(i),t.ray.intersectsSphere(Zr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ar),Tf.multiplyMatrices(i,ar),Kr.matrixWorld=Tf,Kr.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){const l=Sa[o];l.instanceId=s,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(n*this.count),n,this.count,Du,tn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class cm extends Ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const fl=new S,pl=new S,Rf=new Dt,Jr=new Rl,ba=new Gi,yc=new S,Cf=new S;class Gu extends he{constructor(t=new Ce,e=new cm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)fl.fromBufferAttribute(e,n-1),pl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=fl.distanceTo(pl);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(n),ba.radius+=s,t.ray.intersectsSphere(ba)===!1)return;Rf.copy(n).invert(),Jr.copy(t.ray).applyMatrix4(Rf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){const p=h.getX(x),y=h.getX(x+1),M=wa(this,t,Jr,l,p,y);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=wa(this,t,Jr,l,x,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){const p=wa(this,t,Jr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=wa(this,t,Jr,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wa(r,t,e,i,n,s){const o=r.geometry.attributes.position;if(fl.fromBufferAttribute(o,n),pl.fromBufferAttribute(o,s),e.distanceSqToSegment(fl,pl,yc,Cf)>i)return;yc.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(yc);if(!(l<t.near||l>t.far))return{distance:l,point:Cf.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}const Pf=new S,Lf=new S;class LM extends Gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Pf.fromBufferAttribute(e,n),Lf.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Pf.distanceTo(Lf);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class IM extends Gu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class hm extends Ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const If=new Dt,eu=new Rl,Ea=new Gi,Ta=new S;class DM extends he{constructor(t=new Ce,e=new hm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(n),Ea.radius+=s,t.ray.intersectsSphere(Ea)===!1)return;If.copy(n).invert(),eu.copy(t.ray).applyMatrix4(If);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){const g=c.getX(m);Ta.fromBufferAttribute(u,g),Df(Ta,g,l,n,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ta.fromBufferAttribute(u,m),Df(Ta,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Df(r,t,e,i,n,s,o){const a=eu.distanceSqToPoint(r);if(a<e){const l=new S;eu.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vi extends Xe{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),a=this.getPoint(s),l=e||(o.isVector2?new nt:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new S,n=[],s=[],o=[],a=new S,l=new Dt;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new S)}s[0]=new S,o[0]=new S;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ge(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Ge(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),o[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wu extends vn{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class NM extends Wu{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xu(){let r=0,t=0,e=0,i=0;function n(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+i*a}}}const Aa=new S,_c=new Xu,Mc=new Xu,Sc=new Xu;class Hn extends vn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new S){const i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Aa.subVectors(n[0],n[1]).add(n[0]),c=Aa);const u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Aa.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),_c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Mc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Sc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(_c.calc(l),Mc.calc(l),Sc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new S().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nf(r,t,e,i,n){const s=(i-t)*.5,o=(n-e)*.5,a=r*r,l=r*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*r+e}function UM(r,t){const e=1-r;return e*e*t}function kM(r,t){return 2*(1-r)*r*t}function OM(r,t){return r*r*t}function bo(r,t,e,i){return UM(r,t)+kM(r,e)+OM(r,i)}function FM(r,t){const e=1-r;return e*e*e*t}function zM(r,t){const e=1-r;return 3*e*e*r*t}function BM(r,t){return 3*(1-r)*r*r*t}function HM(r,t){return r*r*r*t}function wo(r,t,e,i,n){return FM(r,t)+zM(r,e)+BM(r,i)+HM(r,n)}class um extends vn{constructor(t=new nt,e=new nt,i=new nt,n=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new nt){const i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wo(t,n.x,s.x,o.x,a.x),wo(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class VM extends vn{constructor(t=new S,e=new S,i=new S,n=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new S){const i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wo(t,n.x,s.x,o.x,a.x),wo(t,n.y,s.y,o.y,a.y),wo(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dm extends vn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class GM extends vn{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fm extends vn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(bo(t,n.x,s.x,o.x),bo(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pm extends vn{constructor(t=new S,e=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new S){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(bo(t,n.x,s.x,o.x),bo(t,n.y,s.y,o.y),bo(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mm extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Nf(a,l.x,c.x,h.x,u.x),Nf(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new nt().fromArray(n))}return this}}var iu=Object.freeze({__proto__:null,ArcCurve:NM,CatmullRomCurve3:Hn,CubicBezierCurve:um,CubicBezierCurve3:VM,EllipseCurve:Wu,LineCurve:dm,LineCurve3:GM,QuadraticBezierCurve:fm,QuadraticBezierCurve3:pm,SplineCurve:mm});class WM extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new iu[n.type]().fromJSON(n))}return this}}class Uf extends WM{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new dm(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new fm(this.currentPoint.clone(),new nt(t,e),new nt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){const a=new um(this.currentPoint.clone(),new nt(t,e),new nt(i,n),new nt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new mm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,a,l),this}absellipse(t,e,i,n,s,o,a,l){const c=new Wu(t,e,i,n,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Il extends Ce{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ge(n,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],h=1/e,u=new S,d=new nt,f=new S,m=new S,x=new S;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){const M=i+y*h*n,_=Math.sin(M),R=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=A/(t.length-1),a.push(d.x,d.y);const C=l[3*A+0]*_,I=l[3*A+1],E=l[3*A+0]*R;c.push(C,I,E)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const _=M+y*t.length,R=_,A=_+t.length,C=_+t.length+1,I=_+1;s.push(R,A,I),s.push(C,I,A)}this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.points,t.segments,t.phiStart,t.phiLength)}}class Xo extends Ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new S,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ps extends Ce{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let m=0;const x=[],g=i/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function y(){const _=new S,R=new S;let A=0;const C=(e-t)/i;for(let I=0;I<=s;I++){const E=[],w=I/s,L=w*(e-t)+t;for(let O=0;O<=n;O++){const F=O/n,W=F*l+a,K=Math.sin(W),$=Math.cos(W);R.x=L*K,R.y=-w*i+g,R.z=L*$,u.push(R.x,R.y,R.z),_.set(K,C,$).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-w),E.push(m++)}x.push(E)}for(let I=0;I<n;I++)for(let E=0;E<s;E++){const w=x[E][I],L=x[E+1][I],O=x[E+1][I+1],F=x[E][I+1];(t>0||E!==0)&&(h.push(w,L,F),A+=3),(e>0||E!==s-1)&&(h.push(L,O,F),A+=3)}c.addGroup(p,A,0),p+=A}function M(_){const R=m,A=new nt,C=new S;let I=0;const E=_===!0?t:e,w=_===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;const L=m;for(let O=0;O<=n;O++){const W=O/n*l+a,K=Math.cos(W),$=Math.sin(W);C.x=E*$,C.y=g*w,C.z=E*K,u.push(C.x,C.y,C.z),d.push(0,w,0),A.x=K*.5+.5,A.y=$*.5*w+.5,f.push(A.x,A.y),m++}for(let O=0;O<n;O++){const F=R+O,W=L+O;_===!0?h.push(W,W+1,F):h.push(W+1,W,F),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $u extends Uf{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new Uf().fromJSON(n))}return this}}const XM={triangulate:function(r,t,e=2){const i=t&&t.length,n=i?t[0]*e:r.length;let s=gm(r,0,n,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(i&&(s=KM(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<n;m+=e)u=r[m],d=r[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Do(s,o,e,a,l,f,0),o}};function gm(r,t,e,i,n){let s,o;if(n===aS(r,t,e,i)>0)for(s=t;s<e;s+=i)o=kf(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=kf(s,r[s],r[s+1],o);return o&&Dl(o,o.next)&&(Uo(o),o=o.next),o}function Fs(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Dl(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(r,t,e,i,n,s,o){if(!r)return;!o&&s&&eS(r,i,n,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?qM(r,i,n,s):$M(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Uo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=jM(Fs(r),t,e),Do(r,t,e,i,n,s,2)):o===2&&YM(r,t,e,i,n,s):Do(Fs(r),t,e,i,n,s,1);break}}}function $M(r){const t=r.prev,e=r,i=r.next;if(Pe(t,e,i)>=0)return!1;const n=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=n>s?n>o?n:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&mr(n,a,s,l,o,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qM(r,t,e,i){const n=r.prev,s=r,o=r.next;if(Pe(n,s,o)>=0)return!1;const a=n.x,l=s.x,c=o.x,h=n.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=nu(f,m,t,e,i),y=nu(x,g,t,e,i);let M=r.prevZ,_=r.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==n&&M!==o&&mr(a,h,l,u,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==n&&_!==o&&mr(a,h,l,u,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==n&&M!==o&&mr(a,h,l,u,c,d,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==n&&_!==o&&mr(a,h,l,u,c,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jM(r,t,e){let i=r;do{const n=i.prev,s=i.next.next;!Dl(n,s)&&vm(n,i,i.next,s)&&No(n,s)&&No(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Uo(i),Uo(i.next),i=r=s),i=i.next}while(i!==r);return Fs(i)}function YM(r,t,e,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sS(o,a)){let l=xm(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Do(o,t,e,i,n,s,0),Do(l,t,e,i,n,s,0);return}a=a.next}o=o.next}while(o!==r)}function KM(r,t,e,i){const n=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:r.length,c=gm(r,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(nS(c));for(n.sort(ZM),s=0;s<n.length;s++)e=JM(n[s],e);return e}function ZM(r,t){return r.x-t.x}function JM(r,t){const e=QM(r,t);if(!e)return t;const i=xm(e,r);return Fs(i,i.next),Fs(e,e.next)}function QM(r,t){let e=t,i=-1/0,n;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===s))return n}e=e.next}while(e!==t);if(!n)return null;const a=n,l=n.x,c=n.y;let h=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&mr(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),No(e,r)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&tS(n,e)))&&(n=e,h=u)),e=e.next;while(e!==a);return n}function tS(r,t){return Pe(r.prev,r,t.prev)<0&&Pe(t.next,r,r.next)<0}function eS(r,t,e,i){let n=r;do n.z===0&&(n.z=nu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,iS(n)}function iS(r){let t,e,i,n,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(o>1);return r}function nu(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function nS(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function mr(r,t,e,i,n,s,o,a){return(n-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(n-o)*(i-a)}function sS(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!rS(r,t)&&(No(r,t)&&No(t,r)&&oS(r,t)&&(Pe(r.prev,r,t.prev)||Pe(r,t.prev,t))||Dl(r,t)&&Pe(r.prev,r,r.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Dl(r,t){return r.x===t.x&&r.y===t.y}function vm(r,t,e,i){const n=Ca(Pe(r,t,e)),s=Ca(Pe(r,t,i)),o=Ca(Pe(e,i,r)),a=Ca(Pe(e,i,t));return!!(n!==s&&o!==a||n===0&&Ra(r,e,t)||s===0&&Ra(r,i,t)||o===0&&Ra(e,r,i)||a===0&&Ra(e,t,i))}function Ra(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ca(r){return r>0?1:r<0?-1:0}function rS(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&vm(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function No(r,t){return Pe(r.prev,r,r.next)<0?Pe(r,t,r.next)>=0&&Pe(r,r.prev,t)>=0:Pe(r,t,r.prev)<0||Pe(r,r.next,t)<0}function oS(r,t){let e=r,i=!1;const n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function xm(r,t){const e=new su(r.i,r.x,r.y),i=new su(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function kf(r,t,e,i){const n=new su(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Uo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function su(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function aS(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}class Eo{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return Eo.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];Of(t),Ff(i,t);let o=t.length;e.forEach(Of);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Ff(i,e[l]);const a=XM.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Of(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Ff(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Vn extends Ce{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,f=new S,m=new nt;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){const p=s+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){const g=x*(i+1);for(let p=0;p<i;p++){const y=p+g,M=y,_=y+i+1,R=y+i+2,A=y+1;a.push(M,_,A),a.push(_,R,A)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Nl extends Ce{constructor(t=new $u([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],n=[],s=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wt(n,3)),this.setAttribute("normal",new Wt(s,3)),this.setAttribute("uv",new Wt(o,2));function c(h){const u=n.length/3,d=h.extractPoints(e);let f=d.shape;const m=d.holes;Eo.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const y=m[g];Eo.isClockWise(y)===!0&&(m[g]=y.reverse())}const x=Eo.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){const y=f[g];n.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){const y=x[g],M=y[0]+u,_=y[1]+u,R=y[2]+u;i.push(M,_,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return lS(e,t)}static fromJSON(t,e){const i=[];for(let n=0,s=t.shapes.length;n<s;n++){const o=e[t.shapes[n]];i.push(o)}return new Nl(i,t.curveSegments)}}function lS(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,i=r.length;e<i;e++){const n=r[e];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t}class Bs extends Ce{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new S,d=new S,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const y=[],M=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const A=R/e;u.x=-t*Math.cos(n+A*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(n+A*s)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-M),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const M=h[p][y+1],_=h[p][y],R=h[p+1][y],A=h[p+1][y+1];(p!==0||o>0)&&f.push(M,_,A),(p!==i-1||l<Math.PI)&&f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rr extends Ce{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],l=[],c=[],h=new S,u=new S,d=new S;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const x=m/n*s,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const x=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,y=(n+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $o extends Ce{constructor(t=new pm(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new S,l=new S,c=new nt;let h=new S;const u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function x(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),y(),p()}function g(M){h=t.getPointAt(M/e,h);const _=o.normals[M],R=o.binormals[M];for(let A=0;A<=n;A++){const C=A/n*Math.PI*2,I=Math.sin(C),E=-Math.cos(C);l.x=E*_.x+I*R.x,l.y=E*_.y+I*R.y,l.z=E*_.z+I*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=n;_++){const R=(n+1)*(M-1)+(_-1),A=(n+1)*M+(_-1),C=(n+1)*M+_,I=(n+1)*(M-1)+_;m.push(R,A,I),m.push(A,C,I)}}function y(){for(let M=0;M<=e;M++)for(let _=0;_<=n;_++)c.x=M/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $o(new iu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class cS extends Ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,n=new S,s=new S;if(t.index!==null){const o=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],d=u.start,f=u.count;for(let m=d,x=d+f;m<x;m+=3)for(let g=0;g<3;g++){const p=a.getX(m+g),y=a.getX(m+(g+1)%3);n.fromBufferAttribute(o,p),s.fromBufferAttribute(o,y),zf(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}}else{const o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const h=3*a+c,u=3*a+(c+1)%3;n.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),zf(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Wt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function zf(r,t,e){const i=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(i)===!0||e.has(n)===!0?!1:(e.add(i),e.add(n),!0)}class hS extends Ze{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class _e extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pi extends _e{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class uS extends Ai{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class dS extends Ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Pa(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function fS(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function pS(r){function t(n,s){return r[n]-r[s]}const e=r.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function Bf(r,t,e){const i=r.length,n=new r.constructor(i);for(let s=0,o=0;o!==i;++s){const a=e[s]*t;for(let l=0;l!==t;++l)n[o++]=r[a+l]}return n}function ym(r,t,e,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[n++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[n++];while(s!==void 0);else do o=s[i],o!==void 0&&(t.push(s.time),e.push(o)),s=r[n++];while(s!==void 0)}class qo{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){const a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class mS extends qo{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(t,e,i){const n=this.parameterPositions;let s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case _d:s=t,a=2*e-i;break;case Md:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _d:o=t,l=2*i-e;break;case Md:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}const c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let R=0;R!==a;++R)s[R]=p*o[h+R]+y*o[c+R]+M*o[l+R]+_*o[u+R];return s}}class gS extends qo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}}class vS extends qo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class xn{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};const n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gS(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mS(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){const i=this.times,n=i.length;let s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&fS(n))for(let a=0,l=n.length;a!==l;++a){const c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Vl,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{const u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){const x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Lo;class Nr extends xn{constructor(t,e,i){super(t,e,i)}}Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Po;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class _m extends xn{}_m.prototype.ValueTypeName="color";class Cr extends xn{}Cr.prototype.ValueTypeName="number";class xS extends qo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Bi.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Pr extends xn{InterpolantFactoryMethodLinear(t){return new xS(this.times,this.values,this.getValueSize(),t)}}Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ur extends xn{constructor(t,e,i){super(t,e,i)}}Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Po;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends xn{}Lr.prototype.ValueTypeName="vector";class yS{constructor(t="",e=-1,i=[],n=zg){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=Fi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,n=1/(t.fps||1);for(let o=0,a=i.length;o!==a;++o)e.push(MS(i[o]).scale(n));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=i.length;s!==o;++s)e.push(xn.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(t,e,i,n){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=pS(l);l=Bf(l,1,h),c=Bf(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Cr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/i))}return new this(t,-1,o)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=n[u];d||(n[u]=d=[]),d.push(c)}}const o=[];for(const a in n)o.push(this.CreateFromMorphTargetSequence(a,n[a],e,i));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,d,f,m,x){if(f.length!==0){const g=[],p=[];ym(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},n=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(const x in f){const g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){const M=d[m];g.push(M.time),p.push(M.morphTarget===x?1:0)}n.push(new Cr(".morphTargetInfluence["+x+"]",g,p))}l=f.length*o}else{const f=".bones["+e[u].name+"]";i(Lr,f+".position",d,"pos",n),i(Pr,f+".quaternion",d,"rot",n),i(Lr,f+".scale",d,"scl",n)}}return n.length===0?null:new this(s,l,n,a)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,n=t.length;i!==n;++i){const s=this.tracks[i];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _S(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cr;case"vector":case"vector2":case"vector3":case"vector4":return Lr;case"color":return _m;case"quaternion":return Pr;case"bool":case"boolean":return Nr;case"string":return Ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function MS(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=_S(r.type);if(r.times===void 0){const e=[],i=[];ym(r.keys,e,i,"value"),r.times=e,r.values=i}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const ls={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class SS{constructor(t,e,i){const n=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const bS=new SS;class kr{constructor(t){this.manager=t!==void 0?t:bS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}kr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Tn={};class wS extends Error{constructor(t,e){super(t),this.response=e}}class Mm extends kr{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=ls.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Tn[t]!==void 0){Tn[t].push({onLoad:e,onProgress:i,onError:n});return}Tn[t]=[],Tn[t].push({onLoad:e,onProgress:i,onError:n});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Tn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){y();function y(){u.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let A=0,C=h.length;A<C;A++){const I=h[A];I.onProgress&&I.onProgress(R)}p.enqueue(_),y()}},M=>{p.error(M)})}}});return new Response(g)}else throw new wS(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ls.add(t,c);const h=Tn[t];delete Tn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Tn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Tn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class ES extends kr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ls.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Io("img");function l(){h(),ls.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),n&&n(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Sm extends kr{constructor(t){super(t)}load(t,e,i,n){const s=new Xe,o=new ES(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class Ul extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class TS extends Ul{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bc=new Dt,Hf=new S,Vf=new S;class qu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fu,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class AS extends qu{constructor(){super(new fi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Tr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class RS extends Ul{constructor(t,e,i=0,n=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new AS}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gf=new Dt,Qr=new S,wc=new S;class CS extends qu{constructor(){super(new fi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Qr),wc.copy(i.position),wc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(wc),i.updateMatrixWorld(),n.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Gf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf)}}class bm extends Ul{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new CS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class PS extends qu{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wm extends Ul{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new PS}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class To{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,n=t.length;i<n;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class LS extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class IS extends kr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ls.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){n&&n(c),ls.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});ls.add(t,l),s.manager.itemStart(t)}}class Em{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wf(){return performance.now()}const ju="\\[\\]\\.:\\/",DS=new RegExp("["+ju+"]","g"),Yu="[^"+ju+"]",NS="[^"+ju.replace("\\.","")+"]",US=/((?:WC+[\/:])*)/.source.replace("WC",Yu),kS=/(WCOD+)?/.source.replace("WCOD",NS),OS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),FS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),zS=new RegExp("^"+US+kS+OS+FS+"$"),BS=["material","materials","bones","map"];class HS{constructor(t,e,i){const n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class xe{constructor(t,e,i){this.path=e,this.parsedPath=i||xe.parseTrackName(e),this.node=xe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new xe.Composite(t,e,i):new xe(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(DS,"")}static parseTrackName(t){const e=zS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);BS.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,n=e.propertyName;let s=e.propertyIndex;if(t||(t=xe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[n];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xe.Composite=HS;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ru extends Hu{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const Xf=new S,La=new S;class VS{constructor(t=new S,e=new S){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Xf.subVectors(t,this.start),La.subVectors(this.end,this.start);const i=La.dot(La);let s=La.dot(Xf)/i;return e&&(s=Ge(s,0,1)),s}closestPointToPoint(t,e,i){const n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Au);const GS=140;class WS{constructor(t){v(this,"ctx",null);v(this,"dry",null);v(this,"wet",null);v(this,"noiseBuf",null);v(this,"ear",{x:0,y:1.7,z:0,rx:1,ry:0,rz:0,fx:0,fy:0,fz:-1});v(this,"muted",!1);if(t){this.setup(t);return}const e=()=>this.ensure();window.addEventListener("pointerdown",e,{once:!0}),window.addEventListener("keydown",e,{once:!0})}ensure(){try{this.ctx||this.setup(new AudioContext({latencyHint:"interactive"}));const t=this.ctx;return t instanceof AudioContext&&t.state==="suspended"&&t.resume(),this.ctx}catch{return null}}setup(t){this.ctx=t;const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=10,e.ratio.value=4,e.attack.value=.002,e.release.value=.12;const i=t.createGain();i.gain.value=.9,e.connect(i).connect(t.destination),this.dry=t.createGain(),this.dry.connect(e);const n=t.createConvolver();n.buffer=XS(t);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=280,this.wet=t.createGain(),this.wet.gain.value=1,this.wet.connect(s).connect(n).connect(e);const o=Math.floor(t.sampleRate*2);this.noiseBuf=t.createBuffer(1,o,t.sampleRate);const a=this.noiseBuf.getChannelData(0);for(let l=0;l<o;l++)a[l]=Math.random()*2-1}listen(t){const e=t.matrixWorld.elements,i=this.ear;i.x=e[12],i.y=e[13],i.z=e[14],i.rx=e[0],i.ry=e[1],i.rz=e[2],i.fx=-e[8],i.fy=-e[9],i.fz=-e[10]}hit(t=.7,e,i="drive"){const n=this.voice(e,.12);if(!n)return;const{ctx:s,out:o,t:a}=n,l=Math.max(.05,Math.min(1,t)),c=()=>1+(Math.random()-.5)*.12,h=i==="serve"?1.25:i==="flat"?1.12:i==="drop"?.55:i==="lob"?.8:1,u=i==="slice"?1:i==="drive"||i==="lob"?.45:i==="serve"?.35:.15,d=(.45+.55*l)*h*(.92+Math.random()*.16);this.burst(s,o,a,.004+.002*Math.random(),"highpass",2800*c(),.7,(.35+.55*l)*d),this.burst(s,o,a,.022+.01*l,"bandpass",(1050+350*l)*c(),2.2,2.4*d,2.6),this.burst(s,o,a,.014,"bandpass",(2100+500*l)*c(),1.3,1*d,2.6),this.ping(s,o,a,560*c(),520*c(),.03,.13*d,"sine"),this.ping(s,o,a,(190+40*l)*c(),120,.03+.02*l,(.04+.16*l*l)*h,"sine"),u>.2&&this.burst(s,o,a+.002,.04+.03*u,"bandpass",3200*c(),.9,.22*u*d,1.8)}bounce(t=.5,e,i="hard"){const n=this.voice(e,.1);if(!n)return;const{ctx:s,out:o,t:a}=n,l=Math.max(.08,Math.min(1,t)),c=()=>1+(Math.random()-.5)*.14,h=(.3+.7*l)*(.9+Math.random()*.2);i==="grass"?(this.burst(s,o,a,.025,"lowpass",900*c(),.9,1*h,2.4),this.burst(s,o,a,.02,"bandpass",600*c(),1.4,.6*h,2.4),this.ping(s,o,a,150*c(),100,.035,.1*h,"sine")):i==="clay"||i==="greenClay"?(this.burst(s,o,a,.004,"highpass",2200*c(),.7,.18*h),this.burst(s,o,a,.03,"bandpass",800*c(),1.6,1.4*h,2.6),this.ping(s,o,a,140*c(),95,.035,.09*h,"sine"),this.burst(s,o,a+.003,.03+.04*l,"bandpass",3e3*c(),.8,.12*h*l,2)):(this.burst(s,o,a,.004,"highpass",3e3*c(),.7,.45*h),this.burst(s,o,a,.024,"bandpass",1300*c(),2.2,1.6*h,2.6),this.ping(s,o,a,640*c(),580,.025,.08*h,"sine"),this.ping(s,o,a,150*c(),100,.03,.08*h,"sine"))}net(t){const e=this.voice(t,.1);if(!e)return;const{ctx:i,out:n,t:s}=e;this.burst(i,n,s,.08,"lowpass",700,.8,.9,2),this.burst(i,n,s+.01,.15,"bandpass",1800,.9,.25,1.8),this.ping(i,n,s,120,85,.06,.12,"sine")}cord(t){const e=this.voice(t,.1);if(!e)return;const{ctx:i,out:n,t:s}=e;this.burst(i,n,s,.012,"bandpass",1500,1.4,.7,2),this.ping(i,n,s,235,225,.16,.12,"triangle"),this.burst(i,n,s+.005,.1,"bandpass",2600,1,.1,1.4)}launch(t){const e=this.voice(t,.1);if(!e)return;const{ctx:i,out:n,t:s}=e;this.burst(i,n,s,.08,"lowpass",420,.8,.9,1.8),this.ping(i,n,s,95,60,.1,.4,"sine"),this.burst(i,n,s+.01,.12,"bandpass",1500,.6,.12,1.5)}ding(){const t=this.voice(void 0,.04);if(!t)return;const{ctx:e,out:i,t:n}=t;this.ping(e,i,n,880,880,.12,.2,"sine"),this.ping(e,i,n+.09,1320,1320,.18,.18,"sine")}voice(t,e){const i=this.muted?null:this.ensure();if(!i||!this.dry||!this.wet)return null;const n=i.currentTime+.002,s=i.createGain();if(!t){s.connect(this.dry);const M=i.createGain();return M.gain.value=e,s.connect(M).connect(this.wet),{ctx:i,out:s,t:n}}const o=this.ear,a=t.x-o.x,l=t.y-o.y,c=t.z-o.z,h=Math.hypot(a,l,c);if(h>GS)return null;const u=5,d=u/(u+1.1*Math.max(0,h-u)),f=h>.01?(a*o.fx+l*o.fy+c*o.fz)/h:1,m=i.createBiquadFilter();m.type="lowpass",m.frequency.value=Math.max(2200,18e3/(1+h/14)*(f<0?.6:1)),m.Q.value=.5;const x=h>.01?(a*o.rx+l*o.ry+c*o.rz)/h:0,g=i.createStereoPanner();g.pan.value=Math.max(-.7,Math.min(.7,x*.8));const p=i.createGain();p.gain.value=d,s.connect(m).connect(g).connect(p).connect(this.dry);const y=i.createGain();return y.gain.value=(e+.3*Math.min(1,h/32))*Math.sqrt(d),g.connect(y).connect(this.wet),{ctx:i,out:s,t:n}}burst(t,e,i,n,s,o,a,l,c=3){if(!this.noiseBuf)return;const h=t.createBufferSource();h.buffer=this.noiseBuf;const u=t.createBiquadFilter();u.type=s,u.frequency.value=o,u.Q.value=a;const d=t.createGain();d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(l,i+7e-4),d.gain.setTargetAtTime(0,i+7e-4,n/c),h.connect(u).connect(d).connect(e);const f=Math.min(1.5,n*Math.max(2.5,7/c));h.start(i,Math.random()*(this.noiseBuf.duration-f),f)}ping(t,e,i,n,s,o,a,l){const c=t.createOscillator();c.type=l,c.frequency.setValueAtTime(n,i),s!==n&&c.frequency.exponentialRampToValueAtTime(s,i+o);const h=t.createGain();h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(a,i+.001),h.gain.setTargetAtTime(0,i+.001,o/4),c.connect(h).connect(e),c.start(i),c.stop(i+o*2.5)}}function XS(r){const t=r.sampleRate,e=Math.floor(t*.9),i=r.createBuffer(2,e,t);for(let n=0;n<2;n++){const s=i.getChannelData(n);let o=0;for(let l=0;l<e;l++){const c=l/t,h=Math.exp(-c/.16)*(c<.012?c/.012:1),u=.25+.6*Math.exp(-c/.25);o+=u*(Math.random()*2-1-o),s[l]=o*h*.32}(n===0?[.019,.034,.057,.083,.121]:[.023,.041,.052,.094,.137]).forEach((l,c)=>{const h=Math.floor(l*t),u=.55*Math.pow(.68,c);for(let d=0;d<24&&h+d<e;d++)s[h+d]+=u*(Math.random()*2-1)*Math.exp(-d/6)})}return i}const Ec={0:{up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],hit:["KeyJ"],slice:["KeyK"],lob:["KeyL"],serve:["Space"],interact:["KeyE"],view:["KeyV"],sprint:["ShiftLeft"],back:["Escape"]},1:{up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],hit:["Numpad1","Comma"],slice:["Numpad2","Period"],lob:["Numpad3","Slash"],serve:["Numpad0","Enter"],interact:["NumpadEnter"],view:[],sprint:["ShiftRight"],back:["Escape"]}},$S={hit:0,slice:1,lob:2,interact:3,sprint:4,serve:5,view:8,back:9},qS=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class jS{constructor(){v(this,"keys",new Set);v(this,"pressedThisFrame",new Set);v(this,"releasedThisFrame",new Set);v(this,"padNow",{0:new Set,1:new Set});v(this,"padPrev",{0:new Set,1:new Set});v(this,"padAxes",{0:{x:0,y:0},1:{x:0,y:0}});window.addEventListener("keydown",t=>{YS(t)||(qS.has(t.code)&&t.preventDefault(),this.keys.has(t.code)||this.pressedThisFrame.add(t.code),this.keys.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),this.releasedThisFrame.add(t.code)}),window.addEventListener("blur",()=>this.keys.clear())}poll(){var e,i;const t=((e=navigator.getGamepads)==null?void 0:e.call(navigator))??[];for(const n of[0,1]){this.padPrev[n]=this.padNow[n],this.padNow[n]=new Set;const s=t[n];if(!s){this.padAxes[n]={x:0,y:0};continue}const o=a=>Math.abs(a)<.2?0:a;this.padAxes[n]={x:o(s.axes[0]??0),y:-o(s.axes[1]??0)};for(const[a,l]of Object.entries($S))(i=s.buttons[l])!=null&&i.pressed&&this.padNow[n].add(a)}}endFrame(){this.pressedThisFrame.clear(),this.releasedThisFrame.clear()}down(t,e){return Ec[t][e].some(i=>this.keys.has(i))||this.padNow[t].has(e)}pressed(t,e){return Ec[t][e].some(i=>this.pressedThisFrame.has(i))||this.padNow[t].has(e)&&!this.padPrev[t].has(e)}released(t,e){return Ec[t][e].some(i=>this.releasedThisFrame.has(i))||!this.padNow[t].has(e)&&this.padPrev[t].has(e)}sprint(t){return this.down(t,"sprint")}axis(t){let e=(this.down(t,"right")?1:0)-(this.down(t,"left")?1:0),i=(this.down(t,"up")?1:0)-(this.down(t,"down")?1:0);e===0&&i===0&&(e=this.padAxes[t].x,i=this.padAxes[t].y);const n=Math.hypot(e,i);return n>1?{x:e/n,y:i/n}:{x:e,y:i}}}function YS(r){const t=r.target;return!!t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT")}class KS{constructor(){v(this,"handlers",new Map)}on(t,e){let i=this.handlers.get(t);return i||(i=new Set,this.handlers.set(t,i)),i.add(e),()=>i.delete(e)}emit(t,e){var i;(i=this.handlers.get(t))==null||i.forEach(n=>n(e))}}const Re=new KS,Tm="tennis-club:";function Be(r,t){try{const e=localStorage.getItem(Tm+r);return e?JSON.parse(e):t}catch{return t}}function We(r,t){try{return localStorage.setItem(Tm+r,JSON.stringify(t)),!0}catch{return!1}}const dt={length:23.77,halfLength:11.885,doublesWidth:10.97,halfDoubles:5.485,singlesWidth:8.23,halfSingles:4.115,serviceLine:6.4,netCenterHeight:.914,netPostHeight:1.07,netPostOutside:.914,lineWidth:.05,baselineWidth:.1,runoffBack:6.4,runoffSide:3.66},ee={halfX:dt.halfDoubles+dt.runoffSide,halfZ:dt.halfLength+dt.runoffBack},Oe=.0335,ai={matchCourt:new S(-12,0,-26),trainingCourt:new S(12,0,-26),plaza:new S(0,0,8),workshop:new S(-25,0,10),cafe:new S(25,0,10),entrance:new S(0,0,30),bounds:{minX:-44,maxX:44,minZ:-50,maxZ:34}},ns=1024,fr=512,$f=.27;let Ao=null,ou=null,Ia=null;function ZS(){const r=1-$f,t=$f,e=2*Math.sqrt(r*t),i=[],n=4e3;for(let s=0;s<n;s++){const o=s/n*Math.PI*2,a=r*Math.cos(o)+t*Math.cos(3*o),l=r*Math.sin(o)-t*Math.sin(3*o),c=e*Math.sin(2*o),h=Math.acos(Math.max(-1,Math.min(1,c))),u=(Math.atan2(l,-a)+Math.PI*2)%(Math.PI*2);i.push({u:u/(Math.PI*2)*ns,v:h/Math.PI*fr,s:Math.max(.2,Math.sin(h))})}return i}function JS(){const r=document.createElement("canvas");r.width=ns,r.height=fr;const t=document.createElement("canvas");t.width=ns,t.height=fr;const e=r.getContext("2d"),i=t.getContext("2d"),n=e.createImageData(ns,fr),s=i.createImageData(ns,fr);for(let l=0;l<ns*fr;l++){const c=Math.random(),h=Math.random()<.08?.82+Math.random()*.1:.94+c*.06;n.data[l*4]=Math.round(206*h),n.data[l*4+1]=Math.round(226*h),n.data[l*4+2]=Math.round(58*h),n.data[l*4+3]=255;const u=Math.round(150+c*80);s.data[l*4]=s.data[l*4+1]=s.data[l*4+2]=u,s.data[l*4+3]=255}e.putImageData(n,0,0),i.putImageData(s,0,0);const o=ZS(),a=7;for(const l of o)for(const c of[-ns,0,ns])e.fillStyle="#f3f3ea",e.beginPath(),e.ellipse(l.u+c,l.v,a/l.s,a,0,0,Math.PI*2),e.fill(),i.fillStyle="#3a3a3a",i.beginPath(),i.ellipse(l.u+c,l.v,a*1.25/l.s,a*1.25,0,0,Math.PI*2),i.fill();Ao=new Vi(r),Ao.colorSpace=Me,Ao.anisotropy=8,ou=new Vi(t),ou.anisotropy=8}function Or(){return Ia||(Ao||JS(),Ia=new Pi({map:Ao,bumpMap:ou,bumpScale:1.2,roughness:.92,metalness:0,sheen:1,sheenRoughness:.55,sheenColor:new pt(15925176)}),Ia)}function Fr(r){return new Bs(r,32,20)}const zi={hard:{id:"hard",kind:"hard",name:"蓝色硬地",feel:"球速中等，弹跳规矩",courtColor:3171232,runoffColor:4355948,restitution:.75,speedRetain:.9,grip:.32},hardGreen:{id:"hardGreen",kind:"hard",name:"绿色硬地",feel:"和蓝色硬地一样，换个配色",courtColor:4161365,runoffColor:2906692,restitution:.75,speedRetain:.9,grip:.32},clay:{id:"clay",kind:"clay",name:"红土",feel:"球慢、弹得高，上旋最吃香，落地会留下球印",courtColor:13132860,runoffColor:11819066,restitution:.78,speedRetain:.84,grip:.42},greenClay:{id:"greenClay",kind:"clay",name:"绿土",feel:"比红土稍快一点，也会留下球印",courtColor:7046246,runoffColor:6256220,restitution:.77,speedRetain:.86,grip:.4},grass:{id:"grass",kind:"grass",name:"草地",feel:"球快、弹得低，切削球会贴地滑",courtColor:7443275,runoffColor:6588226,restitution:.66,speedRetain:.95,grip:.24}},Am=Object.keys(zi);function ml(r,t="hard"){return typeof r=="string"&&r in zi?r:t}const dn=r=>"#"+r.toString(16).padStart(6,"0"),to=new S;function Di(r,t,e,i,n,s){const o=2*Math.PI*n/4,a=Math.max(s-2*n,0),l=Math.PI/4;to.copy(t),to[i]=0,to.normalize();const c=.5*o/(o+a),h=1-to.angleTo(r)/l;return Math.sign(to[e])===1?h*c:a/(o+a)+c+c*(1-h)}class au extends Ci{constructor(t=1,e=1,i=1,n=2,s=.1){if(n=n*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,n,n,n),n===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new S,l=new S,c=new S(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new S,x=.5/n;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Di(m,l,"z","y",s,i),d[p+1]=1-Di(m,l,"y","z",s,e);break;case 1:m.set(-1,0,0),d[p+0]=1-Di(m,l,"z","y",s,i),d[p+1]=1-Di(m,l,"y","z",s,e);break;case 2:m.set(0,1,0),d[p+0]=1-Di(m,l,"x","z",s,t),d[p+1]=Di(m,l,"z","x",s,i);break;case 3:m.set(0,-1,0),d[p+0]=1-Di(m,l,"x","z",s,t),d[p+1]=1-Di(m,l,"z","x",s,i);break;case 4:m.set(0,0,1),d[p+0]=1-Di(m,l,"x","y",s,t),d[p+1]=1-Di(m,l,"y","x",s,e);break;case 5:m.set(0,0,-1),d[p+0]=Di(m,l,"x","y",s,t),d[p+1]=1-Di(m,l,"y","x",s,e);break}}}function yr(r,t=!1){const e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Ce;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=qf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const m=qf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function qf(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new ci(o,e,i);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}function jf(r,t){if(t===Bg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Kh||t===V0){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const i=e.count-2,n=[];if(t===Kh)for(let o=1;o<=i;o++)n.push(e.getX(0)),n.push(e.getX(o)),n.push(e.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(n.push(e.getX(o)),n.push(e.getX(o+1)),n.push(e.getX(o+2))):(n.push(e.getX(o+2)),n.push(e.getX(o+1)),n.push(e.getX(o)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}const QS={cafeAccent:14246986},Yf=new Map;function Fe(r,t={}){const e=t.roughness??.8,i=t.metalness??0,n=`${r}-${t.opacity??1}-${t.emissive??0}-${e}-${i}`;let s=Yf.get(n);return s||(s=new _e({color:new pt(r),roughness:e,metalness:i,transparent:t.opacity!==void 0&&t.opacity<1,opacity:t.opacity??1,emissive:new pt(t.emissive??0)}),Yf.set(n,s)),s}function kl(r,t={}){const e=t.width??512,i=t.height??128,n=document.createElement("canvas");n.width=e,n.height=i;const s=n.getContext("2d");s.fillStyle=t.bg??"#2f3b45",s.fillRect(0,0,e,i),s.fillStyle=t.fg??"#ffffff",s.textAlign="center",s.textBaseline="middle";const o=t.font??Math.floor(i/(r.length+.6));s.font=`600 ${o}px "PingFang SC", "Microsoft YaHei", sans-serif`,r.forEach((l,c)=>{s.fillText(l,e/2,i/(r.length+1)*(c+1))});const a=new Vi(n);return a.colorSpace=Me,a}const Tc=new Map;function Rm(r,t){return Tc.has(r)||Tc.set(r,t()),Tc.get(r)}const Ku=r=>typeof r=="number"?Fe(r):r;function at(r,t,e,i,n=0,s=0,o=0,a,l=Math.min(.022,Math.min(r,t,e)*.16)){const c=Rm(`b:${r},${t},${e},${l}`,()=>l>0?new au(r,t,e,l>.03?2:1,l):new Ci(r,t,e)),h=new Mt(c,Ku(i));return h.position.set(n,s+t/2,o),h.castShadow=Math.max(r,t,e)>=.32,h.receiveShadow=!0,a==null||a.add(h),h}function Ht(r,t,e,i,n=0,s=0,o=0,a,l=20){const c=Rm(`c:${r},${t},${e},${l}`,()=>new ps(r,t,e,l)),h=new Mt(c,Ku(i));return h.position.set(n,s+e/2,o),h.castShadow=e>=.32||r>=.2,h.receiveShadow=!0,a==null||a.add(h),h}function _r(r,t,e,i,n,s,o){const a=new Mt(new Ci(r,.02,t),Ku(e));return a.position.set(i,n,s),a.receiveShadow=!0,o==null||o.add(a),a}function ol(r,t,e,i,n=.3){return{minX:Math.min(r,e)-n/2,maxX:Math.max(r,e)+n/2,minZ:Math.min(t,i)-n/2,maxZ:Math.max(t,i)+n/2}}function Gt(r,t,e,i,n){const s=new S(...e).sub(new S(...t)),o=Ht(i,i,s.length(),n,0,0,0,r,16);return o.position.set(...t).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(new S(0,1,0),s.normalize()),o.castShadow=i>=.024,o}function ii(r,t,e){r.geometry=r.geometry.clone();const i=r.geometry.attributes.uv;for(let n=0;n<i.count;n++)i.setXY(n,i.getX(n)*t,i.getY(n)*e);return r}function nn(r,t=[]){const e=new Map;r.updateWorldMatrix(!0,!0);const i=r.matrixWorld.clone().invert();function n(s){if(!(t.includes(s)||!s.visible||s instanceof gn)){if(s instanceof Mt&&!Array.isArray(s.material)&&!s.material.transparent&&!s.name&&!s.children.length){const o=[s.material.id,s.castShadow,s.receiveShadow].join("/");e.has(o)||e.set(o,[]),e.get(o).push(s)}s.children.forEach(n)}}n(r);for(const s of e.values()){if(s.length<2)continue;const o=new Map;for(const d of s)o.has(d.geometry)||o.set(d.geometry,[]),o.get(d.geometry).push(d);const a=[];for(const[d,f]of o){if(f.length<8){a.push(...f);continue}const m=f[0],x=new gn(d,m.material,f.length);f.forEach((g,p)=>{x.setMatrixAt(p,g.matrixWorld.clone().premultiply(i)),g.removeFromParent()}),x.castShadow=m.castShadow,x.receiveShadow=m.receiveShadow,r.add(x)}if(a.length<2)continue;const l=a.every(d=>d.geometry.index),c=a.map(d=>(!l&&d.geometry.index?d.geometry.toNonIndexed():d.geometry.clone()).applyMatrix4(d.matrixWorld.clone().premultiply(i))),h=yr(c);if(!h)continue;const u=new Mt(h,a[0].material);u.castShadow=a[0].castShadow,u.receiveShadow=a[0].receiveShadow;for(const d of a)d.removeFromParent();r.add(u)}}const De=Fe(12370884,{metalness:.8,roughness:.4}),Le=Fe(13027786,{metalness:.72,roughness:.34}),It=Fe(3160637,{metalness:.58,roughness:.43}),Dn=Fe(1195830,{metalness:.24,roughness:.35}),On=Fe(13018470,{metalness:.82,roughness:.32});function Gn(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Wn(r,t=r){const e=document.createElement("canvas");return e.width=r,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function Xn(r,t=!0){const e=new Vi(r.canvas);return t&&(e.colorSpace=Me),e.wrapS=e.wrapT=mi,e.anisotropy=4,e}function Cm(r,t,e){const i=Wn(t),n=i.createImageData(t,t),s=t-1;for(let o=0;o<t;o++){const a=(o-1&s)*t,l=(o+1&s)*t;for(let c=0;c<t;c++){const h=(r[o*t+(c-1&s)]-r[o*t+(c+1&s)])*e,u=(r[l+c]-r[a+c])*e,d=127/Math.sqrt(h*h+u*u+1),f=(o*t+c)*4;n.data[f]=128+h*d,n.data[f+1]=128+u*d,n.data[f+2]=128+d,n.data[f+3]=255}}return i.putImageData(n,0,0),Xn(i,!1)}const Kf=new Map;function tb(r,t,e){const i=r.canvas.width;r.fillStyle="#79766f",r.fillRect(0,0,i,i);const n=o=>{const a=Math.floor((o?116:181)+e()*26);return"rgb("+(a+5)+","+a+","+(a-12)+")"};if(!t){for(let o=0;o<16;o++)for(let a=-1;a<8;a++){const l=(a+o%2/2)*i/8;r.fillStyle=n(!1),r.fillRect(l+1,o*i/16+1,i/8-2,i/16-2)}return}r.save(),r.translate(i/2,i/2);const s=i/48;for(let o=1;o<=24;o++){const a=Math.round(o*Math.PI),l=Math.PI*2/a,c=o*s;for(let h=0;h<a;h++){const u=(h+o%2*.5)*l;r.beginPath(),r.arc(0,0,c-.5,u+.5/c,u+l-.5/c),r.arc(0,0,c-s+.5,u+l-.5/c,u+.5/c,!0),r.closePath(),r.fillStyle=n([5,15,23,24].includes(o)),r.fill()}}r.restore()}function eb(r,t,e){const i=r.canvas.width,n=t==="lawn",s=t==="bark";if(r.fillStyle=n?"#627943":s?"#695748":"#ac754c",r.fillRect(0,0,i,i),n){for(let o=0;o<4200;o++){const a=e()*i,l=e()*i;r.fillStyle=o%2?"#2b4b2350":"#b4ae6238",r.beginPath(),r.ellipse(a,l,6+e()*20,4+e()*13,e()*3,0,Math.PI*2),r.fill();const c=e()*8-4;for(let h=0;h<20;h++){const u=a+e()*23-12,d=l+e()*23-12;r.fillStyle=["#3d591f99","#b2b85f88","#47652bbb","#8d9e47aa"][h%4],r.beginPath(),r.moveTo(u,d),r.lineTo(u+1.8,d),r.lineTo(u+c+e()*4-2,d-3-e()*7),r.fill()}}return}r.save(),s&&(r.translate(i,0),r.rotate(Math.PI/2));for(let o=0;o<3100;o++){const a=e()*i,l=e()*i,c=e()*(s?130:410);r.strokeStyle=o%3?s?"#291f1860":"#69341040":"#ffdca338",r.lineWidth=e()*(s?5:1.6),r.beginPath(),r.moveTo(a,l),r.bezierCurveTo(a+c*.3,l+e()*11-5,a+c*.7,l+e()*10-5,a+c,l),r.stroke()}if(r.restore(),!s){r.fillStyle="#38200f99";for(let o=0;o<8;o++)r.fillRect(0,o*i/8,i,1),r.fillRect(o*179%i,o*i/8,1,i/8)}}function ke(r){const t=Kf.get(r);if(t)return t;const e=Gn(145),i=r==="plaza"||r==="lawn"?1024:r==="cloth"?128:512,n=Wn(i);if(r==="plaza"||r==="pavers")tb(n,r==="plaza",e);else if(r==="lawn"||r==="bark"||r==="oak")eb(n,r,e);else if(n.fillStyle={concrete:"#bfbeb8",granite:"#898682",stucco:"#e7dbbf",cloth:"#ffffff",siding:"#85949a"}[r],n.fillRect(0,0,i,i),r==="concrete"){for(let c=0;c<75;c++){const h=e()*i,u=e()*i,d=6+e()*66,f=n.createRadialGradient(h,u,0,h,u,d);f.addColorStop(0,c%2?"#69554218":"#ffffff22"),f.addColorStop(1,"#86786a00"),n.fillStyle=f,n.fillRect(h-d,u-d,d*2,d*2)}n.fillStyle="#66635e",n.fillRect(0,0,i,2),n.fillRect(0,0,2,i)}const s=n.getImageData(0,0,i,i),o=new Float32Array(i*i),a={lawn:35,bark:30,granite:55,stucco:19,pavers:19,plaza:22,oak:12,concrete:16,siding:5,cloth:14}[r];for(let c=0;c<i*i;c++){const h=c%i,u=Math.floor(c/i),f=(r==="siding"?12*Math.cos(h*Math.PI/16):r==="cloth"?(h%4<2?-1:1)*(u%4<2?9:-9)-12:0)+(e()-.5)*a;for(let m=0;m<3;m++)s.data[c*4+m]+=f;o[c]=s.data[c*4+1]/255}n.putImageData(s,0,0);const l=new _e({map:Xn(n),normalMap:Cm(o,i,r==="siding"?18:r==="lawn"?1.4:2),roughness:r==="siding"?.42:r==="oak"?.58:.9,metalness:r==="siding"?.62:0});return Kf.set(r,l),l}const Ac=new Map;function ms(r){if(!Ac.has(r)){const t=ke("cloth").clone();t.color.setHex(r),Ac.set(r,t)}return Ac.get(r)}const ib=14,nb=.037,sb=8,Zf=.9;function rb(r){const t=Wn(64,128),e=new pt(r.courtColor),i=e.clone().multiplyScalar(.5),n=e.clone().lerp(new pt(16773852),.3);t.save(),t.translate(32,64),t.scale(1,2);const s=t.createRadialGradient(0,0,0,0,0,30);s.addColorStop(0,`${dn(i.getHex())}f0`),s.addColorStop(.7,`${dn(i.getHex())}c8`),s.addColorStop(.84,`${dn(n.getHex())}60`),s.addColorStop(1,`${dn(n.getHex())}00`),t.fillStyle=s,t.beginPath(),t.arc(0,0,30,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle=`${dn(i.clone().multiplyScalar(.8).getHex())}60`,t.lineWidth=1;for(let o=-3;o<=3;o++)t.beginPath(),t.moveTo(32+o*5,30),t.lineTo(32+o*5+o%2,98),t.stroke();return Xn(t)}let Da=null;function ob(){if(Da)return Da;const r=Wn(64),t=r.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#ffffffcc"),t.addColorStop(.5,"#ffffff55"),t.addColorStop(1,"#ffffff00"),r.fillStyle=t,r.fillRect(0,0,64,64),Da=Xn(r),Da}class ab{constructor(t){v(this,"marks",[]);v(this,"markGeo",new vi(1,1));v(this,"markMats",new Map);v(this,"puffs",[]);this.parent=t}bounce(t,e,i,n,s,o){t.kind!=="hard"&&(t.kind==="clay"&&this.mark(t,e,i,n,s,o),this.puff(t,e,i,n,s,o))}clear(){for(const t of this.marks)t.removeFromParent();this.marks.length=0}update(t){for(const e of this.puffs){if(e.life<=0)continue;e.life-=t;const i=1-Math.max(0,e.life)/Zf,n=e.sprite;n.visible=e.life>0;const s=Math.exp(-t*4);e.vx*=s,e.vz*=s,e.vy=e.vy*s-.25*t,n.position.x+=e.vx*t,n.position.y=Math.max(.03,n.position.y+e.vy*t),n.position.z+=e.vz*t,n.scale.setScalar(e.size*(.4+1.4*Math.sqrt(i))),n.material.opacity=.8*(1-i)*(1-i)}}mark(t,e,i,n,s,o){let a=this.markMats.get(t.id);a||(a=new _e({map:rb(t),transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),this.markMats.set(t.id,a));const l=this.marks.length>=ib?this.marks.shift():new Mt(this.markGeo,a);l.material=a;const c=Math.min(.24,.085+o*.005);l.scale.set(.068,c,1),l.rotation.set(-Math.PI/2,0,Math.atan2(-n,-s)),l.position.set(e+n/(o||1)*c*.3,nb,i+s/(o||1)*c*.3),l.receiveShadow=!0,this.parent.add(l),this.marks.push(l)}puff(t,e,i,n,s,o){const a=t.kind==="clay",l=new pt(t.courtColor).lerp(new pt(a?16769216:14215344),a?.12:.2),c=Math.min(1,o/25)*(a?1:.45);if(c<.15)return;const h=Math.hypot(n,s)||1;for(let u=0;u<sb;u++){let d=this.puffs.find(x=>x.life<=0);if(!d){const x=new EM(new om({map:ob(),transparent:!0,depthWrite:!1,opacity:0,fog:!1}));x.renderOrder=2,this.parent.add(x),d={sprite:x,life:0,vx:0,vy:0,vz:0,size:0},this.puffs.push(d)}const f=Math.random()*Math.PI*2,m=.25+Math.random()*.45;d.vx=n/h*1.1*c+Math.cos(f)*m,d.vz=s/h*1.1*c+Math.sin(f)*m,d.vy=.25+Math.random()*.35,d.size=(.16+Math.random()*.14)*(.5+c),d.life=Zf*(.7+Math.random()*.3),d.sprite.material.color.copy(l),d.sprite.position.set(e,.05,i),d.sprite.visible=!0}}}const Ls=ee.halfX*2,Ro=ee.halfZ*2,Pn=new Map,Rc=new Map;function lb(r){const t=Gn(327),e=Wn(1024,2048),i=zi[r],n=i.kind,s=1024/Ls,o=r==="greenClay"?{dark:"#1e2c1c26",light:"#e6efd22c",print:"#1f2d1d40"}:{dark:"#702e1e24",light:"#ffd0a02e",print:"#682e1d42"};if(e.translate(512,1024),e.scale(s,s),e.fillStyle=dn(i.runoffColor),e.fillRect(-Ls/2,-Ro/2,Ls,Ro),e.fillStyle=dn(i.courtColor),e.fillRect(-5.485,-11.885,dt.doublesWidth,dt.length),n==="grass"){e.fillStyle="#26391825";for(let c=-20;c<Ro/2;c+=3.2)e.fillRect(-Ls/2,c,Ls,1.6)}else if(n==="clay")for(let c=0;c<24;c++){const h=c*1.6-19,u=t()*.55;for(let d=0;d<50;d++){const f=h+d*.032;e.strokeStyle=d%2?o.dark:o.light,e.lineWidth=.009+t()*.014,e.beginPath(),e.moveTo(-10,f),e.bezierCurveTo(-4,f+u,4,f-u,10,f+.12),e.stroke()}}for(const c of[-1,1]){e.save(),e.scale(1,c),e.translate(0,dt.halfLength);for(let h=0;h<380;h++){const u=(t()+t()-1)*6,d=(t()+t()+t()-1.5)*1.6+.8;if(n==="clay"){if(h%3)continue;e.save(),e.translate(u,d),e.rotate(t()*2-1),e.fillStyle=o.print;for(let y=0;y<9;y++)y!==3&&e.fillRect(-.048,y*.029,y<3?.07:.095,.016);e.restore();continue}const f=.09+t()*.65,m=e.createRadialGradient(u,d,0,u,d,f);m.addColorStop(0,n==="grass"?"#c4995855":"#edf3ef0e"),m.addColorStop(1,n==="grass"?"#ba965100":"#edf3ef00"),e.fillStyle=m,e.fillRect(u-f,d-f,2*f,2*f),e.save(),e.translate(u,d),e.rotate((t()-.5)*2.6);const x=.045+t()*.26,g=(t()-.5)*.09;e.strokeStyle=n==="grass"?"#835c2d4a":h%5?"#eff4fc35":"#19202140",e.lineCap="round";const p=h%4?1:3;for(let y=0;y<p;y++){const M=y*.014;e.lineWidth=.006+t()*.015,e.beginPath(),e.moveTo(t()*.02,M),e.quadraticCurveTo(x*.45,M+g,x-t()*.03,M),e.stroke()}e.restore()}e.restore()}const a=e.getImageData(0,0,1024,2048);for(let c=0;c<a.data.length;c+=4){const h=(t()-.5)*(n==="hard"?13:32);for(let u=0;u<3;u++)a.data[c+u]+=h}e.putImageData(a,0,0);const l=Xn(e);return l.wrapS=l.wrapT=Ln,l.anisotropy=8,l}function cb(r,t,e){const i=[r,t,e].join("/");if(!Pn.has(i)){Pn.has(r)||Pn.set(r,lb(r));const n=Pn.get(r).clone();n.repeat.set(t/Ls,e/Ro),n.offset.set((1-t/Ls)/2,(1-e/Ro)/2),Pn.set(i,n)}return Pn.get(i)}function hb(r,t,e){const i=zi[r].kind,n=["normal",i,t,e].join("/");if(!Pn.has(n)){if(!Rc.has(i)){const a=Gn(872),l=new Float32Array(512*512);for(let c=0;c<l.length;c++)l[c]=a()**(i==="hard"?2:1);Rc.set(i,Cm(l,512,i==="hard"?.32:.58))}const s=Rc.get(i).clone(),o=i==="hard"?1.1:1.9;s.repeat.set(t/o,e/o),s.offset.set(-s.repeat.x/2,-s.repeat.y/2),Pn.set(n,s)}return Pn.get(n)}const ss=dt.halfDoubles+dt.netPostOutside,eo=16185072;function gl(r){const t=Math.min(Math.abs(r)/ss,1);return dt.netCenterHeight+(dt.netPostHeight-dt.netCenterHeight)*t}class Jf{constructor(t,e,i){v(this,"group",new Kt);v(this,"origin");v(this,"surface");v(this,"courtMat",new _e({roughness:.92,metalness:0}));v(this,"runoffMat",new _e({roughness:.92,metalness:0}));v(this,"singlesSticks",new Kt);v(this,"fx",new ab(this.group));this.name=i,this.origin=t.clone(),this.group.position.copy(t),this.surface=zi[e],this.buildSurface();const n=new Kt;this.group.add(n),this.buildLines(n),this.buildNet(n),nn(n,[this.singlesSticks]),this.setSurface(e)}setSurface(t){this.surface.id!==t&&this.fx.clear(),this.surface=zi[t],this.applySurface(this.courtMat,dt.doublesWidth,dt.length),this.applySurface(this.runoffMat,ee.halfX*2,ee.halfZ*2)}bounce(t,e,i){this.fx.bounce(this.surface,t,e,i.x,i.z,i.length())}update(t){this.fx.update(t)}setSingles(t){this.singlesSticks.visible=t}toLocal(t,e=new S){return e.copy(t).sub(this.origin)}toWorld(t,e=new S){return e.copy(t).add(this.origin)}applySurface(t,e,i){t.roughness=this.surface.kind==="hard"?.65:.94,t.normalMap=hb(this.surface.id,e,i),t.map=cb(this.surface.id,e,i),t.needsUpdate=!0}buildSurface(){_r(ee.halfX*2,ee.halfZ*2,this.runoffMat,0,.01,0,this.group),_r(dt.doublesWidth,dt.length,this.courtMat,0,.022,0,this.group)}buildLines(t){const i=Fe(eo,{roughness:.4}),n=(u,d,f,m)=>_r(u,d,i,f,.034,m,t),{halfLength:s,halfDoubles:o,halfSingles:a,serviceLine:l,lineWidth:c,baselineWidth:h}=dt;n(dt.doublesWidth,h,0,s-h/2),n(dt.doublesWidth,h,0,-s+h/2);for(const u of[1,-1])n(c,dt.length,u*(o-c/2),0),n(c,dt.length,u*(a-c/2),0);n(dt.singlesWidth,c,0,l),n(dt.singlesWidth,c,0,-l),n(c,l*2,0,0),n(c,.1,0,s-h-.05),n(c,.1,0,-s+h+.05)}buildNet(t){for(const c of[1,-1]){const h=c*ss;Ht(.05,.05,dt.netPostHeight,Dn,h,0,0,t),Ht(.046,.058,.032,De,h,dt.netPostHeight,0,t),Ht(.09,.095,.042,It,h,.02,0,t);for(const u of[.14,.92])Ht(.053,.053,.024,Le,h,u,0,t)}const e=ss+.07;at(.1,.13,.09,It,e,.75,0,t),Gt(t,[e,.82,0],[e,.82,.085],.023,Le),Gt(t,[e,.82,.085],[e+.06,.7,.085],.012,De),Gt(t,[e+.06,.7,.08],[e+.06,.7,.18],.017,It);const i=new vi(ss*2,1,16,1),n=i.attributes.position;for(let c=0;c<n.count;c++)n.setY(c,n.getY(c)>0?gl(n.getX(c))-.03:.03);const s=new Mt(i,new _e({map:ub(),transparent:!0,depthWrite:!1,side:we}));s.renderOrder=1,t.add(s);const o=new Ci(ss*2,.065,.03,16,1,1),a=o.attributes.position;for(let c=0;c<a.count;c++)a.setY(c,a.getY(c)+gl(a.getX(c))-.0325);const l=ii(new Mt(o,ms(eo)),48,.4);l.receiveShadow=!0,l.castShadow=!0,t.add(l),at(ss*2,.03,.02,2236962,0,.02,0,t);for(const c of[1,-1])at(.04,dt.netPostHeight-.1,.02,eo,c*(ss-.07),.03,0,t);at(.05,dt.netCenterHeight,.035,ms(eo),0,0,0,t),at(.12,.02,.12,De,0,.03,0,t);for(const c of[1,-1])Ht(.018,.018,dt.netPostHeight,eo,c*(dt.halfSingles+dt.netPostOutside),0,0,this.singlesSticks,16);this.singlesSticks.visible=!1,t.add(this.singlesSticks)}}let Cc;function ub(){if(Cc)return Cc;const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d");t.strokeStyle="#151b19",t.lineWidth=4,t.strokeRect(0,0,64,64),t.fillStyle="#1a211f";for(const i of[0,64])for(const n of[0,64])t.beginPath(),t.arc(i,n,5,0,Math.PI*2),t.fill();const e=new Vi(r);return e.wrapS=e.wrapT=mi,e.repeat.set(ss*2/.038,1/.038),e.anisotropy=8,Cc=e,e}const ko=9.81,db=5e-4,fb=.05,Mi=1/240,lu=.012,pb=.6,Na=new S,Qf=new S,mb=dt.halfDoubles+dt.netPostOutside;function Ol(r){return{pos:r.pos.clone(),vel:r.vel.clone(),spin:r.spin.clone()}}function cu(r,t){const e=Oe+lu;return 1-(r-(gl(t)-lu))/e}function gb(r,t){const e=Math.abs(r.z);r.z*=1-.9*Math.pow(t,.7),r.y=r.y*(1-t)+e*.15*t,r.x*=1-.5*t}function zr(r,t,e,i,n=!0){const s=r.vel,o=s.length();Na.copy(s).multiplyScalar(-.0206*o),Qf.crossVectors(r.spin,s).multiplyScalar(db),Na.add(Qf),Na.y-=ko,s.addScaledVector(Na,t);const a=r.pos.z,l=r.pos.y;if(r.pos.addScaledVector(s,t),r.spin.multiplyScalar(1-fb*t),n&&a>0!=r.pos.z>0&&Math.abs(r.pos.x)<mb){const c=l+(r.pos.y-l)*a/(a-r.pos.z),h=cu(c,r.pos.x);h>=pb?(r.pos.z=a>0?Oe*2:-Oe*2,s.set(s.x*.3,s.y*.3,-s.z*.12),r.spin.multiplyScalar(.2),i==null||i.push({type:"net",x:r.pos.x,over:!1})):h>0&&(gb(s,h),r.pos.y=Math.max(r.pos.y,c),r.spin.multiplyScalar(.4),i==null||i.push({type:"net",x:r.pos.x,over:!0}))}if(r.pos.y<Oe&&s.y<0)if(r.pos.y=Oe,-s.y>.6){const h=s.length();vb(r,e),i==null||i.push({type:"bounce",x:r.pos.x,z:r.pos.z,speed:h})}else s.y=0,s.x*=1-1.2*t,s.z*=1-1.2*t}function vb(r,t){const e=r.vel,i=r.spin,n=Oe;e.y=-e.y*t.restitution;const s=e.x+i.z*n,o=e.z-i.x*n,a=-t.grip*s,l=-t.grip*o;e.x+=a,e.z+=l,i.x+=1.5/n*-l,i.z+=1.5/n*a,e.x*=t.speedRetain,e.z*=t.speedRetain}function xb(r,t,e=4){const i=Ol(r),n=[];let s=0,o=i.pos.y;for(;s<e;){zr(i,Mi,t,n),s+=Mi,o=Math.max(o,i.pos.y);const a=n[0];if((a==null?void 0:a.type)==="net")return{landing:null,time:s,hitNet:!0,apex:o};if((a==null?void 0:a.type)==="bounce")return{landing:new S(a.x,0,a.z),time:s,hitNet:!1,apex:o}}return{landing:null,time:s,hitNet:!1,apex:o}}function yb(r,t,e,i=new S){const n=Math.hypot(r,t)||1,s=e*2*Math.PI/60;return i.set(t/n*s,0,-r/n*s)}const Pm=r=>r*3.6,_b=r=>r*60/(2*Math.PI),Mb=1.25,Oo=Oe*Mb,Sb=Fr(Oo),bb=new vi(Oo*4,Oo*4),wb=new Bs(Oo,16,10),Eb=new S(0,1,0);let Ua;function Tb(){if(Ua)return Ua;const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(0,0,0,1)"),e.addColorStop(.4,"rgba(0,0,0,0.66)"),e.addColorStop(.75,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ua=new Vi(r),Ua}class hu{constructor(t,e,i,n){v(this,"state");v(this,"group",new Kt);v(this,"mesh");v(this,"shadow",new Mt(bb,new Ne({map:Tb(),transparent:!0,depthWrite:!1})));v(this,"trail",new Mt(wb,new Ne({color:16056216,transparent:!0,depthWrite:!1})));v(this,"axis",new S);v(this,"delta",new Bi);v(this,"acc",0);v(this,"age",0);v(this,"bounces",0);v(this,"bounceTime",0);v(this,"lastHitBy",-1);v(this,"crossedNet",!1);v(this,"alive",!0);this.state={pos:e.clone(),vel:i.clone(),spin:n.clone()},this.mesh=new Mt(Sb,Or()),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.shadow.rotation.x=-Math.PI/2,this.group.add(this.mesh,this.shadow,this.trail),t.add(this.group),this.sync()}update(t,e,i=[]){i.length=0,this.acc+=t,this.age+=t;const n=this.state.pos.z;for(;this.acc>=Mi;){const s=i.length;zr(this.state,Mi,e,i),this.acc-=Mi,i.length>s&&i[i.length-1].type==="bounce"&&(this.bounces++,this.bounceTime=this.age-this.acc)}return n>0!=this.state.pos.z>0&&(this.crossedNet=!0),this.sync(t),i}launch(t,e,i){this.state.vel.copy(t),this.state.spin.copy(e),this.lastHitBy=i,this.bounces=0,this.crossedNet=!1}render(t){this.sync(t)}speed(){return this.state.vel.length()}dispose(){this.group.removeFromParent(),this.shadow.material.dispose(),this.trail.material.dispose(),this.alive=!1}sync(t=0){const{pos:e,spin:i,vel:n}=this.state;this.mesh.position.copy(e);const s=i.length();s>0&&t>0&&(this.axis.copy(i).divideScalar(s),this.delta.setFromAxisAngle(this.axis,s*t),this.mesh.quaternion.premultiply(this.delta).normalize());const o=Math.max(0,e.y-Oe);this.shadow.position.set(e.x,.04,e.z),this.shadow.scale.setScalar(1+.65*o),this.shadow.material.opacity=.48/(1+1.6*o);const a=n.length();if(this.trail.visible=a>15,this.trail.visible){const l=Math.min(1,(a-15)/22),c=1.6*l;this.axis.copy(n).divideScalar(a),this.trail.position.copy(e).addScaledVector(this.axis,-Oo*c),this.trail.quaternion.setFromUnitVectors(Eb,this.axis),this.trail.scale.set(.82,1+c,.82),this.trail.material.opacity=.16*l}}}function Zu(r,t){const e=r.target.x-r.from.x,i=r.target.z-r.from.z,n=Math.hypot(e,i),s=e/n,o=i/n,a=yb(s,o,r.spinRpm);let l=r.speed,c=null;for(let h=0;h<6;h++){let u=-10,d=l*(r.maxLift??.9),f=null,m=0;for(let g=0;g<22;g++){m=(u+d)/2;const p={pos:r.from.clone(),vel:new S(s*l,m,o*l),spin:a.clone()},y=xb(p,t);if(f=y.landing,!y.landing){u=m;continue}(y.landing.x-r.from.x)*s+(y.landing.z-r.from.z)*o<n?u=m:d=m}if(c={vel:new S(s*l,m,o*l),spin:a.clone(),landing:f,speedUsed:l},(f?Math.hypot(f.x-r.target.x,f.z-r.target.z):1/0)<1.2)break;l*=.85}return c}function tp(r,t){const e=Ol(r),i=[];for(let n=0;n<3;n+=Mi){const s=e.pos.z,o=e.pos.y;if(zr(e,Mi,t,i,!1),i.length)return null;if(s>0!=e.pos.z>0)return{y:o+(e.pos.y-o)*s/(s-e.pos.z),x:e.pos.x}}return null}function Lm(r,t,e,i,n,s=.5){const o={pos:r.clone(),vel:t.clone(),spin:e.clone()},a=tp(o,i);if(!a||cu(a.y,a.x)<-s/(Oe+lu))return!1;let l=t.y-8,c=t.y;for(let h=0;h<24;h++){o.pos.copy(r),o.vel.set(t.x,(l+c)/2,t.z),o.spin.copy(e);const u=tp(o,i);!u||cu(u.y,u.x)>n?l=(l+c)/2:c=(l+c)/2}return t.y=(l+c)/2,!0}const Im=.685,Dm=Array.from({length:16},(r,t)=>(t-7.5)*.11),Nm=Array.from({length:19},(r,t)=>(t-9)*.096);function Ab(){const r=document.createElement("canvas");r.width=1024,r.height=1280;const t=r.getContext("2d");for(const i of[!0,!1])for(const n of i?Dm:Nm){const s=i?(1+n)*r.width/2:0,o=i?0:(1-n)*r.height/2,a=i?5:r.width,l=i?r.height:5,c=i?t.createLinearGradient(s-2.5,0,s+2.5,0):t.createLinearGradient(0,o-2.5,0,o+2.5);c.addColorStop(0,"#abaea1"),c.addColorStop(.4,"#fffef2"),c.addColorStop(1,"#d1d3c7"),t.fillStyle=c,t.fillRect(i?s-2.5:0,i?0:o-2.5,a,l)}const e=new Vi(r);return e.colorSpace=Me,e.anisotropy=4,e}function Rb(){const r=document.createElement("canvas");r.width=256,r.height=512;const t=r.getContext("2d"),e=r.height/9;t.fillStyle="#eeede6",t.fillRect(0,0,r.width,r.height);for(let n=-1;n<=9;n++){const s=n*e;for(const[o,a]of[[0,"#787971"],[3,"#ffffff"]])t.beginPath(),t.moveTo(0,s+o),t.lineTo(r.width,s+e+o),t.strokeStyle=a,t.lineWidth=3,t.stroke();t.fillStyle="#c1c0b9";for(let o=8;o<r.width;o+=16)for(const a of[.33,.67])t.beginPath(),t.arc(o,s+(o/r.width+a)*e,1.8,0,Math.PI*2),t.fill()}const i=new Vi(r);return i.colorSpace=Me,i.anisotropy=4,i}function vl(r,t,e,i=e){return new ps(i,e,t-r,8,1,!1,Math.PI/8).translate(0,(r+t)/2,0)}const Cb=vl(.012,.198,.018,.017),Pb=yr([vl(0,.014,.021,.0185),vl(.193,.205,.0178,.0175)]),ep=new _e({color:2369328,roughness:.58});let Pc,ip;const np=new Map;let sp;function Lb(){const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d");for(let i=0;i<8;i++)for(let n=0;n<8;n++){const s=(i+n)%4<2,o=n*8,a=i*8,l=t.createLinearGradient(o,a,s?o:o+8,s?a+8:a);l.addColorStop(0,"#e3e3e3"),l.addColorStop(.5,s?"#ffffff":"#f2f2f2"),l.addColorStop(1,"#ededed"),t.fillStyle=l,t.fillRect(o,a,8,8)}const e=new Vi(r);return e.wrapS=e.wrapT=mi,e.repeat.set(48,3),e.colorSpace=Me,e}function rp(r){let t=np.get(r);return t||(sp??(sp=Lb()),t=new Pi({color:r,map:sp,roughness:.32,metalness:.24,clearcoat:.8,clearcoatRoughness:.19}),np.set(r,t)),t}function lr(r,t,e,i,n=!1){const s=new Hn(r,n);return new $o(s,i,t,12,n).scale(1,1,e/t)}function Ib(r){const t=Math.sqrt(r/100),e=.125*t,i=.16*t,n=Im-i-.0095,s=p=>new S(e*Math.cos(p)*(1+.06*Math.sin(p)),i*Math.sin(p),0),o=Array.from({length:96},(p,y)=>s(y*Math.PI/48)),a=Math.max(...o.map(p=>p.x)),l=lr(o,.008,.0115,96,!0),c=new $u;o.forEach(({x:p,y},M)=>M?c.lineTo(p,y):c.moveTo(p,y)),c.closePath();const h=new Nl(c),u=h.getAttribute("uv");for(let p=0;p<u.count;p++)u.setXY(p,Math.max(0,Math.min(1,.5+u.getX(p)/(2*a))),.5+u.getY(p)/(2*i));const d=[vl(.2-n,.246-n,.016,.014)],f=[];for(const p of[-1,1]){const y=(A,C)=>new S(p*A,C-n,0),M=[y(.005,.22),y(.011,.252),y(.032,.306),s(-.87),s(-.54)];for(const A of M.slice(-2))A.x*=p;d.push(lr(M,.009,.011,32));const _=new Hn(M),R=Array.from({length:9},(A,C)=>_.getPointAt(.19+.025*C));f.push(lr(R,.0094,.0114,10));for(const[A,C]of[[.26,.39],[.69,.04],[-.59,.16]]){const I=Array.from({length:9},(E,w)=>{const L=s(A+C*w/8);return L.x*=p,L});f.push(lr(I,.00835,.01185,12))}}d.push(lr(o.slice(61,84),.009,.0116,28));const m=[],x=p=>{const y=s(p+.001).sub(s(p-.001));return new S(y.y,-y.x,0).normalize()};m.push(lr(o.map((p,y)=>p.clone().addScaledVector(x(y*Math.PI/48),.0073)),.0022,.006,96,!0));function g(p){const y=x(p),M=s(p).addScaledVector(y,.0085);m.push(new ps(.0024,.0018,.018,8,1,!0).translate(0,-.009,0).rotateZ(Math.atan2(-y.x,y.y)).translate(M.x,M.y,0))}for(const p of Nm){const y=Math.asin(p);g(y),g(Math.PI-y)}for(const p of Dm){const y=p*a/e;for(const M of[-1,1]){let _=M*Math.acos(y);for(let R=0;R<5;R++)_=M*Math.acos(y/(1+.06*Math.sin(_)));g(_)}}return{cy:n,ring:l,bed:h,throat:yr(d),inlays:yr(f),guard:yr(m)}}const op=new Map;function uu(r){const t=new Kt;t.name="racket";let e=op.get(r.headSize);if(e||(e=Ib(r.headSize),op.set(r.headSize,e)),!Pc){const s=Rb();Pc=new _e({map:s,bumpMap:s,bumpScale:.18,roughness:.86})}ip??(ip=new _e({map:Ab(),transparent:!0,alphaTest:.02,depthWrite:!1,side:we,roughness:.34,forceSinglePass:!0}));function i(s,o,a,l=0){const c=new Mt(o,a);c.name=s,c.position.y=l,c.castShadow=s!=="strings",c.receiveShadow=!0,t.add(c)}const n=rp(r.frameColor);return i("grip",Cb,Pc),i("caps",Pb,ep),i("frame",e.ring,n,e.cy),i("throat",e.throat,n,e.cy),i("accents",e.inlays,rp(r.accentColor),e.cy),i("grommets",e.guard,ep,e.cy),i("strings",e.bed,ip,e.cy),t.userData.headCenterY=e.cy,t}function Db(r,t){const e=r.getObjectByName("strings");e&&(e.material=new _e({map:t,side:we,transparent:!0,opacity:.95}))}class Nb extends kr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new zb(e)}),this.register(function(e){return new Bb(e)}),this.register(function(e){return new Yb(e)}),this.register(function(e){return new Kb(e)}),this.register(function(e){return new Zb(e)}),this.register(function(e){return new Vb(e)}),this.register(function(e){return new Gb(e)}),this.register(function(e){return new Wb(e)}),this.register(function(e){return new Xb(e)}),this.register(function(e){return new Fb(e)}),this.register(function(e){return new $b(e)}),this.register(function(e){return new Hb(e)}),this.register(function(e){return new jb(e)}),this.register(function(e){return new qb(e)}),this.register(function(e){return new kb(e)}),this.register(function(e){return new Jb(e)}),this.register(function(e){return new Qb(e)})}load(t,e,i,n){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=To.extractUrlBase(t);o=To.resolveURL(c,this.path)}else o=To.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){n?n(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Mm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,n){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Um){try{o[te.KHR_BINARY_GLTF]=new tw(t)}catch(u){n&&n(u);return}s=JSON.parse(o[te.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new fw(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case te.KHR_MATERIALS_UNLIT:o[u]=new Ob;break;case te.KHR_DRACO_MESH_COMPRESSION:o[u]=new ew(s,this.dracoLoader);break;case te.KHR_TEXTURE_TRANSFORM:o[u]=new iw;break;case te.KHR_MESH_QUANTIZATION:o[u]=new nw;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,n)}parseAsync(t,e){const i=this;return new Promise(function(n,s){i.parse(t,e,n,s)})}}function Ub(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kb{constructor(t){this.parser=t,this.name=te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,n=e.length;i<n;i++){const s=e[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let n=e.cache.get(i);if(n)return n;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new pt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gi);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wm(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bm(h),c.distance=u;break;case"spot":c=new RS(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Cn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),n=Promise.resolve(c),e.cache.add(i,n),n}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,s=i.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(e.cache,a,l)})}}class Ob{constructor(){this.name=te.KHR_MATERIALS_UNLIT}getMaterialType(){return Ne}extendParams(t,e,i){const n=[];t.color=new pt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],gi),t.opacity=o[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(t,"map",s.baseColorTexture,Me))}return Promise.all(n)}}class Fb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class zb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(a,a)}return Promise.all(s)}}class Bb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Hb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Vb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new pt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=n.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],gi)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Me)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Gb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Wb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new pt().setRGB(a[0],a[1],a[2],gi),Promise.all(s)}}class Xb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class $b{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new pt().setRGB(a[0],a[1],a[2],gi),o.specularColorTexture!==void 0&&s.push(i.assignTexture(e,"specularColorMap",o.specularColorTexture,Me)),Promise.all(s)}}class qb{constructor(t){this.parser=t,this.name=te.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class jb{constructor(t){this.parser=t,this.name=te.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Pi}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],o=n.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Yb{constructor(t){this.parser=t,this.name=te.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,n=i.textures[t];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Kb{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=n.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,o.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Zb{constructor(t){this.parser=t,this.name=te.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,s=n.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=n.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,o.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Jb{constructor(t){this.name=te.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}}class Qb{constructor(t){this.name=te.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=e.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==Ui.TRIANGLES&&c.mode!==Ui.TRIANGLE_STRIP&&c.mode!==Ui.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const x=new Dt,g=new S,p=new Bi,y=new S(1,1,1),M=new gn(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(g,p,y));for(const _ in l)if(_==="_COLOR_0"){const R=l[_];M.instanceColor=new tu(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);he.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Um="glTF",io=12,ap={JSON:1313821514,BIN:5130562};class tw{constructor(t){this.name=te.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,io),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Um)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-io,s=new DataView(t,io);let o=0;for(;o<n;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===ap.JSON){const c=new Uint8Array(t,io+o,a);this.content=i.decode(c)}else if(l===ap.BIN){const c=io+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ew{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=te.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,n=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=du[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=du[h]||h.toLowerCase();if(o[h]!==void 0){const d=i.accessors[t.attributes[h]],f=Mr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(const m in f.attributes){const x=f.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(f)},a,c,gi,d)})})}}class iw{constructor(){this.name=te.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class nw{constructor(){this.name=te.KHR_MESH_QUANTIZATION}}class km extends qo{constructor(t,e,i,n){super(t,e,i,n)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n*3+n;for(let o=0;o!==n;o++)e[o]=i[s+o];return e}interpolate_(t,e,i,n){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=n-e,u=(i-e)/h,d=u*u,f=d*u,m=t*c,x=m-c,g=-2*f+3*d,p=f-d,y=1-g,M=p-d+u;for(let _=0;_!==a;_++){const R=o[x+_+a],A=o[x+_+l]*h,C=o[m+_+a],I=o[m+_]*h;s[_]=y*R+M*A+g*C+p*I}return s}}const sw=new Bi;class rw extends km{interpolate_(t,e,i,n){const s=super.interpolate_(t,e,i,n);return sw.fromArray(s).normalize().toArray(s),s}}const Ui={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lp={9728:ze,9729:_i,9984:I0,9985:Qa,9986:vo,9987:pn},cp={33071:Ln,33648:ul,10497:mi},Lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},du={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ow={CUBICSPLINE:void 0,LINEAR:Lo,STEP:Po},Ic={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aw(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new _e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),r.DefaultMaterial}function ws(r,t,e){for(const i in e.extensions)r[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Cn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function lw(r,t,e){let i=!1,n=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(i){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(n){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function cw(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let i=0,n=e.length;i<n;i++)r.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hw(r){let t;const e=r.extensions&&r.extensions[te.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Dc(e.attributes):t=r.indices+":"+Dc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)t+=":"+Dc(r.targets[i]);return t}function Dc(r){let t="";const e=Object.keys(r).sort();for(let i=0,n=e.length;i<n;i++)t+=e[i]+":"+r[e[i]]+";";return t}function fu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uw(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const dw=new Dt;class fw{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&o<98?this.textureLoader=new Sm(this.options.manager):this.textureLoader=new IS(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][n.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:n.asset,parser:i,userData:{}};return ws(s,a,n),Cn(a,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=e.length;n<s;n++){const o=e[n].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let n=0,s=t.length;n<s;n++){const o=t[n];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const n=i.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(i,n),n.name+="_instance_"+t.uses[e]++,n}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const n=t(e[i]);if(n)return n}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let n=0;n<e.length;n++){const s=t(e[n]);s&&i.push(s)}return i}getDependency(t,e){const i=t+":"+e;let n=this.cache.get(i);if(!n){switch(t){case"scene":n=this.loadScene(e);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":n=this.loadAccessor(e);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":n=this.loadBuffer(e);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":n=this.loadSkin(e);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":n=this.loadCamera(e);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(i,n)}return n}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(n.map(function(s,o){return i.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[te.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,o){i.load(To.resolveURL(e.uri,n.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const n=e.byteLength||0,s=e.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(t){const e=this,i=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){const o=Lc[n.type],a=Mr[n.componentType],l=n.normalized===!0,c=new a(n.count*o);return Promise.resolve(new ci(c,o,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Lc[n.type],c=Mr[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0;let x,g;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count;let M=e.cache.get(y);M||(x=new c(a,p*f,n.count*f/h),M=new Hu(x,f/h),e.cache.add(y,M)),g=new en(M,l,d%f/h,m)}else a===null?x=new c(n.count*l):x=new c(a,d,n.count*l),g=new ci(x,l,m);if(n.sparse!==void 0){const p=Lc.SCALAR,y=Mr[n.sparse.indices.componentType],M=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,R=new y(o[1],M,n.sparse.count*p),A=new c(o[2],_,n.sparse.count*l);a!==null&&(g=new ci(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,I=R.length;C<I;C++){const E=R[C];if(g.setX(E,A[C*l]),l>=2&&g.setY(E,A[C*l+1]),l>=3&&g.setZ(E,A[C*l+2]),l>=4&&g.setW(E,A[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,i=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,i){const n=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=lp[d.magFilter]||_i,h.minFilter=lp[d.minFilter]||pn,h.wrapS=cp[d.wrapS]||mi,h.wrapT=cp[d.wrapT]||mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ze&&h.minFilter!==_i,n.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const i=this,n=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=n.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(x){const g=new Xe(x);g.needsUpdate=!0,d(g)}),e.load(To.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Cn(u,o),u.userData.mimeType=o.mimeType||uw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,i,n){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[te.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return n!==void 0&&(o.colorSpace=n),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const n=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new hm,Ai.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(t.isLine){const a="LineBasicMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new cm,Ai.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(n||s||o){let a="ClonedMaterial:"+i.uuid+":";n&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return _e}loadMaterial(t){const e=this,i=this.json,n=this.extensions,s=i.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[te.KHR_MATERIALS_UNLIT]){const u=n[te.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new pt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],gi),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Me)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=we);const h=s.alphaMode||Ic.OPAQUE;if(h===Ic.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ic.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ne&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ne&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ne){const u=s.emissiveFactor;a.emissive=new pt().setRGB(u[0],u[1],u[2],gi)}return s.emissiveTexture!==void 0&&o!==Ne&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Me)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Cn(u,s),e.associations.set(u,{materials:t}),s.extensions&&ws(n,u,s),u})}createUniqueName(t){const e=xe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,n=this.primitiveCache;function s(a){return i[te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return hp(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=hw(c),u=n[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[te.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=hp(new Ce,c,e),n[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,i=this.json,n=this.extensions,s=i.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?aw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const x=h[f],g=o[f];let p;const y=c[f];if(g.mode===Ui.TRIANGLES||g.mode===Ui.TRIANGLE_STRIP||g.mode===Ui.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new RM(x,y):new Mt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ui.TRIANGLE_STRIP?p.geometry=jf(p.geometry,V0):g.mode===Ui.TRIANGLE_FAN&&(p.geometry=jf(p.geometry,Kh));else if(g.mode===Ui.LINES)p=new LM(x,y);else if(g.mode===Ui.LINE_STRIP)p=new Gu(x,y);else if(g.mode===Ui.LINE_LOOP)p=new IM(x,y);else if(g.mode===Ui.POINTS)p=new DM(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&cw(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Cn(p,s),g.extensions&&ws(n,p,g),e.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&ws(n,u[0],s),u[0];const d=new Kt;s.extensions&&ws(n,d,s),e.associations.set(d,{meshes:t});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(t){let e;const i=this.json.cameras[t],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new fi(Q.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(e=new Cl(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Cn(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let n=0,s=e.joints.length;n<s;n++)i.push(this._loadNodeShallow(e.joints[n]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),o=n,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Dt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Vu(a,l)})}loadAnimation(t){const e=this.json,i=this,n=e.animations[t],s=n.name?n.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){const f=n.channels[u],m=n.samplers[f.sampler],x=f.target,g=x.node,p=n.parameters!==void 0?n.parameters[m.input]:m.input,y=n.parameters!==void 0?n.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,M=d.length;y<M;y++){const _=d[y],R=f[y],A=m[y],C=x[y],I=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const E=i._createAnimationTracks(_,R,A,C,I);if(E)for(let w=0;w<E.length;w++)p.push(E[w])}return new yS(s,void 0,p)})}createNodeMesh(t){const e=this.json,i=this,n=e.nodes[t];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=n.weights.length;l<c;l++)a.morphTargetInfluences[l]=n.weights[l]}),o})}loadNode(t){const e=this.json,i=this,n=e.nodes[t],s=i._loadNodeShallow(t),o=[],a=n.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dw)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,i=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?n.createUniqueName(s.name):"",a=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new lm:c.length>1?h=new Kt:c.length===1?h=c[0]:h=new he,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Cn(h,s),s.extensions&&ws(i,h,s),s.matrix!==void 0){const u=new Dt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return n.associations.has(h)||n.associations.set(h,{}),n.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],n=this,s=new Kt;i.name&&(s.name=n.createUniqueName(i.name)),Cn(s,i),i.extensions&&ws(e,s,i);const o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(n.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of n.associations)(d instanceof Ai||d instanceof Xe)&&u.set(d,f);return h.traverse(d=>{const f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(s),s})}_createAnimationTracks(t,e,i,n,s){const o=[],a=t.name?t.name:t.uuid,l=[];ts[s.path]===ts.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ts[s.path]){case ts.weights:c=Cr;break;case ts.rotation:c=Pr;break;case ts.position:case ts.scale:c=Lr;break;default:switch(i.itemSize){case 1:c=Cr;break;case 2:case 3:default:c=Lr;break}break}const h=n.interpolation!==void 0?ow[n.interpolation]:Lo,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+ts[s.path],e.array,u,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=fu(e.constructor),n=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)n[s]=e[s]*i;e=n}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const n=this instanceof Pr?rw:km;return new n(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function pw(r,t,e){const i=t.attributes,n=new pi;if(i.POSITION!==void 0){const a=e.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(n.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),a.normalized){const h=fu(Mr[a.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new S,l=new S;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const x=fu(Mr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(a)}r.boundingBox=n;const o=new Gi;n.getCenter(o.center),o.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=o}function hp(r,t,e){const i=t.attributes,n=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in i){const a=du[o]||o.toLowerCase();a in r.attributes||n.push(s(i[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});n.push(o)}return ne.workingColorSpace!==gi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ne.workingColorSpace}" not supported.`),Cn(r,t),pw(r,t,e),Promise.all(n).then(function(){return t.targets!==void 0?lw(r,t.targets,e):r})}function mw(r){return new Promise((t,e)=>{const i=new FileReader;i.onload=()=>t(i.result),i.onerror=()=>e(i.error),i.readAsDataURL(r)})}function gw(r){return new Promise((t,e)=>{new Sm().load(r,i=>{i.colorSpace=Me,t(i)},void 0,e)})}async function vw(r){const e=(await new Nb().loadAsync(r)).scene,i=new pi().setFromObject(e).getSize(new S);i.x>=i.y&&i.x>=i.z?e.rotation.z=Math.PI/2:i.z>=i.y&&i.z>=i.x&&(e.rotation.x=Math.PI/2),e.updateMatrixWorld(!0);const n=new pi().setFromObject(e),s=n.max.y-n.min.y||1;e.scale.multiplyScalar(Im/s),e.updateMatrixWorld(!0);const o=new pi().setFromObject(e),a=o.getCenter(new S);return e.position.set(-a.x,-o.min.y,-a.z),e.traverse(l=>{l.castShadow=!0}),e}const _o=r=>Math.min(1,Math.max(0,r)),ka=(r,t,e)=>_o((r-t)/(e-t));function Om(r){const t=ka(r.headSize,95,110),e=ka(r.weight,270,330),i=ka(r.balance,310,340),n=1-ka(r.tension,45,60);return{power:_o(.35*t+.25*e+.2*i+.2*n),control:_o(.4*(1-t)+.3*(1-n)+.3*e),spin:_o(.45*t+.35*n+.2*(1-e)),sweetSpot:_o(.6*t+.25*e+.15*n)}}const Sr=[{id:"balance-100",name:"均衡 100",headSize:100,weight:300,balance:320,tension:52,frameColor:3113197,accentColor:16777215},{id:"power-110",name:"暴力 110",headSize:110,weight:280,balance:340,tension:48,frameColor:15221052,accentColor:16767050},{id:"control-95",name:"精准 95",headSize:95,weight:325,balance:312,tension:58,frameColor:2238513,accentColor:14217290},{id:"spin-100",name:"旋转 100",headSize:102,weight:290,balance:325,tension:47,frameColor:15898954,accentColor:2042167},{id:"light-105",name:"轻量 105",headSize:105,weight:270,balance:335,tension:50,frameColor:10179040,accentColor:16777215}],up={power:"力量",control:"控制",spin:"旋转",sweetSpot:"甜区"},Z=(r,t,e)=>new S(r,t,e),B=(r,t,e)=>new S(r,t,e).normalize(),Ot=(r,t,e,i,n)=>({p:r,d:t,n:e,h:i,f:n,g:0,go:.25}),ki=r=>({...r,p:r.p.clone(),d:r.d.clone(),n:r.n.clone(),h:r.h.clone(),f:r.f.clone()}),no=.25,xw=.5,dp=[.28,.42];class Fm{constructor(t){v(this,"cur");v(this,"target");v(this,"chargeT",0);v(this,"turn",0);v(this,"turnSide",1);v(this,"slice",!1);v(this,"mirror",!1);v(this,"curve",new Hn([Z(0,0,0),Z(0,0,0),Z(0,0,0),Z(0,0,0),Z(0,0,0)],!1,"centripetal"));v(this,"tmp",new S);this.set=t,this.cur=ki(t.ready),this.target=ki(t.ready)}update(t,e,i){const n=this.set,s=e.swingT>=0,o=e.side===-1,a=e.shot==="slice"||e.shot==="drop";if(this.slice=a,this.mirror=o,this.chargeT=e.charging?this.chargeT+t:0,s)this.swingPose(e.swingT,o,a,e.shot,i,this.target);else if(e.charging){const d=o?n.backhand:void 0,f=ki(d?d.back:(a?n.slice:n.fore).back),m=ki(d?d.turn:n.turn),x=ki(n.ready);if(o&&(Nc(x),d||[f,m].forEach(Nc)),this.chargeT<no?fp(this.target,x,m,Q.smoothstep(this.chargeT,0,no)):fp(this.target,m,f,Q.smoothstep(this.chargeT,no,xw)),o)this.gripLeft(this.target,Q.lerp(n.throat,n.twoHand,Q.smoothstep(this.chargeT,0,no)));else{const g=this.tmp.copy(this.target.p).addScaledVector(this.target.d,n.throat),p=Q.smoothstep(this.chargeT,dp[0],dp[1]);this.target.h.copy(g).lerp(f.h,p),this.target.f.copy(f.f),this.target.g=1-p,this.target.go=n.throat}}else Fo(this.target,n.ready),this.gripLeft(this.target,n.throat),this.cur.g<.5&&(this.target.g=1-Q.smoothstep(this.cur.p.distanceTo(n.ready.p),.06,.2));let l=1-Math.exp(-t*(s?45:12));s&&(l=Q.lerp(l,1,Q.smoothstep(e.swingT,0,.3)));const c=this.cur,h=this.target;c.p.lerp(h.p,l),c.h.lerp(h.h,l),c.d.lerp(h.d,l).normalize(),c.n.lerp(h.n,l).normalize(),c.f.lerp(h.f,l).normalize(),c.g+=(h.g-c.g)*l,c.go+=(h.go-c.go)*l;let u=0;e.charging?u=Q.smoothstep(this.chargeT,0,no+.1):s&&(u=o?Q.lerp(1,-.4,Q.smoothstep(e.swingT,.4,.95)):Q.lerp(1,-.5,Q.smoothstep(e.swingT,.1,.75))),(e.charging||s)&&(this.turnSide=e.side),this.turn+=(u-this.turn)*(1-Math.exp(-t*(s?20:10)))}swingPose(t,e,i,n,s,o){const a=this.set,l=i?a.slice:a.fore,c=e?a.backhand:void 0,h=n==="lob"?a.lobFinish:e&&!i?a.overShoulder:l.finish,u=c?[c.back,c.drop,c.contact,c.through,i?c.sliceFinish:c.finish].map(ki):[l.back,l.drop,a.fore.contact,l.through,h].map(_=>{const R=ki(_);return e&&Nc(R),R}),d=u[2];i&&d.n.set(0,.35,-1).normalize(),s(d);const f=t<.5?.5*Math.pow(t/.5,1.6):.5+.5*(1-Math.pow(1-(t-.5)/.5,2));u.forEach((_,R)=>this.curve.points[R].copy(_.p)),this.curve.getPoint(Math.min(1,f),o.p);const m=u.length-1,x=Math.min(m-1e-6,f*m),g=Math.floor(x),p=Q.smoothstep(x-g,0,1),y=u[g],M=u[g+1];o.d.copy(y.d).lerp(M.d,p).normalize(),o.n.copy(y.n).lerp(M.n,p).normalize(),e?this.gripLeft(o,a.twoHand):(o.g=0,o.h.copy(y.h).lerp(M.h,p),o.f.copy(y.f).lerp(M.f,p).normalize())}gripLeft(t,e){t.g=1,t.go=e,t.h.copy(t.p).addScaledVector(t.d,e)}}function Fo(r,t){r.p.copy(t.p),r.d.copy(t.d),r.n.copy(t.n),r.h.copy(t.h),r.f.copy(t.f),r.g=t.g,r.go=t.go}function fp(r,t,e,i){r.p.lerpVectors(t.p,e.p,i),r.d.lerpVectors(t.d,e.d,i).normalize(),r.n.lerpVectors(t.n,e.n,i).normalize(),r.h.lerpVectors(t.h,e.h,i),r.f.lerpVectors(t.f,e.f,i).normalize(),r.g=Q.lerp(t.g,e.g,i),r.go=Q.lerp(t.go,e.go,i)}function Nc(r){r.p.x*=-1,r.d.x*=-1,r.n.x*=-1,r.h.x*=-1,r.f.x*=-1}const pp=new S;function mp(r,t,e,i){return pp.crossVectors(t,e),r.copy(e).multiplyScalar(Math.cos(i)).addScaledVector(pp,Math.sin(i))}const Fl=.55,zo=.15,Ju=.6,gp=new S(.25,2.53,-.4),vp=2.45,Hs=(r,t,e,i,n,s)=>({twist:r,lean:t,tilt:e,lift:i,knee:n,look:s}),zm=B(.6,-.7,.5),Bm=B(-.6,-.7,.5),gs=(r,t,e,i=zm,n=Bm)=>({t:r,pose:t,body:e,poleR:i,poleL:n}),al=gs(0,Ot(Z(.17,.97,-.05),B(0,.25,-1),B(-1,.2,0),Z(.11,1.05,-.37),B(.3,.3,-1)),Hs(-1,.05,0,0,.1,0)),yw=gs(.2,Ot(Z(.28,.8,.08),B(.1,-.75,.65),B(.9,0,.4),Z(.08,.92,-.33),B(.2,-.4,-1)),Hs(-1.15,.05,-.05,0,.25,.1)),pu=gs(Fl,Ot(Z(.081,1.314,.632),B(-.088,.93,.356),B(.976,0,-.219),Z(.016,1.668,-.235),B(.25,.95,-.1)),Hs(-1.35,-.1,-.22,0,.85,.6),B(1,-.3,.2),B(-.3,-.2,-1)),_w=gs(.075,Ot(Z(.182,1.598,.279),B(-.321,-.89,.324),B(.84,0,-.54),Z(-.05,1.45,-.45),B(.3,.5,-.8)),Hs(-1,0,.05,.05,.4,.55),B(.3,.8,-.5)),so=gs(zo,Ot(Z(0,0,0),B(.05,.95,-.3),B(0,-.1,-1),Z(-.05,1.25,-.3),B(.6,-.3,-.6)),Hs(-.15,.15,.25,.25,0,.45),B(1,0,.2)),Mw=gs(.26,Ot(Z(.303,1.505,-.453),B(.35,-.1,-.93),B(.9,-.3,-.2),Z(-.15,1.15,-.25),B(.3,-.5,-.8)),Hs(.15,.3,.1,.15,.1,.15),B(.8,-.5,0)),Sw=gs(Ju,Ot(Z(-.2,.88,-.3),B(-.45,-.55,.7),B(-.3,.2,-.9),Z(-.28,1.05,-.05),B(-.3,-.6,.3)),Hs(.65,.3,0,0,.45,0)),xp=[al,yw,pu];class bw{constructor(){v(this,"pose",ki(al.pose));v(this,"body",{...al.body});v(this,"poleR",zm.clone());v(this,"poleL",Bm.clone());v(this,"contactKey",gs(so.t,ki(so.pose),so.body,so.poleR,so.poleL));v(this,"strikeKeys",[pu,_w,this.contactKey,Mw,Sw]);v(this,"tossCurve",new Hn(xp.map(t=>t.pose.p.clone()),!1,"centripetal"));v(this,"strikeCurve",new Hn(this.strikeKeys.map(t=>t.pose.p.clone()),!1,"centripetal"))}evaluate(t,e,i,n){if(t==="stance")return this.hold(al);if(t==="trophy"){this.hold(pu),this.body.knee+=.1*Q.smoothstep(e,0,.4);return}if(t==="toss")return this.blend(xp,this.tossCurve,e);this.contactKey.pose.p.copy(i).addScaledVector(this.contactKey.pose.d,-n),this.blend(this.strikeKeys,this.strikeCurve,e)}hold(t){Fo(this.pose,t.pose),Object.assign(this.body,t.body),this.poleR.copy(t.poleR),this.poleL.copy(t.poleL)}blend(t,e,i){let n=0;for(;n<t.length-2&&i>=t[n+1].t;)n++;const s=t[n],o=t[n+1],a=Q.clamp((i-s.t)/(o.t-s.t),0,1),l=Q.smoothstep(a,0,1);t.forEach((h,u)=>e.points[u].copy(h.pose.p)),e.getPoint((n+a)/(t.length-1),this.pose.p);const c=this.pose;c.d.lerpVectors(s.pose.d,o.pose.d,l).normalize(),c.n.lerpVectors(s.pose.n,o.pose.n,l).normalize(),c.h.lerpVectors(s.pose.h,o.pose.h,l),c.f.lerpVectors(s.pose.f,o.pose.f,l).normalize(),c.g=0;for(const h of["twist","lean","tilt","lift","knee","look"])this.body[h]=Q.lerp(s.body[h],o.body[h],l);this.poleR.lerpVectors(s.poleR,o.poleR,l).normalize(),this.poleL.lerpVectors(s.poleL,o.poleL,l).normalize()}}const yp={ready:Ot(Z(.04,.93,-.22),B(.02,.55,-.83),B(1,0,.05),Z(0,0,0),B(1,0,0)),turn:Ot(Z(.24,1,-.14),B(.25,.88,.4),B(-.2,0,-1),Z(0,0,0),B(1,0,0)),fore:{back:Ot(Z(.4,1.05,.3),B(.25,.55,.8),B(0,-.2,-1),Z(.3,1.28,-.35),B(1,.1,0)),drop:Ot(Z(.38,.85,.18),B(.45,-.35,.8),B(0,.3,-1),Z(.1,1.15,-.42),B(.6,0,-.8)),contact:Ot(Z(0,0,0),B(.85,.08,-.5),B(0,0,-1),Z(-.3,.98,-.18),B(-.5,-.5,-.6)),through:Ot(Z(.05,1.15,-.45),B(.2,.6,-.75),B(-1,0,-.2),Z(-.38,.98,.02),B(-.5,-.5,.3)),finish:Ot(Z(-.15,1.2,-.32),B(-.8,-.25,.5),B(0,-1,.1),Z(-.45,1,.02),B(-.4,-.5,.3))},slice:{back:Ot(Z(.38,1.3,.15),B(.35,.8,.45),B(0,0,-1),Z(.3,1.28,-.35),B(1,.1,0)),drop:Ot(Z(.42,1.12,-.08),B(.8,.3,.25),B(0,.2,-1),Z(.05,1.15,-.4),B(.6,0,-.8)),through:Ot(Z(.12,.98,-.45),B(.5,-.1,-.85),B(-.3,.5,-.8),Z(-.4,1.05,-.05),B(-.5,-.3,.3)),finish:Ot(Z(-.12,.95,-.4),B(-.3,-.2,-.92),B(0,1,-.3),Z(-.45,1,.02),B(-.4,-.5,.3))},overShoulder:Ot(Z(-.12,1.48,-.2),B(-.35,.45,.82),B(-.3,-.3,-.9),Z(-.45,1,.02),B(-.4,-.5,.3)),lobFinish:Ot(Z(-.08,1.55,-.3),B(-.2,.9,.4),B(0,.4,-1),Z(-.45,1,.02),B(-.4,-.5,.3)),throat:.22,twoHand:.15,backhand:{turn:Ot(Z(-.175,.93,-.235),B(-.25,.9,.35),B(.2,0,-1),Z(0,0,0),B(1,0,0)),back:Ot(Z(-.27,.895,-.138),B(-.3,.55,.78),B(0,-.2,-1),Z(0,0,0),B(1,0,0)),drop:Ot(Z(-.294,.886,-.201),B(-.45,-.35,.8),B(0,.3,-1),Z(0,0,0),B(1,0,0)),contact:Ot(Z(0,0,0),B(-.82,.1,-.56),B(0,0,-1),Z(0,0,0),B(1,0,0)),through:Ot(Z(-.015,1.06,-.26),B(-.05,.6,-.8),B(1,0,-.2),Z(0,0,0),B(1,0,0)),finish:Ot(Z(.265,1.34,-.242),B(.35,.2,.92),B(.9,.1,-.3),Z(0,0,0),B(1,0,0)),sliceFinish:Ot(Z(-.03,.97,-.267),B(.3,-.2,-.93),B(0,1,-.3),Z(0,0,0),B(1,0,0))}},Uc=.05,ww=1.25,Ew=.33,Tw=.35,_p=.672,Aw=.336,Rw=B(.6,-.7,.5),Cw=B(-.6,-.7,.5),Pw=new S(1,0,0),Mp=1.232;class Lw{constructor(){v(this,"stroke",new Fm(yp));v(this,"serveMotion",new bw);v(this,"serveCur",ki(yp.ready));v(this,"serveBody",{twist:0,lean:0,tilt:0,lift:0,knee:0,look:0});v(this,"serving",!1);v(this,"serveW",0);v(this,"headY",.5);v(this,"lean",0);v(this,"shoulderL",new S(-.336,1.232,0));v(this,"poleR",new S);v(this,"poleL",new S);v(this,"mid",new S);v(this,"grip",new S);v(this,"hand",new S);v(this,"t",new S);v(this,"a",new S);v(this,"e",new S);v(this,"p",new S);v(this,"w",new S);v(this,"ml",new Dt);v(this,"mt",new Dt);v(this,"q",new Bi);v(this,"q2",new Bi)}setRacket(t){this.headY=t.userData.headCenterY??.5}update(t,e,i,n,s,o,a=null){!a&&this.serving&&Fo(this.stroke.cur,this.serveCur),a&&!this.serving&&(Fo(this.serveCur,this.stroke.cur),Object.assign(this.serveBody,{twist:e.body.rotation.y,lean:this.lean,tilt:0,lift:0,knee:0,look:0})),this.serving=!!a,this.stroke.update(t,n,R=>{const A=Q.clamp((.95-s.y)/.33,0,1);A>0&&(R.d.y=Q.lerp(R.d.y,-.55,A)),R.d.normalize(),R.p.copy(s).addScaledVector(R.d,-this.headY)}),a&&this.updateServe(t,a),this.serveW=a?1:this.serveW*Math.exp(-t*7);const l=this.serveW,c=a?this.serveCur:this.stroke.cur,{p:h,d:u,n:d,h:f,g:m,go:x}=c,{turn:g,turnSide:p}=this.stroke;let y=-g*ww*p,M=0;if(!o&&m>.01&&!a){const R=this.mid.copy(h).addScaledVector(u,(Uc+x)/2),A=Q.clamp(Math.atan2(-R.x,-R.z),-1.5,1.5);y=Q.lerp(y,A,m),R.y-=e.body.position.y+Mp;const C=Math.max(0,R.length()-Ew);M=m*Q.clamp(Math.asin(Math.min(1,C/(Mp-_p))),0,Tw)}this.lean+=(M-this.lean)*(1-Math.exp(-t*18)),o&&(y*=.5);const _=this.serveBody;this.applyBody(e,{twist:Q.lerp(y,_.twist,l),lean:Q.lerp(this.lean,_.lean,l),tilt:_.tilt*l,lift:_.lift*l,knee:_.knee*l,look:_.look*l},l),!o&&(e.root.updateMatrixWorld(!0),this.poleR.lerpVectors(Rw,this.serveMotion.poleR,l).normalize(),this.poleL.lerpVectors(Cw,this.serveMotion.poleL,l).normalize(),this.grip.copy(h).addScaledVector(u,Uc),this.solveArm(e,e.armR,e.forearmR,this.grip,this.poleR),i&&this.placeRacket(e,i,u,d),this.hand.copy(h).addScaledVector(u,x),this.hand.lerpVectors(f,this.hand,m),this.solveArm(e,e.armL,e.forearmL,this.hand,this.poleL),e.root.worldToLocal(e.armL.getWorldPosition(this.shoulderL)))}updateServe(t,e){const i=this.serveMotion;if(i.evaluate(e.phase,e.t,e.contact,this.headY),e.phase==="trophy"&&e.ball){const a=this.t.copy(e.ball).sub(this.shoulderL);a.y>.1&&i.pose.h.copy(this.shoulderL).addScaledVector(a.normalize(),.47)}let n=1-Math.exp(-t*(e.phase==="strike"?45:e.phase==="toss"?30:12));e.phase==="strike"&&(n=Q.lerp(n,1,Q.smoothstep(e.t,0,.05)));const s=this.serveCur,o=i.pose;s.p.lerp(o.p,n),s.h.lerp(o.h,n),s.d.lerp(o.d,n).normalize(),s.n.lerp(o.n,n).normalize(),s.f.lerp(o.f,n).normalize(),s.g+=(o.g-s.g)*n,s.go=o.go;for(const a of["twist","lean","tilt","lift","knee","look"])this.serveBody[a]+=(i.body[a]-this.serveBody[a])*n}applyBody(t,e,i){const n=t.body;n.rotation.order="YXZ",n.rotation.set(-e.lean,e.twist,e.tilt);const s=this.t.set(0,_p,0),o=s.sub(this.a.copy(s).applyEuler(n.rotation));n.position.x=o.x,n.position.z=o.z,n.position.y+=o.y;const a=e.knee/2;n.position.y+=e.lift-2*Aw*(1-Math.cos(a)),t.head.rotation.order="YXZ",t.head.rotation.set(e.lean*.8+e.look,-e.twist*.7,-e.tilt*.6);for(const l of[t.legL,t.legR])l.rotation.y=-e.twist*.4,l.rotation.x+=e.lean+a,l.rotation.z=-e.tilt;i>0&&(t.shinL.rotation.x=Q.lerp(t.shinL.rotation.x,-e.knee/Math.max(i,.001),i),t.shinR.rotation.x=Q.lerp(t.shinR.rotation.x,-e.knee/Math.max(i,.001),i))}solveArm(t,e,i,n,s){const o=e.parent;if(!o)return;const a=o.worldToLocal(t.root.localToWorld(this.t.copy(n))),l=e.position,c=i.position,h=t.racketMount.position,u=c.length(),d=h.length(),f=a.sub(l),m=Math.min(u+d-1e-4,Math.max(Math.abs(u-d)+1e-4,f.length())),x=(m*m-u*u-d*d)/(2*u*d),g=Math.acos(Math.min(1,Math.max(-1,x)));i.rotation.set(g,0,0);const p=this.a.copy(h).applyAxisAngle(Pw,g).add(c).normalize(),y=this.e.copy(c).addScaledVector(p,-c.dot(p));y.lengthSq()<1e-8&&y.set(0,0,1).addScaledVector(p,-p.z),y.normalize();const M=f.normalize(),_=this.p.copy(s).addScaledVector(M,-s.dot(M));_.lengthSq()<1e-8&&_.set(0,-1,0).addScaledVector(M,-M.y),_.normalize(),this.ml.makeBasis(p,y,this.w.crossVectors(p,y)),this.mt.makeBasis(M,_,this.w.crossVectors(M,_)),this.mt.multiply(this.ml.transpose()),e.quaternion.setFromRotationMatrix(this.mt)}placeRacket(t,e,i,n){t.armR.updateMatrixWorld(!0);const s=this.e.copy(n).addScaledVector(i,-n.dot(i)).normalize(),o=this.w.crossVectors(i,s);this.ml.makeBasis(o,i,s);const a=this.q.setFromRotationMatrix(this.ml).premultiply(t.root.getWorldQuaternion(this.q2)),l=t.racketMount.getWorldQuaternion(this.q2);e.quaternion.copy(l.invert().multiply(a)),e.position.set(0,-Uc,0).applyQuaternion(e.quaternion)}}function Ue(r,t=24,e=0){const i=new Il(r.map(([l,c])=>new nt(c,l)),t),n=i.getAttribute("position"),s=r.length;for(let l=0;l<=t;l++){const c=l*2*Math.PI/t;for(let h=0;h<s;h++){const[u,d,f,m=0,x=0]=r[h],g=e*(Math.sin(8*c+u*5)+.5*Math.sin(5*c-u*9));n.setXYZ(l*s+h,x+Math.sin(c)*d*(1+g),u,m+Math.cos(c)*f*(1+g))}}i.computeVertexNormals();const o=i.getAttribute("normal"),a=new S;for(let l=0;l<s;l++){const c=t*s+l;a.fromBufferAttribute(o,l).add(new S().fromBufferAttribute(o,c)).normalize(),o.setXYZ(l,a.x,a.y,a.z),o.setXYZ(c,a.x,a.y,a.z)}return i}function Ke([r,t,e],[i,n,s],o=0,a=0){return new Bs(1,16,10).scale(i,n,s).rotateX(o).rotateY(a).translate(r,t,e)}function Ri(r,t,e=10){const i=new Hn(r.map(n=>new S(...n)));return new $o(i,e,t,6)}function He(...r){return yr(r.map(t=>{const[e,i]=Array.isArray(t)?t:[t,16777215];if(!e.hasAttribute("color")){const n=new pt(i),s=e.getAttribute("position").count,o=new Float32Array(s*3);for(let a=0;a<s;a++)n.toArray(o,a*3);e.setAttribute("color",new Wt(o,3))}return e}))}new Pi({color:14261366,roughness:.58,sheen:.16,sheenColor:new pt(16759706),sheenRoughness:.7,vertexColors:!0});new _e({vertexColors:!0,roughness:.7});const Bo=2239545,Iw=16184815,Oa=3154719,Qu=[-1,1],Hm=new Uint8Array(8*8*4);for(let r=0;r<64;r++){const t=r%8,e=Math.floor(r/8),i=160+36*Math.cos(t*Math.PI/2+Math.sin(e*Math.PI/4))+18*Math.cos(e*Math.PI/2);Hm.set([i,i,i,255],r*4)}const zs=new Wo(Hm,8,8);zs.wrapS=zs.wrapT=mi;zs.repeat.set(48,36);zs.generateMipmaps=!0;zs.minFilter=pn;zs.magFilter=_i;zs.needsUpdate=!0;He(Ue([[.022,0,0,-.053],[.025,.027,.033,-.051],[.034,.044,.057,-.033],[.052,.062,.075,-.015],[.079,.072,.089,-.003],[.106,.081,.096,.001],[.121,.081,.098,.003],[.134,.08,.095,.004],[.147,.081,.1,.003],[.166,.082,.101,.006],[.199,.079,.091,.009],[.225,.061,.068,.011],[.241,.032,.035,.011],[.245,0,0,.011]],40),Ue([[.091,0,0,-.095],[.095,.012,.011,-.097],[.102,.011,.015,-.099],[.109,.009,.012,-.098],[.143,.007,.007,-.091],[.15,0,0,-.09]],16),...Qu.flatMap(r=>[Ke([r*.08,.111,.004],[.014,.03,.018],-.2),Ke([r*.01,.097,-.097],[.007,.006,.008])]),[Ke([0,.069,-.091],[.019,.0045,.0035]),15052977]);He([Ri([[-.022,.075,-.089],[-.011,.073,-.093],[0,.074,-.095],[.011,.073,-.093],[.022,.075,-.089]],.00125),8274743],[Ke([0,.134,.046],[.084,.075,.067],-.14),Oa],...Qu.map(r=>He([Ke([r*.076,.152,.003],[.009,.034,.037],.15),Oa],[Ke([r*.09,.112,.002],[.005,.018,.01]),12088665],[Ke([r*.009,.094,-.103],[.003,.0016,.002]),7685944],[Ke([r*.031,.131,-.083],[.014,.005,.003],0,-r*.43),14271916],[Ke([r*.031,.131,-.085],[.005,.005,.002]),3219482],[Ri([[r*.018,.131,-.09],[r*.031,.136,-.085],[r*.046,.131,-.075]],.0014),Oa],[Ri([[r*.014,.147,-.096],[r*.035,.151,-.088],[r*.055,.146,-.071]],.0029),Oa])));const td=Ke([0,.177,-.105],[.093,.0045,.081],-.12),Fa=td.getAttribute("position");for(let r=0;r<Fa.count;r++)Fa.setY(r,Fa.getY(r)-2.2*Fa.getX(r)**2);td.computeVertexNormals();He(Ue([[.158,.08,.1,.007],[.159,.09,.112,.007],[.18,.091,.113,.006],[.208,.087,.109,.007],[.233,.075,.095,.008],[.255,.052,.067,.009],[.267,.026,.034,.01],[.27,0,0,.01]],36),td,Ke([0,.27,.01],[.009,.005,.009]),...Qu.map(r=>Ri([[0,.27,.01],[r*.041,.253,.055],[r*.062,.216,.08],[r*.066,.163,.084]],.0014)),[Ke([0,.17,.118],[.032,.008,.004]),10066329]);He(Ue([[1.454,.098,.085,-.006],[1.509,.065,.065,-.005],[1.561,.055,.059,-.008],[1.623,.06,.059,-.015]]));const mu=Ue([[.936,.172,.12],[.941,.187,.139],[.955,.186,.14],[.99,.178,.129],[1.015,.184,.133],[1.052,.172,.122],[1.119,.163,.118],[1.208,.175,.123,-.003],[1.301,.204,.134,-.007],[1.364,.221,.143,-.008],[1.407,.221,.137,-.006],[1.45,.23,.112],[1.48,.193,.094,.003],[1.5,.127,.084],[1.517,.061,.065,-.006]],40,.015),Dw=Ri(Array.from({length:15},(r,t)=>{const e=mu.parameters.points.length,i=(t+33)%40*e+10,n=mu.getAttribute("position");return[n.getX(i),n.getY(i),n.getZ(i)+.001]}),.003,42);He(mu,[Ue([[1.497,.108,.09,-.003],[1.513,.092,.082,-.005],[1.524,.076,.074,-.006],[1.524,.059,.06,-.006]],32),12238790]);He(Dw,Ri([[.076,1.374,-.142],[.092,1.387,-.136],[.105,1.39,-.132]],.003),Ri([[.082,1.368,-.141],[.098,1.381,-.135],[.11,1.384,-.131]],.002));const Nw=He(Ue([[.786,0,0,.009],[.799,.117,.058,.009],[.825,.164,.096,.011],[.874,.197,.128,.011],[.91,.195,.134,.009],[.95,.181,.13,.004],[.978,.163,.122]],32,.012));He(Ue([[-.147,.058,.061,0,.036],[-.144,.071,.076,0,.036],[-.122,.071,.078,0,.034],[-.08,.074,.087,0,.025],[-.037,.078,.094,0,.012],[0,.074,.087],[.027,.063,.072,0,-.012],[.046,.043,.047,0,-.027],[.051,0,0,0,-.041]],24,.009));He(Ue([[-.141,.072,.0775,0,.036],[-.134,.072,.078,0,.035]],24,.009));He(Ue([[-.356,0,0,0,.058],[-.344,.033,.036,0,.058],[-.322,.042,.043,0,.058],[-.31,.043,.044,0,.058],[-.274,.045,.049,-.002,.055],[-.218,.054,.061,-.006,.048],[-.168,.059,.064,0,.041],[-.093,.062,.063,0,.03]]));He(Ue([[-.283,.029,.024,-.008,.022],[-.235,.032,.029,-.005,.02],[-.18,.034,.035,0,.018],[-.126,.041,.042,0,.016],[-.074,.048,.05,-.003,.011],[-.032,.047,.048,-.002,.004],[0,.043,.044],[.029,.032,.035],[.042,0,0]]));He(Ue([[-.259,.032,.03,-.006,.021],[-.254,.038,.037,-.006,.021],[-.194,.041,.042,-.001,.018],[-.19,.032,.033,0,.018]]),[Ue([[-.211,.041,.041,-.002,.019],[-.204,.0415,.042,-.002,.019]]),Bo]);He(Ke([0,.014,.008],[.046,.034,.034]),...Array.from({length:4},(r,t)=>{const e=(t-1.5)*.02;return Ri([[e,.009,.029],[e,-.021,.024],[e,-.03,-.002],[e,-.021,-.023],[e,-.007,-.026]],.011)}),Ri([[-.029,.022,-.008],[-.033,.006,-.029],[-.012,-.006,-.034]],.014),Ke([-.012,-.006,-.034],[.013,.013,.013]));He(Ke([0,-.003,0],[.027,.052,.041]),...Array.from({length:4},(r,t)=>Ke([.008,-.062+Math.abs(t-1.4)*.009,(t-1.5)*.018],[.011,.044,.01]).rotateZ(.13)),Ke([.015,-.009,-.039],[.013,.037,.015],.43));const Uw=He(Ue([[-.244,.086,.091,-.009],[-.243,.099,.113,-.005],[-.223,.099,.113,-.004],[-.16,.101,.12],[-.102,.106,.13,.004,-.003],[-.035,.107,.129,.008,-.011],[.018,.094,.104,.008,-.017],[.039,.064,.071,0,-.025]],28,.016));function Vm(r,t,e){const i=r.getAttribute("position"),n=r.getAttribute("normal"),s=new S,o=new S;for(let a=0;a<i.count;a++){const l=i.getY(a)+e,c=Math.max(0,1-Math.abs(l-.865)/.115);o.set((i.getX(a)+t)*.5,0,i.getZ(a)-.007).normalize(),s.fromBufferAttribute(n,a).lerp(o,c).normalize(),n.setXYZ(a,s.x,s.y,s.z)}}const kw=.104,Ow=.91;Vm(Nw,0,0);Vm(Uw,kw,Ow);He(Ri([[.084,-.01,.008],[.101,-.103,.017],[.1,-.174,.012],[.098,-.242,-.004]],.005),Ri([[.084,-.012,-.006],[.101,-.12,.003],[.098,-.24,-.018]],.0025));He(Ue([[-.478,0,0],[-.465,.039,.042,-.003],[-.435,.058,.06,-.004],[-.42,.059,.063,-.004],[-.383,.063,.069,-.007],[-.337,.074,.079,-.009],[-.272,.086,.093,-.008],[-.212,.091,.103,-.004],[-.138,.098,.109]]));He(Ue([[-.417,.035,.039,.005],[-.326,.036,.042,.006],[-.245,.045,.055,.014],[-.181,.059,.07,.02],[-.134,.065,.074,.018],[-.085,.063,.068,.009],[-.04,.058,.06,0],[0,.059,.063,-.004],[.016,.057,.061,-.005],[.041,.044,.046],[.056,0,0]]));He(Ue([[-.427,.044,.05,.005],[-.379,.043,.049,.007],[-.363,.046,.05,.006],[-.347,.041,.048,.005],[-.311,.041,.048,.007],[-.247,.051,.059,.014],[-.236,.05,.061,.015],[-.234,.045,.055,.015]]),[Ue([[-.264,.049,.0575,.013],[-.253,.051,.0595,.014]]),Bo],[Ue([[-.278,.047,.0555,.011],[-.273,.048,.0565,.012]]),Bo]);He([Ue([[0,0,0,-.052],[0,.057,.129,-.052],[.008,.062,.144,-.06],[.015,.063,.146,-.061]],32),Bo],[Ue([[.013,.0635,.146,-.061],[.031,.064,.149,-.062],[.042,.06,.142,-.058],[.045,.053,.131,-.05]],32),14080985],[Ue([[.038,.06,.143,-.058],[.059,.059,.139,-.056],[.074,.058,.125,-.045],[.086,.056,.099,-.021],[.105,.053,.069,.004],[.118,.051,.06,.009],[.121,.042,.051,.01]],32),Iw],[Ke([0,.099,-.068],[.033,.009,.057],-.36),12240074],...Array.from({length:5},(r,t)=>{const e=.092+.0056*t,i=-.108+.014*t;return Ri([[-.028,e-.012,i],[0,e,i+.002],[.028,e-.012,i+.004]],.0026,6)}),[Ri([[.054,.043,-.12],[.061,.058,-.052],[.05,.09,.009],[.036,.092,.06],[0,.092,.079]],.006),Bo]).rotateY(-.09);const Fn=.056,Gm=["right","left","top","bottom","back","front"],Fw=({face:r,x:t,y:e,fx:i},n)=>r==="top"?n.hair:r==="bottom"?n.skin:e<=1?n.hair:e===2?n.accent:r==="back"?e===7?n.skinDark:n.hair:r==="front"?e===3?t===0||t===7?n.hair:n.skin:e===4?t===1||t===6?n.white:t===2||t===5?n.eye:n.skin:e===5?t===3||t===4?n.skinDark:n.skin:e===6&&t>=3&&t<=4?"#8a4b3c":n.skin:i>=5||e===3&&i>=3?n.hair:i===4&&(e===4||e===5)?n.skinDark:n.skin,zw=({face:r,x:t,y:e,w:i},n)=>{if(r==="bottom")return n.shorts;if(r==="top")return t>=3&&t<=4?n.skin:n.shirt;if(e>=10)return e===10?n.shortsDark:n.shorts;if(e===9)return n.shirtDark;const s=t===0||t===i-1;if(r==="front"){if(e===0)return t===2||t===5?n.white:t===3||t===4?n.skin:n.shirt;if((e===1||e===2)&&t===3||e===1&&t===4)return n.white;if(e===3&&t===5)return n.accent}return r==="back"&&e===0&&t>=2&&t<=5?n.white:s?n.shirtDark:n.shirt},Bw=({face:r,y:t},e)=>r==="top"?e.shirt:r==="bottom"?e.skin:t<=1?e.shirt:t===2?e.white:e.skin,Hw=({face:r,x:t,y:e},i)=>r==="top"?i.skin:r==="bottom"?i.skinDark:e===3?i.white:e>=4&&r==="front"&&e===5&&t%2===1?i.skinDark:i.skin,Vw=({face:r,y:t,fx:e},i)=>r==="top"?i.shorts:r==="bottom"?i.skin:t<=2?(r==="left"||r==="right")&&e===1?i.accent:i.shorts:t===3?i.shortsDark:i.skin,Gw=({face:r,x:t,y:e,fx:i},n)=>r==="top"?n.skin:r==="bottom"?n.sole:e<=1?n.skin:e===2?n.accent:e===3?n.white:e===5?n.sole:(r==="left"||r==="right")&&(i===1||i===2)?n.accent:r==="front"&&(t===1||t===2)?"#dedbd2":n.white,Wm=[{name:"head",size:[8,8,8],paint:Fw},{name:"torso",size:[8,12,4],paint:zw},{name:"upperArm",size:[4,6,4],paint:Bw},{name:"forearm",size:[4,6,4],paint:Hw},{name:"thigh",size:[4,6,4],paint:Vw},{name:"shin",size:[4,6,4],paint:Gw}],Ho=64;function Ww(r,t){const[e,i,n]=r.size;return t==="front"||t==="back"?[e,i]:t==="left"||t==="right"?[n,i]:[e,n]}const Xm=(()=>{const r=[];for(const s of Wm)for(const o of Gm){const[a,l]=Ww(s,o);r.push({part:s,face:o,x:0,y:0,w:a,h:l})}const t=[...r].sort((s,o)=>o.h-s.h);let e=0,i=0,n=0;for(const s of t)e+s.w+2>Ho&&(e=0,i+=n,n=0),s.x=e,s.y=i,e+=s.w+2,n=Math.max(n,s.h+2);if(i+n>Ho)throw new Error("体素角色贴图集放不下");return r})(),Sp=new Map;function Xw(r){let t=Sp.get(r.name);if(t)return t;const[e,i,n]=r.size;t=new Ci(e*Fn,i*Fn,n*Fn);const s=t.attributes.uv;return Gm.forEach((o,a)=>{const l=Xm.find(c=>c.part===r&&c.face===o);for(let c=0;c<4;c++){const h=a*4+c,u=s.getX(h),d=s.getY(h);s.setXY(h,(l.x+1+u*l.w)/Ho,1-(l.y+1+(1-d)*l.h)/Ho)}}),s.needsUpdate=!0,Sp.set(r.name,t),t}function $w(r,t,e){const i=Math.sin(r*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)}const es=new pt;function qw(r,t){es.set(r);const e=1+(t-.5)*.1;return es.r=Math.min(1,es.r*e),es.g=Math.min(1,es.g*e),es.b=Math.min(1,es.b*e),`#${es.getHexString()}`}function ro(r,t){return`#${new pt(r).multiplyScalar(t).getHexString()}`}const bp=new Map;function jw(r,t,e){const i=`${r}-${t}-${e}`,n=bp.get(i);if(n)return n;const s={skin:"#d39a72",skinDark:"#b57d58",hair:"#3a2a20",shirt:ro(r,1),shirtDark:ro(r,.78),shorts:ro(t,1),shortsDark:ro(t,.82),accent:ro(e,1),white:"#f2f0ea",sole:"#7d7f84",eye:"#2e3f63"},o=document.createElement("canvas");o.width=o.height=Ho;const a=o.getContext("2d");Xm.forEach((h,u)=>{for(let d=-1;d<=h.h;d++)for(let f=-1;f<=h.w;f++){const m=Math.min(h.w-1,Math.max(0,f)),x=Math.min(h.h-1,Math.max(0,d)),g=h.face==="right"?h.w-1-m:m,p=h.part.paint({face:h.face,x:m,y:x,w:h.w,h:h.h,fx:g},s);a.fillStyle=qw(p,$w(m,x,u)),a.fillRect(h.x+1+f,h.y+1+d,1,1)}});const l=new Vi(o);l.colorSpace=Me,l.magFilter=ze,l.minFilter=ze,l.generateMipmaps=!1;const c=new _e({map:l,roughness:.88,metalness:0});return bp.set(i,c),c}function Es(r,t,e,i=0){const n=new Kt;return n.position.set(t*Fn,e*Fn,i*Fn),r.add(n),n}function cr(r,t,e,i,n){const s=Wm.find(a=>a.name===t),o=new Mt(Xw(s),e);return o.position.set(i*Fn,n*Fn,0),o.castShadow=!0,o.receiveShadow=!0,r.add(o),o}function Yw(r,t=16250350,e=r){const i=jw(r,t,e),n=new Kt,s=Es(n,0,0);cr(s,"torso",i,0,18);const o=Es(s,0,24);cr(o,"head",i,0,4);const a=f=>{const m=Es(s,f*6,22);cr(m,"upperArm",i,0,-1);const x=Es(m,0,-4);cr(x,"forearm",i,0,-3);const g=Es(x,0,-5);return{shoulder:m,elbow:x,palm:g}},l=f=>{const m=Es(s,f*2,12);cr(m,"thigh",i,0,-3);const x=Es(m,0,-6);return cr(x,"shin",i,0,-3),{hip:m,knee:x}},c=a(-1),h=a(1),u=l(-1),d=l(1);return{root:n,body:s,head:o,legL:u.hip,legR:d.hip,shinL:u.knee,shinR:d.knee,armL:c.shoulder,armR:h.shoulder,forearmL:c.elbow,forearmR:h.elbow,racketMount:h.palm,eyeHeight:28*Fn-.02,eyeForward:.06}}function ed(r,t=16250350,e=r){return Yw(r,t,e)}const Ts=13867634,za=13012069,Kw=11894104,wp=15921386,Ep=.7,is=.31,oo=.29,Tp=.0125,Ds=16;let on=null;function Zw(){if(on)return on;const r=document.createElement("canvas");r.width=r.height=Ds;const t=r.getContext("2d");for(let e=0;e<Ds;e++)for(let i=0;i<Ds;i++){const n=Math.sin(i*127.1+e*311.7)*43758.5453,s=Math.round(234+(n-Math.floor(n))*21);t.fillStyle=`rgb(${s},${s},${s})`,t.fillRect(i,e,1,1)}return on=new Vi(r),on.colorSpace=Me,on.magFilter=ze,on.minFilter=ze,on.generateMipmaps=!1,on.wrapS=on.wrapT=mi,on}const Ap=new Map;function Jw(r){let t=Ap.get(r);return t||(t=new _e({color:r,map:Zw(),roughness:.85}),Ap.set(r,t)),t}let kc=0;function Ei(r,t,e,i,n,s,o,a){const l=new Ci(t,e,i),c=l.attributes.uv,h=[[i,e],[i,e],[t,i],[t,i],[t,e],[t,e]],u=kc*5%Ds,d=kc*11%Ds;kc++;for(let m=0;m<6;m++)for(let x=0;x<4;x++){const g=m*4+x;c.setXY(g,(u+c.getX(g)*h[m][0]/Tp)/Ds,(d+c.getY(g)*h[m][1]/Tp)/Ds)}const f=new Mt(l,Jw(n));return f.position.set(s,o,a),r.add(f),f}const $m=new S(0,1,0);class Rp{constructor(t,e){v(this,"group",new Kt);v(this,"upper",new Kt);v(this,"fore",new Kt);v(this,"fist",new Kt);v(this,"open",new Kt);v(this,"side");v(this,"elbow",new S);v(this,"wrist",new S);v(this,"a",new S);v(this,"b",new S);v(this,"c",new S);v(this,"d",new S);v(this,"m",new Dt);this.side=t,this.group.add(this.upper,this.fore,this.fist,this.open),Ei(this.upper,.096,.16,.096,e,0,.08,0),Ei(this.upper,.1,.022,.1,wp,0,.171,0),Ei(this.upper,.082,.13,.082,Ts,0,.235,0),Ei(this.fore,.08,.15,.078,Ts,0,.075,0),Ei(this.fore,.066,.1,.064,Ts,0,.195,0),Ei(this.fore,.074,.036,.072,wp,0,.262,0);const i=-t;Ei(this.fist,.086,.05,.078,Ts,0,.025,0);for(let s=0;s<4;s++){const o=[.05,.052,.05,.046][s];Ei(this.fist,.0215,o,.08,s%2?za:Ts,.032-s*.0215,.002-o/2,0),Ei(this.fist,.016,.012,.01,Kw,.032-s*.0215,-.03,-.043*i)}Ei(this.fist,.024,.058,.022,za,.034,-.008,.047*i),Ei(this.open,.086,.09,.03,Ts,0,0,0);for(let s=0;s<4;s++){const o=[.068,.078,.072,.058][s];Ei(this.open,.0205,o,.026,s%2?za:Ts,(.032-s*.0215)*t,-.045-o/2,0)}const n=Ei(this.open,.024,.06,.024,za,.052*t,-.012,-.004);n.rotation.z=.5*t}grip(t,e,i,n){this.fist.visible=!0,this.open.visible=!1,this.solveElbow(i,t);const s=this.a.copy(this.elbow).sub(t);if(s.addScaledVector(e,-s.dot(e)),s.lengthSq()<1e-6&&s.set(0,-1,0).addScaledVector(e,-e.y),s.normalize(),n){const a=this.b.crossVectors(e,s).multiplyScalar(-this.side),l=this.c.copy(n).addScaledVector(e,-n.dot(e));if(l.lengthSq()>1e-6){l.normalize();const c=Math.atan2(e.dot(this.d.crossVectors(a,l)),a.dot(l));s.applyAxisAngle(e,Q.clamp(c,-Ep,Ep))}}const o=this.b.crossVectors(e,s);this.m.makeBasis(e,s,o),this.fist.quaternion.setFromRotationMatrix(this.m),this.fist.position.copy(t),this.wrist.copy(t).addScaledVector(s,.05),this.chain(i,this.wrist)}reach(t,e,i,n=!1){this.fist.visible=!1,this.open.visible=!0;const s=this.a.copy(e).negate(),o=this.b.copy($m).addScaledVector(s,-s.y);o.lengthSq()<1e-6&&o.set(0,0,1),o.normalize();const a=this.c.crossVectors(s,o);n&&(a.negate(),o.negate()),this.m.makeBasis(a,s,o),this.open.quaternion.setFromRotationMatrix(this.m),this.open.position.copy(t),this.wrist.copy(t).addScaledVector(s,.048),this.chain(i,this.wrist)}chain(t,e){this.solveElbow(t,e),Cp(this.upper,t,this.elbow,is,this.c),Cp(this.fore,this.elbow,e,oo,this.c)}solveElbow(t,e){const i=this.c.copy(e).sub(t),n=Math.max(1e-4,i.length());if(i.divideScalar(n),n>=is+oo-.001){this.elbow.copy(t).addScaledVector(i,n*is/(is+oo));return}const s=(is*is-oo*oo+n*n)/(2*n),o=Math.sqrt(Math.max(0,is*is-s*s)),a=this.b.set(.55*this.side,-1,.2);a.addScaledVector(i,-a.dot(i)).normalize(),this.elbow.copy(t).addScaledVector(i,s).addScaledVector(a,o)}}function Cp(r,t,e,i,n){const s=n.copy(e).sub(t),o=Math.max(1e-4,s.length());r.position.copy(t),r.quaternion.setFromUnitVectors($m,s.divideScalar(o)),r.scale.set(1,o/i,1)}const Oc={ready:Ot(Z(.17,-.52,-.36),B(.02,.72,-.7),B(.35,.3,1),Z(0,0,0),B(.55,.45,-.45)),turn:Ot(Z(.2,-.5,-.42),B(.3,.85,.25),B(-.3,0,-1),Z(0,0,0),B(1,0,0)),fore:{back:Ot(Z(.4,-.36,-.1),B(.55,.45,.7),B(0,-.2,-1),Z(.3,-.25,-.55),B(.85,.15,-.5)),drop:Ot(Z(.44,-.58,-.3),B(.6,-.15,.6),B(0,.3,-1),Z(.02,-.36,-.46),B(.5,.2,-.85)),contact:Ot(Z(0,0,0),B(.85,.08,-.5),B(0,0,-1),Z(-.3,-.44,-.38),B(-.25,.25,-1)),through:Ot(Z(.02,-.3,-.62),B(.2,.5,-.85),B(-1,0,-.2),Z(-.34,-.46,-.3),B(-.3,.2,-1)),finish:Ot(Z(.08,-.3,-.52),B(-.92,-.04,.38),B(0,-1,.1),Z(-.32,-.56,-.3),B(.35,.25,-1))},slice:{back:Ot(Z(.36,-.16,-.14),B(.45,.8,.4),B(0,0,-1),Z(.3,-.23,-.55),B(.85,.15,-.5)),drop:Ot(Z(.42,-.3,-.4),B(.8,.25,.2),B(0,.2,-1),Z(-.13,-.3,-.48),B(0,.2,-1)),through:Ot(Z(.05,-.42,-.65),B(.5,-.1,-.85),B(-.3,.5,-.8),Z(-.34,-.42,-.32),B(-.3,.2,-1)),finish:Ot(Z(-.2,-.48,-.45),B(-.3,-.25,-.92),B(0,1,-.3),Z(-.36,-.56,-.28),B(.35,.25,-1))},overShoulder:Ot(Z(-.24,-.2,-.3),B(-.55,.7,.45),B(-.4,-.2,-1),Z(-.32,-.56,-.3),B(.35,.25,-1)),lobFinish:Ot(Z(-.12,-.02,-.42),B(-.3,.9,.2),B(0,.4,-1),Z(-.32,-.56,-.3),B(.35,.25,-1)),throat:.25,twoHand:.144},Fc=Ot(Z(.16,-.5,-.3),B(-.1,.35,-1),B(-1,.1,-.1),Z(0,-.3,-.52),B(.3,.2,-1)),Qw=Ot(Z(.34,-.72,-.05),B(.2,-.55,.8),B(1,0,.2),Z(0,-.55,-.42),B(.1,-.2,-1)),zc=Ot(Z(.3,-.05,.25),B(-.1,.7,.7),B(1,0,-.2),Z(-.07,-.18,-.5),B(.05,.35,-1)),t2=Ot(Z(.32,-.15,.3),B(-.2,-.9,.35),B(.9,0,-.4),Z(-.12,-.35,-.45),B(.2,-.1,-1)),e2=Ot(Z(0,0,0),B(-.5,.55,-.65),B(0,-.87,-.49),Z(-.15,-.45,-.42),B(.3,-.1,-.95)),i2=Ot(Z(.18,-.3,-.45),B(.35,-.6,-.7),B(.8,.3,-.5),Z(-.18,-.5,-.4),B(.4,0,-.9)),n2=Ot(Z(-.12,-.55,-.38),B(-.75,-.45,.3),B(-.2,.3,-.9),Z(-.3,-.55,-.3),B(.3,-.2,-.9));class s2{constructor(){v(this,"pose",ki(Fc));v(this,"hit",ki(e2));v(this,"tossKeys",[Fc,Qw,zc]);v(this,"tossTimes",[0,.2,Fl]);v(this,"strikeKeys",[zc,t2,this.hit,i2,n2]);v(this,"strikeTimes",[0,.075,zo,.26,Ju]);v(this,"curve",new Hn([Z(0,0,0),Z(0,0,0),Z(0,0,0),Z(0,0,0),Z(0,0,0)],!1,"centripetal"));v(this,"tmp",new S);v(this,"palm",!0)}get palmUp(){return this.palm}evaluate(t,e,i){if(t.phase==="stance"||t.phase==="trophy"){Fo(this.pose,t.phase==="stance"?Fc:zc),this.palm=!0;return}if(t.phase==="toss"){this.blend(this.tossKeys,this.tossTimes,t.t),this.palm=!0;return}e.updateMatrixWorld();const n=e.worldToLocal(this.tmp.copy(t.contactWorld)),s=Q.clamp(n.length(),.65,1);n.z>-.1&&n.set(.1,.25,-1),this.hit.p.copy(n.normalize().multiplyScalar(s)).addScaledVector(this.hit.d,-i),this.blend(this.strikeKeys,this.strikeTimes,t.t),this.palm=!1}blend(t,e,i){let n=0;for(;n<t.length-2&&i>=e[n+1];)n++;const s=Q.clamp((i-e[n])/(e[n+1]-e[n]),0,1),o=Q.smoothstep(s,0,1),a=this.curve.points;a.length=t.length,t.forEach((u,d)=>a[d]?a[d].copy(u.p):a[d]=u.p.clone()),this.curve.getPoint((n+s)/(t.length-1),this.pose.p);const l=t[n],c=t[n+1],h=this.pose;h.d.lerpVectors(l.d,c.d,o).normalize(),h.n.lerpVectors(l.n,c.n,o).normalize(),h.h.lerpVectors(l.h,c.h,o),h.f.lerpVectors(l.f,c.f,o).normalize(),h.g=0}}const r2=.056,Pp=Z(-.22,-.5,.04),Lp=Z(.22,-.5,.04),Ba=Z(.22,.08,-.22),Ha=Z(.06,0,.12),o2=.8;class a2{constructor(t){v(this,"group",new Kt);v(this,"yaw",0);v(this,"roll",0);v(this,"racket",null);v(this,"racketHeadY",.5);v(this,"left");v(this,"right");v(this,"stroke",new Fm(Oc));v(this,"serve",new s2);v(this,"ball");v(this,"palmN",new S);v(this,"shoulderL",new S);v(this,"shoulderR",new S);v(this,"palm",new S);v(this,"tmpM",new Dt);v(this,"tmpV",new S);v(this,"tmpG",new S);v(this,"x",new S);v(this,"z",new S);this.group.visible=!1,this.left=new Rp(-1,t),this.right=new Rp(1,t),this.group.add(this.left.group,this.right.group),this.ball=new Mt(Fr(Oe*1.25),Or()),this.ball.visible=!1,this.group.add(this.ball)}ballWorld(t){return this.ball.getWorldPosition(t)}setRacket(t){this.racket&&this.group.remove(this.racket),this.racket=t.clone(!0),this.racket.position.set(0,0,0),this.racket.quaternion.identity(),this.racketHeadY=t.userData.headCenterY??.5,this.group.add(this.racket)}update(t,e,i,n=null){if(n)return this.updateServe(t,e,n);this.ball.visible=!1,this.stroke.update(t,i,d=>{e.updateMatrixWorld();const f=e.worldToLocal(this.tmpV.copy(i.contactWorld));f.z>-.15&&f.set(.55*i.side,-.35,-.6),d.p.copy(f.normalize().multiplyScalar(o2)).addScaledVector(d.d,-this.racketHeadY)});const{turn:s,turnSide:o}=this.stroke,a=o===1?Ba:this.tmpV.set(-Ha.x,Ha.y,Ha.z);this.shoulderL.copy(Pp).addScaledVector(a,s);const l=o===1?Ha:this.tmpV.set(-Ba.x,Ba.y,Ba.z);this.shoulderR.copy(Lp).addScaledVector(l,s),this.apply();let c=0,h=0;if(i.charging)c=-.16*i.side,h=.035*i.side;else if(i.swingT>=0){const d=Q.smoothstep(i.swingT,0,1);c=Q.lerp(-.16,.12,d)*i.side,h=Q.lerp(.035,-.02,d)*i.side}const u=1-Math.exp(-t*9);this.yaw+=(c-this.yaw)*u,this.roll+=(h-this.roll)*u}updateServe(t,e,i){this.serve.evaluate(i,e,this.racketHeadY);const n=i.phase==="stance"?1-Math.exp(-t*10):i.phase==="strike"?1:1-Math.exp(-t*30),s=this.stroke.cur,o=this.serve.pose;s.p.lerp(o.p,n),s.h.lerp(o.h,n),s.d.lerp(o.d,n).normalize(),s.n.lerp(o.n,n).normalize(),s.f.lerp(o.f,n).normalize(),s.g+=(o.g-s.g)*n,this.stroke.slice=!0,this.stroke.mirror=!1,this.stroke.turn=0,this.shoulderL.copy(Pp),this.shoulderR.copy(Lp),this.apply(this.serve.palmUp);const a=i.phase==="stance"||i.phase==="toss"&&i.t<Fl;if(this.ball.visible=a,a){const c=s.f;this.palmN.set(0,1,0).addScaledVector(c,-c.y).normalize(),this.ball.position.copy(s.h).addScaledVector(c,.025).addScaledVector(this.palmN,.055)}const l=1-Math.exp(-t*9);this.yaw+=(0-this.yaw)*l,this.roll+=(0-this.roll)*l}apply(t=!1){const{p:e,d:i,n,h:s,f:o,g:a,go:l}=this.stroke.cur;this.racket&&(this.z.copy(n).addScaledVector(i,-n.dot(i)).normalize(),this.x.crossVectors(i,this.z),this.tmpM.makeBasis(this.x,i,this.z),this.racket.quaternion.setFromRotationMatrix(this.tmpM),this.racket.position.copy(e));const{slice:c,mirror:h}=this.stroke,u=h&&a>.5&&l<(Oc.throat+Oc.twoHand)/2;h?mp(this.palm,i,this.tmpV.copy(n).negate(),-Math.PI/4):mp(this.palm,i,n,c?-Math.PI/4:Math.PI/4),this.right.grip(this.tmpV.copy(e).addScaledVector(i,r2),i,this.shoulderR,this.palm);const d=this.tmpG.copy(e).addScaledVector(i,l);d.lerpVectors(s,d,a),a>.5?this.left.grip(d,i,this.shoulderL,u?n:void 0):this.left.reach(d,o,this.shoulderL,t)}}const l2=.06,ds=.7,c2=.05,h2=.8,u2=.25,d2={drive:.025,flat:.025,slice:.018,lob:.015,drop:.012},f2=.04;class p2{constructor(){v(this,"value",1);v(this,"boost",0);v(this,"cap",1);v(this,"spentTotal",0);v(this,"inRally",!1);v(this,"rest",0)}spend(t){this.spentTotal+=Math.min(t,this.value),this.value=Math.max(0,this.value-t),this.rest=0}spendHit(t,e){this.spend(d2[t]*(.6+.8*e))}spendServe(){this.spend(f2)}update(t,e){const i=Q.clamp(e,0,1),n=Math.max(0,i-ds)/(1-ds);if(n>.01&&this.spend(l2*n*(1-.3*this.boost)*t),this.rest+=t,this.rest>h2){const s=this.inRally?u2:1;this.value=Math.min(1,this.value+c2*s*(1+1.5*this.boost)*(1-i)*t)}this.value=Math.min(this.value,this.cap)}get fatigue(){return Q.clamp((.5-this.value)/.5,0,1)}reset(){this.value=this.cap,this.rest=0}}const Bc=.4,Nn=.2,fs=5.2,m2={1:.75,[-1]:.62},g2=.45,v2=1,Ip=new Bi().setFromEuler(new Hi(2.9,0,0)),x2=new S;class qm{constructor(t,e){v(this,"rig");v(this,"root");v(this,"velocity",new S);v(this,"racketSpec");v(this,"racketStats");v(this,"racketObj",null);v(this,"walkPhase",0);v(this,"moveMul",1);v(this,"facing",0);v(this,"swingTime",-1);v(this,"swingSide",1);v(this,"swingShot","drive");v(this,"charging",!1);v(this,"charge",0);v(this,"contactResolved",!1);v(this,"firstPerson",!1);v(this,"inPlay",!1);v(this,"crouch",0);v(this,"fp");v(this,"body",new Lw);v(this,"contactLocal",new S);v(this,"contactAim",new S);v(this,"hasContactAim",!1);v(this,"prepSide",1);v(this,"prepShot","drive");v(this,"contactTmp",new S);v(this,"stamina",new p2);v(this,"servePhase",null);v(this,"serveT",0);v(this,"serveBall",new S);v(this,"hasServeBall",!1);v(this,"heldBall");v(this,"serveContact",new S);v(this,"serveBallLocal",new S);v(this,"serveWorld",new S);this.rig=ed(t),this.root=this.rig.root,this.fp=new a2(t),this.setRacket(e);const i=this.rig.racketMount.position;this.heldBall=new Mt(Fr(Oe*1.25),Or()),this.heldBall.position.set(-i.x,i.y-.075,i.z),this.heldBall.castShadow=!0,this.heldBall.visible=!1,this.rig.forearmL.add(this.heldBall)}serveStance(){this.servePhase||this.setServe("stance")}startToss(){this.setServe("toss")}get tossDue(){return this.servePhase==="toss"&&this.serveT>=Fl}releaseToss(){this.setServe("trophy")}startServeSwing(){this.stamina.spendServe(),this.setServe("strike"),this.contactResolved=!1,this.hasContactAim=!1}get serveContactDue(){return this.servePhase==="strike"&&!this.contactResolved&&this.serveT>=zo-1e-6}cancelServe(){this.servePhase=null,this.hasServeBall=!1,this.heldBall.visible=!1}heldBallWorld(t){return this.firstPerson?this.fp.ballWorld(t):this.heldBall.getWorldPosition(t)}tossApexWorld(t){return this.root.updateMatrixWorld(),this.root.localToWorld(t.copy(gp))}setServe(t){this.servePhase=t,this.serveT=0,this.heldBall.visible=t==="stance"||t==="toss",t!=="trophy"&&t!=="strike"&&(this.hasServeBall=!1)}get position(){return this.root.position}get swinging(){return this.swingTime>=0}setRacket(t){this.racketSpec=t,this.racketStats=Om(t);const e=uu(t);this.mountRacket(e),t.imageDataUrl&&gw(t.imageDataUrl).then(i=>{Db(e,i),this.racketObj===e&&this.fp.setRacket(e)}).catch(()=>console.warn("球拍图片读取失败")),t.glbDataUrl&&vw(t.glbDataUrl).then(i=>this.racketSpec===t&&this.mountRacket(i)).catch(()=>console.warn("球拍模型读取失败，继续使用默认模型"))}mountRacket(t){this.racketObj&&this.rig.racketMount.remove(this.racketObj),this.racketObj=t,this.rig.racketMount.add(t),this.fp.setRacket(t),this.body.setRacket(t),t.quaternion.copy(Ip)}move(t,e,i=1,n=!0,s=!0){this.moveMul=i;const o=1-.2*this.stamina.fatigue,a=fs*i*(s?1:ds)*o*(this.swinging?.35:1)*(this.charging?.6:1),l=t.x*a,c=t.z*a,h=1-Math.exp(-e*12);if(this.velocity.x+=(l-this.velocity.x)*h,this.velocity.z+=(c-this.velocity.z)*h,this.root.position.addScaledVector(this.velocity,e),n&&Math.hypot(this.velocity.x,this.velocity.z)>.3){const u=Math.atan2(-this.velocity.x,-this.velocity.z),d=Q.euclideanModulo(u-this.facing+Math.PI,Math.PI*2)-Math.PI;this.facing+=d*Math.min(1,e*10)}this.root.rotation.y=this.facing}eyePosition(t=new S){const e=this.rig.eyeForward;return t.set(this.root.position.x-Math.sin(this.facing)*e,this.root.position.y+this.rig.eyeHeight+this.rig.body.position.y,this.root.position.z-Math.cos(this.facing)*e)}setFirstPerson(t){this.firstPerson=t,this.rig.head.visible=!t,this.rig.armL.visible=!t,this.rig.armR.visible=!t,this.fp.group.visible=t}updateView(t,e){if(!this.firstPerson)return;const i=this.swinging?this.swingSide:this.prepSide;let n=null;if(this.servePhase){const s=this.serveInput().contact;this.root.updateMatrixWorld(),n={phase:this.servePhase,t:this.serveT,contactWorld:this.root.localToWorld(this.serveWorld.copy(s))}}this.fp.update(t,e,{charging:this.charging,swingT:this.swinging?Math.min(1,this.swingTime/Bc):-1,side:i,shot:this.swinging?this.swingShot:this.prepShot,contactWorld:this.visualContact(i,this.contactTmp)},n)}faceAngle(t){this.facing=t,this.root.rotation.y=t}beginCharge(t="drive"){this.swinging||(this.charging=!0,this.charge=0,this.prepShot=t)}startSwing(t,e){this.stamina.spendHit(e,this.charge),this.charging=!1,this.swingTime=0,this.swingSide=t,this.swingShot=e,this.contactResolved=!1,this.hasContactAim=!1}aimContact(t){this.contactAim.copy(t),this.hasContactAim=!0}visualContact(t,e=new S){if(this.contactPoint(t,e),!this.hasContactAim)return e;const i=Math.cos(this.facing),n=-Math.sin(this.facing),s=Q.clamp((this.contactAim.x-e.x)*i+(this.contactAim.z-e.z)*n,-.25,.25);return e.x+=i*s,e.z+=n*s,e.y=Q.clamp(this.contactAim.y,.3,2.2),e}contactPoint(t,e=new S){const i=t*m2[t],n=g2,s=Math.sin(this.facing),o=Math.cos(this.facing);return e.set(this.root.position.x+i*o-n*s,v2,this.root.position.z-i*s-n*o)}serveInput(){const t=this.serveContact.copy(gp);t.y=vp-.03,this.hasContactAim&&(this.root.worldToLocal(t.copy(this.contactAim)),t.x=Q.clamp(t.x,.05,.45),t.y=Q.clamp(t.y,1.9,vp),t.z=Q.clamp(t.z,-.6,-.2));const e=this.hasServeBall?this.root.worldToLocal(this.serveBallLocal.copy(this.serveBall)):null;return{phase:this.servePhase,t:this.serveT,contact:t,ball:e}}netState(){const t=s=>Math.round(s*1e3)/1e3,e=this.root.position,i=this.serveBall,n=this.contactAim;return[t(e.x),t(e.z),t(this.facing),t(this.velocity.x),t(this.velocity.z),this.charging?1:0,t(this.charge),t(this.swingTime),this.swingSide,this.swingShot,this.prepSide,this.prepShot,this.servePhase,t(this.serveT),this.hasServeBall?1:0,t(i.x),t(i.y),t(i.z),this.hasContactAim?1:0,t(n.x),t(n.y),t(n.z),t(this.stamina.value)]}applyNetState(t,e=0){const i=s=>t[s];this.velocity.set(i(3),0,i(4)),this.root.position.set(i(0)+i(3)*e,this.root.position.y,i(1)+i(4)*e),this.faceAngle(i(2)),this.charging=i(5)===1,this.charge=i(6),this.swingTime=i(7)<0?-1:i(7)+e,this.swingSide=i(8),this.swingShot=t[9],this.prepSide=i(10),this.prepShot=t[11];const n=t[12];n!==this.servePhase&&(this.servePhase=n,this.heldBall.visible=n==="stance"||n==="toss"),this.serveT=i(13)+(n?e:0),this.hasServeBall=i(14)===1,this.serveBall.set(i(15),i(16),i(17)),this.hasContactAim=i(18)===1,this.contactAim.set(i(19),i(20),i(21)),this.stamina.value=i(22)}update(t,e=1){const{body:i,legL:n,legR:s,armL:o,armR:a}=this.rig;this.charging&&(this.charge=Math.min(1,this.charge+t/.8*e));const l=Math.hypot(this.velocity.x,this.velocity.z);this.stamina.update(t,l/(fs*this.moveMul));const c=Math.min(1,l/fs);this.walkPhase+=t*(4+l*1.6);const h=Math.sin(this.walkPhase)*.7*c;n.rotation.x=h,s.rotation.x=-h,i.position.y=Math.abs(Math.sin(this.walkPhase))*.05*c;const{shinL:u,shinR:d}=this.rig,f=this.swinging?this.swingSide:this.prepSide;this.root.updateMatrixWorld(),this.root.worldToLocal(this.visualContact(f,this.contactLocal)),this.contactLocal.y=Q.clamp(this.contactLocal.y,.62,1.55);const m=Q.clamp((.95-this.contactLocal.y)/.33,0,1);this.crouch=Q.lerp(this.crouch,this.charging||this.swinging?.35+.5*m:0,Math.min(1,t*10));const x=this.crouch,g=.08+.65*Math.max(0,-Math.sin(this.walkPhase-.4))*c,p=.08+.65*Math.max(0,Math.sin(this.walkPhase-.4))*c;u.rotation.x=Q.lerp(u.rotation.x,-Math.max(g,x),Math.min(1,t*14)),d.rotation.x=Q.lerp(d.rotation.x,-Math.max(p,x),Math.min(1,t*14)),i.position.y-=x*.12;const y=this.inPlay||this.firstPerson||this.swinging||this.charging;if(this.swinging&&(this.swingTime+=t,this.swingTime>=Bc&&(this.swingTime=-1,this.hasContactAim=!1)),this.servePhase&&(this.serveT+=t,this.servePhase==="strike"&&this.serveT>=Ju&&this.cancelServe()),y){const M=f;this.body.update(t,this.rig,this.racketObj,{charging:this.charging,swingT:this.swinging?Math.min(1,this.swingTime/Bc):-1,side:M,shot:this.swinging?this.swingShot:this.prepShot},this.contactLocal,this.firstPerson,this.servePhase?this.serveInput():null)}else{const M=Math.min(1,t*10);i.rotation.y=Q.lerp(i.rotation.y,0,M),i.rotation.x=Q.lerp(i.rotation.x,0,M),i.rotation.z=Q.lerp(i.rotation.z,0,M),i.position.x=Q.lerp(i.position.x,0,M),i.position.z=Q.lerp(i.position.z,0,M),n.rotation.z=s.rotation.z=Q.lerp(n.rotation.z,0,M),this.rig.head.rotation.y=Q.lerp(this.rig.head.rotation.y,0,M),this.rig.head.rotation.x=Q.lerp(this.rig.head.rotation.x,0,M),this.rig.head.rotation.z=Q.lerp(this.rig.head.rotation.z,0,M),n.rotation.y=s.rotation.y=Q.lerp(n.rotation.y,0,M),a.rotation.set(Q.lerp(a.rotation.x,.7+h*.2,M),Q.lerp(a.rotation.y,0,M),Q.lerp(a.rotation.z,0,M)),o.rotation.set(Q.lerp(o.rotation.x,-h*.7,M),Q.lerp(o.rotation.y,0,M),Q.lerp(o.rotation.z,0,M)),this.rig.forearmR.rotation.set(Q.lerp(this.rig.forearmR.rotation.x,.3,M),0,0),this.rig.forearmL.rotation.set(Q.lerp(this.rig.forearmL.rotation.x,.25+.2*c,M),0,0),this.racketObj&&(this.racketObj.quaternion.slerp(Ip,1-Math.exp(-t*18)),this.racketObj.position.lerp(x2,M))}}}const cs=Oe*.6;function Hc(r){return r>=0?"near":"far"}function jm(r,t,e,i,n){const s=i==="near"?1:-1,o=s*e;if(o<0)return{inside:!1,margin:o,axis:"z",value:0};const a=n+cs-o;return r<=a?{inside:r>=0,margin:r,axis:"x",value:t}:{inside:a>=0,margin:a,axis:"z",value:s*n}}function id(r,t,e,i=!1){const n=i?dt.halfDoubles:dt.halfSingles;return jm(n+cs-Math.abs(r),r<0?-n:n,t,e,dt.halfLength)}function y2(r,t,e,i=!1){return id(r,t,e,i).inside}function _2(r,t,e,i){const n=(e==="near"?1:-1)*(i==="deuce"?1:-1),s=n*r,o=dt.lineWidth/2,a=o+cs+s,l=dt.halfSingles+cs-s,c=a<l?-n*o:n*dt.halfSingles;return jm(Math.min(a,l),c,t,e,dt.serviceLine+o)}const gu={speedKmh:75,spin:"topspin",spinRpm:1500,interval:2.8,placement:"center",depth:"deep",height:1,surface:"hard"},Dp=[{id:"free",name:"自由练习",config:{}},{id:"forehand",name:"底线正手",config:{placement:"forehand",speedKmh:80,spin:"topspin",depth:"deep"}},{id:"backhand",name:"底线反手",config:{placement:"backhand",speedKmh:78,spin:"topspin",depth:"deep"}},{id:"side",name:"左右调动",config:{placement:"alternate",speedKmh:85,interval:2.4,depth:"deep"}},{id:"volley",name:"网前截击",config:{placement:"random",speedKmh:65,spin:"flat",depth:"deep",interval:2.4},playerZ:3.2},{id:"overhead",name:"高压球",config:{placement:"center",speedKmh:40,spin:"topspin",spinRpm:800,depth:"mid",height:1},playerZ:5},{id:"return",name:"接发球",config:{placement:"random",speedKmh:150,spin:"flat",depth:"short",height:2.7,interval:3.6}}],M2={center:"中路",random:"随机",alternate:"左右调动",forehand:"正手位",backhand:"反手位"},Np="ui:machinePanelOpen",S2=`<svg viewBox="0 0 64 64" aria-hidden="true">
  <defs>
    <radialGradient id="bm-felt" cx="36%" cy="30%" r="75%">
      <stop offset="0" stop-color="#f6ff9a" />
      <stop offset="0.5" stop-color="#d6ee3c" />
      <stop offset="1" stop-color="#94b51a" />
    </radialGradient>
  </defs>
  <circle cx="32" cy="32" r="30" fill="url(#bm-felt)" />
  <path d="M9.5 13 C25 22 25 42 9.5 51" fill="none" stroke="#fdfdf0" stroke-width="3.4" stroke-linecap="round" />
  <path d="M54.5 13 C39 22 39 42 54.5 51" fill="none" stroke="#fdfdf0" stroke-width="3.4" stroke-linecap="round" />
</svg>`;function b2(r,t,e,i=!0){r.classList.add("bm-panel"),r.innerHTML=`
    <button class="bm-ball" aria-label="发球机设置">${S2}</button>
    <div class="bm-body">
    <h3>发球机设置</h3>
    <label>训练课程</label>
    <select data-k="drill">${Dp.map(l=>`<option value="${l.id}">${l.name}</option>`).join("")}</select>
    <label>球速 <b data-v="speedKmh"></b> km/h</label>
    <input type="range" data-k="speedKmh" min="40" max="160" step="5" />
    <label>旋转</label>
    <select data-k="spin">
      <option value="flat">平击</option><option value="topspin">上旋</option><option value="slice">下旋（切削）</option>
    </select>
    <label>转速 <b data-v="spinRpm"></b> rpm</label>
    <input type="range" data-k="spinRpm" min="0" max="3000" step="100" />
    <label>出球间隔 <b data-v="interval"></b> 秒</label>
    <input type="range" data-k="interval" min="1.2" max="5" step="0.1" />
    <label>落点</label>
    <select data-k="placement">${Object.entries(M2).map(([l,c])=>`<option value="${l}">${c}</option>`).join("")}</select>
    <label>深度</label>
    <select data-k="depth"><option value="deep">深球</option><option value="mid">中场</option><option value="short">浅球</option></select>
    <label>场地</label>
    <select data-k="surface">${Am.map(l=>`<option value="${l}">${zi[l].name}</option>`).join("")}</select>
    <label class="check"><input type="checkbox" data-a="assist"${i?" checked":""} /> 击球辅助（站位黄圈 + 松手时机圈）</label>
    <div class="row"><button data-act="tutorial">新手教程</button><button data-act="toggle">暂停发球机</button></div>
    <div class="hint">对面三个黄圈是目标靶区，打进圈里得分更高。点右上角的网球或按 P 收起。</div>
    </div>`;const n=()=>{r.querySelectorAll("[data-k]").forEach(l=>{const c=l.dataset.k;c!=="drill"&&(l.value=String(t[c]))}),r.querySelectorAll("[data-v]").forEach(l=>{l.textContent=String(t[l.dataset.v])})};n(),r.addEventListener("input",l=>{const c=l.target,h=c.dataset.k;if(h){if(h==="drill"){const u=Dp.find(d=>d.id===c.value);Object.assign(t,gu,{surface:t.surface},u.config),e.onDrill(u)}else{const u=c instanceof HTMLInputElement&&c.type==="range";t[h]=u?Number(c.value):c.value}n(),e.onChange(t)}}),r.addEventListener("change",l=>l.target.blur()),r.querySelector('[data-a="assist"]').addEventListener("change",l=>{e.onAssist(l.target.checked)}),r.querySelector('[data-act="tutorial"]').addEventListener("click",l=>{l.target.blur(),o(!1),e.onTutorial()}),r.querySelector('[data-act="toggle"]').addEventListener("click",l=>{const c=e.onToggle();l.target.textContent=c?"暂停发球机":"启动发球机",l.target.blur()});const s=r.querySelector(".bm-ball"),o=(l,c=!0)=>{r.classList.toggle("collapsed",!l),s.setAttribute("aria-expanded",String(l)),s.title=l?"收起（P）":"发球机设置（P）",c&&We(Np,l),l&&document.pointerLockElement&&document.exitPointerLock()};o(Be(Np,!1),!1),s.addEventListener("click",()=>{o(r.classList.contains("collapsed")),s.blur()});const a=l=>{if(!s.isConnected)return window.removeEventListener("keydown",a);l.code==="KeyP"&&!l.repeat&&o(r.classList.contains("collapsed"))};window.addEventListener("keydown",a)}const w2=ee.halfZ-1,E2=.8,T2=18;class Ym{constructor(t,e,i){v(this,"stance",!0);v(this,"timing",!0);v(this,"onSpot",!1);v(this,"forceSide",0);v(this,"feedback",null);v(this,"group",new Kt);v(this,"spot");v(this,"spotDot");v(this,"pass");v(this,"el");v(this,"outer");v(this,"label");v(this,"samples",[]);v(this,"events",[]);v(this,"ball",null);v(this,"hitBy",-2);v(this,"replan",0);v(this,"plan",null);v(this,"over",!1);v(this,"spotPos",new S);v(this,"anchor",new S);v(this,"ballAt",new S);v(this,"tmp",new S);v(this,"needSprint",!1);v(this,"wasSwinging",!1);v(this,"frozen",0);this.court=t,this.camera=e;const n=(s,o)=>new Ne({color:s,transparent:!0,opacity:o,side:we,depthWrite:!1});this.spot=new Mt(new Vn(.3,.42,36),n(16767050,.95)),this.spotDot=new Mt(new Xo(.09,20),n(16767050,.95)),this.pass=new Mt(new Vn(.08,.13,24),n(16777215,.9));for(const s of[this.spot,this.spotDot,this.pass])s.rotation.x=-Math.PI/2,s.renderOrder=2,this.group.add(s);this.group.visible=!1,t.group.add(this.group),this.el=i.layer("assist-ring"),this.el.innerHTML='<div class="in"></div><div class="out"></div><div class="label"></div>',this.outer=this.el.querySelector(".out"),this.label=this.el.querySelector(".label"),this.el.hidden=!0}hide(){this.group.visible=!1,this.el.hidden=!0,this.onSpot=!1,this.ball=null,this.plan=null,this.frozen=0}update(t,e){const i=e==null?void 0:e.me,n=!!i&&i.swinging,s=n&&!this.wasSwinging;if(this.wasSwinging=n,!e||!e.ball){this.frozen>0?(this.frozen-=t,this.frozen<=0&&(this.el.hidden=!0)):this.el.hidden=!0,this.group.visible=!1,this.onSpot=!1,this.needSprint=!1,this.ball=null,this.plan=null;return}const o=e.ball;if(this.court.toWorld(o.state.pos,this.ballAt),(o!==this.ball||o.lastHitBy!==this.hitBy)&&(this.ball=o,this.hitBy=o.lastHitBy,this.replan=0,this.plan=null,this.over=!1),this.replan-=t,this.replan<=0){this.predict(o);const a=this.plan?this.plan.age-o.age:1/0;a<-.15?(this.over=!0,this.plan=null):!this.over&&a>.45&&this.choose(e),this.replan=.05}this.updateSpot(t,e),this.updateTiming(t,e,s)}predict(t){const e=Ol(t.state),i=this.samples;i.length=0;let n=t.bounces,s=t.age;for(let o=0;o<720;o++){this.events.length=0,zr(e,Mi,this.court.surface,this.events),s+=Mi;for(const a of this.events){if(a.type==="net"&&!a.over){i.length=0;return}a.type==="bounce"&&n++}if(n>=2||Math.abs(e.pos.z)>ee.halfZ)break;o%2===1&&i.push({age:s,x:e.pos.x,y:e.pos.y,z:e.pos.z,vy:e.vel.y,vz:e.vel.z,bounces:n})}}choose(t){const e=t.ball,i=t.side==="near"?1:-1,n=this.court.toLocal(t.me.position,this.tmp),s=n.x,o=n.z,a=new S;let l=null;for(const c of this.samples){const h=c.bounces===0;if(h&&(!t.volley||c.z*i<1.5||c.z*i>7||c.y<.6||c.y>2.2)||c.y<.25||c.y>2.5||c.z*i<.5||c.z*i>w2||Math.abs(c.x)>ee.halfX-.6)continue;const u=c.age-e.age;if(!(u<Nn+.05))for(const d of[1,-1]){if(this.forceSide&&d!==this.forceSide)continue;t.me.contactPoint(d,a).sub(t.me.position);const f=Q.clamp(c.x-a.x,-9.145+.5,ee.halfX-.5),m=i*Q.clamp((c.z-a.z)*i,.8,ee.halfZ-.4),x=Math.hypot(f-s,m-o),g=u-Nn-.12-x/fs;let p=Math.max(0,Math.abs(c.y-1.1)-.2)*1.2+Math.max(0,c.y-1.7)*2+Math.max(0,m*i-(dt.halfLength+2))*.7+(c.vy>0?.35:0)+u*.12+(d===-1?.25:0)+(h?.9:0);g<0&&(p+=10-g*5),this.plan&&d!==this.plan.side&&(p+=.3),(!l||p<l.cost)&&(l={cost:p,x:f,z:m,px:c.x,pz:c.z,side:d,age:c.age})}}this.plan=l}updateSpot(t,e){const i=this.plan;if(!this.stance||!i){this.group.visible=!1,this.onSpot=!1,this.needSprint=!1;return}const n=!this.group.visible;this.group.visible=!0;const s=n?1:1-Math.exp(-t*10);this.spotPos.x+=(i.x-this.spotPos.x)*s,this.spotPos.z+=(i.z-this.spotPos.z)*s,this.spot.position.set(this.spotPos.x,.045,this.spotPos.z),this.spotDot.position.set(this.spotPos.x,.046,this.spotPos.z),this.pass.position.set(i.px,.047,i.pz);const o=this.court.toLocal(e.me.position,this.tmp),a=Math.hypot(o.x-i.x,o.z-i.z);this.onSpot=a<.4;const l=this.ball?i.age-this.ball.age-Nn-.12:0,c=Math.hypot(e.me.velocity.x,e.me.velocity.z)/fs;this.needSprint=a>.6&&l>.1&&a/l>fs*ds*.9&&c<ds+.05;const h=this.onSpot?7208826:16767050;this.spot.material.color.setHex(h),this.spotDot.material.color.setHex(h)}updateTiming(t,e,i){if(this.frozen>0){this.frozen-=t,this.frozen<=0?this.el.hidden=!0:this.place();return}if(!this.timing||e.me.swinging&&!i){this.el.hidden=!0;return}if(this.needSprint&&this.group.visible){this.anchor.copy(e.me.position),this.anchor.y+=2.3,this.outer.style.opacity="0",this.el.className="assist-ring warn",this.label.textContent=`按住 ${e.sprintKey??"Shift"} 冲刺`,this.el.hidden=!1,this.place();return}const n=this.crossing(e);if(!n){this.el.hidden=!0;return}const{t:s,x:o,y:a,z:l,vz:c,side:h}=n,u=s-Nn;if(u>1.4){this.el.hidden=!0;return}const d=1+.5*e.me.racketStats.sweetSpot,m=.2*d*(1+.6*e.focus)*(1-.35*e.me.stamina.fatigue)/Math.max(3,Math.abs(c));this.court.toWorld(this.tmp.set(o,a,l),this.anchor);const x=e.side==="near"?1:-1,g=this.court.toLocal(e.me.contactPoint(h,this.tmp),this.tmp),p=(o-g.x)*x;let y="",M="";if(Math.abs(p)>.7*d?(y=p>0?"往右一点":"往左一点",M="warn"):a>2.4?(y="太高了，往后退",M="warn"):a<.2?(y="太低了，往前一点",M="warn"):Math.abs(u)<=m?(y="松手！",M="ok"):u<0?(y="晚了",M="late"):e.me.charging?y="等圈变绿…":u<.6&&(y=`按住 ${e.key}`),i){const R=u;Math.abs(R)<=m?this.feedback={text:"时机正好！",kind:"ok"}:R>0?this.feedback={text:`早了 ${R.toFixed(2)} 秒`,kind:"early"}:this.feedback={text:`晚了 ${(-R).toFixed(2)} 秒`,kind:"late"},y=this.feedback.text,M=this.feedback.kind==="ok"?"ok":this.feedback.kind==="late"?"late":"warn",this.frozen=1.1}const _=T2+120*Q.clamp(u/E2,0,1);this.outer.style.width=this.outer.style.height=`${2*_}px`,this.outer.style.opacity=String(Q.clamp((1.4-u)/.5,0,1)),this.el.className=`assist-ring ${M}`,this.label.textContent=y,this.el.hidden=!1,this.place()}crossing(t){const e=t.ball,i=t.side==="near"?1:-1,s=this.court.toLocal(t.me.contactPoint(1,this.tmp),this.tmp).z,o=this.court.toLocal(t.me.position,new S);let a=null;for(const l of this.samples){const c=(l.z-s)*i;if(c>=0&&(t.volley||l.bounces>=1)){let h=1;if(a){const m=(a.z-s)*i;h=m<0?-m/(c-m):1}const u=m=>a?a[m]+(l[m]-a[m])*h:l[m],d=u("x"),f=(d-o.x)*i>=0?1:-1;return{t:u("age")-e.age,x:d,y:u("y"),z:u("z"),vz:l.vz,side:f}}a=l}return null}place(){const t=i=>i.z>1||Math.abs(i.x)>.92||Math.abs(i.y)>.92;let e=this.tmp.copy(this.anchor).project(this.camera);if(t(e)&&(e=this.tmp.copy(this.ballAt).project(this.camera)),t(e)){this.el.style.visibility="hidden";return}this.el.style.visibility="",this.el.style.left=`${(e.x+1)/2*window.innerWidth}px`,this.el.style.top=`${(1-e.y)/2*window.innerHeight}px`}}const A2={drive:{base:22,range:13,spin:1500,spinRange:1600,lift:.9},flat:{base:26,range:14,spin:400,spinRange:400,lift:.8},slice:{base:17,range:8,spin:-1100,spinRange:-1e3,lift:.9},lob:{base:11,range:3,spin:1200,spinRange:800,lift:1.9},drop:{base:9,range:2,spin:-1500,spinRange:-600,lift:1.2}},R2=new S;function Km(r,t,e,i){const n=r.racketStats,s=i.side==="near"?1:-1,o=e.toLocal(r.contactPoint(r.swingSide),R2),a=t.state.pos,l=1+.5*n.sweetSpot,c=a.x-o.x,h=(a.z-o.z)*s;if(Math.abs(c)>.85*l||Math.abs(h)>1.15*l||a.y<.12||a.y>2.7)return null;const u=r.stamina.fatigue,d=.2*l*(1+.6*i.focus)*(1-.35*u),f=Math.abs(h)<d?"perfect":Math.abs(h)<d*2.2?"good":h<0?"early":"late",x=h/(1.15*l)*r.swingSide*3.2*(1-.6*n.control),g=(f==="perfect"?0:(Math.random()-.5)*1.2*(1-.5*n.control)*(1+.8*u))+(Math.random()-.5)*.8*u,p=r.swingShot,y=i.aim.x*(dt.halfSingles-.9);let M=dt.halfLength-2.6;p==="lob"?M=dt.halfLength-1.6:i.aim.y>.3?M=dt.halfLength-1.2:i.aim.y<-.3&&(M=dt.serviceLine-.6);const _=new S((y+x+g)*s,0,-s*M),R=A2[p],A=f==="perfect"?1.06:f==="good"?1:.88,C=(R.base+R.range*r.charge)*(.85+.35*n.power)*A*(1-.12*u),I=(R.spin+R.spinRange*n.spin)*(.8+.4*r.charge),E=Zu({from:a.clone(),target:_,speed:C,spinRpm:I,maxLift:R.lift},e.surface);return Math.random()<(f==="perfect"?.01:.025)*(1+u)&&Lm(a,E.vel,E.spin,e.surface,Math.random()*.85,.8),t.launch(E.vel,E.spin,i.hitterIndex),{quality:f,speedKmh:Pm(E.vel.length()),spinRpm:Math.abs(_b(E.spin.length()))*Math.sign(I),shot:p,target:_}}function xl(r,t,e){const{pos:i,vel:n}=t.state,s=r.position.z-e.origin.z,o=Math.abs(n.z)>.5?Math.min(1.5,Math.max(0,(s-i.z)/n.z)):0;return i.x+n.x*o}function yl(r,t,e,i){const n=r.position.x-e.origin.x;return(t-n)*(i==="near"?1:-1)>=0?1:-1}const Zm={drive:"抽球",flat:"平击",slice:"切削",lob:"挑高球",drop:"放小球"},vu={perfect:"完美！",good:"不错",early:"偏早",late:"偏晚"},ao=new S,C2=new S;function Jm(r,t,e){if(!t||!r.swinging||r.contactResolved)return;const i=Math.max(0,Nn-r.swingTime),{pos:n,vel:s}=t.state;ao.set(n.x+s.x*i,n.y+s.y*i-.5*ko*i*i,n.z+s.z*i),ao.y<Oe&&(ao.y=Oe+(Oe-ao.y)*.7),r.aimContact(e.toWorld(ao,C2))}const Va={speedKmh:45,spin:"topspin",spinRpm:800,depth:"mid",interval:4,height:1},As=[{kind:"move",title:"走位",text:"用 <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> 走到地上的黄圈里。W 是朝球网走，S 往后退，A / D 左右。平时是慢跑，不费体力；离得远就同时按住左 <kbd>Shift</kbd> 冲刺，跑得快但费体力。",goal:2},{kind:"swing",title:"挥拍",text:"按住 <kbd>J</kbd> 蓄力（屏幕下方的条越长，球打得越快），松开就挥拍。先空挥 3 次。",goal:3},{kind:"spot",title:"站位",text:'发球机会往你右手边喂慢球。球出来后地上会出现<b class="y">黄圈</b>：那是这一球该站的地方，<b>白色小圈</b>是球会经过的位置。每来一个球就走进黄圈（变绿就对了），这一步先不用打。',goal:3,count:"球经过时你站在圈里才算"},{kind:"timing",title:"松手时机",text:'这一步要打了。站进黄圈，球过网时按住 <kbd>J</kbd>（按住以后就站稳别动了）；屏幕上球要飞到的地方有一个圈，<b>外圈往里缩</b>，缩到和内圈一样大、<b class="g">变绿</b>时松手。松早了或晚了，圈下面会告诉你差了多少秒。',goal:3,count:"打出“完美”或“不错”才算"},{kind:"backhand",title:"反手",text:"这次球喂到左边，黄圈会让球从你<b>左手边</b>经过。做法一样：走进黄圈，按住 <kbd>J</kbd>，圈变绿时松手。球在你左边时会自动用双手反拍。",goal:3,count:"用反手打回去才算"},{kind:"target",title:"控制落点",text:"松开 <kbd>J</kbd> 的那一下同时按方向：<kbd>A</kbd> 打向左边、<kbd>D</kbd> 打向右边、<kbd>W</kbd> 打深、<kbd>S</kbd> 打浅。把球打进对面的黄色靶圈。",goal:1},{kind:"done",title:"出师了！",text:"以后想练什么，在右下角的发球机设置里选课程；击球辅助（黄圈和时机圈）可以在设置里关掉。去 1 号场打电脑时，开局界面也能打开击球辅助。",goal:0}],lo=[new S(1.6,0,13.4),new S(-1.4,0,12.2)];class P2{constructor(t,e,i){v(this,"active",!1);v(this,"i",0);v(this,"count",0);v(this,"card");v(this,"spot");v(this,"stay",0);v(this,"advanceIn",0);v(this,"tmp",new S);v(this,"onKey",t=>{!this.active||t.repeat||t.code==="KeyN"&&this.skip()});this.hud=t,this.court=e,this.host=i,this.card=t.layer("tut-card"),this.card.hidden=!0,this.spot=new Mt(new Vn(.32,.46,36),new Ne({color:16767050,transparent:!0,opacity:.95,side:we,depthWrite:!1})),this.spot.rotation.x=-Math.PI/2,this.spot.visible=!1,window.addEventListener("keydown",this.onKey)}offerIfNew(){this.active||Be("tutorial:done",!1)||Be("tutorial:offered",!1)||(We("tutorial:offered",!0),this.card.hidden=!1,this.card.innerHTML=`<div class="tut-head">第一次来训练场？</div>
      <div class="tut-text">花两分钟走一遍<b>新手教程</b>：学会站在哪、什么时候松手，就能稳稳地把球打回去。以后也可以在右下角发球机设置里重新开始。</div>
      <div class="tut-actions"><button data-t="start">开始教程</button><button data-t="no">不用了</button></div>`,this.card.querySelector('[data-t="start"]').addEventListener("click",()=>this.start()),this.card.querySelector('[data-t="no"]').addEventListener("click",()=>this.hide()))}start(){this.active=!0,this.hud.setTutorial(!0),this.court.group.add(this.spot),this.go(0)}stop(){this.active&&this.hud.setTutorial(!1),this.active=!1,this.hide()}hide(){this.card.hidden=!0,this.card.innerHTML="",this.spot.removeFromParent(),this.spot.visible=!1}go(t){this.i=t,this.count=0,this.stay=0,this.advanceIn=0;const e=As[t],i=this.host;switch(this.spot.visible=e.kind==="move",e.kind==="move"&&this.spot.position.set(lo[0].x,.045,lo[0].z),e.kind){case"move":case"swing":i.setMachine({},!1),i.setAssist(!1,!1);break;case"spot":i.setMachine({...Va,placement:"forehand"},!0),i.setAssist(!0,!1);break;case"timing":i.setMachine({...Va,placement:"forehand"},!0),i.setAssist(!0,!0);break;case"backhand":i.setMachine({...Va,placement:"backhand"},!0),i.setAssist(!0,!0,-1);break;case"target":i.setMachine({...Va,speedKmh:50,interval:3.6,placement:"center"},!0),i.setAssist(!0,!0);break;case"done":i.setMachine({},!1),We("tutorial:done",!0);break}this.render()}render(){var s,o,a;const t=As[this.i],e=As.length-1,i=t.goal?`<div class="tut-progress">${Array.from({length:t.goal},(l,c)=>`<i class="${c<this.count?"on":""}"></i>`).join("")}${t.count?`<span>${t.count}</span>`:""}</div>`:"",n=t.kind==="done"?'<button data-t="finish">开始自由练习</button>':'<button data-t="skip">跳过这一步 <kbd>N</kbd></button><button data-t="quit">退出教程</button>';this.card.hidden=!1,this.card.innerHTML=`<div class="tut-head">${t.kind==="done"?"新手教程":`新手教程 · ${this.i+1} / ${e}`}　<b>${t.title}</b></div><div class="tut-text">${t.text}</div>${i}<div class="tut-actions">${n}</div>`,(s=this.card.querySelector('[data-t="skip"]'))==null||s.addEventListener("click",l=>{l.target.blur(),this.skip()}),(o=this.card.querySelector('[data-t="quit"]'))==null||o.addEventListener("click",()=>this.quit(!1)),(a=this.card.querySelector('[data-t="finish"]'))==null||a.addEventListener("click",()=>this.quit(!0))}skip(){As[this.i].kind!=="done"&&this.go(this.i+1)}quit(t){this.stop(),this.host.finish(t)}progress(){const t=As[this.i];this.advanceIn>0||this.count>=t.goal||(this.count++,this.render(),this.count>=t.goal&&(this.hud.toast(`${t.title} ✓`,1200),this.advanceIn=1.3))}update(t){if(!this.active)return;if(this.advanceIn>0){this.advanceIn-=t,this.advanceIn<=0&&this.go(this.i+1);return}if(As[this.i].kind==="move"){const i=lo[this.count]??lo[0];this.spot.position.set(i.x,.045,i.z);const n=this.host.playerLocal(this.tmp),s=Math.hypot(n.x-i.x,n.z-i.z)<.45;if(this.spot.material.color.setHex(s?7208826:16767050),this.stay=s?this.stay+t:0,this.stay>.35){this.stay=0,this.progress();const o=lo[this.count];o&&this.spot.position.set(o.x,.045,o.z)}}}event(t){if(!this.active)return;const e=As[this.i].kind;e==="swing"&&t.type==="swing"?this.progress():e==="spot"&&t.type==="pass"&&t.onSpot?this.progress():e==="timing"&&t.type==="hit"&&(t.quality==="perfect"||t.quality==="good")?this.progress():e==="backhand"&&t.type==="hit"&&t.side===-1?this.progress():e==="target"&&t.type==="landed"&&t.target&&this.progress()}}const Up=[{x:-2.8,z:-9.6,pts:3},{x:0,z:-9.6,pts:2},{x:2.8,z:-9.6,pts:3}],Vc=1.1,L2=[["hit","drive"],["slice","slice"],["lob","lob"]],Ga=()=>({fed:0,hits:0,inCount:0,combo:0,bestCombo:0,score:0,maxSpeed:0,lastSpin:0});class I2{constructor(t){v(this,"id","ballMachine");v(this,"usesEnergy",!0);v(this,"sndPos",new S);v(this,"cfg",{...gu,surface:ml(Be("machine:surface","hard"))});v(this,"balls",[]);v(this,"predicted",new Map);v(this,"judged",new WeakSet);v(this,"timer",0);v(this,"running",!0);v(this,"altSign",1);v(this,"pending",null);v(this,"aim",{x:0,y:0});v(this,"targets",[]);v(this,"marker");v(this,"stats",Ga());v(this,"recoil",0);v(this,"tmpA",new S);v(this,"tmpB",new S);v(this,"watchPos",new S);v(this,"assist");v(this,"assistOn",Be("assist:machine",!0));v(this,"tutorial");v(this,"cfgBefore",null);v(this,"passed",new WeakSet);v(this,"tmpC",new S);this.ctx=t,this.assist=new Ym(t.venue.training,t.camera,t.hud),this.tutorial=new P2(t.hud,t.venue.training,{setMachine:(e,i)=>{this.cfgBefore||(this.cfgBefore={...this.cfg}),Object.assign(this.cfg,gu,{surface:this.cfg.surface},e),this.running=i,this.timer=Math.min(this.timer,1.2)},setAssist:(e,i,n=0)=>{this.assist.stance=e,this.assist.timing=i,this.assist.forceSide=n},playerLocal:e=>this.court.toLocal(this.ctx.player.position,e),finish:()=>{this.cfgBefore&&Object.assign(this.cfg,this.cfgBefore),this.cfgBefore=null,this.running=!0,this.assist.stance=this.assist.timing=this.assistOn,this.assist.forceSide=0,this.mountPanel()}});for(const e of Up){const i=new Mt(new Vn(Vc-.14,Vc,28),new Ne({color:16767050,transparent:!0,opacity:.9,side:we}));i.rotation.x=-Math.PI/2,i.position.set(e.x,.045,e.z),this.targets.push({mesh:i,flash:0})}this.marker=new Mt(new Vn(.2,.3,18),new Ne({color:16777215,transparent:!0,opacity:.85,side:we})),this.marker.rotation.x=-Math.PI/2}get court(){return this.ctx.venue.training}enter(){const{hud:t}=this.ctx;this.stats=Ga(),this.ctx.player.inPlay=!0,this.court.setSurface(this.cfg.surface),this.court.group.add(this.marker,...this.targets.map(e=>e.mesh)),this.placePlayer(dt.halfLength+.8),t.setTitle("2 号场 · 发球机训练",["WASD 移动，按住左 Shift 冲刺（更快，但费体力）","J 按住蓄力，松开抽球（上旋）","K 切削　L 挑高球","松开击球键时：W 打深 / S 打浅 / A D 打左右","白圈是预测落点","V 切换第一人称 / 第三人称","黄圈：这一球该站的地方；时机圈缩到内圈大小时松手","P 展开 / 收起发球机设置（击球辅助开关、新手教程）","Esc 返回场馆"]),this.mountPanel(),this.assist.stance=this.assist.timing=this.assistOn,this.tutorial.offerIfNew(),this.running=!0,this.timer=1.5,this.updateCamera(),this.ctx.cameraRig.snap(this.ctx.player.position)}mountPanel(){b2(this.ctx.hud.openPanel(),this.cfg,{onChange:t=>{this.court.setSurface(t.surface),We("machine:surface",t.surface)},onDrill:t=>{this.placePlayer(t.playerZ??dt.halfLength+.8),this.stats=Ga()},onToggle:()=>this.running=!this.running,onAssist:t=>{this.assistOn=t,We("assist:machine",t),this.tutorial.active||(this.assist.stance=this.assist.timing=t)},onTutorial:()=>{this.tutorial.active||(this.placePlayer(dt.halfLength+.8),this.stats=Ga(),this.tutorial.start())}},this.assistOn)}exit(){const{hud:t,player:e}=this.ctx;this.tutorial.active&&this.cfgBefore&&Object.assign(this.cfg,this.cfgBefore),this.cfgBefore=null,this.tutorial.stop(),this.assist.hide(),this.assist.forceSide=0,this.balls.forEach(i=>i.dispose()),this.balls=[],this.predicted.clear(),this.marker.removeFromParent(),this.targets.forEach(i=>i.mesh.removeFromParent()),t.closePanel(),t.setStats(null),t.setCharge(null),t.setStamina(null),e.charging=!1,this.pending=null,e.inPlay=!1,this.ctx.cameraRig.watch=null,e.position.copy(this.court.toWorld(new S(0,0,ee.halfZ+1.5))),e.faceAngle(Math.PI)}update(t){const{input:e,player:i,buffs:n,hud:s}=this.ctx;if(e.pressed(0,"back")){this.ctx.setMode("freeRoam");return}const o=e.axis(0);i.move({x:o.x,z:-o.y},t,1+.15*n.get("speed"),!1,e.sprint(0)),i.faceAngle(0),this.clampPlayer(),s.setStamina([{label:"体力",value:i.stamina.value,cap:i.stamina.cap},{label:"精力",value:this.ctx.energy.value,energy:!0}]);for(const[a,l]of L2)!this.pending&&!i.swinging&&e.pressed(0,a)&&(i.beginCharge(l),this.pending={action:a,shot:l});if(this.pending){const a=this.nearestIncoming();a&&(i.prepSide=yl(i,xl(i,a,this.court),this.court,"near"))}if(this.pending&&e.released(0,this.pending.action)){this.aim=e.axis(0);const a=this.nearestIncoming(),l=a?yl(i,xl(i,a,this.court),this.court,"near"):1;i.startSwing(l,this.pending.shot),this.pending=null,this.tutorial.event({type:"swing"})}s.setCharge(i.charging?i.charge:null),Jm(i,this.nearestIncoming(),this.court),i.swinging&&!i.contactResolved&&i.swingTime>=Nn&&(i.contactResolved=!0,this.tryHit()),this.running&&(this.timer-=t,this.timer<=0&&(this.feed(),this.timer=this.cfg.interval)),this.recoil=Math.max(0,this.recoil-t*5),this.ctx.venue.ballMachine.position.z=-11.885-1.2-this.recoil*.12,this.updateBalls(t),this.updateMarker(),this.updateAssist(t),this.tutorial.update(t);for(const a of this.targets)a.flash=Math.max(0,a.flash-t),a.mesh.material.color.setHex(a.flash>0?16777215:16767050);this.updateCamera(),this.updateWatch(),this.renderStats()}feed(){const t=this.cfg;let e=0;t.placement==="random"?e=(Math.random()*2-1)*(dt.halfSingles-1):t.placement==="alternate"?e=2.6*(this.altSign*=-1):t.placement==="forehand"?e=2.4:t.placement==="backhand"&&(e=-2.4),e+=(Math.random()-.5)*.6;const i=t.depth==="deep"?dt.halfLength-2:t.depth==="mid"?7.5:dt.serviceLine-1.2,n=new S((Math.random()-.5)*.1,t.height,-11.885-.7),s=t.spin==="flat"?200:t.spin==="topspin"?t.spinRpm:-t.spinRpm,o=Zu({from:n,target:new S(e,0,i),speed:t.speedKmh/3.6,spinRpm:s,maxLift:1.2},this.court.surface),a=new hu(this.court.group,n,o.vel,o.spin);a.lastHitBy=-1,o.landing&&this.predicted.set(a,o.landing),this.balls.push(a),this.stats.fed++,this.recoil=1,this.ctx.sfx.launch(this.court.toWorld(this.sndPos.copy(n)))}updateAssist(t){const{player:e,buffs:i}=this.ctx,n=this.nearestIncoming()??null,s=this.assist.stance||this.assist.timing;if(this.assist.update(t,s?{ball:n,me:e,side:"near",volley:!0,focus:i.get("focus"),key:"J"}:null),n&&n.bounces>=1&&!this.passed.has(n)){const o=this.court.toLocal(e.position,this.tmpC);n.state.pos.z>=o.z-.45&&(this.passed.add(n),this.tutorial.event({type:"pass",onSpot:this.assist.onSpot}))}}updateWatch(){const t=this.ctx.cameraRig,e=t.view==="first"?this.nearestIncoming():void 0,i=e&&e.state.pos.distanceTo(this.court.toLocal(this.ctx.player.position,this.tmpA))<16;t.watch=e&&i?this.court.toWorld(e.state.pos,this.watchPos):null}nearestIncoming(){const t=this.court.toLocal(this.ctx.player.position,this.tmpA);let e,i=1/0;for(const n of this.balls){if(n.lastHitBy!==-1||n.bounces>=2)continue;const s=n.state.pos.distanceTo(t);s<i&&(i=s,e=n)}return e}tryHit(){const{player:t,hud:e,sfx:i,buffs:n}=this.ctx,s=this.nearestIncoming();if(!s)return;const o=Km(t,s,this.court,{side:"near",aim:this.aim,focus:n.get("focus"),hitterIndex:0});if(!o){s.state.pos.distanceTo(this.court.toLocal(t.position,this.tmpB))<3&&e.toast("挥空了",800);return}this.predicted.delete(s),this.passed.has(s)||(this.passed.add(s),this.tutorial.event({type:"pass",onSpot:this.assist.onSpot})),this.tutorial.event({type:"hit",quality:o.quality,side:t.swingSide});const a=this.stats;a.hits++,a.maxSpeed=Math.max(a.maxSpeed,Math.round(o.speedKmh)),a.lastSpin=Math.round(o.spinRpm),i.hit(Math.min(1,o.speedKmh/130),this.court.toWorld(this.sndPos.copy(s.state.pos)),o.shot),e.toast(`${vu[o.quality]}  ${Math.round(o.speedKmh)} km/h`,900),this.ctx.highlights.begin(s,`${Math.round(o.speedKmh)} km/h · ${Zm[o.shot]}`,this.court.surface.id),o.speedKmh>=135&&this.ctx.highlights.flag("重炮"),Re.emit("ball:hit",{speedKmh:o.speedKmh,spinRpm:o.spinRpm,quality:o.quality,shot:o.shot,player:0})}updateBalls(t){const{sfx:e}=this.ctx;for(const i of this.balls)for(const n of i.update(t,this.court.surface)){if(n.type==="net"){if(n.over){e.cord(this.court.toWorld(this.sndPos.set(n.x,.9,0))),i.lastHitBy===0&&(this.ctx.hud.toast("擦网！",700),this.ctx.highlights.flag("擦网过网"));continue}e.net(this.court.toWorld(this.sndPos.set(n.x,.9,0))),i.lastHitBy===0&&!this.judged.has(i)&&(this.judged.add(i),this.breakCombo("下网"),Re.emit("machine:landed",{inCourt:!1,combo:0,targetPts:0}));continue}e.bounce(Math.min(1,n.speed/20),this.court.toWorld(this.sndPos.set(n.x,.03,n.z)),this.court.surface.id),this.court.bounce(n.x,n.z,i.state.vel),i.lastHitBy===0&&!this.judged.has(i)?(this.judged.add(i),this.judgeShot(n.x,n.z)):i.lastHitBy===-1&&i.bounces>=2&&n.z>0&&!this.judged.has(i)&&(this.judged.add(i),this.stats.combo=0)}this.balls=this.balls.filter(i=>{const n=i.state.pos,s=i.age>10||i.bounces>=4||Math.abs(n.x)>ee.halfX+2||Math.abs(n.z)>ee.halfZ+2||i.speed()<.3&&i.age>1.5;return s&&(i.dispose(),this.predicted.delete(i)),!s})}judgeShot(t,e){const i=this.stats;if(!y2(t,e,"far")){this.breakCombo("出界"),Re.emit("machine:landed",{inCourt:!1,combo:0,targetPts:0});return}i.inCount++,i.combo++,i.bestCombo=Math.max(i.bestCombo,i.combo);let n=1;Up.forEach((s,o)=>{Math.hypot(t-s.x,e-s.z)<Vc&&(n=s.pts,this.targets[o].flash=.4,this.ctx.hud.toast(`命中靶区 +${s.pts}`,900),this.ctx.sfx.ding())}),i.score+=n,this.tutorial.event({type:"landed",inCourt:!0,target:n>1}),i.combo>0&&i.combo%10===0&&(Re.emit("stats:highlight",{label:`发球机连续回球 ${i.combo} 个`}),this.ctx.highlights.flag(`连续回球 ${i.combo} 个`)),Re.emit("machine:landed",{inCourt:!0,combo:i.combo,targetPts:n>1?n:0})}breakCombo(t){this.stats.combo=0,this.ctx.hud.toast(t,900)}updateMarker(){let t;for(const e of this.balls)e.lastHitBy===-1&&e.bounces===0&&this.predicted.has(e)&&(t=this.predicted.get(e));this.marker.visible=!!t,t&&this.marker.position.set(t.x,.05,t.z)}placePlayer(t){const{player:e}=this.ctx;e.position.copy(this.court.toWorld(this.tmpA.set(0,0,t))),e.velocity.set(0,0,0),e.faceAngle(0)}clampPlayer(){const t=this.ctx.player.position,e=this.court.origin;t.x=Math.min(e.x+ee.halfX-.4,Math.max(e.x-ee.halfX+.4,t.x)),t.z=Math.min(e.z+ee.halfZ-.4,Math.max(e.z+.6,t.z))}updateCamera(){const t=this.court.toLocal(this.ctx.player.position,this.tmpA),e=this.court.toWorld(this.tmpB.set(t.x*.7,3.2,Math.min(t.z+5.6,ee.halfZ-.3))),i=this.court.toWorld(new S(t.x*.45,.6,t.z-9));this.ctx.cameraRig.setShot(e.clone(),i)}renderStats(){const t=this.stats,e=t.hits?Math.round(t.inCount/t.hits*100):0;this.ctx.hud.setStats([["出球",String(t.fed)],["击球",String(t.hits)],["界内率",`${e}%`],["连击（最佳）",`${t.combo}（${t.bestCombo}）`],["得分",String(t.score)],["最高球速",`${t.maxSpeed} km/h`],["上次转速",`${t.lastSpin} rpm`]])}}const kp=["C","B","A","S"];function Qm(r){return r>=.9?"S":r>=.75?"A":r>=.55?"B":"C"}const Op=()=>({topSpeed:0,bestCombo:0,perfectHits:0,aces:0,gamesWon:0,matchesWon:0,drinksMade:0,bestGrade:"",tasksDone:0,served:0,fiveStars:0}),xu=[{id:"combo",text:r=>`发球机连续回球 ${r} 个`,targets:[8,12,15],mode:"max"},{id:"perfect",text:r=>`打出 ${r} 个“完美”击球`,targets:[5,8,12],mode:"count"},{id:"speed",text:r=>`抽出一记 ${r} km/h 以上的球（不算发球）`,targets:[110,118,125],mode:"max"},{id:"target",text:r=>`发球机练习命中靶区 ${r} 次`,targets:[3,5,8],mode:"count"},{id:"slice",text:r=>`用切削回球 ${r} 个`,targets:[5,8],mode:"count"},{id:"lob",text:r=>`用挑高球回球 ${r} 个`,targets:[3,5],mode:"count"},{id:"ace",text:r=>`双人对打里发出 ${r} 个 ACE（P1）`,targets:[1,2],mode:"count",versus:!0},{id:"game",text:r=>`双人对打里赢下 ${r} 局（P1）`,targets:[1,2],mode:"count",versus:!0},{id:"brew",text:()=>"亲手做一杯 A 级以上的饮品",targets:[1],mode:"count"}];function Gc(){const r=new Date,t=e=>String(e).padStart(2,"0");return`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`}function tg(r){let t=2166136261;for(const e of r)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507),t=Math.imul(t^t>>>13,3266489909),t^=t>>>16,(t>>>0)/4294967296)}function eg(r,t){const e=t.some(o=>xu.find(a=>a.id===o).versus),i=xu.filter(o=>!t.includes(o.id)&&!(e&&o.versus)),n=i[Math.floor(r()*i.length)],s=n.targets[Math.floor(r()*n.targets.length)];return{kind:n.id,target:s,progress:0,done:!1}}function Wc(r){const t=tg(r),e=[];for(;e.length<3;)e.push(eg(t,e.map(i=>i.kind)));return{date:r,tasks:e,rerolled:!1,treatClaimed:!1}}const _l=[{id:"power",cup:0,name:"重炮手",desc:"打出 150 km/h 以上的球（发球也算）"},{id:"combo",cup:1,name:"连击达人",desc:"发球机连续回球 20 个"},{id:"barista",cup:2,name:"咖啡学徒",desc:"亲手做出一杯 A 级以上的饮品"},{id:"champion",cup:3,name:"冠军",desc:"双人对打赢下一整场（P1）"},{id:"daily",cup:4,name:"每日之星",desc:"一天之内完成咖啡师的 3 个每日任务"}];class D2{constructor(t){v(this,"stats",{...Op(),...Be("progress:stats",{})});v(this,"unlocked",Be("progress:cups",{}));v(this,"daily",Be("progress:daily",null)??Wc(Gc()));this.notify=t,Re.on("ball:hit",e=>{e.player===0&&(this.topSpeed(e.speedKmh),e.quality==="perfect"&&(this.stats.perfectHits++,this.bump("perfect",1)),this.bump("speed",e.speedKmh,!0),e.shot==="slice"&&this.bump("slice",1),e.shot==="lob"&&this.bump("lob",1),this.commit())}),Re.on("serve:hit",e=>{e.player===0&&(this.topSpeed(e.speedKmh),e.quality==="perfect"&&(this.stats.perfectHits++,this.bump("perfect",1)),this.commit())}),Re.on("machine:landed",e=>{e.inCourt&&(this.stats.bestCombo=Math.max(this.stats.bestCombo,e.combo),this.bump("combo",e.combo,!0),e.combo>=20&&this.unlock("combo"),e.targetPts>0&&this.bump("target",1),this.commit())}),Re.on("match:point",e=>{e.reason!=="ACE"||e.winner!==0||e.server!==0||(this.stats.aces++,this.bump("ace",1),this.commit())}),Re.on("match:game",e=>{e.winner===0&&(this.stats.gamesWon++,this.bump("game",1),this.commit())}),Re.on("match:won",e=>{e.winner===0&&(this.stats.matchesWon++,this.unlock("champion"),this.commit())}),Re.on("cafe:review",e=>{this.stats.served++,e.stars>=5&&this.stats.fiveStars++,this.brewed(e.grade),this.commit()}),Re.on("cafe:drink",e=>{e.homemade&&(this.brewed(e.grade),this.commit())})}brewed(t){this.stats.drinksMade++,(!this.stats.bestGrade||kp.indexOf(t)>kp.indexOf(this.stats.bestGrade))&&(this.stats.bestGrade=t),(t==="A"||t==="S")&&(this.bump("brew",1),this.unlock("barista"))}get tasks(){return this.ensureToday(),this.daily.tasks}get canReroll(){return this.ensureToday(),!this.daily.rerolled}get allDone(){return this.tasks.every(t=>t.done)}get treatClaimed(){return this.ensureToday(),this.daily.treatClaimed}taskText(t){return xu.find(e=>e.id===t.kind).text(t.target)}reroll(t){this.ensureToday();const e=this.daily.tasks[t];if(this.daily.rerolled||!e||e.done)return!1;const i=tg(`${this.daily.date}#reroll`),n=this.daily.tasks.map(s=>s.kind);return this.daily.tasks[t]=eg(i,n),this.daily.rerolled=!0,this.commit(),!0}claimTreat(){return!this.allDone||this.daily.treatClaimed?!1:(this.daily.treatClaimed=!0,this.commit(),!0)}ensureToday(){const t=Gc();this.daily.date!==t&&(this.daily=Wc(t),this.save())}topSpeed(t){this.stats.topSpeed=Math.max(this.stats.topSpeed,Math.round(t)),t>=150&&this.unlock("power")}bump(t,e,i=!1){this.ensureToday();for(const n of this.daily.tasks)n.kind!==t||n.done||(n.progress=i?Math.max(n.progress,e):n.progress+e,!(n.progress<n.target)&&(n.progress=n.target,n.done=!0,this.stats.tasksDone++,this.notify("每日任务完成",this.taskText(n)),this.daily.tasks.every(s=>s.done)&&(this.unlock("daily"),this.notify("今天的任务全部完成","去吧台找咖啡师领一杯特调"))))}unlock(t){if(this.unlocked[t])return;this.unlocked[t]=Date.now();const e=_l.find(i=>i.id===t);this.notify("🏆 解锁成就杯",`${e.name}：${e.desc}`)}commit(){this.save(),Re.emit("progress:changed",{})}save(){We("progress:stats",this.stats),We("progress:cups",this.unlocked),We("progress:daily",this.daily)}reset(){this.stats=Op(),this.unlocked={},this.daily=Wc(Gc()),this.commit()}}const Fp="ui:helpOpen",N2=`<svg viewBox="0 0 64 64" aria-hidden="true">
  <defs><clipPath id="hud-strings"><ellipse cx="0" cy="-9" rx="9.6" ry="12.6" /></clipPath></defs>
  <circle cx="32" cy="32" r="30.5" fill="rgba(18, 26, 32, 0.84)" stroke="rgba(255, 255, 255, 0.2)" stroke-width="1.5" />
  <g transform="translate(33 33) rotate(38)">
    <g clip-path="url(#hud-strings)" stroke="#f4f1e8" stroke-opacity="0.7" stroke-width="1.1">
      <path d="M-6 -24V6M-2 -24V6M2 -24V6M6 -24V6M-12 -18H12M-12 -13.5H12M-12 -9H12M-12 -4.5H12M-12 0H12" />
    </g>
    <ellipse cx="0" cy="-9" rx="11" ry="14" fill="none" stroke="#d8f04a" stroke-width="3" />
    <path d="M-7 3.5L0 11L7 3.5" fill="none" stroke="#d8f04a" stroke-width="2.6" stroke-linejoin="round" />
    <rect x="-2.7" y="10" width="5.4" height="15" rx="2" fill="#f4f1e8" />
    <path d="M-2.7 15L2.7 13M-2.7 19L2.7 17M-2.7 23L2.7 21" stroke="#9aa3a8" stroke-width="1" />
  </g>
  <circle cx="18.5" cy="19" r="5.6" fill="#d6ee3c" />
  <path d="M15.3 15.4Q21 19 15.3 22.6" fill="none" stroke="#fdfdf0" stroke-width="1.3" stroke-linecap="round" />
</svg>`;class U2{constructor(t){v(this,"titleEl");v(this,"helpEl");v(this,"statsEl");v(this,"promptEl");v(this,"toastEl");v(this,"bannerEl");v(this,"buffEl");v(this,"chargeEl");v(this,"chargeFill");v(this,"panel");v(this,"viewEl");v(this,"staminaEl");v(this,"noticesEl");v(this,"staminaRows",[]);v(this,"staminaShape","");v(this,"toastTimer",0);v(this,"lastStats","");v(this,"helpBeforeTutorial",null);this.root=t,t.innerHTML=`
      <div class="hud-card hud-top-left">
        <button class="hud-logo" aria-label="操作说明">${N2}</button>
        <div class="hud-help-body">
          <div class="hud-title"></div>
          <ul class="hud-help"></ul>
          <div class="hud-help-hint">点球拍或按 H 收起</div>
        </div>
      </div>
      <div class="hud-card hud-top-right hud-stats" hidden></div>
      <div class="hud-buffs"></div>
      <div class="hud-prompt" hidden></div>
      <div class="hud-toast" hidden></div>
      <div class="hud-replay">线审回放 · <kbd>C</kbd> 换风格 · 空格 跳过</div>
      <div class="hud-banner" hidden></div>
      <div class="hud-charge" hidden><div class="hud-charge-fill"></div></div>
      <div class="hud-panel" hidden></div>
      <div class="hud-stamina" hidden></div>
      <div class="hud-notices"></div>
      <div class="hud-view"></div>`;const e=i=>t.querySelector(i);this.titleEl=e(".hud-title"),this.helpEl=e(".hud-help"),this.statsEl=e(".hud-stats"),this.promptEl=e(".hud-prompt"),this.toastEl=e(".hud-toast"),this.bannerEl=e(".hud-banner"),this.buffEl=e(".hud-buffs"),this.chargeEl=e(".hud-charge"),this.chargeFill=e(".hud-charge-fill"),this.panel=e(".hud-panel"),this.viewEl=e(".hud-view"),this.staminaEl=e(".hud-stamina"),this.noticesEl=e(".hud-notices"),this.setupHelpToggle(e(".hud-top-left"),e(".hud-logo"))}setupHelpToggle(t,e){const i=(n,s=!0)=>{t.classList.toggle("collapsed",!n),e.setAttribute("aria-expanded",String(n)),e.title=n?"收起操作说明（H）":"操作说明（H）",s&&We(Fp,n)};i(Be(Fp,!1),!1),e.addEventListener("click",()=>{i(t.classList.contains("collapsed")),e.blur()}),window.addEventListener("keydown",n=>{n.code==="KeyH"&&!n.repeat&&i(t.classList.contains("collapsed"))})}setView(t){this.viewEl.innerHTML=`${t==="first"?"第一人称":"第三人称"} <kbd>V</kbd> 切换`}setTitle(t,e){this.titleEl.textContent=t,this.helpEl.innerHTML=e.map(i=>`<li>${oe(i)}</li>`).join("")}setStamina(t){if(this.staminaEl.hidden=!t,!t)return;const e=t.map(i=>`${i.label}|${i.energy?1:0}`).join(",");e!==this.staminaShape&&(this.staminaShape=e,this.staminaEl.innerHTML=t.map(i=>`<div class="st-row${i.energy?" energy":""}"><span class="st-label">${oe(i.label)}</span><div class="st-bar"><i></i><s title="精力不够：体力回不到这里"></s></div><b class="st-num"></b></div>`).join(""),this.staminaRows=[...this.staminaEl.querySelectorAll(".st-row")].map(i=>({row:i,fill:i.querySelector("i"),cap:i.querySelector("s"),num:i.querySelector(".st-num"),last:-1}))),t.forEach((i,n)=>{const s=this.staminaRows[n],o=Math.round(i.value*100),a=Math.round((i.cap??1)*100),l=o*1e3+a;l!==s.last&&(s.last=l,s.fill.style.width=`${o}%`,s.cap.style.width=`${100-a}%`,s.num.textContent=String(o),s.row.dataset.level=i.energy?"ok":o<25?"low":o<50?"mid":"ok")})}setStats(t){this.statsEl.hidden=!t;const e=t?t.map(([i,n])=>`<div class="hud-row"><span>${oe(i)}</span><b>${oe(n)}</b></div>`).join(""):"";e!==this.lastStats&&(this.statsEl.innerHTML=e,this.lastStats=e)}setPrompt(t){this.promptEl.hidden=!t,t&&(this.promptEl.textContent=t)}setReplay(t){this.root.classList.toggle("replaying",t)}setLook(t){t?this.root.dataset.look=t:delete this.root.dataset.look}setBanner(t,e="in"){this.bannerEl.hidden=!t,this.bannerEl.textContent=t,this.bannerEl.dataset.kind=e}toast(t,e=1400){this.toastEl.textContent=t,this.toastEl.hidden=!1,this.toastEl.classList.remove("pop"),this.toastEl.offsetWidth,this.toastEl.classList.add("pop"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.hidden=!0,e)}setCharge(t){this.chargeEl.hidden=t===null,t!==null&&(this.chargeFill.style.width=`${Math.round(t*100)}%`)}notify(t,e){const i=document.createElement("div");for(i.className="hud-notice",i.innerHTML=`<b>${oe(t)}</b><span>${oe(e)}</span>`,this.noticesEl.appendChild(i);this.noticesEl.children.length>3;)this.noticesEl.firstElementChild.remove();window.setTimeout(()=>i.classList.add("out"),4200),window.setTimeout(()=>i.remove(),4700)}setBuffs(t){this.buffEl.innerHTML=t.map(e=>`<span class="hud-buff">☕ ${oe(e.label)} ${Math.round(e.strength*100)}% · ${Math.ceil(e.remaining)}s</span>`).join("")}setTutorial(t){const e=this.root.querySelector(".hud-top-left");this.root.classList.toggle("tutorial",t),t?(this.helpBeforeTutorial===null&&(this.helpBeforeTutorial=!e.classList.contains("collapsed")),e.classList.add("collapsed")):this.helpBeforeTutorial!==null&&(e.classList.toggle("collapsed",!this.helpBeforeTutorial),this.helpBeforeTutorial=null)}layer(t){const e=document.createElement("div");return e.className=t,this.root.appendChild(e),e}openPanel(){return this.panel.hidden=!1,this.panel.innerHTML="",this.panel.className="hud-panel",this.panel}closePanel(){this.panel.hidden=!0,this.panel.innerHTML=""}}function oe(r){return r.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}const hs={heart:"心形",tulip:"郁金香",rosetta:"树叶"},ig={heart:"按住鼠标（或空格）在杯子中间偏上倒奶，别动，奶泡长成一个圆；圆够大了，按住快速往下一划穿过圆心收尾",tulip:"在杯子上半部倒一小团就松开；往下挪一点再倒一团，把上一团往上推；再往下倒第三团；最后从上往下快速一划",rosetta:"从杯子上方开始，按住左右小幅度来回摆（摆 8 下以上），边摆边慢慢往下移；摆到下面后，快速往上一划穿过叶子中间"},me=118,k2=420,O2=3200,F2=200,z2=30,B2=.085,H2=24;function V2(){const r=[],t=.03529411764705882;for(let e=0;e<80;e++){const i=e/80*Math.PI*2,n=16*Math.sin(i)**3,s=-(13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i));r.push([n*t,s*t-.08])}return r}const ng=V2();function G2(r,t,e){let i=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){const[o,a]=e[n],[l,c]=e[s];a>t!=c>t&&r<(l-o)*(t-a)/(c-a)+o&&(i=!i)}return i}const sg=[[0,-.32,.33],[0,.06,.26],[0,.38,.19]];function W2(r,t,e){return r==="heart"?G2(t,e,ng):r==="tulip"?sg.some(([i,n,s])=>(t-i)**2+(e-n)**2<=s*s):(t/.33)**2+(e/.66)**2<=1}class X2{constructor(t,e,i,n){v(this,"fill");v(this,"done",!1);v(this,"result",null);v(this,"pouring",!1);v(this,"px");v(this,"py");v(this,"lastX");v(this,"lastY");v(this,"foam",[]);v(this,"carry",0);v(this,"time",0);v(this,"idle",0);v(this,"started",!1);v(this,"spilled",!1);v(this,"bursts",0);v(this,"gap",1);v(this,"wiggles",0);v(this,"lastDir",0);v(this,"dirRun",0);v(this,"pulls",0);v(this,"stroke",{len:0,cut:0});v(this,"keys",{x:0,y:0,fast:!1});v(this,"ghost");v(this,"layer",document.createElement("canvas"));v(this,"pourTime",0);this.pattern=t,this.cx=i,this.cy=n,this.fill=e,this.px=this.lastX=i,this.py=this.lastY=n-30,this.ghost=this.ghostPath(),this.layer.width=2*me,this.layer.height=2*me}get progress(){return`${Math.round(this.fill*100)}%`}aim(t,e){const i=t-this.cx,n=e-this.cy,s=Math.hypot(i,n),o=s>me-6?(me-6)/s:1;this.px=this.cx+i*o,this.py=this.cy+n*o}finish(){this.done||(this.endStroke(),this.done=!0,this.pouring=!1,this.result=this.score())}update(t){if(this.done||t<=0)return;if(this.time+=t,this.keys.x||this.keys.y){const s=this.keys.fast?520:110,o=Math.hypot(this.keys.x,this.keys.y);this.aim(this.px+this.keys.x/o*s*t,this.py+this.keys.y/o*s*t)}const e=this.px-this.lastX,i=this.py-this.lastY,n=Math.hypot(e,i)/t;this.pouring?(this.started=!0,this.idle=0,this.fill+=B2*t,this.fill>=1&&(this.fill=1,this.spilled=!0,this.finish()),n<k2?(this.endStroke(),this.deposit(t,e)):this.pull(e,i)):(this.endStroke(),this.idle+=t,this.gap+=t,this.started&&this.idle>2.2&&this.finish()),this.time>25&&this.finish();for(const s of this.foam){const o=s.x-this.cx,a=s.y-this.cy,l=Math.hypot(o,a);l>me-3&&(s.x=this.cx+o/l*(me-3),s.y=this.cy+a/l*(me-3))}this.lastX=this.px,this.lastY=this.py}deposit(t,e){if(this.gap>.18&&this.bursts++,this.gap=0,Math.abs(e)>.3){const a=Math.sign(e);a===this.lastDir?this.dirRun+=Math.abs(e):(this.lastDir&&this.dirRun>6&&this.wiggles++,this.lastDir=a,this.dirRun=Math.abs(e))}this.carry+=F2*t;const i=Math.min(Math.floor(this.carry),O2-this.foam.length);if(i<=0)return;this.carry-=i;const n=i*z2/Math.PI;for(const a of this.foam){const l=a.x-this.px,c=a.y-this.py,h=l*l+c*c;if(h<.01)continue;const u=Math.sqrt(1+n/h);a.x=this.px+l*u,a.y=this.py+c*u}this.pourTime+=t;const s=(this.wiggles+Math.floor(this.pourTime/.3))%2===1,o=Math.sqrt(n);for(let a=0;a<i;a++){const l=Math.random()*Math.PI*2,c=o*Math.sqrt(Math.random());this.foam.push({x:this.px+Math.cos(l)*c,y:this.py+Math.sin(l)*c,tan:s})}}pull(t,e){const i=Math.hypot(t,e),n=t/i,s=e/i;let o=0;for(const a of this.foam){const l=Math.max(0,Math.min(i,(a.x-this.lastX)*n+(a.y-this.lastY)*s)),c=this.lastX+n*l,h=this.lastY+s*l,u=Math.hypot(a.x-c,a.y-h);if(u<9){const d=.75*(1-u/9);a.x+=t*d,a.y+=e*d,o++}}this.stroke.len+=i,this.stroke.cut+=o}endStroke(){this.stroke.len>60&&this.stroke.cut>120&&this.pulls++,this.stroke={len:0,cut:0}}score(){const t=H2,e=2*me/t,i=new Uint16Array(t*t);for(const _ of this.foam){const R=Math.floor((_.x-this.cx+me)/e),A=Math.floor((_.y-this.cy+me)/e);R>=0&&R<t&&A>=0&&A<t&&i[A*t+R]++}let n=0,s=0,o=0,a=0,l=0;for(let _=0;_<t;_++)for(let R=0;R<t;R++){const A=((R+.5)*e-me)/me,C=((_+.5)*e-me)/me;if(A*A+C*C>1)continue;const I=i[_*t+R]>=1,E=W2(this.pattern,A,C);I&&o++,E&&a++,I&&E&&n++,(I||E)&&s++,I&&i[_*t+(t-1-R)]>=1&&l++}const c=s?n/s:0,h=o?l/o:0,u=_=>Math.max(0,Math.min(1,_)),d=u((c-.12)/.48),f=u((h-.45)/.45);let m,x;this.pattern==="heart"?(m=this.pulls?1:.35,x="最后没拉一下，心形没有尖"):this.pattern==="tulip"?(m=Math.min(1,this.bursts/3)*(this.pulls?1:.6),x=this.bursts<3?"郁金香要倒三团":"最后没拉一下收尾"):(m=Math.min(1,this.wiggles/8)*(this.pulls?1:.6),x=this.wiggles<8?"叶子没摆出纹路":"最后没拉一下收尾");let g=.5*d+.25*f+.25*m;this.pulls||(g=Math.min(g,.6)),this.spilled&&(g-=.15),o<.2*a&&(g=Math.min(g,.15)),g=u(g);const p=hs[this.pattern],y=o<.2*a?"没出奶泡":g>=.85?`漂亮的${p}！`:g>=.65?`挺像${p}`:g>=.4?`能看出一点${p}`:"有点抽象",M=[[d,o<.2*a?"拉花呢？只看到一杯咖啡":`拉花不太像${p}`],[f,"拉花歪了"],[m,x]];return this.spilled&&M.push([0,"倒太满溢出来了"]),M.sort((_,R)=>_[0]-R[0]),{score:g,verdict:y,note:M[0][1],image:""}}ghostPath(){const t=new Path2D,e=(i,n)=>[this.cx+i*me,this.cy+n*me];if(this.pattern==="heart")ng.forEach(([i,n],s)=>s?t.lineTo(...e(i,n)):t.moveTo(...e(i,n))),t.closePath();else if(this.pattern==="tulip")for(const[i,n,s]of sg){const[o,a]=e(i,n);t.moveTo(o+s*me,a),t.arc(o,a,s*me,0,Math.PI*2)}else t.ellipse(this.cx,this.cy,.33*me,.66*me,0,0,Math.PI*2);return t}draw(t,e){const{cx:i,cy:n}=this;t.fillStyle="#e9e1cf",t.beginPath(),t.arc(i,n,me+26,0,Math.PI*2),t.fill(),t.fillStyle="#fbf7ee",t.beginPath(),t.arc(i,n,me+12,0,Math.PI*2),t.fill(),t.fillStyle="#fbf7ee",t.beginPath(),t.roundRect(i+me+6,n-14,34,28,12),t.fill();const s=Math.max(0,Math.min(1,(this.fill-.4)/.6)),o=(p,y)=>p.map((M,_)=>Math.round(M+(y[_]-M)*s)),a=o([176,122,69],[196,150,104]),l=o([122,70,32],[160,110,66]),c=t.createRadialGradient(i,n,10,i,n,me);c.addColorStop(0,`rgb(${a})`),c.addColorStop(.75,`rgb(${l})`),c.addColorStop(1,"#5a3014"),t.fillStyle=c,t.beginPath(),t.arc(i,n,me,0,Math.PI*2),t.fill(),e&&(t.save(),t.strokeStyle="rgba(255,255,255,0.32)",t.lineWidth=2,t.setLineDash([6,7]),t.stroke(this.ghost),t.restore());const h=this.layer.getContext("2d"),u=i-me,d=n-me;h.clearRect(0,0,this.layer.width,this.layer.height);for(const p of[!1,!0]){h.fillStyle=p?"#ead7bd":"#fcf8ef",h.beginPath();for(const y of this.foam)y.tan===p&&(h.moveTo(y.x-u+5.8,y.y-d),h.arc(y.x-u,y.y-d,5.8,0,Math.PI*2));h.fill()}t.save(),t.beginPath(),t.arc(i,n,me,0,Math.PI*2),t.clip(),t.filter="blur(1.8px)",t.drawImage(this.layer,u,d),t.filter="none",t.restore(),t.strokeStyle=this.pouring?"rgba(255,255,255,0.95)":"rgba(255,255,255,0.6)",t.lineWidth=2,t.beginPath(),t.arc(this.px,this.py,this.pouring?7:11,0,Math.PI*2),t.stroke(),this.pouring&&(t.fillStyle="#fffaf0",t.beginPath(),t.arc(this.px,this.py,4,0,Math.PI*2),t.fill());const f=i+me+70,m=40,x=250,g=p=>x-(x-m)*p;t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(f-8,m,16,x-m),t.fillStyle=this.fill>.93?"#ff8a80":"#e7d2b0",t.fillRect(f-8,g(this.fill),16,x-g(this.fill)),t.fillStyle="#ff8a80",t.fillRect(f-12,g(1)-1,24,2),t.fillStyle="#faf6df",t.font='600 13px "PingFang SC", "Microsoft YaHei", sans-serif',t.textAlign="center",t.fillText("满",f,g(1)-8),t.fillText(this.progress,f,x+18)}}const jo={americano:{milk:{min:0,max:3,def:0},sugar:{min:0,max:3,def:0}},latte:{milk:{min:1,max:3,def:2},sugar:{min:0,max:3,def:0},art:!0},"lemon-tea":{sugar:{min:0,max:3,def:1},ice:{min:1,max:3,def:2}},energy:{ice:{min:1,max:3,def:2}}},Ml=["不加奶","少奶","正常奶","多奶"],nd=["去冰","少冰","正常冰","多冰"],zp=[0,2,3,4],zl=r=>r?`${r} 勺糖`:"不加糖";function $2(r){var e,i,n;const t=jo[r]??{};return{milk:((e=t.milk)==null?void 0:e.def)??0,sugar:((i=t.sugar)==null?void 0:i.def)??0,ice:((n=t.ice)==null?void 0:n.def)??2,art:"heart"}}function ll(r,t){const e=jo[r]??{},i=[];return e.milk&&i.push(Ml[t.milk]),e.sugar&&i.push(zl(t.sugar)),e.ice&&i.push(nd[t.ice]),e.art&&i.push(`拉花：${hs[t.art]}`),i.join(" · ")}function Bp(r,t){const e=jo[r]??{};let i=1,n=1;if(e.milk){const s=t.milk-e.milk.def;n*=1+.15*s,i*=1-.04*s}return e.sugar&&(i*=1+.05*t.sugar,n*=1-.08*t.sugar),{strength:i,duration:n}}const rs="按住 空格（或按住鼠标）",Hp={kind:"gauge",title:"磨豆",hint:`${rs}研磨，粉量到 17–19 克（金色区间）松开`,vessel:"grinder",color:"#4a2a14",band:[17/24,19/24],speed:.32,grams:!0,low:"粉放少了，咖啡没味道",high:"粉放多了，又苦又涩"},Vp={kind:"timing",title:"压粉",hint:"压力表的指针来回摆，摆到绿色区域时按 空格（或点一下）"},Gp={kind:"gauge",title:"萃取浓缩",hint:`${rs}出液，到金色区间松开`,vessel:"shot",color:"#5b2f14",band:[.62,.74],speed:.3,low:"咖啡太淡了",high:"浓缩萃过头了，好苦"};function q2(r){return[{kind:"art",title:`拉花 · ${hs[r]}`,hint:ig[r],pattern:r,startFill:.5}]}function yu(r,t,e){const i=e==="customer"?"顾客要":"你选了",n=o=>e==="customer"||t.sugar>0?[{kind:"count",title:"加糖",hint:`${i}${zl(t.sugar)}：按 空格 加一勺，加够了按 Enter（或点“好了”）`,target:t.sugar,liquid:o}]:[],s=o=>({kind:"drop",title:"加冰",hint:`${nd[t.ice]}，${zp[t.ice]} 块：冰块晃到杯口正上方时按 空格 或点一下`,count:zp[t.ice],liquid:o});switch(r){case"americano":{const o=t.milk>0,a=[Hp,Vp,Gp,...n("#5b2f14")];return a.push({kind:"gauge",title:"注入热水",hint:`${rs}注水，到金色区间松开${o?"（要留出加奶的地方）":"，别溢出来"}`,vessel:"cup",color:"#4a250f",band:o?[.6,.68]:[.8,.88],speed:.38,base:.2,baseColor:"#3a1a08",low:"水少了，太浓",high:o?"水太多，奶都没地方加了":"水加多了，太淡"}),o&&a.push({kind:"gauge",title:"加奶",hint:`${i}${Ml[t.milk]}：${rs}倒奶，到金色区间松开`,vessel:"cup",color:"#a77a52",band:[0,0],rel:[0,.08,.14,.2][t.milk],speed:.18,baseColor:"#4a250f",low:"奶太少了",high:"奶太多了"}),a}case"latte":{const o=[[.42,.52],[.42,.52],[.52,.62],[.62,.72]][t.milk];return[Hp,Vp,Gp,...n("#5b2f14"),{kind:"gauge",title:"打奶泡",hint:`${rs}加热，温度到 60–66°C 松开（太烫奶就焦了）`,vessel:"pitcher",color:"#f3eee4",band:[.75,.825],speed:.26,temp:!0,low:"奶有点凉",high:"奶烫焦了，有股糊味"},{kind:"gauge",title:"倒奶融合",hint:`${i}${Ml[t.milk]}：${rs}从高处倒奶，奶沉到咖啡下面，到金色区间松开（后面还要留地方拉花）`,vessel:"cup",color:"#c59a6d",band:o,speed:.2,base:.22,baseColor:"#5b2f14",low:"奶太少了",high:"奶太多了"},{kind:"art",title:`拉花 · ${hs[t.art]}`,hint:ig[t.art],pattern:t.art}]}case"lemon-tea":return[{kind:"gauge",title:"冲泡红茶",hint:`${rs}倒茶，到金色区间松开`,vessel:"glass",color:"#b8651e",band:[.5,.6],speed:.34,low:"茶太少了",high:"茶倒太多了"},{kind:"tap",title:"挤柠檬",hint:"连按 空格（或连点）挤柠檬汁，酸度到金色区间就停手",band:[.55,.7],liquid:"#b8651e"},...n("#b8651e"),s("#c9802f")];default:return[{kind:"gauge",title:"调配",hint:`${rs}倒基底，到金色区间松开`,vessel:"glass",color:"#f2c230",band:[.55,.65],speed:.4,low:"味道太淡",high:"太冲了"},{kind:"shake",title:"摇匀",hint:"左右交替按 A / D（或 ← / →，或点画面左右两边），把进度摇满",liquid:"#f2c230"},s("#f2c230")]}}const Ni=520,co=300,ye=Ni/2,j2=1,Xc='"PingFang SC", "Microsoft YaHei", sans-serif';class _u{constructor(t,e,i,n=""){v(this,"el");v(this,"canvas");v(this,"g");v(this,"i",0);v(this,"results",[]);v(this,"showT",0);v(this,"time",0);v(this,"holding",!1);v(this,"pressed",!1);v(this,"confirmed",!1);v(this,"finished",!1);v(this,"off",[]);v(this,"actions");v(this,"level",0);v(this,"poured",!1);v(this,"band",[0,0]);v(this,"gaugeBase",0);v(this,"cupLevel",.22);v(this,"tamped",-1);v(this,"spoons",0);v(this,"spoonAnim",0);v(this,"taps",0);v(this,"lastTap",0);v(this,"shake",0);v(this,"shakeDir",0);v(this,"tilt",0);v(this,"art",null);v(this,"artImage","");v(this,"cube",0);v(this,"falling",null);v(this,"landed",[]);this.steps=e,this.onDone=i,this.el=document.createElement("div"),this.el.className="brew",this.el.innerHTML=`
      <div class="brew-head"><b>${t}</b></div>
      ${n?`<div class="brew-order">${n}</div>`:""}
      <ol class="brew-steps">${e.map(h=>`<li>${h.title.replace(/ · .*/,"")}</li>`).join("")}</ol>
      <div class="brew-step"></div>
      <canvas width="${Ni}" height="${co}"></canvas>
      <div class="brew-hint"></div>
      <div class="brew-actions"></div>`,this.canvas=this.el.querySelector("canvas"),this.g=this.canvas.getContext("2d"),this.actions=this.el.querySelector(".brew-actions");const s=h=>{const u=h.code;u==="Space"?(h.preventDefault(),h.repeat||this.press()):u==="Enter"||u==="NumpadEnter"?(h.preventDefault(),h.repeat||this.confirm()):this.dirKey(u,!0,h)},o=h=>{h.code==="Space"?this.release():this.dirKey(h.code,!1,h)},a=h=>{var m,x,g;h.preventDefault(),(x=(m=this.canvas).setPointerCapture)==null||x.call(m,h.pointerId);const[u,d]=this.toCanvas(h),f=this.step;(f==null?void 0:f.kind)==="art"&&((g=this.art)==null||g.aim(u,d)),(f==null?void 0:f.kind)==="shake"?this.shakeInput(u<ye?-1:1):this.press()},l=h=>{var f,m;if(((f=this.step)==null?void 0:f.kind)!=="art")return;const[u,d]=this.toCanvas(h);(m=this.art)==null||m.aim(u,d)},c=()=>this.release();window.addEventListener("keydown",s),window.addEventListener("keyup",o),this.canvas.addEventListener("pointerdown",a),this.canvas.addEventListener("pointermove",l),window.addEventListener("pointerup",c),this.off.push(()=>window.removeEventListener("keydown",s),()=>window.removeEventListener("keyup",o),()=>window.removeEventListener("pointerup",c)),this.enterStep()}dispose(){this.off.forEach(t=>t()),this.el.remove()}get step(){return this.steps[this.i]}toCanvas(t){const e=this.canvas.getBoundingClientRect();return[(t.clientX-e.left)/e.width*Ni,(t.clientY-e.top)/e.height*co]}press(){this.showT>0||this.finished||(this.holding=!0,this.pressed=!0,this.art&&(this.art.pouring=!0))}release(){this.holding=!1,this.art&&(this.art.pouring=!1)}confirm(){this.showT>0||this.finished||(this.confirmed=!0)}dirKey(t,e,i){const n=this.step,s=t==="KeyA"||t==="ArrowLeft"?-1:t==="KeyD"||t==="ArrowRight"?1:0,o=t==="KeyW"||t==="ArrowUp"?-1:t==="KeyS"||t==="ArrowDown"?1:0;if((n==null?void 0:n.kind)==="shake"&&e&&s&&!i.repeat&&this.shakeInput(s),(n==null?void 0:n.kind)==="art"&&this.art){const a=this.art.keys;s&&(a.x=e?s:a.x===s?0:a.x),o&&(a.y=e?o:a.y===o?0:a.y),a.fast=i.shiftKey}}enterStep(){const t=this.step;if(this.time=0,this.holding=this.pressed=this.confirmed=!1,this.poured=!1,this.tamped=-1,this.spoons=0,this.spoonAnim=0,this.taps=0,this.shake=0,this.shakeDir=0,this.cube=0,this.falling=null,this.landed=[],this.art=null,t.kind==="gauge"){if(t.rel!==void 0){this.gaugeBase=this.cupLevel;const i=Math.min(.96,this.cupLevel+t.rel+.035);this.band=[i-.07,i]}else this.gaugeBase=t.base??0,this.band=t.band;this.level=this.gaugeBase}t.kind==="art"&&(this.art=new X2(t.pattern,t.startFill??this.cupLevel,ye-40,150)),this.el.querySelector(".brew-step").textContent=`第 ${this.i+1} / ${this.steps.length} 步：${t.title}`,this.el.querySelector(".brew-hint").textContent=t.hint,this.el.querySelectorAll(".brew-steps li").forEach((i,n)=>{i.className=n<this.i?"done":n===this.i?"now":""}),this.actions.innerHTML="";const e=(i,n)=>{const s=document.createElement("button");s.textContent=i,s.addEventListener("pointerdown",o=>o.stopPropagation()),s.addEventListener("click",()=>{s.blur(),n()}),this.actions.appendChild(s)};t.kind==="count"?(e("加一勺（空格）",()=>this.press()),e("好了（Enter）",()=>this.confirm())):(t.kind==="tap"||t.kind==="art")&&e("好了（Enter）",()=>this.confirm())}finishStep(t,e,i=""){const n=this.step;this.results.push({title:n.title,score:Math.max(0,Math.min(1,t)),verdict:e,note:i}),this.showT=j2,this.release(),this.actions.innerHTML=""}update(t){if(this.finished)return;const e=this.step;if(this.time+=t,this.showT>0){if(this.showT-=t,this.showT<=0){if(this.i++,this.i>=this.steps.length){this.finished=!0;const i=this.results.reduce((n,s)=>n+s.score,0)/this.results.length;this.onDone({quality:i,steps:this.results,art:this.artImage||void 0});return}this.enterStep()}}else e.kind==="gauge"?this.updateGauge(e,t):e.kind==="timing"?this.updateTiming():e.kind==="count"?this.updateCount(e,t):e.kind==="tap"?this.updateTap(e):e.kind==="shake"?this.updateShake(t):e.kind==="art"?this.updateArt(t):this.updateDrop(e,t);this.pressed=!1,this.confirmed=!1,this.draw()}updateGauge(t,e){if(this.holding&&!this.poured&&(this.level+=t.speed*(1+1.3*this.level)*e,this.level>=1))return this.level=1,this.poured=!0,t.vessel==="cup"&&(this.cupLevel=1),this.finishStep(0,t.temp?"太烫了，奶焦了":t.grams?"粉满出来了！":"溢出来了！",t.high);if(!this.holding&&this.level>this.gaugeBase+.01&&!this.poured){this.poured=!0,t.vessel==="cup"&&(this.cupLevel=this.level);const[i,n]=this.band,s=(i+n)/2,o=(n-i)/2,a=Math.abs(this.level-s),l=a<=o?1-.25*(a/o):.75*Math.max(0,1-(a-o)/.12),c=this.level<i,h=a<=o*.4?"完美！":a<=o?"不错":c?l>.3?"少了一点":"太少了":l>.3?"多了一点":"太多了";this.finishStep(l,h,c?t.low:t.high)}}needle(){return .5+.5*Math.sin(this.time*2.6-Math.PI/2)}updateTiming(){if(this.pressed&&this.tamped<0){const t=this.needle();this.tamped=t;const e=Math.abs(t-.5),i=e<=.05?1:Math.max(0,1-(e-.05)/.3),n=e<=.05?"压得刚好！":e<=.15?t<.5?"稍微轻了":"稍微重了":t<.5?"压太轻了":"压太重了";this.finishStep(i,n,t<.5?"粉压轻了，咖啡没味道":"粉压太重，咖啡又苦又慢")}else this.time>8&&this.finishStep(0,"忘了压粉","粉没压，咖啡淡得像水")}updateCount(t,e){if(this.spoonAnim=Math.max(0,this.spoonAnim-e),this.pressed&&this.spoons<6&&(this.spoons++,this.spoonAnim=.35),this.confirmed){const i=this.spoons-t.target,n=i===0?1:Math.abs(i)===1?.35:0,s=i===0?t.target?`${t.target} 勺，正好！`:"不加糖，对！":i>0?`多了 ${i} 勺`:`少了 ${-i} 勺`,o=i>0?`太甜了，我要的是${zl(t.target)}`:`不够甜，我要 ${t.target} 勺糖`;this.finishStep(n,s,o)}}tapLevel(){return 1-Math.exp(-this.taps*.11)}updateTap(t){if(this.pressed&&(this.taps++,this.lastTap=this.time),this.taps&&this.time-this.lastTap>1.4||this.confirmed&&this.taps){const e=this.tapLevel(),[i,n]=t.band,s=(i+n)/2,o=(n-i)/2,a=Math.abs(e-s),l=a<=o?1-.25*(a/o):.75*Math.max(0,1-(a-o)/.15),c=e<i;this.finishStep(l,a<=o?"酸甜正好":c?"柠檬少了":"太酸了",c?"没什么柠檬味":"太酸了")}}shakeInput(t){this.showT>0||this.finished||t!==this.shakeDir&&(this.shake=Math.min(1,this.shake+1/16),this.shakeDir=t,this.tilt=t,this.time||(this.time=.001))}updateShake(t){if(this.tilt*=Math.exp(-t*8),this.shake>=1)this.finishStep(1,"摇得很匀！");else if(this.time>5){const e=this.shake;this.finishStep(e,e>.7?"差不多匀了":"没摇匀","没摇匀，底下全是沉淀")}}updateArt(t){const e=this.art;if(this.confirmed&&e.finish(),e.update(t),this.cupLevel=e.fill,e.done&&e.result){this.draw(),this.artImage=this.snapshotArt();const i=e.result;this.finishStep(i.score,i.verdict,i.note)}}snapshotArt(){const t=document.createElement("canvas");t.width=t.height=180;const e=290;return t.getContext("2d").drawImage(this.canvas,ye-40-e/2,150-e/2,e,e,0,0,180,180),t.toDataURL("image/png")}cubeX(){const t=2.1+.7*this.cube;return ye+175*Math.sin(this.time*t+this.cube*1.7)}updateDrop(t,e){!this.falling&&this.pressed&&(this.falling={x:this.cubeX(),y:52,vy:0});const i=this.falling;if(!i||(i.vy+=1100*e,i.y+=i.vy*e,i.y<196))return;const n=Math.abs(i.x-ye),s=n<=12?1:n<=46?1-(n-12)/34*.5:n<=58?.2:0;if(this.landed.push({x:i.x,score:s}),this.falling=null,this.cube++,this.time=0,this.cube>=t.count){const o=this.landed.reduce((l,c)=>l+c.score,0)/t.count,a=this.landed.filter(l=>l.score===0).length;this.finishStep(o,a?`${a} 块掉桌上了`:o>=.9?"正中杯心！":"都进杯了",a?"冰块掉了，冰不够":"冰块砸得到处都是")}}draw(){var n;const t=this.g,e=t.createLinearGradient(0,0,0,co);e.addColorStop(0,"#2b2320"),e.addColorStop(1,"#17120f"),t.fillStyle=e,t.fillRect(0,0,Ni,co);const i=this.steps[Math.min(this.i,this.steps.length-1)];if(i.kind!=="art"&&(t.fillStyle="#6b4a33",t.fillRect(0,250,Ni,50),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(0,250,Ni,3)),i.kind==="gauge"?this.drawGauge(i):i.kind==="timing"?this.drawTiming():i.kind==="count"?this.drawCount(i):i.kind==="tap"?this.drawTap(i):i.kind==="shake"?this.drawShake(i):i.kind==="art"?(n=this.art)==null||n.draw(t,!0):this.drawDrop(i),this.showT>0){const s=this.results[this.results.length-1].score;t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,0,Ni,co),t.textAlign="center",t.fillStyle=s>=.75?"#d8f04a":s>=.4?"#f2c94c":"#ff8a80",t.font=`700 40px ${Xc}`,t.fillText(this.results[this.results.length-1].verdict,ye,140),t.font=`600 20px ${Xc}`,t.fillStyle="#faf6df",t.fillText(`这一步 ${Math.round(s*100)} 分`,ye,180)}}text(t,e,i,n=18,s="#faf6df",o="center"){const a=this.g;a.fillStyle=s,a.font=`600 ${n}px ${Xc}`,a.textAlign=o,a.fillText(t,e,i)}drawGauge(t){const e=this.g;if(t.temp)return this.drawThermo();const i={shot:[70,90],cup:[120,120],glass:[96,170],pitcher:[110,130],grinder:[96,70]}[t.vessel],[n,s]=i,o=ye-n/2,a=250,l=a-s,c=h=>a-6-(s-12)*h;if(e.save(),e.beginPath(),e.rect(o+6,l,n-12,s-6),e.clip(),this.gaugeBase>0&&(e.fillStyle=t.baseColor??t.color,e.fillRect(o,c(this.gaugeBase),n,a-c(this.gaugeBase))),e.fillStyle=t.color,e.fillRect(o,c(this.level),n,c(this.gaugeBase)-c(this.level)),t.grams){e.fillStyle="rgba(255,220,170,0.12)";for(let h=0;h<40;h++)e.fillRect(o+8+h*37%(n-16),c(this.level)+h*13%Math.max(1,c(0)-c(this.level)),2,2)}else e.fillStyle="rgba(255,220,170,0.35)",e.fillRect(o,c(this.level),n,3);e.restore(),this.holding&&!this.poured&&(e.fillStyle=t.color,e.fillRect(ye-3,30,6,c(this.level)-30)),t.grams?(e.fillStyle="#3b3f44",e.beginPath(),e.moveTo(ye-60,0),e.lineTo(ye+60,0),e.lineTo(ye+14,34),e.lineTo(ye-14,34),e.closePath(),e.fill()):(e.fillStyle="#9aa3ab",e.fillRect(ye-40,10,80,22),e.fillStyle="#5d646b",e.fillRect(ye-10,30,20,8)),e.strokeStyle=t.vessel==="glass"?"rgba(220,240,255,0.75)":t.grams?"#9aa3ab":"#f7f1e3",e.lineWidth=6,e.beginPath(),e.moveTo(o+3,l),e.lineTo(o+3,a-3),e.lineTo(o+n-3,a-3),e.lineTo(o+n-3,l),e.stroke(),t.vessel==="cup"&&(e.beginPath(),e.arc(o+n+8,l+s/2,22,-Math.PI/2,Math.PI/2),e.stroke()),this.drawBand(o-14,o+n+14,c(this.band[1]),c(this.band[0])),t.grams&&this.text(`${(this.level*24).toFixed(1)} 克`,o+n+24,c(this.level)+6,20,"#faf6df","left")}drawThermo(){const t=this.g;if(t.fillStyle="#c9d0d6",t.beginPath(),t.moveTo(150,120),t.lineTo(240,120),t.lineTo(232,250),t.lineTo(158,250),t.closePath(),t.fill(),t.fillStyle="#f3eee4",t.fillRect(160,150-20*this.level,70,10+20*this.level),this.holding){t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=3;for(let o=0;o<3;o++){t.beginPath();const a=180+o*15;for(let l=110;l>50;l-=4)t.lineTo(a+Math.sin(l*.15+this.time*9+o)*5,l);t.stroke()}}const e=340,i=40,n=230,s=o=>n-(n-i)*o;t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(e-12,i-6,24,n-i+12),t.fillStyle=this.level>this.band[1]?"#ff5a4f":"#ff9b54",t.fillRect(e-7,s(this.level),14,n-s(this.level)),t.beginPath(),t.arc(e,n+12,16,0,Math.PI*2),t.fill(),this.drawBand(e-24,e+24,s(this.band[1]),s(this.band[0])),this.text(`${Math.round(this.level*80)}°C`,e+34,s(this.level)+8,22,"#faf6df","left")}drawBand(t,e,i,n){const s=this.g;s.fillStyle="rgba(242,201,76,0.16)",s.fillRect(t,i,e-t,n-i),s.strokeStyle="#f2c94c",s.lineWidth=2,s.setLineDash([8,6]),s.beginPath(),s.moveTo(t,i),s.lineTo(e,i),s.moveTo(t,n),s.lineTo(e,n),s.stroke(),s.setLineDash([])}drawTiming(){const t=this.g,e=this.tamped>=0?this.tamped:this.needle(),i=e*18;t.fillStyle="#3b3f44",t.fillRect(70,200,150,26),t.fillRect(200,206,90,12),t.fillStyle="#4a2a14",t.fillRect(80,196,130,8),t.fillStyle="#b9c0c6",t.fillRect(84,168+i,122,22),t.fillStyle="#6b4a33",t.beginPath(),t.roundRect(125,80+i,40,92,14),t.fill();const n=370,s=170,o=92,a=l=>Math.PI+l*Math.PI;t.lineWidth=14,t.strokeStyle="rgba(255,255,255,0.14)",t.beginPath(),t.arc(n,s,o,Math.PI,0),t.stroke(),t.strokeStyle="#6dff7a",t.beginPath(),t.arc(n,s,o,a(.45),a(.55)),t.stroke(),t.strokeStyle="#f2c94c",t.lineWidth=14,t.beginPath(),t.arc(n,s,o,a(.35),a(.45)),t.stroke(),t.beginPath(),t.arc(n,s,o,a(.55),a(.65)),t.stroke(),t.strokeStyle="#ff6b5b",t.lineWidth=4,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(a(e))*(o-4),s+Math.sin(a(e))*(o-4)),t.stroke(),t.fillStyle="#faf6df",t.beginPath(),t.arc(n,s,8,0,Math.PI*2),t.fill(),this.text(`${Math.round(e*30)} kg`,n,s+40,22),this.text("15 kg 最好",n,40,14,"#9aa3ab")}drawCount(t){const e=this.g,i=ye-60;e.fillStyle=t.liquid,e.fillRect(i+6,180,108,64),e.strokeStyle="#f7f1e3",e.lineWidth=6,e.beginPath(),e.moveTo(i+3,160),e.lineTo(i+3,247),e.lineTo(i+117,247),e.lineTo(i+117,160),e.stroke(),e.fillStyle="#e8eef2",e.beginPath(),e.roundRect(60,170,70,78,10),e.fill(),e.fillStyle="#c9d0d6",e.fillRect(56,162,78,12),this.text("糖",95,216,20,"#6b4a33");const n=this.spoonAnim/.35,s=ye+10,o=120-30*n;if(e.save(),e.translate(s,o),e.rotate(-.4+1*n),e.fillStyle="#c9d0d6",e.fillRect(0,-4,90,8),e.beginPath(),e.ellipse(-8,0,18,11,0,0,Math.PI*2),e.fill(),e.restore(),n>0){e.fillStyle="#ffffff";for(let a=0;a<14;a++)e.fillRect(ye-8+a*7%20,140+(a*11+this.time*400)%40,3,3)}this.text(`已加 ${this.spoons} 勺`,420,150,30,"#f2d27a"),this.text(`要 ${t.target} 勺`,420,190,18,"#9aa3ab")}drawTap(t){const e=this.g,i=ye-48;e.fillStyle=t.liquid,e.globalAlpha=.85,e.fillRect(i+6,150,84,96),e.globalAlpha=1,e.strokeStyle="rgba(220,240,255,0.8)",e.lineWidth=5,e.beginPath(),e.moveTo(i,110),e.lineTo(i+4,248),e.lineTo(i+92,248),e.lineTo(i+96,110),e.stroke();const n=this.time-this.lastTap<.12&&this.taps?.75:1;if(e.fillStyle="#f5d33b",e.beginPath(),e.ellipse(ye,70,40,26*n,0,0,Math.PI*2),e.fill(),e.fillStyle="#fff3a6",e.beginPath(),e.ellipse(ye,78,32,10*n,0,0,Math.PI),e.fill(),this.time-this.lastTap<.3&&this.taps){e.fillStyle="#fff3a6";for(let h=0;h<3;h++)e.fillRect(ye-10+h*10,100+((this.time-this.lastTap)*300+h*13)%50,3,6)}const s=400,o=50,a=240,l=h=>a-(a-o)*h,c=this.tapLevel();e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(s-10,o,20,a-o),e.fillStyle=c>t.band[1]?"#ff9b54":"#f5d33b",e.fillRect(s-10,l(c),20,a-l(c)),this.drawBand(s-22,s+22,l(t.band[1]),l(t.band[0])),this.text("酸度",s,o-12,15,"#9aa3ab")}drawShake(t){const e=this.g;e.save(),e.translate(ye,230),e.rotate(this.tilt*.45),e.fillStyle="#c9d0d6",e.beginPath(),e.roundRect(-38,-170,76,170,14),e.fill(),e.fillStyle=t.liquid,e.globalAlpha=.5+.5*this.shake,e.fillRect(-30,-80,60,74),e.globalAlpha=1,e.fillStyle="#9aa3ab",e.fillRect(-42,-184,84,20),e.restore(),this.text("A ←",90,150,26,this.shakeDir===-1?"#f2d27a":"#9aa3ab"),this.text("→ D",Ni-90,150,26,this.shakeDir===1?"#f2d27a":"#9aa3ab"),e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(90,272,Ni-180,12),e.fillStyle="#6dff7a",e.fillRect(90,272,(Ni-180)*this.shake,12);const i=Math.max(0,5-this.time);this.text(`${i.toFixed(1)} 秒`,Ni-14,28,18,i<2?"#ff8a80":"#faf6df","right")}drawDrop(t){const e=this.g,i=ye-52,n=196;e.fillStyle=t.liquid,e.globalAlpha=.85,e.fillRect(i+6,196,92,50),e.globalAlpha=1,this.landed.forEach((s,o)=>{if(s.score===0){this.iceCube(s.x,236,.9);return}this.iceCube(ye+(s.x-ye)*.6,226-o*14,.8)}),e.strokeStyle="rgba(220,240,255,0.8)",e.lineWidth=5,e.beginPath(),e.moveTo(i,n-20),e.lineTo(i+4,248),e.lineTo(i+100,248),e.lineTo(i+104,n-20),e.stroke(),e.strokeStyle="rgba(242,201,76,0.35)",e.setLineDash([5,6]),e.beginPath(),e.moveTo(ye,40),e.lineTo(ye,n-26),e.stroke(),e.setLineDash([]),this.falling?this.iceCube(this.falling.x,this.falling.y,1):this.cube<t.count&&this.iceCube(this.cubeX(),52,1),!this.falling&&this.cube<t.count&&(e.fillStyle="#9aa3ab",e.fillRect(this.cubeX()-3,0,6,34)),this.text(`冰块 ${Math.min(this.cube+1,t.count)} / ${t.count}`,Ni-14,28,16,"#faf6df","right")}iceCube(t,e,i){const n=this.g,s=16*i;n.fillStyle="rgba(225,245,255,0.85)",n.strokeStyle="rgba(255,255,255,0.95)",n.lineWidth=2,n.beginPath(),n.roundRect(t-s,e-s,s*2,s*2,5),n.fill(),n.stroke()}}const Sl=[{id:"americano",name:"美式咖啡",buff:"stamina",duration:120,desc:"体力恢复快 1.5 倍，跑动省 30% 体力（双人对打不生效）"},{id:"latte",name:"拿铁",buff:"focus",duration:90,desc:"专注：完美击球判定窗口变宽"},{id:"lemon-tea",name:"冰柠檬茶",buff:"speed",duration:90,desc:"疾跑：移动速度 +15%"},{id:"energy",name:"能量饮料",buff:"charge",duration:60,desc:"快速蓄力：蓄力速度 +40%"}],$c=r=>Sl.find(t=>t.id===r)??Sl[0],hr=5,Y2=[0,-.08,-.04,0,.03,.06],K2=new S(-9.4,0,0),Wp=new S(-7,0,.1),Z2=new S(1.5,0,.3),J2=new S(3,0,-.5),Q2=new S(4.75,0,.6),tE=new S(2.4,0,-1.2),eE=new S(6.55,0,-.5),iE=new S(7.3,0,-3.1),nE=new S(6.9,0,1.2),sE=new S(7.75,2.6,2.9),rE=new S(4,1.1,-2.4),oE=2.4,aE=["小林","阿杰","陈阿姨","网球队的小周","Mia","老王","晨跑的大叔","隔壁球场的教练","学生妹妹","程序员小李","刚打完球的阿强","遛狗的奶奶"],Xp=[15224923,2792847,16032353,6966419,1671876,9095462,16749132,5066839,13936037,4014171],as=r=>r[Math.floor(Math.random()*r.length)];function lE(){const r=as(["americano","latte","latte","lemon-tea","energy"]),t=jo[r],e=i=>i?Math.random()<.35?i.def:i.min+Math.floor(Math.random()*(i.max-i.min+1)):0;return{drinkId:r,spec:{milk:e(t.milk),sugar:e(t.sugar),ice:t.ice?e(t.ice):2,art:as(["heart","tulip","rosetta"])},name:as(aE),picky:Math.random()<.25}}const qc=r=>"★".repeat(r)+"☆".repeat(5-r);class cE{constructor(t,e){v(this,"customers",[]);v(this,"spawned",0);v(this,"spawnT",0);v(this,"reviews",[]);v(this,"brew",null);v(this,"bubble");v(this,"wasFirst",!1);v(this,"roofWas",!0);v(this,"onShift",!1);v(this,"ended",!1);v(this,"tmp",new S);v(this,"tmp2",new S);this.ctx=t,this.onLeave=e,this.bubble=t.hud.layer("cafe-bubble"),this.bubble.hidden=!0}get cafe(){return this.ctx.venue.cafe}world(t,e=this.tmp){return this.cafe.group.updateMatrixWorld(),this.cafe.group.localToWorld(e.copy(t))}start(){const{player:t,cameraRig:e}=this.ctx;this.stopShift(),this.ended=!1,this.spawned=0,this.spawnT=0,this.reviews=[],t.position.copy(this.world(eE)),t.velocity.set(0,0,0),t.faceAngle(Math.PI/2),this.cafe.barista.root.position.copy(iE),this.onShift||(this.onShift=!0,this.wasFirst=e.view==="first",this.roofWas=this.cafe.roof.visible),e.view==="first"&&this.ctx.setView("third"),this.cafe.roof.visible=!0,e.setShot(this.world(sE).clone(),this.world(rE,this.tmp2).clone()),e.snap(t.position),this.showWaiting()}stop(){this.stopShift();const{player:t}=this.ctx;this.cafe.barista.root.position.copy(nE),t.position.copy(this.world(new S(4.2,0,.6))),t.faceAngle(-Math.PI/2),this.wasFirst&&this.ctx.setView("first"),this.wasFirst=!1,this.cafe.roof.visible=this.roofWas,this.onShift=!1,this.ctx.hud.setStamina(null)}stopShift(){var t;(t=this.brew)==null||t.dispose(),this.brew=null;for(const e of this.customers)e.rig.root.removeFromParent();this.customers=[],this.bubble.hidden=!0}openPanel(){const t=this.ctx.hud.openPanel();return t.classList.add("cafe","job"),t}head(){const t=this.customers.some(n=>n.state==="order"||n.state==="brew"),e=Math.min(Math.max(1,this.reviews.length+(t?1:0)),hr),i=Math.round(this.ctx.energy.value*100);return`<div class="job-head"><b>☕ 兼职咖啡师</b><span>顾客 ${Math.max(1,e)} / ${hr}</span><span class="job-energy">精力 <i style="--v:${i}%"></i> ${i}%</span></div>`}showWaiting(t="顾客正在走过来……"){const e=this.openPanel();e.innerHTML=`${this.head()}<div class="cafe-say">${t}</div>
      <div class="hint">好评（4–5 星）补精力，差评（1–2 星）扣精力。照顾客说的做：加几勺糖、加多少奶、要什么拉花都要对上，别让人等太久。Esc 下班。</div>`}update(t){var n;this.ctx.hud.setStamina([{label:"精力",value:this.ctx.energy.value,energy:!0}]),this.spawnT-=t;const e=this.customers.filter(s=>s.state!=="out").length;!this.ended&&this.spawned<hr&&e<2&&this.spawnT<=0&&this.spawn();for(const s of this.customers)this.updateCustomer(s,t);if(this.customers=this.customers.filter(s=>{const o=s.state==="out"&&!s.path.length;return o&&s.rig.root.removeFromParent(),!o}),!this.customers.some(s=>s.state==="walk"&&s.then==="order"||["order","brew","review"].includes(s.state))){const s=this.customers.find(o=>o.state==="queue");s&&this.walk(s,[Q2],"order")}(n=this.brew)==null||n.update(t),this.updateBubble(),!this.ended&&this.spawned>=hr&&this.reviews.length>=hr&&!this.customers.some(s=>s.state==="review")&&(this.ended=!0,this.showSummary())}spawn(){const t=lE(),e=ed(as(Xp),as([2959910,4014171,16250350,7031354]),as(Xp));e.root.traverse(n=>n.castShadow=!0),this.cafe.group.add(e.root);const i={order:t,rig:e,pos:Wp.clone(),path:[],state:"walk",then:"queue",t:0,phase:Math.random()*6,wait:0,patience:0,review:null};this.customers.push(i),this.spawned++,this.spawnT=2.5,this.walk(i,[Z2,J2],"queue")}walk(t,e,i){t.path=e.map(n=>n.clone()),t.state="walk",t.then=i}updateCustomer(t,e){const{rig:i}=t;if(t.t+=e,t.path.length){const n=t.path[0],s=n.x-t.pos.x,o=n.z-t.pos.z,a=Math.hypot(s,o),l=oE*e;a<=l?(t.pos.copy(n),t.path.shift()):(t.pos.x+=s/a*l,t.pos.z+=o/a*l),i.root.rotation.y=Math.atan2(-s,-o),t.phase+=e*9,this.pose(i,Math.sin(t.phase)*.6),!t.path.length&&t.state==="walk"&&this.arrive(t)}else this.pose(i,0);i.root.position.copy(t.pos),t.state==="order"&&t.t>1.6&&this.startBrew(t),t.state==="brew"&&(t.wait+=e),t.state==="review"&&t.t>3.4&&(t.state="out",t.path=[tE.clone(),Wp.clone(),K2.clone()],this.reviews.length<hr&&this.showWaiting())}pose(t,e){t.legL.rotation.x=e,t.legR.rotation.x=-e,t.armL.rotation.x=-e*.7,t.armR.rotation.x=e*.7,t.body.position.y=Math.abs(e)*.05}arrive(t){t.state=t.then,t.t=0,(t.state==="order"||t.state==="queue")&&(t.rig.root.rotation.y=-Math.PI/2),t.state==="order"&&this.showWaiting(`${oe(t.order.name)}：「你好！我要一杯${oe(this.orderLine(t.order))}」`)}orderLine(t){return`${$c(t.drinkId).name} · ${ll(t.drinkId,t.spec)}`}startBrew(t){const e=t.order;t.state="brew",t.t=0,t.wait=0;const i=yu(e.drinkId,e.spec,"customer");t.patience=14+i.length*7.5;const n=this.openPanel();n.innerHTML=this.head(),this.brew=new _u(`给 ${oe(e.name)} 做 ${$c(e.drinkId).name}`,i,s=>this.serve(t,s),`顾客要：<b>${oe(this.orderLine(e))}</b>${e.picky?"　<em>（看起来很挑剔）</em>":""}`),n.appendChild(this.brew.el)}serve(t,e){const i=t.order,n=t.wait-t.patience,s=i.picky?.05:0,o=e.quality;let a=o>=.86+s?5:o>=.7+s?4:o>=.52+s?3:o>=.32+s?2:1;const l=e.steps.find(y=>y.title==="加糖"),c=!!l&&l.score<1;c&&(a=Math.min(a,i.picky?2:3)),n>0&&(a-=n>12?2:1),a=Math.max(1,Math.min(5,a));const h=[...e.steps].sort((y,M)=>y.score-M.score)[0],u=e.steps.find(y=>y.title.startsWith("拉花"));let d;a>=5?d=u&&u.score>=.8?"拉花太好看了，都舍不得喝！":as(["太好喝了，正是我要的！","完美，下次还来","这杯能打满分"]):a===4?d=h.score<.6?`挺好喝，就是${h.note}`:as(["不错，挺好喝","很好，谢谢！"]):c?d=l.note:d=h.note||"味道一般",n>0&&(d=a>=4?`${d}，就是等得有点久`:`等了好久……${a<=2?d:""}`);const f=this.ctx.energy.change(Y2[a]),m={name:i.name,drink:$c(i.drinkId).name,stars:a,comment:d,energy:f};t.review=m,this.reviews.push(m),t.state="review",t.t=0;const x=this.brew;queueMicrotask(()=>{x==null||x.dispose(),this.brew===x&&(this.brew=null)}),Re.emit("cafe:review",{stars:a,drink:i.drinkId,grade:Qm(o)}),a>=4&&this.ctx.sfx.ding();const g=this.openPanel(),p=y=>`${y>0?"+":""}${Math.round(y*100)}%`;g.innerHTML=`${this.head()}
      <div class="job-review">
        ${e.art?`<img class="art-shot" src="${e.art}" alt="拉花" />`:""}
        <div>
          <div class="stars s${a}">${qc(a)}</div>
          <div class="cafe-say">${oe(i.name)}：「${oe(d)}」</div>
          <div class="hint">品质 ${Math.round(o*100)} 分${t.wait>0?` · 用时 ${Math.round(t.wait)} 秒（能等 ${Math.round(t.patience)} 秒）`:""} · 精力 <b class="${f>=0?"up":"down"}">${f?p(f):"不变"}</b></div>
        </div>
      </div>
      <ul class="brew-scores">${e.steps.map(y=>`<li><span>${oe(y.title)}</span><div class="bar"><i style="--v:${Math.round(y.score*100)}%"></i>${Math.round(y.score*100)}</div></li>`).join("")}</ul>`}updateBubble(){const t=this.customers.find(s=>["order","brew","review"].includes(s.state));if(!t){this.bubble.hidden=!0;return}const e=t.order;let i;if(t.state==="review"&&t.review){const s=t.review,o=Math.round(s.energy*100);i=`<div class="stars s${s.stars}">${qc(s.stars)}</div><div>${oe(s.comment)}</div>${o?`<div class="energy ${o>0?"up":"down"}">精力 ${o>0?"+":""}${o}%</div>`:""}`}else{const s=t.state==="brew"?Math.max(0,1-t.wait/t.patience):1,o=s>.45?"🙂":s>0?"😐":"😠";i=`<div><b>${oe(e.name)}</b> ${o}</div><div>${t.state==="order"?"你好！我要一杯":""}${oe(this.orderLine(e))}</div>${t.state==="brew"?`<div class="patience"><i style="--v:${Math.round(s*100)}%"></i></div>`:""}`}this.bubble.dataset.html!==i&&(this.bubble.dataset.html=i,this.bubble.innerHTML=i),this.cafe.group.updateMatrixWorld();const n=this.cafe.group.localToWorld(this.tmp.set(t.pos.x,2.25,t.pos.z)).project(this.ctx.camera);this.bubble.hidden=n.z>1,this.bubble.style.left=`${(n.x+1)/2*window.innerWidth}px`,this.bubble.style.top=`${(1-n.y)/2*window.innerHeight}px`}showSummary(){const t=this.reviews.reduce((o,a)=>o+a.energy,0),e=this.reviews.reduce((o,a)=>o+a.stars,0)/this.reviews.length,i=Math.round(t*100),n=e>=4.5?"今天的顾客都夸你，明天还来上班吗？":e>=3.5?"干得不错，有几杯还可以更好。":e>=2.5?"还行，多练练就好了。":"今天的差评有点多……先去练练手吧。",s=this.openPanel();s.innerHTML=`${this.head()}
      <h3>下班啦 · 平均 ${e.toFixed(1)} 星</h3>
      <div class="cafe-say">咖啡师：「${n}」</div>
      <ul class="job-list">${this.reviews.map(o=>`<li><b>${oe(o.name)}</b><span>${oe(o.drink)}</span><span class="stars s${o.stars}">${qc(o.stars)}</span><em>${oe(o.comment)}</em></li>`).join("")}</ul>
      <div class="hint">这一班精力 <b class="${i>=0?"up":"down"}">${i>0?"+":""}${i}%</b>，现在 ${Math.round(this.ctx.energy.value*100)}%</div>
      <div class="row"><button class="primary" data-act="again">再上一班</button><button data-act="leave">下班（Esc）</button></div>`,s.querySelector('[data-act="again"]').addEventListener("click",()=>this.start()),s.querySelector('[data-act="leave"]').addEventListener("click",()=>this.onLeave())}}const $p=["heart","tulip","rosetta"],jc=.8,hE=r=>.4+.9*r,uE={S:"完美出品，咖啡师都想偷师",A:"专业水准",B:"能喝，还挺香",C:"咖啡师默默递来一张纸巾"};class dE{constructor(t){v(this,"id","cafe");v(this,"view","menu");v(this,"brew",null);v(this,"job",null);v(this,"specs",Be("cafe:specs",{}));v(this,"artBest",Be("cafe:artBest",{}));v(this,"lastAxis",0);v(this,"tmp",new S);v(this,"tmp2",new S);v(this,"life",null);this.ctx=t}enter(){var n;const{player:t,venue:e}=this.ctx;t.velocity.set(0,0,0),document.pointerLockElement&&document.exitPointerLock();const i=(n=e.zoneAt(t.position))==null?void 0:n.id;i==="cafe-wall"?this.showWall():i==="cafe-screen"?this.showScreen():this.showMenu()}exit(){const{hud:t,cameraRig:e,player:i}=this.ctx;this.stopBrew(),this.leaveJob(),t.closePanel(),t.setPrompt(null),e.follow(),i.root.visible=!0}update(t){var i,n,s;const{input:e}=this.ctx;if(e.pressed(0,"back")){["custom","brew","result","chat","job","art"].includes(this.view)?this.showMenu():this.ctx.setMode("freeRoam");return}if((i=this.brew)==null||i.update(t),this.view==="job"&&((n=this.job)==null||n.update(t)),this.view==="screen"){const o=e.axis(0).x,a=o>.5?1:o<-.5?-1:0;a&&a!==this.lastAxis&&((s=this.life)==null||s.screen.next(a)),this.lastAxis=a,this.screenPrompt()}}showMenu(){const{hud:t,progress:e,energy:i}=this.ctx;this.leaveJob(),this.view="menu",this.stopBrew(),this.lookAround(),t.setTitle("咖啡厅 · 吧台",["点一杯：咖啡师做的标准一杯","亲手做：自己选加奶、加糖、加冰，一步步做，做得越好增益越强","兼职咖啡师：给顾客做，好评补精力、差评扣精力","Esc 离开吧台"]);const n=e.tasks.filter(l=>l.done).length,s=Math.round(i.value*100),o=t.openPanel();o.classList.add("center","cafe"),o.innerHTML=`
      <h3>☕ 今日菜单</h3>
      <div class="cafe-say">咖啡师：「今天想喝点什么？自己做的话我在旁边看着。」</div>
      <div class="energy-line"><span>精力</span><i style="--v:${s}%"></i><b>${s}%</b><em>${s<100?"打球时体力最多回到这么高；兼职当咖啡师，顾客好评能补回来":"精力满满。训练和打电脑会慢慢消耗，第二天自动回满"}</em></div>
      <div class="grid">
        ${Sl.map(l=>`<div class="tile">
            <div class="name">${oe(l.name)}</div>
            <div class="hint" style="margin:0">${oe(l.desc)}</div>
            <div class="hint">持续 ${l.duration} 秒</div>
            <div class="row">
              <button data-order="${l.id}">点一杯</button>
              <button class="primary" data-brew="${l.id}">亲手做</button>
            </div>
          </div>`).join("")}
      </div>
      <div class="row">
        <button class="primary" data-act="job">兼职咖啡师（补精力）</button>
        <button data-act="art">练习拉花</button>
        <button data-act="chat">找咖啡师（今日任务 ${n}/3）</button>
        <button data-act="leave">离开（Esc）</button>
      </div>
      <div class="hint">点一杯是标准品质，增益 ${Math.round(jc*100)}%；亲手做按品质给 40%–130%，加奶、加糖还会改增益的强弱和时长。</div>`;const a=l=>Sl.find(c=>c.id===l);o.querySelectorAll("[data-order]").forEach(l=>l.addEventListener("click",()=>this.order(a(l.dataset.order)))),o.querySelectorAll("[data-brew]").forEach(l=>l.addEventListener("click",()=>this.showCustom(a(l.dataset.brew)))),o.querySelector('[data-act="job"]').addEventListener("click",()=>this.startJob()),o.querySelector('[data-act="art"]').addEventListener("click",()=>this.showArtPicker()),o.querySelector('[data-act="chat"]').addEventListener("click",()=>this.showChat()),o.querySelector('[data-act="leave"]').addEventListener("click",()=>this.ctx.setMode("freeRoam"))}order(t){this.drink(t,jc,!1,.6,"",t.duration)}drink(t,e,i,n,s,o){const{buffs:a,sfx:l,hud:c}=this.ctx;a.add(t.buff,o,e),l.ding(),Re.emit("cafe:drink",{drink:t.id,homemade:i,quality:n,grade:s}),this.ctx.setMode("freeRoam"),c.toast(`☕ ${t.name}${s?` · ${s} 级`:""} 到手！增益 ${Math.round(e*100)}%，${Math.round(o)} 秒`,1800)}showCustom(t){const{hud:e}=this.ctx;this.view="custom",this.stopBrew();const i=jo[t.id]??{},n={...$2(t.id),...this.specs[t.id]};e.setTitle(`咖啡厅 · 亲手做${t.name}`,["先选做法，再一步步做","Esc 回菜单"]);const s=e.openPanel();s.classList.add("center","cafe");const o=(c,h,u,d)=>`<div class="opt"><span>${h}</span><div class="seg">${u.map(f=>`<button data-k="${c}" data-v="${f}">${d(f)}</button>`).join("")}</div></div>`,a=c=>Array.from({length:c.max-c.min+1},(h,u)=>c.min+u);s.innerHTML=`
      <h3>☕ 亲手做 · ${oe(t.name)}</h3>
      <div class="cafe-say">咖啡师：「想怎么喝？奶多一点喝得久，糖多一点劲儿大。」</div>
      ${i.milk?o("milk","奶",a(i.milk),c=>Ml[c]):""}
      ${i.sugar?o("sugar","糖",a(i.sugar),c=>zl(c)):""}
      ${i.ice?o("ice","冰",a(i.ice),c=>nd[c]):""}
      ${i.art?o("art","拉花",$p,c=>hs[c]):""}
      <div class="hint effect"></div>
      <div class="row"><button class="primary" data-act="go">开始做</button><button data-act="menu">回菜单</button></div>`;const l=()=>{s.querySelectorAll("[data-k]").forEach(u=>{u.classList.toggle("selected",String(n[u.dataset.k])===u.dataset.v)});const c=Bp(t.id,n),h=yu(t.id,n,"self");s.querySelector(".effect").textContent=`${ll(t.id,n)||"标准做法"}：一共 ${h.length} 步（${h.map(u=>u.title.replace(/ · .*/,"")).join(" → ")}）。增益强度 ×${c.strength.toFixed(2)}，持续 ${Math.round(t.duration*c.duration)} 秒`};s.querySelectorAll("[data-k]").forEach(c=>c.addEventListener("click",()=>{const h=c.dataset.k;n[h]=h==="art"?c.dataset.v:Number(c.dataset.v),l()})),l(),s.querySelector('[data-act="go"]').addEventListener("click",()=>{this.specs[t.id]=n,We("cafe:specs",this.specs),this.startBrew(t,n)}),s.querySelector('[data-act="menu"]').addEventListener("click",()=>this.showMenu())}startBrew(t,e){const{hud:i}=this.ctx;this.view="brew",this.stopBrew(),i.setTitle(`咖啡厅 · 亲手做${t.name}`,["空格 / 按住鼠标：出液、压粉、加冰","加糖：空格加一勺，Enter 好了","拉花：按住鼠标倒奶，快速一划收尾","Esc 不做了，回菜单"]);const n=i.openPanel();n.classList.add("center","cafe"),this.brew=new _u(`亲手做 · ${t.name}`,yu(t.id,e,"self"),s=>this.showResult(t,e,s),oe(ll(t.id,e))),n.appendChild(this.brew.el)}stopBrew(){var t;(t=this.brew)==null||t.dispose(),this.brew=null}dropBrewLater(){const t=this.brew;queueMicrotask(()=>{t==null||t.dispose(),this.brew===t&&(this.brew=null)})}showResult(t,e,i){const{hud:n}=this.ctx;this.view="result";const s=Qm(i.quality),o=Bp(t.id,e),a=hE(i.quality)*o.strength,l=t.duration*o.duration;this.dropBrewLater();const c=n.openPanel();c.classList.add("center","cafe"),c.innerHTML=`
      <div class="brew-result">
        <div class="grade grade-${s}">${s}</div>
        ${i.art?`<img class="art-shot" src="${i.art}" alt="拉花" />`:""}
        <div>
          <h3>${oe(t.name)} · 品质 ${Math.round(i.quality*100)} 分</h3>
          <div class="hint" style="margin:0 0 6px">${oe(ll(t.id,e))}</div>
          <div class="cafe-say">咖啡师：「${uE[s]}。」</div>
          <ul class="brew-scores">${i.steps.map(h=>`<li><span>${oe(h.title)}</span><div class="bar"><i style="--v:${Math.round(h.score*100)}%"></i>${Math.round(h.score*100)}</div></li>`).join("")}</ul>
          <div class="hint" style="margin-top:6px">增益强度 ${Math.round(a*100)}%（点一杯是 ${Math.round(jc*100)}%），持续 ${Math.round(l)} 秒</div>
        </div>
      </div>
      <div class="row">
        <button class="primary" data-act="drink">喝掉</button>
        <button data-act="again">再做一杯</button>
        <button data-act="menu">回菜单</button>
      </div>`,c.querySelector('[data-act="drink"]').addEventListener("click",()=>this.drink(t,a,!0,i.quality,s,l)),c.querySelector('[data-act="again"]').addEventListener("click",()=>this.showCustom(t)),c.querySelector('[data-act="menu"]').addEventListener("click",()=>this.showMenu())}startJob(){const{hud:t}=this.ctx;this.stopBrew(),this.view="job",t.setTitle("咖啡厅 · 兼职咖啡师",["顾客点什么就做什么：几勺糖、多少奶、什么拉花都要对上","4–5 星补精力，1–2 星扣精力；别让顾客等太久","Esc 下班"]),this.job??(this.job=new cE(this.ctx,()=>this.showMenu())),this.job.start()}leaveJob(){var t;this.view==="job"&&((t=this.job)==null||t.stop(),this.view="menu")}showArtPicker(){const{hud:t}=this.ctx;this.view="art",this.stopBrew(),t.setTitle("咖啡厅 · 练习拉花",["按住鼠标（或空格）倒奶，方向键 / WASD 也能挪","快速一划（键盘按住 Shift）收尾","Esc 回菜单"]);const e=t.openPanel();e.classList.add("center","cafe"),e.innerHTML=`
      <h3>🎨 练习拉花</h3>
      <div class="cafe-say">咖啡师：「拉花就三招：压低倒出白点，左右摆出纹路，最后快速一拉。」</div>
      <div class="grid">${$p.map(i=>`<div class="tile">
          <div class="name">${hs[i]}</div>
          <div class="hint" style="margin:0">最好成绩 ${this.artBest[i]!==void 0?`${Math.round(this.artBest[i]*100)} 分`:"—"}</div>
          <div class="row"><button class="primary" data-art="${i}">开始</button></div>
        </div>`).join("")}</div>
      <div class="row"><button data-act="menu">回菜单</button></div>`,e.querySelectorAll("[data-art]").forEach(i=>i.addEventListener("click",()=>this.practiceArt(i.dataset.art))),e.querySelector('[data-act="menu"]').addEventListener("click",()=>this.showMenu())}practiceArt(t){this.stopBrew(),this.view="art";const e=this.ctx.hud.openPanel();e.classList.add("center","cafe"),this.brew=new _u(`练习拉花 · ${hs[t]}`,q2(t),i=>this.showArtResult(t,i)),e.appendChild(this.brew.el)}showArtResult(t,e){this.dropBrewLater();const i=e.steps[0],n=this.artBest[t],s=n===void 0||i.score>n;s&&(this.artBest[t]=i.score,We("cafe:artBest",this.artBest));const o=this.ctx.hud.openPanel();o.classList.add("center","cafe"),o.innerHTML=`
      <div class="brew-result">
        ${e.art?`<img class="art-shot big" src="${e.art}" alt="拉花" />`:""}
        <div>
          <h3>${hs[t]} · ${Math.round(i.score*100)} 分${s?'　<span class="record">新纪录！</span>':""}</h3>
          <div class="cafe-say">咖啡师：「${oe(i.verdict)}${i.score<.85&&i.note?`。${oe(i.note)}`:""}」</div>
          <div class="hint">打分看三样：形状像不像（一半）、左右对称、手法（心形最后要拉一下，郁金香要倒三团，树叶要左右摆够 8 下）。</div>
        </div>
      </div>
      <div class="row">
        <button class="primary" data-act="again">再拉一杯</button>
        <button data-act="pick">换图案</button>
        <button data-act="menu">回菜单</button>
      </div>`,o.querySelector('[data-act="again"]').addEventListener("click",()=>this.practiceArt(t)),o.querySelector('[data-act="pick"]').addEventListener("click",()=>this.showArtPicker()),o.querySelector('[data-act="menu"]').addEventListener("click",()=>this.showMenu())}showChat(){var a;const{hud:t,progress:e}=this.ctx;this.view="chat",t.setTitle("咖啡厅 · 咖啡师",["完成每日任务，三个都做完能领一杯特调","成就解锁后杯子会摆上战绩墙","Esc 回菜单"]);const i=e.tasks,n=e.allDone,s=n?e.treatClaimed?"今天辛苦啦，明天还有新的训练。":"三个都完成了？厉害！这杯特调我请。":i.some(l=>l.done)?"进度不错，继续加油。":"今天的训练在这里，打完回来找我。",o=t.openPanel();o.classList.add("center","cafe"),o.innerHTML=`
      <h3>🧑‍🍳 咖啡师</h3>
      <div class="cafe-say">「${s}」</div>
      <h4>今日训练</h4>
      <ul class="tasks">${i.map((l,c)=>`<li class="${l.done?"done":""}">
            <span class="check">${l.done?"✅":"⬜"}</span>
            <span class="text">${oe(e.taskText(l))}</span>
            <span class="num">${Math.floor(l.progress)} / ${l.target}</span>
            ${!l.done&&e.canReroll?`<button data-reroll="${c}" title="每天能换一次">换一个</button>`:""}
          </li>`).join("")}</ul>
      ${n&&!e.treatClaimed?'<div class="row"><button class="primary" data-act="treat">领取今日特调（四种增益各 90 秒）</button></div>':""}
      <h4>成就杯子</h4>
      <ul class="cups">${_l.map(l=>{const c=e.unlocked[l.id];return`<li class="${c?"on":""}"><span>${c?"🏆":"🔒"}</span><b>${oe(l.name)}</b><em>${oe(l.desc)}</em></li>`}).join("")}</ul>
      <div class="row">
        <button data-act="menu">回菜单</button>
        <button data-act="leave">离开（Esc 回菜单）</button>
      </div>`,o.querySelectorAll("[data-reroll]").forEach(l=>l.addEventListener("click",()=>{e.reroll(Number(l.dataset.reroll)),this.showChat()})),(a=o.querySelector('[data-act="treat"]'))==null||a.addEventListener("click",()=>{if(e.claimTreat()){for(const l of["stamina","focus","speed","charge"])this.ctx.buffs.add(l,90,1);this.ctx.sfx.ding(),this.ctx.hud.toast("☕ 咖啡师特调到手！四种增益各 90 秒",1800),this.showChat()}}),o.querySelector('[data-act="menu"]').addEventListener("click",()=>this.showMenu()),o.querySelector('[data-act="leave"]').addEventListener("click",()=>this.ctx.setMode("freeRoam"))}showWall(){const{hud:t,progress:e}=this.ctx;this.view="wall",this.lookAt([-3.1,1.8,.4],[-3.1,1.45,6]),t.setTitle("咖啡厅 · 战绩墙",["墙上是成就杯子，解锁后亮起来","点右边列表里的杯子看它跳一下","Esc 离开"]);const i=e.stats,n=t.openPanel();n.classList.add("cafe","side"),n.innerHTML=`
      <h3>🏆 战绩墙</h3>
      <ul class="cups">${_l.map(s=>{const o=e.unlocked[s.id],a=o?new Date(o).toLocaleDateString("zh-CN"):"";return`<li class="${o?"on":""}" data-cup="${s.cup}"><span>${o?"🏆":"🔒"}</span><b>${oe(s.name)}</b><em>${oe(o?`${a} 解锁`:s.desc)}</em></li>`}).join("")}</ul>
      <h4>生涯数据</h4>
      <div class="career">
        <div><b>${i.topSpeed||"—"}</b><span>最快球速 km/h</span></div>
        <div><b>${i.bestCombo}</b><span>最长连续回球</span></div>
        <div><b>${i.perfectHits}</b><span>完美击球</span></div>
        <div><b>${i.aces}</b><span>ACE</span></div>
        <div><b>${i.gamesWon} / ${i.matchesWon}</b><span>赢的局 / 场</span></div>
        <div><b>${i.drinksMade}${i.bestGrade?` · ${i.bestGrade}`:""}</b><span>亲手做的饮品 · 最好</span></div>
        <div><b>${i.tasksDone}</b><span>完成的每日任务</span></div>
        <div><b>${i.served} / ${i.fiveStars}</b><span>兼职服务顾客 / 五星好评</span></div>
      </div>
      <div class="row"><button data-act="leave">离开（Esc）</button></div>`,n.querySelectorAll("li.on[data-cup]").forEach(s=>s.addEventListener("click",()=>{var o;return(o=this.life)==null?void 0:o.celebrate(Number(s.dataset.cup))})),n.querySelector('[data-act="leave"]').addEventListener("click",()=>this.ctx.setMode("freeRoam"))}showScreen(){const{hud:t}=this.ctx;this.view="screen",this.lookAt([-1.5,2.15,-2.4],[-1.5,2.25,-6]),t.setTitle("咖啡厅 · 精彩回放",["A / D 或 ← / → 切换","新的精彩球会自动排到第一个","Esc 离开"]),t.closePanel(),this.screenPrompt()}screenPrompt(){var e,i;const t=((e=this.life)==null?void 0:e.screen.count)??0;this.ctx.hud.setPrompt(t?`第 ${(((i=this.life)==null?void 0:i.screen.index)??0)+1} / ${t} 段 · A / D 切换 · Esc 离开`:"还没有精彩球 · Esc 离开")}lookAt(t,e){const{cameraRig:i,player:n,venue:s}=this.ctx,o=s.cafe.group;o.updateMatrixWorld(),i.setShot(o.localToWorld(this.tmp.set(...t)),o.localToWorld(this.tmp2.set(...e))),i.snap(n.position),i.view==="third"&&(n.root.visible=!1)}lookAround(){this.ctx.cameraRig.follow(),this.ctx.cameraRig.indoor=!0,this.ctx.player.root.visible=!0}}const rg=new _e({color:11324112,roughness:.05,metalness:.26,transparent:!0,opacity:.34,envMapIntensity:1.45,depthWrite:!1,side:we});rg.forceSinglePass=!0;const ui=.25,an=2.6,ur=2.7;function og(r){const t=new Kt;t.position.copy(r.center);const e=r.width/2,i=r.depth/2,n=[],s=y=>n.push({minX:y.minX+r.center.x,maxX:y.maxX+r.center.x,minZ:y.minZ+r.center.z,maxZ:y.maxZ+r.center.z}),o=ke(r.glassFront?"stucco":"siding"),a=ke(r.glassFront?"oak":"concrete"),l=r.glassFront?On:Le,c=r.height;ii(_r(r.width,r.depth,a,0,.03,0,t),r.width/3,r.depth/(r.glassFront?1.6:3));function h(y,M,_,R,A){const C=new Mt(new vi(R,A),rg);C.position.set(y,M+A/2,_),C.rotation.y=Math.PI/2,t.add(C)}for(const y of[-i,i]){ii(at(r.width,c,ui,o,0,0,y,t,0),r.width/2,c/2),at(r.width,.29,ui+.048,It,0,0,y,t,0),s(ol(-e,y,e,y,ui));for(const M of[-e,e])at(.31,c,.31,It,M,0,y,t,.009)}for(const y of["east","west"]){const M=y==="east"?1:-1,_=M*e;if(y!==r.doorSide){ii(at(ui,c,r.depth,o,_,0,0,t,0),r.depth/2,c/2),at(ui+.048,.29,r.depth,It,_,0,0,t,0),s(ol(_,-i,_,i,ui));continue}const R=(r.depth-an)/2;for(const A of[-1,1]){const C=A*(an/2+R/2);if(r.glassFront){ii(at(ui,.8,R,o,_,0,C,t,0),R/2,.4),h(_,.8,C,R,c-1.2);for(let O=0;O<=3;O++)at(.12,c-1.2,.046,It,_,.8,C+(O/3-.5)*R,t,0);for(const O of[.8,2.67,c-.46])at(.14,.06,R,It,_,O,C,t,0);at(ui+.08,.055,R,l,_,.75,C,t),at(ui,.4,R,o,_,c-.4,C,t,0)}else ii(at(ui,c,R,o,_,0,C,t,0),R/2,c/2);at(ui+.048,.29,R,It,_,0,C,t,0),s(ol(_,C-R/2,_,C+R/2,ui));const I=_+M*.19,E=A*an*.75;h(I,.055,E,an/2,ur-.08);for(const O of[-1,1])at(.068,ur,.055,It,I,0,E+O*an/4,t,0);for(const O of[.05,ur-.08])at(.076,.08,an/2,It,I,O,E,t,0);const w=I+M*.075,L=A*(an/2+.13);Gt(t,[w,.93,L],[w,1.55,L],.018,l);for(const O of[.96,1.52])Gt(t,[I,O,L],[w,O,L],.014,l)}at(ui,c-ur,an,o,_,ur,0,t,0),at(.12,.1,an*2,It,_+M*.18,ur,0,t,0),at(.39,.026,an,Le,_,.02,0,t,0)}const u=new Kt;t.add(u);const d=Fe(r.roofColor,{roughness:.46,metalness:.49});at(r.width+.8,.3,r.depth+.8,d,0,c,0,u),at(r.width+.95,.082,r.depth+.95,It,0,c+.28,0,u),at(r.width+.86,.046,r.depth+.86,l,0,c+.026,0,u);for(let y=-e;y<=e;y+=.5)at(.026,.035,r.depth+.88,d,y,c+.36,0,u,0).castShadow=!1;for(const y of[-i,i])Gt(t,[-e+.24,0,y+Math.sign(y)*.19],[-e+.24,c,y+Math.sign(y)*.19],.053,It),at(r.width+.92,.1,.14,It,0,c-.046,y+Math.sign(y)*.36,u);nn(u);const f=new _e({color:15657698,roughness:.92,envMapIntensity:.3}),m=new Mt(new vi(r.width-ui,r.depth-ui),f);m.rotation.x=Math.PI/2,m.position.y=c-.01,m.receiveShadow=!0,u.add(m);const x=new ps(.17,.17,.025,24),g=Fe(16774888,{emissive:16773590});for(const y of[-r.width/4,r.width/4])for(const M of[-r.depth/4,0,r.depth/4]){const _=new Mt(x,g);_.position.set(y,c-.025,M),u.add(_)}const p=new bm(16770756,26,17,2);return p.position.set(0,c-1.5,0),t.add(p),{group:t,colliders:n,zones:[],roof:u,footprint:{minX:r.center.x-e,maxX:r.center.x+e,minZ:r.center.z-i,maxZ:r.center.z+i}}}function Is(r,t,e,i,n){const s=r.group.position;return{minX:s.x+t,maxX:s.x+e,minZ:s.z+i,maxZ:s.z+n}}const Vo=2*Math.PI,qp={value:0};function fE(r,t){const e=Gn(741),i=[],n=[];for(let d=0;d<4;d++){const f=d*2.4,m=Math.cos(f),x=Math.sin(f);i.push(m*.026,0,x*.026,m*.026-x*.016,0,x*.026+m*.016,m*.06,.065+e()*.055,x*.06),n.push(.42,.46,.28,.42,.46,.28,1.4,1.35,1)}const s=new Ce;s.setAttribute("position",new Wt(i,3)),s.setAttribute("color",new Wt(n,3)),s.setAttribute("normal",new Wt(Array(12).fill([0,1,0]).flat(),3));const o=new _e({side:we,vertexColors:!0,roughness:.96});o.onBeforeCompile=d=>{d.uniforms.uBreeze=qp,d.vertexShader=`uniform float uBreeze;
`+d.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 rootXZ = instanceMatrix[3].xz;
      float phase = dot(rootXZ,vec2(0.91,0.56)) + uBreeze*1.85;
      transformed.xz += position.y * vec2(0.23*sin(phase)+0.1*sin(phase*2.5),0.13*cos(phase));
    `),d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`)};const a=new Map,l=.13;let c=0;for(let d=0;d<16e4&&c<36e3;d++){const f=(e()-.5)*72,m=e()*45-11;if(Math.hypot(f-ai.plaza.x,m-ai.plaza.z)<9+l||t.some(g=>f>g.minX-l&&f<g.maxX+l&&m>g.minZ-l&&m<g.maxZ+l)||Math.abs(f)>17&&e()>.22)continue;const x=Math.floor(f/12)*100+Math.floor(m/12);a.has(x)||a.set(x,[]),a.get(x).push([f,m]),c++}const h=new he,u=new pt;for(const d of a.values()){const f=new gn(s,o,d.length);f.name="lawn",f.userData.noAO=!0,d.forEach(([m,x],g)=>{h.position.set(m,-.003,x),h.rotation.y=e()*Vo,h.scale.setScalar(.5+e()*.92),h.updateMatrix(),f.setMatrixAt(g,h.matrix),f.setColorAt(g,u.setHSL(.2+.055*e(),.4,.095+e()*.105))}),f.onBeforeRender=()=>{qp.value=performance.now()*.001},f.receiveShadow=!0,r.add(f)}}let Wa;const pE=new vi;function mE(){if(Wa)return Wa;const r=Gn(94),t=Wn(512);t.lineCap="round";for(let e=0;e<23;e++){const i=r()*Vo,n=85+r()*136,s=256+Math.cos(i)*n,o=256+Math.sin(i)*n;t.strokeStyle="#695232",t.lineWidth=3,t.beginPath(),t.moveTo(256,280),t.quadraticCurveTo(s,264,s,o),t.stroke();for(let a=0;a<14;a++){const l=.14+r()*.86;t.save(),t.translate(256+(s-256)*(2*l-l*l)+r()*44-22,280+(o-280)*l*l+r()*48-24),t.rotate(i+r()*2.6-1.3),t.scale(.48+r()*.72,.55+r()*.55),t.fillStyle=["#97aa5a","#b8c677","#e3df96","#6b863d","#bacc79"][a%5],t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(6,-17,26,-13,42,-1),t.bezierCurveTo(28,11,8,16,0,0),t.fill(),t.fillStyle="#26371750",t.fill(),t.fillStyle="#fbffb943",t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(6,-17,26,-13,42,-1),t.fill(),t.restore()}}return Wa=new _e({map:Xn(t),side:we,alphaTest:.36,roughness:.91}),Wa}class sd{constructor(t,e,i,n=!1){v(this,"tmp",new he);v(this,"index",0);v(this,"color",new pt);v(this,"mesh");this.rand=i,this.mesh=new gn(pE,mE(),e),this.mesh.name="foliage",this.mesh.castShadow=n,this.mesh.receiveShadow=!0,t.add(this.mesh)}add(t,e,i,n,s){const o=this.rand;this.tmp.position.set(t,e,i),this.tmp.rotation.set(o()*2.4-1.2,o()*Vo,o()*Vo,"YXZ"),this.tmp.scale.set(n,n*(.76+o()*.4),1),this.tmp.updateMatrix(),this.mesh.setMatrixAt(this.index,this.tmp.matrix),this.mesh.setColorAt(this.index++,this.color.setHSL(.21+o()*.09,.27+o()*.32,s*(.55+o()*.34)))}}function gE(r,t,e,i=1){const n=new Kt;n.position.set(r,0,t),n.scale.setScalar(i);const s=Gn(r*751+t*829+251),o=new sd(n,8*32,s,!0),a=(l,c)=>{const h=new $o(new Hn(l),8,c,10,!1),u=h.attributes.position,d=h.attributes.uv,f=new S,m=new S;for(let g=0;g<u.count;g++){const p=d.getX(g);f.fromBufferAttribute(u,g).addScaledVector(m.fromBufferAttribute(h.attributes.normal,g),-c*.74*p),u.setXYZ(g,f.x,f.y,f.z),d.setXY(g,d.getY(g),p*2)}const x=new Mt(h,ke("bark"));x.castShadow=x.receiveShadow=!0,n.add(x)};a([new S(0,-.08,0),new S(.06,1.8,0),new S(-.1,3.1,.1),new S(.1,5,0)],.26);for(let l=0;l<8;l++){const c=2.4*l+s()*.5,h=1.85-l*.18,u=Math.sin(c)*h,d=Math.cos(c)*h,f=3.3+l*.35+s()*.46;a([new S(0,1.5+l*.33,0),new S(u*.55,f-1,d*.55),new S(u,f,d)],.104);for(let m=0;m<32;m++){const x=s()*Vo,g=Math.sqrt(s())*1.25,p=s()*2-1;o.add(u+Math.cos(x)*g,f+p*.9,d+Math.sin(x)*g,1.15+s()*.85,.44+p*.12+l*.024)}}nn(n),e.add(n)}function ho(r,t,e,i,n){const s=Gn(Math.round(i*347+n*139)),o=Math.ceil(Math.max(t,e)*15),a=new sd(r,o,s);for(let l=0;l<o;l++){const c=.15+s()*.88;a.add(i+(s()-.5)*t,c,n+(s()-.5)*e,.87+s()*.47,.23+c*.27)}}function vE(r){const t=Gn(627);for(const e of[-1,1])for(const i of[!0,!1]){const n=new sd(r,736,t);for(let s=0;s<46;s++){const o=s*2.9-65,a=e*(53+t()*13),l=i?o:a,c=(i?a:o)-8,h=6+t()*10;for(let u=0;u<16;u++){const d=t()*h;n.add(l+t()*4-2,d,c+t()*4-2,4.6+t()*2.3,.17+d*.022)}}}}const Mu=Fe(16052712,{roughness:.28}),cl=Fe(1908770,{roughness:.86}),xE="#103e36",jp="ALDER   •   TENNIS CLUB";function Un(r,t,e,i,n=xE){const s=t>3?1024:512,o=Math.min(1024,Math.round(s*e/t)),a=Math.floor(Math.min(o/(r.length+.8),...r.map(h=>s*.92/Array.from(h).reduce((u,d)=>u+(d.charCodeAt(0)>255?1:.65),0)))),l=kl(r,{bg:n,width:s,height:o,font:a,fg:"#faf6df"});l.anisotropy=4;const c=new Mt(new vi(t,e),new _e({map:l,roughness:.64}));return c.receiveShadow=!0,i.add(c),c}let uo;function yE(){if(uo)return uo;const r=Wn(128);r.lineCap="round";for(const[t,e]of[[0,128],[128,0]])r.beginPath(),r.moveTo(0,t),r.lineTo(128,e),r.strokeStyle="#555f5f",r.lineWidth=5,r.stroke(),r.strokeStyle="#dae2e3",r.lineWidth=2,r.stroke();return uo=new _e({map:Xn(r),metalness:.78,roughness:.43,transparent:!0,depthWrite:!1,side:we}),uo.forceSinglePass=!0,uo}function fo(r,t,e,i,n,s=3.6,o=!1){const a=Math.hypot(e-r,i-t),l=a/2,c=new Kt;c.position.set((r+e)/2,0,(t+i)/2),c.rotation.y=-Math.atan2(i-t,e-r);const h=ii(new Mt(new vi(a,s),yE()),a/.102,s/.102);h.position.y=s/2,c.add(h);for(const d of[.085,s-.05])Gt(c,[-l,d,0],[l,d,0],.026,De);const u=Math.max(1,Math.round(a/3));for(let d=0;d<=u;d++){const f=-l+a*d/u;Ht(.04,.04,s+.05,De,f,0,0,c),Ht(.036,.048,.035,Le,f,s+.05,0,c);for(const m of[.06,s-.08])Ht(.046,.046,.06,Le,f,m,0,c)}if(o){const d=t<0?1:-1,f=ii(at(a-.12,1.9,.016,ms(1066293),0,.12,d*.054,c,0),a*2,4);f.castShadow=!1;for(const x of[.145,1.996]){at(a-.11,.035,.022,Dn,0,x,d*.054,c,0).castShadow=!1;for(let g=0;g<=u*5;g++){const p=(g/(u*5)-.5)*(a-.2);Gt(c,[p,x,.03*d],[p,x,.073*d],.014,De)}}const m=(x,g,p,y,M)=>{const _=Un([x],M,.64,c,"transparent"),R=_.material;R.alphaTest=.42,R.roughness=.86,_.position.set(g,p,y*.075),_.rotation.y=y>0?0:Math.PI};if(m(jp,0,1.21,1,5.2),d<0&&m(jp,0,1.21,-1,5.2),d>0)for(const x of[-1,1])at(4.78,.84,.055,It,x*5.7,.19,.11,c),Un([x<0?"NORTHFELL   /   SPORT":"VESPER   RACQUETS"],4.7,.77,c,"#1c354c").position.set(x*5.7,.61,.14)}return n.add(c),ol(r,t,e,i,.2)}function ag(r){const t=r?new au(.465,.39,.065,1,.03):new au(.47,.075,.435,1,.035),e=t.attributes.position;for(let i=0;i<e.count;i++){const n=e.getX(i),s=Math.max(0,Math.abs(n)-.198)*.48;r?(e.setX(i,n*(1-.22*e.getY(i))),e.setZ(i,e.getZ(i)+s)):e.setY(i,e.getY(i)+s)}return t}const _E=ag(!1),ME=ag(!0),Yp=Fe(16777215,{roughness:.45});function Kp(r,t,e){const i=new Kt,n=Math.floor(r/.6),s=new gn(_E,Yp,t*n),o=new gn(ME,Yp,t*n),a=new he,l=new pt;let c=0;for(let h=0;h<t;h++){const u=h*.45,d=-h*.8;for(const f of[-.26,0,.26])at(r,.055,.25,Le,0,u+.08,d+f,i,.006);at(r,.09,.13,De,0,u+.33,d,i,.005);for(let f=0;f<=Math.ceil(r/2);f++){const m=(f/Math.ceil(r/2)-.5)*(r-.2);Gt(i,[m,0,d],[m,u+.42,d],.035,De),h===t-1&&(Gt(i,[m,u+.1,d-.34],[m,u+1.3,d-.34],.026,De),Gt(i,[m,0,d-.34],[m,u+.1,.32],.038,De))}for(let f=0;f<n;f++){if(f%14===12||f%14===13)continue;const m=-r/2+.4+f*.6;l.setHex((f+h)%7===0?4286856:2181490),a.position.set(m,u+.47,d+.1),a.rotation.x=0,a.updateMatrix(),s.setMatrixAt(c,a.matrix),s.setColorAt(c,l),a.position.set(m,u+.67,d-.127),a.rotation.x=-.13,a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c++,l)}}for(const h of[s,o])h.count=c,h.name="grandstand",h.receiveShadow=!0,i.add(h);for(const h of[.83,1.3]){const u=(t-1)*.45+h,d=-(t-1)*.8-.34;Gt(i,[-r/2,u,d],[r/2,u,d],.03,De)}return e.add(i),i}let Yc;function SE(){if(!Yc){const r=Wn(256,128);r.fillStyle="#56646e",r.fillRect(0,0,256,128);for(let e=8;e<128;e+=16)for(let i=8;i<256;i+=16)r.fillStyle="#fffce7",r.beginPath(),r.arc(i,e,6.7,0,Math.PI*2),r.fill();const t=Xn(r);Yc=new _e({map:t,emissiveMap:t,emissive:16775391,emissiveIntensity:1.4,roughness:.22})}return Yc}function bE(r,t,e,i=0,n=0){Ht(.094,.174,9,De,r,0,t,e,24),Ht(.255,.29,.32,ke("concrete"),r,0,t,e,32);for(const o of[.32,.46,4.8,8.75])Ht(o<1?.194:.15,o<1?.194:.15,.065,Le,r,o,t,e);const s=new Kt;s.position.set(r,9.3,t),s.rotation.set(.46,Math.atan2(i-r,n-t),0,"YXZ"),e.add(s),Gt(s,[0,-.55,0],[0,.4,0],.065,It);for(const o of[-.21,.21]){Gt(s,[-.89,o,0],[.89,o,0],.041,De);for(const a of[-.59,0,.59])at(.55,.36,.13,It,a,o-.18,.085,s).castShadow=!1,at(.5,.31,.012,SE(),a,o-.155,.155,s).castShadow=!1,at(.56,.015,.22,Le,a,o+.17,.13,s,0).castShadow=!1}}function Kc(r,t,e){Ht(.047,.078,3.2,It,r,0,t,e),Ht(.106,.16,.38,It,r,0,t,e),Ht(.23,.055,.11,It,r,3.1,t,e,32),Ht(.208,.194,.19,Fe(16775658,{emissive:16767898,roughness:.25}),r,3.21,t,e,32),Ht(.065,.26,.084,It,r,3.4,t,e,32),Ht(.084,.084,.042,On,r,3.06,t,e)}function Su(r,t,e,i){const n=new Kt;n.position.set(r,0,t),n.rotation.y=e;for(let s=0;s<5;s++)ii(at(1.8,.046,.082,ke("oak"),0,.42,s*.095-.19,n),1,.115);for(let s=0;s<4;s++){const o=ii(at(1.8,.084,.04,ke("oak"),0,.56+s*.1,-.2-s*.014,n),1,.115);o.rotation.x=-.14}for(const s of[-.75,.75])Gt(n,[s,.02,.17],[s,.395,.14],.028,It),Gt(n,[s,.02,-.16],[s,.93,-.29],.028,It),Gt(n,[s,.395,-.21],[s,.395,.19],.028,It),at(.095,.038,.44,It,s,0,0,n);i.add(n)}function wE(r,t,e){const i=new Kt;i.position.set(r,0,t);for(const n of[-1,1]){for(const s of[-1,1])Gt(i,[n*.4,0,s*.4],[n*.32,2.2,s*.37],.032,Dn),Ht(.05,.06,.065,cl,n*.4,0,s*.4,i);Gt(i,[-.32,2.2,n*.37],[.36,2.2,n*.37],.03,Dn),Gt(i,[-.37,.32,n*.4],[.32,1.8,n*.37],.016,Le),Gt(i,[.65,0,n*.25],[.34,1.92,n*.25],.024,Le),Gt(i,[-.34,.9,n*.34],[-.72,1.35,n*.34],.021,Le)}for(let n=1;n<=5;n++)at(.085,.035,.5,Le,.65-n*.052,n*.32,0,i);at(.83,.09,.87,Dn,0,1.87,0,i),at(.72,.075,.69,ms(15065035),0,1.96,0,i),at(.075,.62,.81,Dn,.39,1.96,0,i).rotation.z=-.09,at(.5,.04,.8,Le,-.55,1.35,0,i),e.add(i)}function Zp(r,t,e,i){const n=new Kt;n.position.set(r,0,t),n.rotation.y=e,Su(0,0,0,n),Ht(.024,.03,2.74,Le,1.15,0,-.1,n),Ht(.22,.24,.065,It,1.15,0,-.1,n);const s=new Il([new nt(1.35,0),new nt(1.35,.105),new nt(.88,.33),new nt(.34,.46),new nt(.02,.51)],32),o=ms(1460284).clone();o.side=we;const a=ii(new Mt(s,o),18,3);a.position.set(1.15,2.25,-.1),a.castShadow=!0,n.add(a);for(let l=0;l<8;l++){const c=Math.PI*l/4;Gt(n,[1.15,2.65,-.1],[1.15+1.34*Math.sin(c),2.35,-.1+1.34*Math.cos(c)],.009,De)}at(.5,.4,.35,Fe(2381699,{roughness:.42}),-1.3,0,0,n,.045),at(.52,.05,.37,Mu,-1.3,.4,0,n);for(const l of[-1.42,-1.28])Ht(.035,.039,.189,Le,l,.45,0,n),Ht(.021,.035,.036,Le,l,.639,0,n),Ht(.023,.023,.023,Dn,l,.675,0,n);for(const l of[-1.57,-1.03])Gt(n,[l,0,-.17],[l,1.02,-.17],.014,De);Gt(n,[-1.57,1.02,-.17],[-1.03,1.02,-.17],.018,De),at(.39,.45,.053,ms(16776433),-1.3,.59,-.17,n),at(.39,.025,.056,Dn,-1.3,.64,-.17,n),i.add(n)}function EE(r,t,e,i){const n=new Kt;n.position.set(r,0,t),n.rotation.y=e;for(const a of[-1.4,1.4])Ht(.075,.085,2.5,It,a,0,0,n);const s=new _e({map:kl(["● P1    0    0    0","○ P2    0    0    0"],{bg:"#101d25",fg:"#ffcc5c",font:42}),roughness:.32});s.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 grid = vMapUv * vec2(256.,112.);
      float dotMask = 1. - smoothstep(.32,.51,length(fract(grid)-.5));
      float detail = 1. - smoothstep(.35,1.,length(fwidth(grid)));
      totalEmissiveRadiance += diffuseColor.rgb * mix(.55,dotMask,detail);
    `)};const o=new Mt(new vi(3.2,1.4),s);return o.position.set(0,3.1,.06),at(3.4,1.6,.1,It,0,2.3,0,n),at(3.5,.065,.32,It,0,3.87,.08,n),n.add(o),i.add(n),o}function TE(r,t,e){Ht(.45,.45,.05,ke("oak"),r,.72,t,e,40),Ht(.453,.453,.018,On,r,.723,t,e,40),Ht(.037,.046,.72,It,r,0,t,e),Ht(.19,.26,.088,It,r,0,t,e,32)}function Jp(r,t,e,i,n=8934194){const s=new Kt;s.position.set(r,0,t),s.rotation.y=e,at(.44,.069,.44,ms(n),0,.44,0,s,.032);for(const o of[-.18,.18])Gt(s,[o,0,.19],[o,.46,.14],.017,It),Gt(s,[o,0,-.19],[o,.46,-.16],.017,It),Gt(s,[o,.46,-.16],[o,.91,-.24],.017,It);for(const o of[.68,.82])at(.46,.105,.035,ke("oak"),0,o,-.194-(o-.68)*.17,s).rotation.x=-.16;i.add(s)}const AE=Fr(Oe),RE=new Bs(Oe,12,8);function lg(r,t,e,i){const n=Gn(375),s=new gn(AE,Or(),t.reduce((h,u)=>h+u,0)),o=new he;let a=0;t.forEach((h,u)=>{for(let d=0;d<h;d++)o.position.set((d-(h-1)/2)*.069,e+(n()-.5)*.012,i+(u-(t.length-1)/2)*.061),o.rotation.set(n()*6,n()*6,n()*6),o.updateMatrix(),s.setMatrixAt(a++,o.matrix)}),s.name="practice-balls",s.receiveShadow=!0;const l=new gn(RE,s.material,s.count);l.name="practice-balls-distant",l.instanceMatrix=s.instanceMatrix,l.receiveShadow=!0;const c=new TM;c.addLevel(s,0),c.addLevel(l,7,.1),r.add(c)}function CE(r,t,e){const i=new Kt;i.position.set(r,0,t);for(const n of[-.18,.18])Gt(i,[n,0,-.16],[n,.34,.14],.012,It),Gt(i,[n,0,.16],[n,.34,-.14],.012,It);at(.39,.022,.33,It,0,.315,0,i);for(const n of[-1,1]){for(let s=-4;s<=4;s++)Gt(i,[s*.046,.33,n*.16],[s*.046,.605,n*.16],.004,De);for(let s=-3;s<=3;s++)Gt(i,[n*.19,.33,s*.047],[n*.19,.605,s*.047],.004,De);for(const s of[.36,.45,.53,.6])Gt(i,[-.19,s,n*.16],[.19,s,n*.16],.006,De),Gt(i,[n*.19,s,-.16],[n*.19,s,.16],.006,De)}for(let n=0;n<4;n++)lg(i,[5,4,5,4,5],.373+n*.068,0);e.add(i)}function PE(){const r=new Kt,t=Fe(1529464,{roughness:.35,metalness:.08});at(.65,.8,.71,t,0,.17,-.012,r,.105),at(.63,.27,.69,Mu,0,.89,-.012,r,.078),at(.644,.044,.7,It,0,.89,-.012,r),at(.49,.43,.04,It,0,.41,.337,r);for(let a=0;a<7;a++)at(.4,.014,.024,t,0,.47+a*.048,.36,r,0);const e=new Mt(new Rr(.087,.013,10,36),It);e.position.set(0,1,.437),r.add(e);const i=new Mt(new ps(.077,.077,.105,32,1,!0),new _e({color:1184789,side:we,roughness:.72}));i.position.set(0,1,.385),i.rotation.x=Math.PI/2,r.add(i),Gt(r,[0,1,.33],[0,1,.337],.077,Fe(461067));for(const a of[-1,1])Gt(r,[a*.29,.18,-.2],[a*.39,.18,-.2],.18,cl),Gt(r,[a*.39,.18,-.2],[a*.395,.18,-.2],.108,Le),Gt(r,[a*.395,.18,-.2],[a*.408,.18,-.2],.035,It),Ht(.033,.044,.24,cl,a*.22,0,.23,r),Gt(r,[a*.206,.46,-.35],[a*.206,1.51,-.406],.016,Le);Gt(r,[-.21,1.51,-.406],[.21,1.51,-.406],.027,cl);const n=t.clone();n.side=we;const s=new Mt(new ps(.32,.195,.25,40,1,!0),n);s.position.set(0,1.255,-.03),r.add(s),Ht(.3,.28,.018,It,0,1.317,-.03,r,40);const o=new Mt(new Rr(.32,.012,8,40),Mu);return o.rotation.x=Math.PI/2,o.position.set(0,1.38,-.03),r.add(o),lg(r,[4,5,6,7,8,7,6,5,4],1.372,-.03),nn(r),r}let Zc;function LE(r,t,e){if(!Zc){const i=Wn(64,256);i.fillStyle="#878d8f",i.fillRect(0,0,64,256),i.fillStyle="#232b2c";for(let n=0;n<16;n++)i.fillRect(7,16*n+3,50,10);Zc=new _e({map:Xn(i),roughness:.56,metalness:.62})}ii(at(.14,.009,e,Zc,t,.015,0,r,0),1,e/.56).castShadow=!1}const ln=16,An=12,IE=4;function DE(){const r=og({center:ai.cafe,width:ln,depth:An,height:IE,doorSide:"west",roofColor:4410697,glassFront:!0}),t=r.group;for(let d=0;d<6;d++){const f=ms(d%2?15326659:9323569),m=-1.25+d*.5,x=ii(at(1.24,.035,.5,f,-ln/2-.6,2.9,m,r.roof,.004),3,1);x.rotation.z=.25,at(.033,.155,.5,f,-ln/2-1.2,2.62,m,r.roof,.009)}for(const d of[-1.47,1.47])Gt(r.roof,[-ln/2,2.36,d],[-ln/2-1.2,2.74,d],.017,On);const e=Un(["咖啡厅   /   ALDER CAFÉ"],3.6,.8,t,"#713d31");e.position.set(-ln/2-.15,3.45,0),e.rotation.y=-Math.PI/2;const i=ln/2-2;ii(at(1,1.05,7,ke("oak"),i,0,0,t),3,1);for(let d=0;d<43;d++)at(.035,.92,.042,ke("oak"),i-.508,.105,d*.16-3.36,t,.004);at(1.2,.06,7.2,ke("granite"),i,1.05,0,t),at(1.15,.023,7.15,On,i,1.027,0,t),r.colliders.push(Is(r,i-.5,ln/2,-3.6,3.6));const n=Fe(16380639,{roughness:.25});at(.49,.52,.5,It,i+.09,1.11,-1.6,t,.052),at(.7,.056,.5,Le,i,1.11,-1.6,t),at(.7,.21,.5,Le,i,1.45,-1.6,t,.036),at(.5,.12,.3,Fe(7812643,{roughness:.4}),i,1.66,-1.6,t);for(const d of[-1.72,-1.49])Ht(.055,.046,.06,On,i-.25,1.39,d,t),Gt(t,[i-.25,1.405,d],[i-.46,1.405,d],.016,It);for(let d=0;d<4;d++){const f=.6+d*.25;Ht(.052,.038,.097,n,i,1.11,f,t,24),Ht(.045,.045,.003,Fe(5122325),i,1.206,f,t,24);const m=new Mt(new Rr(.025,.006,8,16),n);m.rotation.y=Math.PI/2,m.position.set(i,1.164,f+.052),t.add(m)}const s=Un(["菜单","美式 · 拿铁 · 柠檬茶 · 能量饮料"],4,1.4,t,"#2d2a26");s.position.set(ln/2-.15,2.7,0),s.rotation.y=-Math.PI/2;const o=ed(7031354,2959910,QS.cafeAccent);o.root.position.set(ln/2-1.1,0,1.2),o.root.rotation.y=-Math.PI/2,o.root.name="barista",t.add(o.root);for(const[d,f]of[[-4,-3],[-4,3],[.5,-3],[.5,3]])TE(d,f,t),Jp(d-.8,f,Math.PI/2,t,9653559),Jp(d+.8,f,-Math.PI/2,t,9653559),r.colliders.push(Is(r,d-1.1,d+1.1,f-.5,f+.5));at(4.4,2.6,.12,It,-1.5,1,-An/2+.2,t);const a=Un(["精彩回放","打出精彩球后会在这里播放"],4,2.2,t,"#10161c");a.position.set(-1.5,2.3,-An/2+.3);const l=Un(["战绩墙"],2,.5,t,"#8a4f3d");l.position.set(-1.5,3,An/2-.15),l.rotation.y=Math.PI;for(const d of[1.2,1.9])at(5,.08,.4,ke("oak"),-1.5,d,An/2-.35,t);const c=[13938487,12632256,13467442,13938487,14673646],h=[],u=[];return c.forEach((d,f)=>{const m=new Kt;m.name=`trophy-${f}`,m.position.set(.5-f,1.42,An/2-.35);const x=Fe(d,{metalness:.88,roughness:.23});Ht(.085,.097,.055,It,0,0,0,m),Ht(.025,.045,.087,x,0,.055,0,m),Ht(.118,.044,.17,x,0,.142,0,m,32);for(const p of[-1,1]){const y=new Mt(new Rr(.055,.009,8,20),x);y.position.set(p*.105,.241,0),m.add(y)}for(const p of m.children)p.position.y-=.14;nn(m),t.add(m),h.push(m);const g=new Mt(new vi(.78,.17),new _e({roughness:.5}));g.position.set(.5-f,1.2,An/2-.56),g.rotation.y=Math.PI,g.name=`plaque-${f}`,t.add(g),u.push(g)}),r.zones.push({id:"cafe-counter",mode:"cafe",label:"按 E 到吧台：点单、亲手做一杯、找咖啡师领任务",rect:Is(r,i-2.4,i-.5,-3.5,3.5)},{id:"cafe-wall",mode:"cafe",label:"按 E 看战绩墙",rect:Is(r,-4.6,1.6,4,An/2-.4)},{id:"cafe-screen",mode:"cafe",label:"按 E 看精彩回放",rect:Is(r,-4.6,1.6,-An/2+.4,-4)}),nn(t,[r.roof,a,o.root,...h,...u]),nn(r.roof),{...r,replayScreen:a,trophies:h,plaques:u,barista:o}}const Jc=14,NE=12,UE=4;function kE(){const r=og({center:ai.workshop,width:Jc,depth:NE,height:UE,doorSide:"east",roofColor:3424070}),t=r.group,e=Un(["球拍工坊  RACKET LAB"],4,.8,t,"#23394a");e.position.set(Jc/2+.15,3.45,0),e.rotation.y=Math.PI/2;const i=-Jc/2+.2;ii(at(.1,2.2,8,ke("oak"),i,.8,0,t),4,2);for(const o of[.8,1.48,2.93])at(.045,.05,8.04,It,i+.055,o,0,t);const n=[];Sr.forEach((o,a)=>{const l=uu(o);l.scale.setScalar(1.6),l.position.set(i+.12,1,-3+a*1.5),l.rotation.y=Math.PI/2,t.add(l),n.push(l)}),at(2.6,.09,1.3,ke("oak"),0,.81,0,t);for(const o of[-.95,.95]){at(.59,.77,1.16,It,o,.04,0,t);for(const a of[-.589,.589])for(const l of[.15,.36,.57])at(.55,.19,.025,Fe(4678006,{metalness:.48,roughness:.39}),o,l,a,t),at(.24,.022,.042,Le,o,l+.14,a*1.035,t)}r.colliders.push(Is(r,-1.3,1.3,-.65,.65)),Ht(.12,.18,.055,It,.6,.9,0,t),Ht(.06,.065,.4,De,.6,.9,0,t),at(.6,.04,.6,Le,.6,1.3,0,t);for(const o of[.43,.77]){Gt(t,[o,1.37,-.24],[o,1.37,.24],.019,It);for(const a of[-.18,.18])Ht(.018,.033,.105,De,o,1.37,a,t),at(.084,.046,.03,It,o,1.47,a,t)}const s=uu(Sr[0]);return s.rotation.x=-Math.PI/2,s.position.set(-.6,.92,.3),t.add(s),r.zones.push({id:"workshop-bench",mode:"workshop",label:"按 E 打开球拍工坊（选拍 / 上传）",rect:Is(r,-3,3,-2.5,2.5)}),nn(t,[r.roof,s,...n]),r}const Qc=3;class OE{constructor(t){v(this,"group",new Kt);v(this,"match");v(this,"training");v(this,"ballMachine");v(this,"cafe");v(this,"workshop");v(this,"scoreboard");v(this,"colliders",[]);v(this,"zones",[]);v(this,"spawn",new S(ai.plaza.x,0,ai.plaza.z+11));v(this,"paved",[]);t.add(this.group),ii(_r(160,160,ke("lawn"),0,-.011,0,this.group),32,32);const e=ai.matchCourt.z;this.pavement(ee.halfX*4+7,ee.halfZ*2+3,0,e,!0),this.match=new Jf(ai.matchCourt,ml(Be("versus:surface","hard")),"1 号场"),this.training=new Jf(ai.trainingCourt,ml(Be("machine:surface","hard")),"2 号场");const i=[...this.match.group.children],n=[...this.training.group.children];for(const s of[this.match,this.training])this.group.add(s.group),this.buildEnclosure(s);this.scoreboard=this.decorateMatchCourt(),this.ballMachine=this.decorateTrainingCourt(),nn(this.match.group,[...i,this.scoreboard]),nn(this.training.group,[...n,this.ballMachine]),this.cafe=DE(),this.workshop=kE();for(const s of[this.cafe,this.workshop])this.group.add(s.group),this.paved.push(s.footprint),this.colliders.push(...s.colliders),this.zones.push(...s.zones);this.buildPlaza(),this.buildPaths(),this.buildEntranceAndGreenery(),fE(this.group,this.paved),vE(this.group)}pavement(t,e,i,n,s=!1){this.paved.push({minX:i-t/2,maxX:i+t/2,minZ:n-e/2,maxZ:n+e/2});const o=_r(t,e,ke(s?"concrete":"pavers"),i,s?0:.005,n,this.group);return ii(o,t/4,e/4),o}updateRoofs(t){for(const e of[this.cafe,this.workshop])e.roof.visible=!bl(t,e.footprint)}zoneAt(t){return this.zones.find(e=>bl(t,e.rect))}resolveCollision(t,e=.35){for(const n of this.colliders){const s=Math.max(n.minX,Math.min(t.x,n.maxX)),o=Math.max(n.minZ,Math.min(t.z,n.maxZ)),a=t.x-s,l=t.z-o,c=a*a+l*l;if(!(c>e*e))if(c>1e-8){const h=Math.sqrt(c);t.x+=a/h*(e-h),t.z+=l/h*(e-h)}else{const h=[n.maxX-t.x+e,t.x-n.minX+e,n.maxZ-t.z+e,t.z-n.minZ+e],u=h.indexOf(Math.min(...h));u===0?t.x=n.maxX+e:u===1?t.x=n.minX-e:u===2?t.z=n.maxZ+e:t.z=n.minZ-e}}const i=ai.bounds;t.x=Math.max(i.minX,Math.min(i.maxX,t.x)),t.z=Math.max(i.minZ,Math.min(i.maxZ,t.z))}addLocalCollider(t,e){this.colliders.push({minX:e.minX+t.origin.x,maxX:e.maxX+t.origin.x,minZ:e.minZ+t.origin.z,maxZ:e.maxZ+t.origin.z})}buildEnclosure(t){const{halfX:e,halfZ:i}=ee,n=t.group,s=a=>this.addLocalCollider(t,a);s(fo(-e,-i,e,-i,n,3.6,!0)),s(fo(-e,-i,-e,i,n)),s(fo(e,-i,e,i,n)),s(fo(-e,i,-Qc/2,i,n,3.6,!0)),s(fo(Qc/2,i,e,i,n,3.6,!0));for(const[a,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])bE(t.origin.x+a*(e+.6),t.origin.z+l*(i+.6),this.group,t.origin.x,t.origin.z);for(const a of[-1,1])LE(n,a*(e-.16),2*i-.3);Un([t.name],2.4,.7,n,"#123f36").position.set(-Qc/2-1.6,2.8,i+.06)}decorateMatchCourt(){const t=this.match,{halfX:e,halfZ:i}=ee,n=Kp(30,5,this.group);return n.position.set(t.origin.x-e-1.2,0,t.origin.z),n.rotation.y=Math.PI/2,this.colliders.push({minX:t.origin.x-e-5.4,maxX:t.origin.x-e-.6,minZ:t.origin.z-15,maxZ:t.origin.z+15}),Kp(16,4,this.group).position.set(t.origin.x,0,t.origin.z-i-1.2),this.colliders.push({minX:t.origin.x-8,maxX:t.origin.x+8,minZ:t.origin.z-i-4.6,maxZ:t.origin.z-i-.6}),wE(dt.halfDoubles+1.6,0,t.group),this.addLocalCollider(t,{minX:dt.halfDoubles+1.1,maxX:dt.halfDoubles+2.1,minZ:-.5,maxZ:.5}),Zp(dt.halfDoubles+2.4,4.4,-Math.PI/2,t.group),Zp(dt.halfDoubles+2.4,-4.4,-Math.PI/2,t.group),t.setSingles(!0),this.zones.push({id:"match-court",mode:"versus",label:"按 E 开始双人对打",rect:{minX:t.origin.x-e,maxX:t.origin.x+e,minZ:t.origin.z,maxZ:t.origin.z+i}}),EE(0,-i+.4,0,t.group)}decorateTrainingCourt(){const t=this.training,{halfX:e,halfZ:i}=ee,n=PE();return n.position.set(0,0,-11.885-1.2),t.group.add(n),this.addLocalCollider(t,{minX:-.5,maxX:.5,minZ:-11.885-1.7,maxZ:-11.885-.7}),CE(e-1.2,i-2,t.group),Su(e-1,2,-Math.PI/2,t.group),this.zones.push({id:"training-court",mode:"ballMachine",label:"按 E 开始发球机训练",rect:{minX:t.origin.x-e,maxX:t.origin.x+e,minZ:t.origin.z,maxZ:t.origin.z+i}}),n}buildPlaza(){const t=ai.plaza;Ht(9,9,.04,ke("plaza"),t.x,0,t.z,this.group,128).castShadow=!1,Ht(1.4,1.6,.8,ke("granite"),t.x,0,t.z,this.group,80),Ht(1.55,1.59,.072,It,t.x,.055,t.z,this.group,80),Ht(1.421,1.43,.034,On,t.x,.741,t.z,this.group,80),Ht(.36,.45,.07,On,t.x,.79,t.z,this.group,48);const e=new Mt(Fr(1.2),Or());e.position.set(t.x,2,t.z),e.rotation.set(-.33,.35,.68),e.receiveShadow=e.castShadow=!0,this.group.add(e),this.colliders.push({minX:t.x-1.6,maxX:t.x+1.6,minZ:t.z-1.6,maxZ:t.z+1.6});for(const i of[.4,2,3.6,5.2])Su(t.x+Math.cos(i)*6,t.z+Math.sin(i)*6,-i-Math.PI/2,this.group)}buildPaths(){const t=(i,n,s,o)=>this.pavement(i,n,s,o),e=ai.matchCourt.z+ee.halfZ;t(4,14,0,23),t(10,3,12.5,10),t(10,3,-12.5,10),t(.5,3,-17.75,10),t(3,1,0,-1),t(27,3,0,-3);for(const i of[ai.matchCourt.x,ai.trainingCourt.x])t(3,-3-e,i,(e-3)/2).position.y+=.001;for(const i of[-6,6])Kc(i,-5,this.group);for(const i of[18,26])Kc(-2.6,i,this.group),Kc(2.6,i,this.group)}buildEntranceAndGreenery(){const t=ai.entrance;for(const s of[-1,1])at(.8,4.2,.8,ke("stucco"),t.x+s*3,0,t.z,this.group),at(.86,.51,.86,ke("granite"),t.x+s*3,0,t.z,this.group),at(.88,.055,.88,On,t.x+s*3,4.145,t.z,this.group),this.colliders.push({minX:t.x+s*3-.4,maxX:t.x+s*3+.4,minZ:t.z-.4,maxZ:t.z+.4});at(7.4,.6,1,Dn,t.x,4.2,t.z,this.group),Un(["ALDER   /   网球俱乐部"],6,.55,this.group,"#123f36").position.set(t.x,4.5,t.z+.52),nn(this.group,[this.match.group,this.training.group,this.cafe.group,this.workshop.group]);const i=ai.bounds;ho(this.group,i.maxX-i.minX,.8,0,i.minZ-.6),ho(this.group,.8,i.maxZ-i.minZ,i.minX-.6,(i.minZ+i.maxZ)/2),ho(this.group,.8,i.maxZ-i.minZ,i.maxX+.6,(i.minZ+i.maxZ)/2),ho(this.group,(i.maxX-i.minX)/2-3,.8,(i.minX-3)/2,i.maxZ+.6),ho(this.group,(i.maxX-i.minX)/2-3,.8,(i.maxX+3)/2,i.maxZ+.6);const n=[[-10,22,1.1],[10,22,1],[-16,28,1.2],[16,28,.9],[-34,26,1.3],[34,26,1.1],[-38,0,1.2],[38,0,1],[-38,-20,1.1],[38,-20,1.3],[-14,0,.8],[14,0,.8],[-30,-6,1],[30,-6,1],[0,-46,1.2],[26,-46,1]];for(const[s,o,a]of n)gE(s,o,this.group,a),this.colliders.push({minX:s-.3,maxX:s+.3,minZ:o-.3,maxZ:o+.3})}}function bl(r,t){return r.x>=t.minX&&r.x<=t.maxX&&r.z>=t.minZ&&r.z<=t.maxZ}class FE{constructor(t){v(this,"id","freeRoam");this.ctx=t}enter(){const{hud:t,cameraRig:e}=this.ctx;e.follow(),t.setTitle("网球俱乐部",["WASD / 左摇杆 走动，按住左 Shift / LB 冲刺","V 切换第一人称 / 第三人称","第三人称：鼠标拖动旋转，滚轮缩放","第一人称：点一下画面锁定鼠标转头，Esc 解锁","走到球场、咖啡厅吧台、工坊工作台按 E","北边：1 号比赛场、2 号发球机训练场","西边：球拍工坊　东边：咖啡厅"]),t.setStats(null)}exit(){this.ctx.hud.setPrompt(null),this.ctx.cameraRig.indoor=!1}update(t){const{input:e,player:i,venue:n,hud:s,cameraRig:o,buffs:a}=this.ctx,l=o.toWorldDir(e.axis(0)),c=o.view==="first";if(i.move(l,t,1+.15*a.get("speed"),!c,e.sprint(0)),c&&i.faceAngle(o.fpYaw),n.resolveCollision(i.position),c)for(const u of[n.cafe,n.workshop])u.roof.visible=!0;else n.updateRoofs(i.position);o.indoor=[n.cafe,n.workshop].some(u=>bl(i.position,u.footprint));const h=n.zoneAt(i.position);s.setPrompt(h?h.label:null),h&&e.pressed(0,"interact")&&this.ctx.setMode(h.mode)}}const Xa=["0","15","30","40"];class Qp{constructor(t=3,e=6){v(this,"points",[0,0]);v(this,"games",[0,0]);v(this,"sets",[]);v(this,"setsWon",[0,0]);v(this,"server",0);v(this,"tiebreak",!1);v(this,"winner",null);v(this,"endsSwapped",!1);v(this,"tbFirstServer",0);this.bestOf=t,this.gamesPerSet=e}pointWon(t){if(this.winner!==null)return"match";const e=1-t;if(this.points[t]++,this.tiebreak){const i=this.points[0]+this.points[1];return this.server=(this.tbFirstServer+Math.floor((i+1)/2))%2,this.points[t]>=7&&this.points[t]-this.points[e]>=2?this.gameWon(t):(i%6===0&&(this.endsSwapped=!this.endsSwapped),"point")}return this.points[t]>=4&&this.points[t]-this.points[e]>=2?this.gameWon(t):"point"}gameWon(t){const e=1-t,i=this.tiebreak;this.games[t]++,(this.games[0]+this.games[1])%2===1&&(this.endsSwapped=!this.endsSwapped),this.points=[0,0],this.tiebreak=!1,this.server=i?1-this.tbFirstServer:1-this.server;const n=this.games;return i||n[t]>=this.gamesPerSet&&n[t]-n[e]>=2?(this.sets.push([n[0],n[1]]),this.setsWon[t]++,this.games=[0,0],this.setsWon[t]>this.bestOf/2?(this.winner=t,"match"):"set"):(n[0]===this.gamesPerSet&&n[1]===this.gamesPerSet&&(this.tiebreak=!0,this.tbFirstServer=this.server),"game")}pointLabel(){const[t,e]=this.points;return this.tiebreak?`抢七 ${t} - ${e}`:t>=3&&e>=3?t===e?"Deuce":`占先 P${t>e?1:2}`:`${Xa[t]} - ${Xa[e]}`}pointStrings(){const[t,e]=this.points;return this.tiebreak?[String(t),String(e)]:t>=3&&e>=3?t===e?["40","40"]:t>e?["AD","40"]:["40","AD"]:[Xa[t],Xa[e]]}serveBox(){return(this.points[0]+this.points[1])%2===0?"deuce":"ad"}}const zE=1.9;function BE(r,t,e=new S){const i=Math.sqrt(2*ko*Math.max(.3,t.y-r.y)),n=i/ko;return e.set((t.x-r.x)/n,i,(t.z-r.z)/n)}const t0=new S,e0=new S;function HE(r,t,e){if(r.serveBall.copy(e.toWorld(t.state.pos,e0)),r.hasServeBall=!0,r.servePhase!=="strike"&&r.servePhase!=="trophy")return;const i=r.servePhase==="strike"?Math.max(0,zo-r.serveT):zo,{pos:n,vel:s}=t.state;t0.set(n.x+s.x*i,n.y+s.y*i-.5*ko*i*i,n.z+s.z*i),r.aimContact(e.toWorld(t0,e0))}function wl(r,t){return(t==="deuce"?1:-1)*(r==="far"?1:-1)}function VE(r,t,e,i){const{pos:n,vel:s}=t.state;if(n.y<zE)return null;const o=r.racketStats,a=i.pressVy??s.y,l=Math.abs(a),c=r.stamina.fatigue,h=1.3*(1+.5*i.focus)*(1-.35*c),u=l<h?"perfect":l<3?"good":a>0?"early":"late",d=wl(i.serverSide,i.box),f=Math.max(-1,Math.min(1,i.aimX*d)),m=(u==="perfect"?.25:u==="good"?.7:1.5)*(1-.5*o.control)*(i.second?.55:1)*(1+.8*c),x=()=>(Math.random()-.5)*2*m,g=dt.serviceLine-(i.second?1.4:.9)+x(),p=new S(d*(2.05+f*1.35)+x(),0,(i.serverSide==="near"?-1:1)*g),M=(u==="perfect"?46:u==="good"?42:36)*(.9+.2*o.power)*(i.second?.78:1)*(1-.1*c),_=(i.second?2600:900)*(.8+.4*o.spin),R=Zu({from:n.clone(),target:p,speed:M,spinRpm:_,maxLift:.35},e.surface);return Math.random()<(i.second?.04:.05)*(1+c)&&Lm(n,R.vel,R.spin,e.surface,Math.random()*.85),t.launch(R.vel,R.spin,i.index),{quality:u,speedKmh:Pm(R.vel.length())}}const GE=[["hit","drive"],["slice","slice"],["lob","lob"]];class i0{constructor(t,e,i,n){v(this,"pending",null);v(this,"aim",{x:0,y:0});this.player=t,this.index=e,this.side=i,this.court=n}reset(){this.pending=null,this.player.charging=!1}update(t,e,i,n=0){var o;const s=this.player;for(const[a,l]of GE)!this.pending&&!s.swinging&&t.pressed(this.index,a)&&(s.beginCharge(l),this.pending={action:a,shot:l});if(this.pending&&e&&(s.prepSide=yl(s,xl(s,e,this.court),this.court,this.side)),this.pending&&t.released(this.index,this.pending.action)){const a=t.axis(this.index);this.aim=this.side==="near"?a:{x:-a.x,y:-a.y};const l=e?yl(s,xl(s,e,this.court),this.court,this.side):1;s.startSwing(l,this.pending.shot),s.swingTime=Math.min(((o=t.lag)==null?void 0:o.call(t,this.index))??0,Nn-.05),this.pending=null}return e&&i&&Jm(s,e,this.court),s.swinging&&!s.contactResolved&&s.swingTime>=Nn&&(s.contactResolved=!0,e&&i)?Km(s,e,this.court,{side:this.side,aim:this.aim,focus:n,hitterIndex:this.index}):null}}const n0=new pi,$a=new S;class cg extends LS{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Wt(t,3)),this.setAttribute("uv",new Wt(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new ru(e,6,1);return this.setAttribute("instanceStart",new en(i,3,0)),this.setAttribute("instanceEnd",new en(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new ru(e,6,1);return this.setAttribute("instanceColorStart",new en(i,3,0)),this.setAttribute("instanceColorEnd",new en(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new cS(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),n0.setFromBufferAttribute(e),this.boundingBox.union(n0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)$a.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared($a)),$a.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared($a));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}ct.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new nt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};yi.line={uniforms:Qi.merge([ct.common,ct.fog,ct.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Bl extends Ze{static get type(){return"LineMaterial"}constructor(t){super({uniforms:Qi.clone(yi.line.uniforms),vertexShader:yi.line.vertexShader,fragmentShader:yi.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const th=new se,s0=new S,r0=new S,Je=new se,Qe=new se,cn=new se,eh=new S,ih=new Dt,ti=new VS,o0=new S,qa=new pi,ja=new Gi,hn=new se;let fn,Ns;function a0(r,t,e){return hn.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),hn.multiplyScalar(1/hn.w),hn.x=Ns/e.width,hn.y=Ns/e.height,hn.applyMatrix4(r.projectionMatrixInverse),hn.multiplyScalar(1/hn.w),Math.abs(Math.max(hn.x,hn.y))}function WE(r,t){const e=r.matrixWorld,i=r.geometry,n=i.attributes.instanceStart,s=i.attributes.instanceEnd,o=Math.min(i.instanceCount,n.count);for(let a=0,l=o;a<l;a++){ti.start.fromBufferAttribute(n,a),ti.end.fromBufferAttribute(s,a),ti.applyMatrix4(e);const c=new S,h=new S;fn.distanceSqToSegment(ti.start,ti.end,h,c),h.distanceTo(c)<Ns*.5&&t.push({point:h,pointOnLine:c,distance:fn.origin.distanceTo(h),object:r,face:null,faceIndex:a,uv:null,uv1:null})}}function XE(r,t,e){const i=t.projectionMatrix,s=r.material.resolution,o=r.matrixWorld,a=r.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),u=-t.near;fn.at(1,cn),cn.w=1,cn.applyMatrix4(t.matrixWorldInverse),cn.applyMatrix4(i),cn.multiplyScalar(1/cn.w),cn.x*=s.x/2,cn.y*=s.y/2,cn.z=0,eh.copy(cn),ih.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(Je.fromBufferAttribute(l,d),Qe.fromBufferAttribute(c,d),Je.w=1,Qe.w=1,Je.applyMatrix4(ih),Qe.applyMatrix4(ih),Je.z>u&&Qe.z>u)continue;if(Je.z>u){const M=Je.z-Qe.z,_=(Je.z-u)/M;Je.lerp(Qe,_)}else if(Qe.z>u){const M=Qe.z-Je.z,_=(Qe.z-u)/M;Qe.lerp(Je,_)}Je.applyMatrix4(i),Qe.applyMatrix4(i),Je.multiplyScalar(1/Je.w),Qe.multiplyScalar(1/Qe.w),Je.x*=s.x/2,Je.y*=s.y/2,Qe.x*=s.x/2,Qe.y*=s.y/2,ti.start.copy(Je),ti.start.z=0,ti.end.copy(Qe),ti.end.z=0;const x=ti.closestPointToPointParameter(eh,!0);ti.at(x,o0);const g=Q.lerp(Je.z,Qe.z,x),p=g>=-1&&g<=1,y=eh.distanceTo(o0)<Ns*.5;if(p&&y){ti.start.fromBufferAttribute(l,d),ti.end.fromBufferAttribute(c,d),ti.start.applyMatrix4(o),ti.end.applyMatrix4(o);const M=new S,_=new S;fn.distanceSqToSegment(ti.start,ti.end,_,M),e.push({point:_,pointOnLine:M,distance:fn.origin.distanceTo(_),object:r,face:null,faceIndex:d,uv:null,uv1:null})}}}class $E extends Mt{constructor(t=new cg,e=new Bl({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,n=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)s0.fromBufferAttribute(e,o),r0.fromBufferAttribute(i,o),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+s0.distanceTo(r0);const s=new ru(n,2,1);return t.setAttribute("instanceDistanceStart",new en(s,1,0)),t.setAttribute("instanceDistanceEnd",new en(s,1,1)),this}raycast(t,e){const i=this.material.worldUnits,n=t.camera;n===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;fn=t.ray;const o=this.matrixWorld,a=this.geometry,l=this.material;Ns=l.linewidth+s,a.boundingSphere===null&&a.computeBoundingSphere(),ja.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=Ns*.5;else{const u=Math.max(n.near,ja.distanceToPoint(fn.origin));c=a0(n,u,l.resolution)}if(ja.radius+=c,fn.intersectsSphere(ja)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),qa.copy(a.boundingBox).applyMatrix4(o);let h;if(i)h=Ns*.5;else{const u=Math.max(n.near,qa.distanceToPoint(fn.origin));h=a0(n,u,l.resolution)}qa.expandByScalar(h),fn.intersectsBox(qa)!==!1&&(i?WE(this,e):XE(this,n,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(th),this.material.uniforms.resolution.value.set(th.z,th.w))}}class hg extends cg{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,i=new Float32Array(2*e);for(let n=0;n<e;n+=3)i[2*n]=t[n],i[2*n+1]=t[n+1],i[2*n+2]=t[n+2],i[2*n+3]=t[n+3],i[2*n+4]=t[n+4],i[2*n+5]=t[n+5];return super.setPositions(i),this}setColors(t){const e=t.length-3,i=new Float32Array(2*e);for(let n=0;n<e;n+=3)i[2*n]=t[n],i[2*n+1]=t[n+1],i[2*n+2]=t[n+2],i[2*n+3]=t[n+3],i[2*n+4]=t[n+4],i[2*n+5]=t[n+5];return super.setColors(i),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class ug extends $E{constructor(t=new hg,e=new Bl({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}const po=[{id:"standard",name:"标准",live:15134880,core:16449438},{id:"broadcast",name:"转播",live:16769357,core:16769357,width:.9,under:[[728378,2.1]],land:"ring",ring:16777215,look:{filter:"contrast(1.06) saturate(1.12)"}},{id:"neon",name:"霓虹",live:8386303,core:16777215,glow:3,width:.8,under:[[58879,2.3],[16722902,4]],land:"ring",ring:58879,look:{exposure:.4,filter:"saturate(1.4) contrast(1.12)"}},{id:"manga",name:"漫画",live:16777215,core:16777215,width:1.1,under:[[0,2.5]],land:"word",words:["啪！","砰！"],look:{filter:"grayscale(1) contrast(1.65) brightness(1.08)"}},{id:"pixel",name:"像素",live:16773194,core:16773194,width:0,bits:"voxel",land:"voxel",look:{pixel:.25,filter:"saturate(1.45) contrast(1.12)"}},{id:"ink",name:"水墨",live:1710618,core:1052688,width:1.5,under:[[7828332,2.4]],land:"ink",look:{filter:"grayscale(1) sepia(0.3) contrast(1.3) brightness(1.12)"}},{id:"sakura",name:"樱花",live:16748479,core:16740264,under:[[16777215,2]],bits:"petal",land:"petal",look:{filter:"saturate(1.12) brightness(1.05)"}},{id:"sunset",name:"日落",live:16753226,core:16777215,grad:[16769126,16747069,15220863],under:[[4853814,1.9]],look:{filter:"sepia(0.35) saturate(1.6) hue-rotate(-14deg) contrast(1.06)"}}],l0="hawk:style",c0=.0455,bu=.05;class nh{constructor(t,e,i){v(this,"mesh");v(this,"list",[]);v(this,"dummy",new he);this.max=i,this.mesh=new gn(t,e,i),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,new pt)}add(t,e,i,n,s={}){this.list.length>=this.max&&this.list.shift(),this.list.push({pos:t.clone(),vel:e.clone(),size:i,color:new pt(n),age:0,rot:s.rot??new S,spin:s.spin??new S,life:s.life??1/0,g:s.g??0,drag:s.drag??0,flat:s.flat??!1})}clear(){this.list.length=0,this.mesh.count=0}update(t){this.list=this.list.filter(i=>(i.age+=t)<i.life);const e=this.dummy;this.list.forEach((i,n)=>{(i.g||i.drag||i.vel.lengthSq())&&(i.vel.y-=i.g*t,i.vel.multiplyScalar(Math.max(0,1-i.drag*t)),i.pos.addScaledVector(i.vel,t),i.rot.addScaledVector(i.spin,t),i.pos.y<bu&&i.vel.y<0&&(i.pos.y=bu,i.vel.set(0,0,0),i.spin.set(0,0,0),i.flat&&i.rot.set(-Math.PI/2,0,i.rot.z)));const s=Number.isFinite(i.life)?Q.clamp((i.life-i.age)/.4,0,1):1;e.position.copy(i.pos),e.rotation.set(i.rot.x,i.rot.y,i.rot.z),e.scale.setScalar(i.size*s),e.updateMatrix(),this.mesh.setMatrixAt(n,e.matrix),this.mesh.setColorAt(n,i.color)}),this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}}function qE(){const r=new $u;return r.moveTo(0,-.5),r.bezierCurveTo(.55,-.2,.45,.35,.12,.5),r.lineTo(0,.38),r.lineTo(-.12,.5),r.bezierCurveTo(-.45,.35,-.55,-.2,0,-.5),new Nl(r,6)}const h0=r=>`#${r.toString(16).padStart(6,"0")}`,re=(r,t)=>r+Math.random()*(t-r);class jE{constructor(t,e,i,n,s){v(this,"style");v(this,"index");v(this,"unders",[]);v(this,"voxels",new nh(new Ci(1,1,1),new dS,900));v(this,"petals",new nh(qE(),new Ne({side:we}),900));v(this,"blots",new nh(new Xo(1,20),new Ne({polygonOffset:!0,polygonOffsetFactor:-1}),40));v(this,"rings",[]);v(this,"layer");v(this,"chip");v(this,"words",[]);v(this,"wordAt",[]);v(this,"picks");v(this,"last",new S);v(this,"placed",0);v(this,"active",!1);v(this,"speed",0);v(this,"verdict","");v(this,"tmp",new S);v(this,"c0",new pt);v(this,"c1",new pt);this.ctx=t,this.core=i,this.baseWidth=n,this.onChange=s,this.index=Math.max(0,po.findIndex(o=>o.id===Be(l0,"standard"))),this.style=po[this.index];for(let o=0;o<2;o++){const a=new Bl({linewidth:n,depthWrite:!1}),l=new ug(i.geometry,a);l.frustumCulled=!1,l.renderOrder=11-o,l.visible=!1,i.add(l),this.unders.push(l)}i.renderOrder=12;for(let o=0;o<2;o++){const a=new Mt(new Vn(.86,1,48),new Ne({transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.visible=!1,e.add(a),this.rings.push({mesh:a,delay:o*.18,t:-1})}e.add(this.voxels.mesh,this.petals.mesh,this.blots.mesh),this.blots.mesh.renderOrder=-1,this.layer=document.createElement("div"),this.layer.className="hawk-look",this.layer.hidden=!0,this.layer.innerHTML=`
      <div class="hawk-tint"></div>
      <div class="hawk-tv"><i></i>回放</div>
      <div class="hawk-chip"></div>
      <div class="hawk-word"></div><div class="hawk-word"></div>
      <div class="hawk-styles" role="toolbar" aria-label="轨迹风格">${po.map((o,a)=>{var h,u;const l=h0(o.grad?o.grad[0]:o.core),c=h0(o.grad?o.grad[2]:((u=(h=o.under)==null?void 0:h[o.under.length-1])==null?void 0:u[0])??o.core);return`<button type="button" data-i="${a}" style="--a:${l};--b:${c}"><i></i>${o.name}</button>`}).join("")}</div>`,document.body.insertBefore(this.layer,document.getElementById("hud")),this.chip=this.layer.querySelector(".hawk-chip"),this.words=[...this.layer.querySelectorAll(".hawk-word")],this.picks=[...this.layer.querySelectorAll(".hawk-styles button")],this.picks.forEach(o=>{o.addEventListener("mousedown",a=>a.preventDefault()),o.addEventListener("click",()=>{o.blur(),this.pick(Number(o.dataset.i))})}),window.addEventListener("keydown",o=>{if(!this.active||o.code!=="KeyC"||o.repeat)return;const a=po.length;this.pick((this.index+(o.shiftKey?a-1:1))%a)})}pick(t){t!==this.index&&(this.index=t,this.style=po[t],We(l0,this.style.id),this.onChange())}begin(t,e){const i=this.style,n=i.glow??1,s=this.core.material;s.visible=i.width!==0,s.linewidth=this.baseWidth*(i.width||1),s.color.setHex(i.grad?16777215:i.core).multiplyScalar(n),s.vertexColors!==!!i.grad&&(s.vertexColors=!!i.grad,s.needsUpdate=!0),this.unders.forEach((o,a)=>{var c;const l=(c=i.under)==null?void 0:c[a];o.visible=!!l,l&&(o.material.color.setHex(l[0]).multiplyScalar(Math.min(n,1.6)),o.material.linewidth=this.baseWidth*l[1]*(i.width||1))}),this.clearBits(),this.ctx.setLook(i.look??null),this.ctx.hud.setLook(i.id),this.layer.dataset.look=i.id,this.layer.hidden=!1,this.picks.forEach((o,a)=>o.setAttribute("aria-pressed",String(a===this.index))),this.active=!0,this.speed=e,this.verdict="",this.renderChip(),this.last.copy(t),this.placed=0,i.words&&this.word(0,i.words[0],t)}end(){this.active&&(this.active=!1,this.layer.hidden=!0,this.clearBits(),this.ctx.setLook(null),this.ctx.hud.setLook(null))}clearBits(){this.voxels.clear(),this.petals.clear(),this.blots.clear(),this.rings.forEach(t=>(t.t=-1,t.mesh.visible=!1)),this.words.forEach(t=>t.hidden=!0),this.wordAt=[]}colorAt(t,e){const i=this.style.grad;if(!i)return e.setHex(16777215);const n=t<=1?t:1-(t-1)*12,s=Q.clamp(n,0,1)*(i.length-1),o=Math.min(i.length-2,Math.floor(s));return e.copy(this.c0.setHex(i[o])).lerp(this.c1.setHex(i[o+1]),s-o)}trail(t){const e=this.style;if(!e.bits)return;const i=e.bits==="voxel"?.1:.08,n=t.distanceTo(this.last);if(n<i)return;const s=Math.floor(n/i);for(let o=1;o<=s;o++)this.tmp.lerpVectors(this.last,t,o/s),e.bits==="voxel"?this.voxels.add(this.tmp,this.tmp.clone().set(0,0,0),.078,this.placed++%2?16777215:16769597):(this.tmp.x+=re(-.05,.05),this.tmp.z+=re(-.05,.05),this.petals.add(this.tmp,new S(re(-.15,.15),re(-.1,.1),re(-.15,.15)),re(.035,.055),[16758736,16748472,16766692][this.placed++%3],{life:re(2.6,3.6),g:.7,drag:1.6,flat:!0,rot:new S(re(0,6),re(0,6),re(0,6)),spin:new S(re(-5,5),re(-5,5),re(-5,5))}));this.last.copy(t)}land(t,e,i){const n=this.style,s=Math.round(Math.abs(i.margin)*100+1e-9);this.verdict=i.inside?"界内":`出界 ${s}cm`,this.renderChip();const o=this.tmp.set(t.x,bu,t.z);if(n.land==="ring")this.rings.forEach(a=>{a.t=0,a.mesh.position.set(t.x,.049,t.z),a.mesh.material.color.setHex(n.ring??16777215).multiplyScalar(n.glow??1)});else if(n.land==="voxel")for(let a=0;a<16;a++){const l=a/16*Math.PI*2;this.voxels.add(o,new S(Math.cos(l)*re(.6,1.4),re(1.6,3),Math.sin(l)*re(.6,1.4)),re(.04,.06),[16769597,16777215,16752412,6023081][a%4],{life:re(1.2,1.8),g:9.8,spin:new S(re(-6,6),re(-6,6),0)})}else if(n.land==="petal")for(let a=0;a<34;a++){const l=re(0,Math.PI*2);this.petals.add(o,new S(Math.cos(l)*re(.3,1.2),re(1,2.6),Math.sin(l)*re(.3,1.2)),re(.035,.06),[16758736,16748472,16777215][a%3],{life:re(2.6,3.4),g:2.6,drag:1.4,flat:!0,rot:new S(re(0,6),re(0,6),re(0,6)),spin:new S(re(-7,7),re(-7,7),re(-7,7))})}else if(n.land==="ink"){const a={flat:!0,rot:new S(-Math.PI/2,0,0)};this.blots.add(this.tmp.set(t.x-e.x*.04,c0,t.z-e.z*.04),new S,.15,855309,a);for(let l=0;l<11;l++){const c=re(.14,.75),h=re(-.16,.16)*c;this.blots.add(this.tmp.set(t.x+e.x*c-e.z*h,c0,t.z+e.z*c+e.x*h),new S,re(.012,.05)*(1.1-c*.6),855309,a)}}else n.land==="word"&&n.words&&this.word(1,n.words[1],t)}word(t,e,i){const n=this.words[t];n.textContent=e,n.hidden=!1,n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop"),this.wordAt[t]={pos:i.clone(),t:0}}renderChip(){const t=this.speed>1?`${Math.round(this.speed)} km/h`:"";this.chip.textContent=[t,this.verdict].filter(Boolean).join(" · "),this.chip.hidden=!this.chip.textContent}update(t,e){if(this.active){this.voxels.update(t),this.petals.update(t),this.blots.update(t);for(const i of this.rings){if(i.t<0)continue;i.t+=t;const n=(i.t-i.delay)/.75;if(i.mesh.visible=n>0&&n<1,!i.mesh.visible){n>=1&&(i.t=-1);continue}i.mesh.scale.setScalar(.06+.85*Math.sqrt(n)),i.mesh.material.opacity=1-n}this.place(this.chip,e),this.wordAt.forEach((i,n)=>{i&&(i.t+=t,i.t>1.3?this.words[n].hidden=!0:this.place(this.words[n],i.pos))})}}place(t,e){const i=this.ctx.venue.match.toWorld(this.tmp.copy(e),this.tmp).project(this.ctx.camera),n=i.z>1||Math.abs(i.x)>1.2||Math.abs(i.y)>1.2;t.style.visibility=n?"hidden":"",t.style.left=`${(i.x+1)/2*100}%`,t.style.top=`${(1-i.y)/2*100}%`}}const YE=.4,u0=.5,Ya=2048,wu=2.2,dg=4,KE=.046,Eu=.047,sh=Eu+Oe*1.25-Oe;class rh{constructor(t=!1){v(this,"line");v(this,"start");v(this,"end");v(this,"colorStart");v(this,"colorEnd");v(this,"last",new S);v(this,"tint",new pt(1,1,1));v(this,"lastTint",new pt(1,1,1));const e=new hg;e.setPositions(new Float32Array((Ya+1)*3)),e.setColors(new Float32Array((Ya+1)*3).fill(1)),this.start=e.attributes.instanceStart,this.end=e.attributes.instanceEnd,this.colorStart=e.attributes.instanceColorStart,this.colorEnd=e.attributes.instanceColorEnd,this.start.data.setUsage(bd),this.colorStart.data.setUsage(bd);const i=new Bl({color:t?16449438:15134880,linewidth:t?dg:wu});i.resolution.set(window.innerWidth,window.innerHeight),this.line=new ug(e,i),this.line.frustumCulled=!1,this.clear()}clear(){this.line.visible=!1,this.line.geometry.instanceCount=0}begin(t){this.clear(),this.last.copy(t),this.lastTint.copy(this.tint)}append(t){if(t.distanceToSquared(this.last)<1e-12)return;const e=this.line.geometry,i=Math.min(e.instanceCount,Ya-1);e.instanceCount<Ya&&(this.start.setXYZ(i,this.last.x,this.last.y,this.last.z),this.colorStart.setXYZ(i,this.lastTint.r,this.lastTint.g,this.lastTint.b)),this.end.setXYZ(i,t.x,t.y,t.z),this.colorEnd.setXYZ(i,this.tint.r,this.tint.g,this.tint.b),this.start.data.needsUpdate=!0,this.colorStart.data.needsUpdate=!0,e.instanceCount=i+1,this.last.copy(t),this.lastTint.copy(this.tint),this.line.visible=!0}}class ZE{constructor(t){v(this,"root",new Kt);v(this,"live",new rh);v(this,"fading",new rh);v(this,"fade",0);v(this,"trail",new rh(!0));v(this,"ghost",new Mt(Fr(Oe*1.25),Or()));v(this,"stripe",new Mt(new vi,new Ne));v(this,"print",new Kt);v(this,"ellipse",new Kt);v(this,"close",new S);v(this,"pos",new S);v(this,"look",new S);v(this,"contact",new S);v(this,"from",new S);v(this,"dir",new S(0,0,-1));v(this,"fx");v(this,"frames",Array.from({length:16384},()=>({time:0,pos:new S,event:null})));v(this,"count",0);v(this,"hit",-1);v(this,"bounce",-1);v(this,"call",null);v(this,"end",-1);v(this,"cursor",0);v(this,"time",0);v(this,"elapsed",0);v(this,"flightSpeed",.5);v(this,"landed",!1);v(this,"delay",-1);this.ctx=t;const e=new Xo(1,48),i=new Mt(e,new Ne({color:1647402})),n=new Mt(e,new Ne({color:15856363}));i.scale.set(.05,cs,1),n.scale.set(.046,cs-.003,1),n.position.z=.001,this.print.rotation.x=this.stripe.rotation.x=-Math.PI/2,this.ellipse.add(i,n),this.print.add(this.ellipse),this.root.add(this.live.line,this.fading.line,this.trail.line,this.ghost,this.stripe,this.print),this.fx=new jE(t,this.root,this.trail.line,dg,()=>{this.ghost.visible&&this.play()})}reset(){this.hideLive(),this.stop(),this.delay=-1}exit(){this.reset(),this.root.removeFromParent(),this.hit=this.end=-1}frame(t){return this.frames[t%this.frames.length]}save(t,e,i=null){const n=this.frame(this.count++);n.time=t,n.pos.copy(e),n.event=i}toss(t){this.root.parent||this.ctx.venue.match.group.add(this.root),this.count=0,this.hit=this.bounce=this.end=-1,this.call=null,this.save(0,t)}strike(t,e){this.hit=this.count,this.save(t.age,t.state.pos,e),this.call=null,this.bounce=-1;const i=this.live;this.live=this.fading,this.fading=i,this.fade=u0,this.live.line.material.linewidth=wu,this.live.line.material.color.setHex(this.fx.style.live),this.live.begin(t.state.pos)}record(t,e,i){this.fade>0&&(this.fade=Math.max(0,this.fade-i),this.fading.line.material.linewidth=wu*this.fade/u0,this.fade||this.fading.clear());const n=this.end<0||this.needsTail,s=this.hit>=0&&t.group.visible;for(const o of e)o.type==="bounce"?(this.contact.set(o.x,Oe,o.z),s&&this.live.append(this.contact),n&&(this.hit>=0&&this.bounce<0&&(this.bounce=this.count),this.save(t.bounceTime,this.contact,"bounce"))):n&&(this.contact.set(o.x,t.state.pos.y,0),this.save(t.age,this.contact,"net"),this.end<0&&(this.call=null));s&&this.live.append(t.state.pos),n&&this.save(t.age,t.state.pos)}exportReplay(){const t=i=>Math.round(i*1e3)/1e3,e=[];for(let i=Math.max(this.hit,this.count-this.frames.length+1);i<this.count;i++){const n=this.frame(i);e.push([t(n.time),t(n.pos.x),t(n.pos.y),t(n.pos.z),n.event])}return{frames:e,bounce:this.bounce>=0?this.bounce-this.hit:-1,call:this.call,end:this.end}}importReplay(t){this.root.parent||this.ctx.venue.match.group.add(this.root),this.count=0;for(const[e,i,n,s,o]of t.frames)this.save(e,this.from.set(i,n,s),o);this.hit=0,this.bounce=t.bounce,this.call=t.call,this.end=t.end}get canReplay(){return this.hit>=0&&this.end>=0}hideLive(){this.fade=0,this.live.clear(),this.fading.clear()}judge(t){this.call=t}finish(){this.end=this.call?this.frame(this.bounce).time+YE:this.frame(this.count-1).time,this.delay=this.call&&Math.abs(this.call.margin)<.25?.6:-1}get needsTail(){return this.end>=0&&this.frame(this.count-1).time<this.end}shouldPlay(t,e){return this.hit<0||this.end<0||(e&&(this.delay=0),this.delay<0)?!1:(this.delay=Math.max(0,this.delay-t),!this.delay&&!this.needsTail)}play(){this.delay=-1,this.hideLive(),this.elapsed=0,this.landed=!1,this.cursor=this.hit;const t=this.frame(this.hit);this.time=t.time,this.flightSpeed=this.call?Math.max(.5,(this.frame(this.bounce).time-this.time-.35)/1.7):Math.max(.5,(this.end-this.time)/4.9),this.ghost.position.copy(t.pos),this.ghost.position.y+=sh,this.ghost.visible=!0,this.fx.colorAt(0,this.trail.tint),this.trail.begin(this.ghost.position);const e=this.target().pos;this.dir.set(e.x-t.pos.x,0,e.z-t.pos.z),this.dir.lengthSq()<1e-6&&this.dir.set(0,0,t.pos.z>0?-1:1),this.dir.normalize();const i=this.frame(Math.min(this.count-1,this.hit+1)),n=this.frame(Math.min(this.count-1,this.hit+4)),s=n.time>i.time?i.pos.distanceTo(n.pos)/(n.time-i.time)*3.6:0;this.fx.begin(this.ghost.position,s),this.ctx.hud.setReplay(!0),this.camera(),this.ctx.cameraRig.snap(this.ctx.player.position)}stop(){this.fx.end(),this.trail.clear(),this.ghost.visible=this.stripe.visible=this.print.visible=!1,this.ctx.hud.setBanner(null),this.ctx.hud.setReplay(!1)}update(t){this.elapsed+=t;const e=this.call?this.frame(this.bounce).time:this.end,i=e-this.time,n=this.call?Q.lerp(.2,this.flightSpeed,Q.smoothstep(i,0,.35)):this.flightSpeed;if(this.time=Math.min(this.end,this.time+t*n),this.call&&!this.landed&&this.time>=e){this.time=e,this.landed=!0,this.showCall(this.call);const l=this.frame(this.bounce).pos,c=this.frame(this.bounce-1).pos;this.from.set(l.x-c.x,0,l.z-c.z).normalize(),this.fx.land(l,this.from,this.call)}for(;this.cursor+1<this.count&&this.frame(this.cursor+1).time<=this.time;){this.cursor++;const l=this.frame(this.cursor);(l.event==="net"||l.event==="bounce")&&(this.fx.colorAt(this.progress(l.time),this.trail.tint),this.trail.append(this.from.copy(l.pos).setY(l.pos.y+sh)),this.fx.trail(this.from))}const s=this.frame(this.cursor),o=this.frame(Math.min(this.count-1,this.cursor+1)),a=o.time>s.time?(this.time-s.time)/(o.time-s.time):0;return this.ghost.position.lerpVectors(s.pos,o.pos,a),this.ghost.position.y+=sh,this.fx.colorAt(this.progress(this.time),this.trail.tint),this.trail.append(this.ghost.position),this.fx.trail(this.ghost.position),this.camera(),this.fx.update(t,this.ghost.position),this.elapsed>=5||this.elapsed>=4&&this.time>=this.end}progress(t){const e=this.frame(this.hit).time,i=this.call?this.frame(this.bounce).time:this.end;return i>e?(t-e)/(i-e):1}target(){return this.frame(this.call?this.bounce:this.count-1)}camera(){const t=this.ghost.position,e=this.target(),i=e.pos,n=i.x<0?-1:1,s=this.dir,o=-s.z*n>=0?-s.z:s.z,a=-s.z*n>=0?s.x:-s.x;if(this.pos.set(t.x-s.x*3.4+o*2.2,Math.max(t.y,.5)+1.7,t.z-s.z*3.4+a*2.2),this.look.set(t.x+s.x*1.5,t.y*.6,t.z+s.z*1.5),this.call){const c=this.time-e.time;this.call.axis==="x"?this.close.set(this.call.value,.5,i.z+Math.sign(i.z||1)*1.3):this.close.set(i.x+n*1.3,.5,this.call.value),this.pos.lerp(this.close,Q.smoothstep(c,-.03,.22)),this.look.lerp(this.from.set(i.x,Eu,i.z),Q.smoothstep(c,-.12,.04))}this.pos.x=Q.clamp(this.pos.x,-9.145+.3,ee.halfX-.3),this.pos.z=Q.clamp(this.pos.z,-18.285+.3,ee.halfZ-.3);const l=this.ctx.venue.match;this.ctx.cameraRig.setShot(l.toWorld(this.pos,this.pos),l.toWorld(this.look,this.look))}showCall(t){const e=this.frame(this.bounce).pos,i=this.frame(this.bounce-1).pos,n=Math.atan2(e.z-i.z,e.x-i.x),s=t.axis==="x";this.print.position.set(e.x,Eu,e.z),this.ellipse.rotation.z=-n;const o=s?Math.cos(n):Math.sin(n),a=Math.hypot(.05*o,cs*Math.sqrt(1-o*o)),l=Math.abs(e[t.axis]-t.value)<.05?cs/a:1;this.print.scale.set(s?l:1,s?1:l,1),this.print.visible=!0;const c=Math.abs(t.value)===dt.halfLength?dt.baselineWidth:dt.lineWidth,h=t.value-Math.sign(t.value)*c/2,u=s?h===0?dt.serviceLine:dt.halfLength:c===dt.baselineWidth?dt.halfDoubles:dt.halfSingles,d=Q.clamp(s?e.z:e.x,-u+.75,u-.75);this.stripe.scale.set(s?c:1.5,s?1.5:c,1),this.stripe.position.set(s?h:d,KE,s?d:h),this.stripe.material.color.setHex(t.inside?2288770:16725318),this.stripe.visible=!0;const f=Math.round(Math.abs(t.margin)*100+1e-9),m=t.inside?f===0?"压线 界内":"界内":`出界 ${f} 厘米`;this.ctx.hud.setBanner(`线审 · ${m}`,t.inside?"in":"out")}}class JE{constructor(){v(this,"role",null);v(this,"code",null);v(this,"peer",!1);v(this,"inbox",[]);v(this,"onPeer",null);v(this,"pending",null)}get available(){return!1}create(){return this.request("tc:create",{})}join(t){return this.request("tc:join",{code:t})}send(t){this.peer}leave(){this.role,this.reset()}reset(){this.role=null,this.code=null,this.peer=!1,this.inbox.length=0}request(t,e){return Promise.reject(new Error("联机要用 npm run lan 启动游戏"))}settle(t){var e;(e=this.pending)==null||e.resolve(t),this.pending=null}}const Ye=new JE,d0=["hit","slice","lob","serve","interact"];class QE{constructor(){v(this,"axis",{x:0,y:0});v(this,"sprint",!1);v(this,"pressed",new Set);v(this,"released",new Set);v(this,"lag",0);v(this,"queue",[])}push(t){this.queue.push(t)}frame(t){this.pressed.clear(),this.released.clear();let e=null;for(const i of this.queue)i.p.forEach(n=>this.pressed.add(n)),i.r.forEach(n=>this.released.add(n)),this.axis={x:i.ax,y:i.ay},this.sprint=i.s===1,(i.r.length||i.p.length&&e===null)&&(e=i.t);this.queue.length=0,this.lag=e===null?0:Math.min(.12,Math.max(0,t-e))}reset(){this.queue.length=0,this.axis={x:0,y:0},this.sprint=!1,this.pressed.clear(),this.released.clear(),this.lag=0}}const oh={easy:"简单",normal:"普通",hard:"困难"},tT={easy:{react:.45,speed:.75,timing:.075,width:.3,power:[.1,.45],serveVy:2,serveWide:.15,tactics:.05,error:.12},normal:{react:.28,speed:.9,timing:.045,width:.6,power:[.3,.75],serveVy:1.2,serveWide:.5,tactics:.2,error:.07},hard:{react:.16,speed:1,timing:.025,width:.85,power:[.55,1],serveVy:.7,serveWide:.8,tactics:.35,error:.04}},f0=ee.halfZ-.4-.45-.15;function ah(r){const t=1-Math.random(),e=Math.random();return r*Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*e)}class eT{constructor(t,e){v(this,"level");v(this,"axis",{x:0,y:0});v(this,"pressed",new Set);v(this,"released",new Set);v(this,"plan",null);v(this,"planAt",-1);v(this,"seen",{ball:null,incoming:!1});v(this,"leaving",!1);v(this,"serveWait",0);v(this,"serveVy",null);v(this,"serveAim",0);v(this,"dt",1/60);v(this,"tmp",new S);v(this,"off",new S);this.difficulty=t,this.court=e,this.level=tT[t]}reset(){this.plan=null,this.planAt=-1,this.leaving=!1,this.serveWait=.9+Math.random()*.7,this.serveVy=null,this.seen={ball:null,incoming:!1}}think(t,e){if(this.dt=t,this.pressed.clear(),this.released.clear(),this.axis={x:0,y:0},e.phase==="ready"&&e.serving)return this.serveReady(t,e);if(e.phase==="toss"&&e.serving)return this.serveToss(e);if(e.phase==="serve"||e.phase==="rally")return this.rally(e);e.phase==="pause"&&this.walkTo(this.home(e),e,.45)}serveReady(t,e){if(this.serveWait-=t,this.serveWait>0||e.me.servePhase!=="stance")return;this.pressed.add("serve"),this.serveVy=Q.clamp(ah(this.level.serveVy),-1.6,2.8);const i=Math.random()<this.level.serveWide?Math.random()<.5?1:-1:(Math.random()-.5)*.6;this.serveAim=i*wl(e.side,e.box),this.serveWait=1.2}serveToss(t){const e=t.ball;!e||this.serveVy===null||t.me.servePhase!=="trophy"||e.state.vel.y>this.serveVy||(this.pressed.add("serve"),this.axis={x:this.serveAim,y:0},this.serveVy=null)}rally(t){const e=t.ball;if(e&&t.incoming&&(!this.seen.incoming||this.seen.ball!==e)){this.plan=null,this.leaving=!1;const o=this.level.react*(t.phase==="serve"?.6:1);this.planAt=e.age+o*(.8+.4*Math.random())}t.incoming||(this.plan=null,this.planAt=-1),this.seen={ball:e,incoming:t.incoming},e&&t.incoming&&!this.plan&&!this.leaving&&this.planAt>=0&&e.age>=this.planAt&&(this.plan=this.makePlan(e,t),this.plan||(this.leaving=!0));const i=this.plan;if(!i){this.walkTo(this.home(t),t,Math.min(this.leaving?.35:.8,ds/this.level.speed));return}if(i.released){t.me.contactResolved?this.plan=null:this.walkTo(i.target,t,1);return}this.walkTo(i.target,t,this.chaseEffort(i,t));const n=i.contactAge-i.ball.age,s=this.swingDelay();!i.charging&&n<=s+i.hold&&(this.pressed.add(i.shot),i.charging=!0),i.charging&&n<=s+this.dt/2&&(this.released.add(i.shot),i.released=!0,this.axis=t.side==="near"?{...i.aim}:{x:-i.aim.x,y:-i.aim.y})}swingDelay(){let t=0,e=0;for(;t<Nn;)t+=this.dt,e++;return e*this.dt}makePlan(t,e){const i=this.predict(t,e);if(!i)return null;const n=this.level,s=e.side==="near"?1:-1,o=this.court.toLocal(e.me.position,new S),a=fs*n.speed*(1-.2*e.me.stamina.fatigue),l=this.swingDelay();let c=null;for(const L of i){const O=L.bounces===0;if(O&&(e.phase!=="rally"||L.z*s<1.5||L.y<.6||L.y>2.2)||L.y<.25||L.y>2.5||L.z*s<.5||L.z*s>f0+.2||Math.abs(L.x)>ee.halfX-.6)continue;const F=L.age-t.age;if(!(F<l+.05))for(const W of[1,-1]){const K=this.standFor(L,W,e),$=Math.hypot(K.x-o.x,K.z-o.z),et=F-l-.12-$/a;let G=Math.abs(L.y-.95)*1.2+Math.max(0,L.y-1.7)*2+(L.vy>0?.35:0)+F*.12+(W===-1?.25:0)+(O?.9:0);et<0&&(G+=10-et*5),(!c||G<c.cost)&&(c={s:L,side:W,target:K,cost:G,slack:et})}}if(!c)return null;const h=c.slack<.15,u=n.timing*(h?1.7:1)*(1+.5*e.me.stamina.fatigue);c.target.x+=ah(u*2);const d=Math.max(4,Math.abs(c.s.vz)),f=Q.clamp(ah(u),-.95/d,.95/d),m=c.s.age+f,x=this.court.toLocal(e.opp.position,new S),g=Math.abs(x.z)<5;let p="hit";g&&Math.random()<n.tactics*2?p="lob":h&&c.slack<-.05?p=Math.random()<.5?"lob":"slice":(c.s.y<.5&&Math.random()<.6||Math.random()<.1)&&(p="slice");const y=x.x*s;let _=(y>.4?-1:y<-.4?1:Math.random()<.5?-1:1)*n.width*(.6+.4*Math.random());Math.random()<.15&&(_=-_);const R=t.state.vel.length()*3.6>110,A=(h?2:1)*(1+e.me.stamina.fatigue)*(R?1.4:1);Math.random()<n.error*A&&(_=Math.sign(_||1)*(1.4+.3*Math.random()));let C=.6;p==="hit"&&!g&&Math.random()<n.tactics&&(C=-.6);const[I,E]=n.power,w=h?I*.5:I+(E-I)*Math.random();return{ball:t,contactAge:m,target:c.target,side:c.side,shot:p,hold:Math.max(.06,w*.8),aim:{x:Q.clamp(_,-1.7,1.7),y:C},charging:!1,released:!1}}predict(t,e){const i=Ol(t.state),n=[],s=[];let o=t.bounces,a=t.age;for(let l=0;l<720;l++){n.length=0,zr(i,Mi,this.court.surface,n),a+=Mi;for(const c of n)if(c.type==="net"&&!c.over||c.type==="bounce"&&(o++,o===1&&e.phase==="rally"&&!id(c.x,c.z,e.side).inside))return null;if(o>=2||Math.abs(i.pos.z)>ee.halfZ)break;l%4===3&&s.push({age:a,x:i.pos.x,y:i.pos.y,z:i.pos.z,vy:i.vel.y,vz:i.vel.z,bounces:o})}return s}standFor(t,e,i){const n=i.me;n.contactPoint(e,this.off).sub(n.position);const s=new S(t.x-this.off.x,0,t.z-this.off.z),o=i.side==="near"?1:-1;return s.x=Q.clamp(s.x,-9.145+.5,ee.halfX-.5),s.z=o*Q.clamp(s.z*o,.8,f0+.45),s}home(t){const e=t.side==="near"?1:-1;return this.tmp.set(0,0,e*(dt.halfLength+.8))}chaseEffort(t,e){const i=this.court.toLocal(e.me.position,new S),n=Math.hypot(t.target.x-i.x,t.target.z-i.z),s=t.contactAge-t.ball.age-this.swingDelay()-t.hold*.4-.1,o=fs*ds*(1-.2*e.me.stamina.fatigue);return s>0&&n/s<o*.9?Math.min(1,ds/this.level.speed):1}walkTo(t,e,i){const n=this.court.toLocal(e.me.position,new S),s=t.x-n.x,o=t.z-n.z,a=Math.hypot(s,o);if(a<.05)return;const l=Math.min(this.level.speed*i,a/.45);this.axis={x:s/a*l,y:-o/a*l}}}const mo=r=>1-r,iT=1.6;function p0(r,t,e,i,n,s){const o=r.sfx;t==="hit"?o.hit(e,i,s):t==="bounce"?o.bounce(e,i,n):t==="cord"?o.cord(i):t==="net"?o.net(i):o.ding()}const nT=[{id:"easy",label:"电脑 · 简单"},{id:"normal",label:"电脑 · 普通"},{id:"hard",label:"电脑 · 困难"},{id:"human",label:"双人（P2 用方向键）"}],m0=[{label:"短盘：一盘 4 局",bestOf:1,games:4},{label:"标准：一盘 6 局",bestOf:1,games:6},{label:"三盘两胜（每盘 6 局）",bestOf:3,games:6}];class g0{constructor(t){v(this,"id","versus");v(this,"p2",null);v(this,"strikers",[]);v(this,"score",new Qp);v(this,"ball",null);v(this,"phase","setup");v(this,"resume","ready");v(this,"hawk");v(this,"broadcastPos",new S);v(this,"broadcastLook",new S);v(this,"events",[]);v(this,"timer",0);v(this,"afterPause",null);v(this,"serveNumber",1);v(this,"lastHitter",0);v(this,"receiverTouched",!1);v(this,"serveLet",!1);v(this,"swapped",!1);v(this,"mark");v(this,"tmp",new S);v(this,"watchPos",new S);v(this,"assist");v(this,"assistOn",Be("assist:versus",!1));v(this,"fpBeforeReplay",!1);v(this,"tmp2",new S);v(this,"opponent",Be("versus:opponent","normal"));v(this,"ai",null);v(this,"surface",ml(Be("versus:surface","hard")));v(this,"camAngle",0);v(this,"camFrom",0);v(this,"camTo",0);v(this,"camT",1);v(this,"role","local");v(this,"remote",new QE);v(this,"clock",0);v(this,"netOut",[]);v(this,"promptText",null);v(this,"ballId",0);v(this,"lastSnap",null);v(this,"guestBall",-1);v(this,"room",null);v(this,"netError","");v(this,"controls",{axis:t=>{if(t===1&&this.ai)return this.ai.axis;if(t===1&&this.role==="host")return this.remote.axis;const e=this.ctx.input.axis(t);return this.camFar?{x:-e.x,y:-e.y}:e},pressed:(t,e)=>t===1&&this.ai?this.ai.pressed.has(e):t===1&&this.role==="host"?this.remote.pressed.has(e):this.ctx.input.pressed(t,e),released:(t,e)=>t===1&&this.ai?this.ai.released.has(e):t===1&&this.role==="host"?this.remote.released.has(e):this.ctx.input.released(t,e),lag:t=>t===1&&this.role==="host"?this.remote.lag:0,sprint:t=>t===1&&this.ai?!0:t===1&&this.role==="host"?this.remote.sprint:this.ctx.input.sprint(t)});v(this,"servePress",null);v(this,"sndPos",new S);this.ctx=t,this.hawk=new ZE(t),this.mark=new Mt(new Vn(.1,.19,16),new Ne({color:16777215,side:we,transparent:!0,opacity:.95})),this.mark.rotation.x=-Math.PI/2,Ye.onPeer=e=>this.onPeer(e),this.assist=new Ym(t.venue.match,t.camera,t.hud)}get usesEnergy(){return this.role==="local"&&!!this.ai&&this.phase!=="setup"}get court(){return this.ctx.venue.match}get replaying(){return this.phase==="replay"}get players(){return[this.ctx.player,this.p2]}side(t){return t===0!==this.swapped?"near":"far"}zSign(t){return this.side(t)==="near"?1:-1}enter(){const{player:t,scene:e}=this.ctx;this.p2||(this.p2=new qm(15221052,Sr[1])),t.inPlay=this.p2.inPlay=!0,e.add(this.p2.root),this.court.setSurface(this.surface),this.strikers=[new i0(t,0,"near",this.court),new i0(this.p2,1,"far",this.court)],this.court.group.add(this.mark),this.mark.visible=!1,this.place(0,0,dt.halfLength+.6),this.place(1,0,-11.885-.6),this.updateBroadcast(),this.broadcast(),this.showSetup()}exit(){var i;const{player:t,hud:e}=this.ctx;this.role!=="local"&&(Ye.leave(),this.role="local"),this.room=null,this.lastSnap=null,this.ai=null,this.ctx.setPov(this.ctx.player),this.fpBeforeReplay&&(this.fpBeforeReplay=!1,this.ctx.setView("first")),this.ctx.cameraRig.watch=null,this.ctx.cameraRig.watchUp=!1,this.assist.hide(),this.hawk.exit(),this.afterPause=null,this.disposeBall(),this.strikers.forEach(n=>n.reset()),t.cancelServe(),(i=this.p2)==null||i.root.removeFromParent(),this.mark.removeFromParent(),e.closePanel(),e.setPrompt(null),e.setStats(null),e.setStamina(null),t.stamina.inRally=!1,t.position.copy(this.court.toWorld(this.tmp.set(0,0,ee.halfZ+1.5))),t.inPlay=!1,t.faceAngle(Math.PI)}update(t){if(this.turnCamera(t),this.updateWatch(),this.updateAssist(t),this.role==="guest")return this.updateGuest(t);if(this.clock+=t,this.role==="host"){for(const e of Ye.inbox.splice(0)){const i=e.data.i;i&&this.phase!=="setup"&&this.remote.push(i)}this.remote.frame(this.clock)}this.simulate(t),this.role==="host"&&this.flushNet()}simulate(t){var a;const e=this.controls;if(this.ctx.input.pressed(0,"back")){this.ctx.setMode("freeRoam");return}if(this.phase==="setup")return;if((a=this.ai)==null||a.think(t,this.view()),this.phase==="replay"){(e.pressed(0,"serve")||e.pressed(1,"serve")||this.hawk.update(t))&&(this.hawk.stop(),this.emitNet("replayStop"),this.broadcast(),this.phase=this.resume,this.replayView(!1));return}if(this.phase==="pause"||this.phase==="ready"){const l=e.pressed(0,"interact")||e.pressed(1,"interact");if(this.hawk.shouldPlay(t,l)){this.resume=this.phase,this.phase="replay",this.mark.visible=!1,this.disposeBall(),this.strikers.forEach(c=>c.reset()),this.resume==="ready"&&this.players[this.score.server].cancelServe(),this.role==="host"&&this.emitNet("replay",this.hawk.exportReplay()),this.replayView(!0),this.hawk.play();return}}const i=this.phase==="serve"||this.phase==="rally";this.players.forEach(l=>l.stamina.inRally=i),this.p2.update(t),this.movePlayers(t);const[n,s]=this.players;this.ctx.hud.setStamina([{label:`${this.name(0)} 体力`,value:n.stamina.value,cap:n.stamina.cap},{label:`${this.name(1)} 体力`,value:s.stamina.value}]);for(const l of this.strikers){const c=l.update(e,this.ball,this.phase==="rally"&&l.index!==this.lastHitter);c&&this.onHit(l.index,c)}const o=this.events;o.length=0,this.ball&&(this.ball.update(t,this.court.surface,o),this.hawk.record(this.ball,o,t));for(const l of o)if(l.type==="bounce"){this.sound("bounce",Math.min(1,l.speed/20),this.court.toWorld(this.sndPos.set(l.x,.03,l.z)));const c=this.ball.state.vel;this.court.bounce(l.x,l.z,c),this.emitNet("fx",l.x,l.z,c.x,c.y,c.z,l.speed)}else this.sound(l.over?"cord":"net",void 0,this.court.toWorld(this.sndPos.set(l.x,.9,0)));this.phase==="ready"?this.updateReady():this.phase==="toss"?this.updateToss(o):this.phase==="serve"?this.updateServe(o):this.phase==="rally"?this.updateRally(o):this.phase==="pause"?this.updatePause(t):(e.pressed(0,"serve")||this.role==="local"&&e.pressed(1,"serve"))&&this.showSetup()}showSetup(){var a,l;if(this.phase==="replay"&&this.ctx.cameraRig.setShot(this.broadcastPos,this.broadcastLook),this.hawk.reset(),this.afterPause=null,this.phase="setup",this.setHelp(),this.disposeBall(),this.prompt(null),this.emitNet("setup"),this.swapped&&(this.swapped=!1,this.strikers.forEach(c=>c.side=this.side(c.index)),this.updateBroadcast(),this.broadcast()),this.role==="guest")return this.showWaiting();const t=this.ctx.hud.openPanel();t.classList.add("center");const e=this.role==="host"?this.room:null,i=e?`<div class="net-room"><div>房间码 <b class="code">${e.code}</b>　${Ye.peer?'<span class="ok">✓ 对方已加入</span>':'<span class="wait">等对方加入…</span>'}</div>${this.roomHint(e)}<div class="row"><button data-net="leave">退出房间</button></div></div>`:`<div class="row">${nT.map(c=>`<button class="tile${c.id===this.opponent?" selected":""}" data-o="${c.id}">${c.label}</button>`).join("")}</div>`,n=e?"":`<h3 style="margin-top:14px">联机（同一个 Wi-Fi）</h3><div class="row net-row"><button data-net="create">建房间</button><input class="room-code" maxlength="4" inputmode="numeric" placeholder="房间码" /><button data-net="join">加入</button></div><div class="hint net-status">${this.netError||(Ye.available?"一台电脑建房间，另一台输入房间码加入。":"联机要用 npm run lan 启动游戏。")}</div>`;t.innerHTML=`<h3>🎾 选择对手</h3>${i}<h3 style="margin-top:14px">选择场地</h3><div class="row surfaces">${Am.map(c=>{const h=zi[c];return`<button class="tile surf${c===this.surface?" selected":""}" data-s="${c}" title="${h.feel}"><i style="background:${dn(h.courtColor)};border-color:${dn(h.runoffColor)}"></i>${h.name}</button>`}).join("")}</div><div class="hint surf-feel">${zi[this.surface].feel}</div><h3 style="margin-top:14px">选择赛制</h3><div class="row">${m0.map((c,h)=>`<button data-f="${h}">${c.label}</button>`).join("")}</div><div class="hint">你（P1）先发球。局内比分 0 / 15 / 30 / 40，平分后要连赢两分；局数打平时抢七。单数局后交换场地，发球擦网落进发球区要重发。</div>${this.assistRow()}${n}`,this.bindAssist(t),e&&!Ye.peer&&t.querySelectorAll("[data-f]").forEach(c=>c.disabled=!0),(a=t.querySelector('[data-net="create"]'))==null||a.addEventListener("click",()=>this.createRoom()),(l=t.querySelector('[data-net="leave"]'))==null||l.addEventListener("click",()=>this.leaveRoom());const s=t.querySelector(".room-code"),o=t.querySelector('[data-net="join"]');o==null||o.addEventListener("click",()=>this.join((s==null?void 0:s.value)??"")),s==null||s.addEventListener("keydown",c=>{c.stopPropagation(),c.key==="Enter"&&this.join(s.value)}),t.querySelectorAll("[data-o]").forEach(c=>c.addEventListener("click",()=>{this.opponent=c.dataset.o,We("versus:opponent",this.opponent),this.setHelp(),t.querySelectorAll("[data-o]").forEach(h=>h.classList.toggle("selected",h===c))})),t.querySelectorAll("[data-s]").forEach(c=>c.addEventListener("click",()=>{this.surface=c.dataset.s,We("versus:surface",this.surface),this.court.setSurface(this.surface),t.querySelectorAll("[data-s]").forEach(h=>h.classList.toggle("selected",h===c)),t.querySelector(".surf-feel").textContent=zi[this.surface].feel})),t.querySelectorAll("[data-f]").forEach(c=>c.addEventListener("click",()=>{const h=m0[Number(c.dataset.f)];this.role==="host"&&!Ye.peer||(this.ai=this.role==="host"||this.opponent==="human"?null:new eT(this.opponent,this.court),this.score=new Qp(h.bestOf,h.games),this.swapped=!1,this.strikers.forEach(u=>u.side=this.side(u.index)),this.updateBroadcast(),this.broadcast(),this.remote.reset(),this.emitNet("start",this.surface),this.players.forEach(u=>u.stamina.reset()),this.ctx.hud.closePanel(),this.sharedScreen&&this.ctx.cameraRig.view==="first"&&(this.ctx.setView("third"),this.ctx.hud.toast("两人一台电脑只能用第三人称",1800)),this.setupPoint(),this.setHelp())}))}setupPoint(){this.swapped!==this.score.endsSwapped&&(this.swapped=this.score.endsSwapped,this.strikers.forEach(t=>t.side=this.side(t.index)),this.updateBroadcast(!0)),this.serveNumber=1,this.resetForServe(),this.faceNet(),this.renderScore()}resetForServe(){var i;this.disposeBall(),this.hawk.reset(),this.emitNet("hk","reset"),this.mark.visible=!1,this.strikers.forEach(n=>n.reset()),this.players.forEach(n=>n.cancelServe()),this.servePress=null,this.serveLet=!1,(i=this.ai)==null||i.reset();const t=this.score.server,e=wl(this.side(t),this.score.serveBox());this.place(t,-e*1.2,this.zSign(t)*(dt.halfLength+.5)),this.place(mo(t),e*3,this.zSign(mo(t))*(dt.halfLength+.9)),this.phase="ready"}updateReady(){const t=this.controls,e=this.score.server,i=e===0||this.role!=="local"?"空格":"Enter",n=this.serveNumber===1?"一发":"二发";this.prompt(e===1&&this.ai?`电脑${n}`:`${this.name(e)} ${n}：按 ${i} 抛球，球到最高点再按一次击球（左右键选落点）`);const s=this.players[e];s.serveStance(),!(!t.pressed(e,"serve")||s.servePhase!=="stance")&&(s.startToss(),this.servePress=null,this.phase="toss")}updateToss(t){var s;const e=this.controls,i=this.score.server,n=this.players[i];if(!this.ball){if(!n.tossDue)return;const o=this.court.toLocal(n.heldBallWorld(this.tmp),this.tmp),a=this.court.toLocal(n.tossApexWorld(this.tmp2),this.tmp2);this.ball=new hu(this.court.group,o.clone(),BE(o,a),new S),this.ballId++,this.hawk.toss(o),this.emitNet("hk","toss",o.x,o.y,o.z),n.releaseToss();return}if(HE(n,this.ball,this.court),n.servePhase==="trophy"&&e.pressed(i,"serve")){n.startServeSwing();const o=((s=e.lag)==null?void 0:s.call(e,i))??0;n.serveT=o,this.servePress={aimX:e.axis(i).x,vy:this.ball.state.vel.y+9.81*o}}if(n.serveContactDue&&this.servePress){n.contactResolved=!0;const o=VE(n,this.ball,this.court,{serverSide:this.side(i),box:this.score.serveBox(),aimX:this.servePress.aimX,second:this.serveNumber===2,focus:0,index:i,pressVy:this.servePress.vy});if(this.servePress=null,o){this.hawkStrike(i),this.ctx.highlights.begin(this.ball,`${Math.round(o.speedKmh)} km/h · ${this.name(i)} 发球`,this.court.surface.id),this.emit("serve:hit",{speedKmh:o.speedKmh,quality:o.quality,player:i}),this.lastHitter=i,this.receiverTouched=!1,this.phase="serve",this.sound("hit",1,this.ballWorld(),"serve"),this.prompt(null),this.toast(`${this.role==="local"?"":`${this.name(i)} `}${vu[o.quality]}  ${Math.round(o.speedKmh)} km/h`,800);return}this.toast("球太低了，重新抛",800)}t.some(o=>o.type==="bounce")&&(this.disposeBall(),n.servePhase!=="strike"&&n.cancelServe(),this.phase="ready")}updateServe(t){const e=this.side(mo(this.score.server));for(const i of t){if(i.type==="net"){if(!i.over)return this.fault(this.serveLet?"擦网没过":"发球下网");this.serveLet=!0;continue}if(Hc(i.z)!==e)return this.fault("发球没过网");const n=_2(i.x,i.z,e,this.score.serveBox());if(this.hawk.judge(n),n.inside&&Math.abs(n.margin)<.03&&this.ctx.highlights.flag("压线好球"),this.setMark(i.x,i.z,n.inside),!n.inside)return this.fault(this.serveLet?"擦网出界":"发球出界");if(this.serveLet)return this.letServe();this.phase="rally";return}this.ballOutside()&&this.fault(this.serveLet?"擦网出界":"发球出界")}letServe(){this.toast(`擦网 · 重发${this.serveNumber===1?"一发":"二发"}`,1300),this.pause(1.5,()=>this.resetForServe())}fault(t){if(this.serveNumber===2)return this.point(mo(this.score.server),`${t} · 双误`);this.serveNumber=2,this.toast(`${t} · 一发失误`,1300),this.pause(1.5,()=>this.resetForServe())}onHit(t,e){this.hawkStrike(t),this.ctx.highlights.begin(this.ball,`${Math.round(e.speedKmh)} km/h · ${this.name(t)} ${Zm[e.shot]}`,this.court.surface.id),e.speedKmh>=135&&this.ctx.highlights.flag(`${this.name(t)} 重炮`),this.lastHitter=t,t!==this.score.server&&(this.receiverTouched=!0),this.mark.visible=!1,this.sound("hit",Math.min(1,e.speedKmh/130),this.ballWorld(),e.shot),this.toast(`${this.name(t)} ${vu[e.quality]}  ${Math.round(e.speedKmh)} km/h`,700),this.emit("ball:hit",{speedKmh:e.speedKmh,spinRpm:e.spinRpm,quality:e.quality,shot:e.shot,player:t})}updateRally(t){const e=this.ball,i=this.lastHitter,n=mo(i);for(const s of t){if(s.type==="net"){if(!s.over)return this.point(n,"下网");this.toast("擦网！",700),this.ctx.highlights.flag("擦网过网");continue}if(e.bounces>=2)return this.point(i,this.receiverTouched?"制胜分":"ACE");const o=Hc(s.z);if(o===this.side(i))return this.point(n,"没过网");const a=id(s.x,s.z,o);if(this.hawk.judge(a),a.inside&&Math.abs(a.margin)<.03&&this.ctx.highlights.flag("压线好球"),this.setMark(s.x,s.z,a.inside),!a.inside)return this.point(n,"出界")}if(this.ballOutside())return e.bounces===0?this.point(n,"出界"):this.point(i,"制胜分");e.age>1.5&&e.speed()<.4&&(Hc(e.state.pos.z)!==this.side(i)&&e.bounces>=1?this.point(i,"制胜分"):this.point(n,"没过网"))}point(t,e){this.strikers.forEach(a=>a.reset());const i=this.score.server;e==="ACE"&&this.ctx.highlights.flag(`${this.name(t)} ACE`);const n=this.score.pointWon(t);this.emit("match:point",{winner:t,server:i,reason:e}),n!=="point"&&this.emit("match:game",{winner:t}),n==="match"&&this.emit("match:won",{winner:t});const s=n==="match"?"，比赛结束":n==="set"?"，拿下这一盘":n==="game"?"，拿下这一局":"",o=n!=="match"&&this.score.endsSwapped!==this.swapped;this.prompt(o?"交换场地":null),this.toast(`${e} · ${this.name(t)} 得分${s}`,2e3),this.sound("ding"),e==="ACE"&&this.emit("stats:highlight",{label:`${this.name(t)} 发出 ACE`}),this.renderScore(),this.pause(o?3:2.4,()=>this.score.winner!==null?this.endMatch():this.setupPoint())}endMatch(){this.disposeBall(),this.hawk.exit(),this.emitNet("hk","exit"),this.mark.visible=!1,this.phase="matchOver";const t=this.score.winner;this.prompt(`${t===1&&this.ai?`电脑（${oh[this.ai.difficulty]}）获胜`:`${this.name(t)} 获胜！`}　${this.role==="local"?"按发球键再来一场，":"主机按发球键再来一场，"}Esc 返回场馆`)}pause(t,e){this.hawk.finish(),this.phase="pause",this.timer=t,this.afterPause=e}updatePause(t){if(this.ball&&(this.ballOutside()||!this.ball.group.visible)&&(this.ball.group.visible=!1,this.hawk.hideLive(),this.emitNet("hk","hide"),this.hawk.needsTail||this.disposeBall()),this.timer-=t,this.timer>0)return;const e=this.afterPause;this.afterPause=null,e==null||e()}broadcast(){this.ctx.cameraRig.setShot(this.broadcastPos,this.broadcastLook),this.ctx.cameraRig.snap(this.ctx.player.position)}get viewer(){return this.role==="guest"?1:0}get camFar(){return this.camTo!==0}updateBroadcast(t=!1){const e=this.side(this.viewer)==="far"?Math.PI:0;if(t&&e!==this.camAngle&&this.ctx.cameraRig.view!=="first"){this.camFrom=this.camAngle,this.camTo=e,this.camT=0;return}this.camAngle=this.camFrom=this.camTo=e,this.camT=1,this.shotAt(e)}shotAt(t){const e=Math.sin(t),i=Math.cos(t),n=ee.halfZ-.6,s=ee.halfX-.6,o=6*Math.abs(i);this.court.toWorld(this.tmp.set(e*s,9.5+4*e*e,i*n),this.broadcastPos),this.court.toWorld(this.tmp.set(e*o,0,i*o),this.broadcastLook)}assistRow(){const t=this.assistOn;return`<h3 style="margin-top:14px">击球辅助</h3><div class="row"><button class="tile${t?" selected":""}" data-assist="1">开</button><button class="tile${t?"":" selected"}" data-assist="0">关</button></div><div class="hint">开了以后，球朝你飞来时地上有黄圈告诉你站哪，屏幕上的圈缩到内圈大小时松手。不会接球？去 2 号场打开发球机设置，点“新手教程”。</div>`}bindAssist(t){t.querySelectorAll("[data-assist]").forEach(e=>e.addEventListener("click",()=>{this.assistOn=e.dataset.assist==="1",We("assist:versus",this.assistOn),t.querySelectorAll("[data-assist]").forEach(i=>i.classList.toggle("selected",i===e)),e.blur()}))}isLocalHuman(t){return this.role==="guest"?t===1:t===0||this.role==="local"&&!this.ai}updateAssist(t){const e=this.ball;let i=null;if(this.assistOn&&e&&e.group.visible&&(this.phase==="serve"||this.phase==="rally")){const n=e.state.vel.z>0,s=[0,1].find(o=>this.side(o)==="near"===n);s!==void 0&&this.isLocalHuman(s)&&(i={ball:e,me:this.players[s],side:this.side(s),volley:this.phase==="rally",focus:0,key:s===1&&this.role==="local"?",":"J",sprintKey:s===1&&this.role==="local"?"右 Shift":"Shift"})}this.assist.update(t,i)}get sharedScreen(){return this.role==="local"&&(this.phase==="setup"?this.opponent==="human":!this.ai)}faceNet(){this.ctx.cameraRig.view==="first"&&this.ctx.cameraRig.lookAhead(this.side(this.viewer)==="near"?0:Math.PI,-.12)}updateWatch(){const t=this.ctx.cameraRig,e=this.players[this.viewer];if(t.view!=="first"||this.phase==="setup"||this.phase==="replay"||!e){t.watch=null,t.watchUp=!1;return}const i=e.servePhase,n=i==="toss"&&e.serveT>.3||i==="trophy"||i==="strike";t.watchUp=n,this.ball&&this.ball.group.visible?t.watch=this.court.toWorld(this.ball.state.pos,this.watchPos):n?t.watch=e.tossApexWorld(this.watchPos):t.watch=null}replayView(t){if(t){this.fpBeforeReplay=this.ctx.cameraRig.view==="first",this.fpBeforeReplay&&this.ctx.setView("third");return}this.fpBeforeReplay&&(this.fpBeforeReplay=!1,this.ctx.setView("first"),this.faceNet())}turnCamera(t){if(this.camT>=1||this.phase==="replay"||this.phase==="setup")return;this.camT=Math.min(1,this.camT+t/iT);const e=this.camT,i=e*e*(3-2*e);this.camAngle=this.camFrom+(this.camTo-this.camFrom)*i,this.shotAt(this.camAngle),this.ctx.cameraRig.setShot(this.broadcastPos,this.broadcastLook)}movePlayers(t){const e=this.controls,i=this.score.server,n=this.phase==="ready"||this.phase==="toss";this.players.forEach((s,o)=>{var d;const a=o,l=e.axis(a),c=this.phase==="toss"&&a===i;s.move(c?{x:0,z:0}:{x:l.x,z:-l.y},t,1,!1,((d=e.sprint)==null?void 0:d.call(e,a))??!0),s.faceAngle(this.side(a)==="near"?0:Math.PI);const h=this.court.toLocal(s.position,this.tmp);h.x=Q.clamp(h.x,-9.145+.4,ee.halfX-.4);let u=Q.clamp(h.z*this.zSign(a),.6,ee.halfZ-.4);if(n&&a===i){u=dt.halfLength+.5;const f=-wl(this.side(i),this.score.serveBox());h.x=f*Q.clamp(h.x*f,.3,dt.halfSingles-.2)}h.z=u*this.zSign(a),this.court.toWorld(h,s.position)})}ballOutside(){if(!this.ball)return!1;const t=this.ball.state.pos;return Math.abs(t.x)>ee.halfX-.15||Math.abs(t.z)>ee.halfZ-.15}disposeBall(){var t;(t=this.ball)==null||t.dispose(),this.ball=null}setMark(t,e,i){if(i&&this.court.surface.kind==="clay"){this.mark.visible=!1;return}this.mark.position.set(t,.05,e),this.mark.material.color.setHex(i?16777215:16731469),this.mark.visible=!0}place(t,e,i){const n=this.players[t];this.court.toWorld(this.tmp.set(e,0,i),n.position),n.velocity.set(0,0,0),n.faceAngle(this.side(t)==="near"?0:Math.PI)}name(t){return t===1&&this.ai?"电脑":`P${t+1}`}setHelp(){var e;if(this.role==="guest"){this.ctx.hud.setTitle(`1 号场 · 联机（房间 ${Ye.code??""}）`,["你是 P2（红衣服）","WASD 移动（按住左 Shift 冲刺），J 抽球 / K 切削 / L 挑高，空格发球","镜头在你身后，方向按自己看到的来；V 切换第一 / 第三人称","按住击球键蓄力，松开挥拍；方向键选落点","判分后或抛球前，E 回放（两边一起放），回放时 C 换轨迹风格","Esc 离开房间"]);return}if(this.role==="host"){this.ctx.hud.setTitle(`1 号场 · 联机（房间 ${Ye.code??""}）`,["你是 P1（蓝衣服），对手 P2 在另一台电脑上","WASD 移动（按住左 Shift 冲刺），J 抽球 / K 切削 / L 挑高，空格发球","按住击球键蓄力，松开挥拍；方向键选落点","判分后或抛球前，E 回放（两边一起放），回放时 C 换轨迹风格","V 切换第一 / 第三人称","Esc 结束联机，返回场馆"]);return}const t=this.phase==="setup"?this.opponent==="human"?null:this.opponent:((e=this.ai)==null?void 0:e.difficulty)??null;this.ctx.hud.setTitle(t?"1 号场 · 对打电脑":"1 号场 · 双人对打",["P1：WASD 移动（按住左 Shift 冲刺），J 抽球 / K 切削 / L 挑高，空格发球",...t?[`对手：电脑（${oh[t]}），开局界面可以换难度或改成双人`]:["P2：方向键移动（按住右 Shift 冲刺），, 抽球 / . 切削 / / 挑高，Enter 发球","P2 也可以用小键盘 1 2 3 和 0"],"按住击球键蓄力，松开挥拍；方向键选落点","镜头在 P1 身后，换边时跟着转过去；方向都按屏幕上看到的来",...t?["V 切换第一 / 第三人称（第一人称发球会抬头看球）"]:[],t?"判分后或抛球前，E 回放，回放时 C 换轨迹风格":"判分后或抛球前，E / 小键盘 Enter 回放，回放时 C 换轨迹风格","Esc 返回场馆"])}emitNet(t,...e){this.role==="host"&&this.netOut.push([t,...e])}toast(t,e){this.ctx.hud.toast(t,e),this.emitNet("toast",t,e)}prompt(t){this.promptText=t,this.ctx.hud.setPrompt(t)}sound(t,e,i,n){p0(this.ctx,t,e,i,this.court.surface.id,n),this.emitNet("sfx",t,e,i==null?void 0:i.x,i==null?void 0:i.y,i==null?void 0:i.z,n)}ballWorld(){return this.ball?this.court.toWorld(this.sndPos.copy(this.ball.state.pos)):void 0}emit(t,e){Re.emit(t,e),this.emitNet("bus",t,e)}hawkStrike(t){const e=this.ball;this.hawk.strike(e,t),this.emitNet("hk","strike",t,e.state.pos.x,e.state.pos.y,e.state.pos.z)}flushNet(){if(!Ye.peer){this.netOut.length=0;return}const t=this.phase==="setup"?null:this.snapshot();!t&&!this.netOut.length||(Ye.send({s:t,e:this.netOut}),this.netOut=[])}snapshot(){const t=n=>Math.round(n*1e3)/1e3,e=this.ball,i=this.mark;return{t:t(this.clock),ph:this.phase,sw:this.swapped,pr:this.promptText,a:this.ctx.player.netState(),b:this.p2.netState(),bl:e?[this.ballId,...[e.state.pos,e.state.vel,e.state.spin].flatMap(n=>[t(n.x),t(n.y),t(n.z)]),t(e.age),e.bounces,e.group.visible?1:0]:null,mk:i.visible?[t(i.position.x),t(i.position.z),i.material.color.getHex()]:null}}async createRoom(){this.netError="";try{const t=await Ye.create();this.role="host",this.room=t}catch(t){this.netError=t.message}this.phase==="setup"&&this.showSetup()}leaveRoom(){Ye.leave(),this.ctx.setPov(this.ctx.player),this.role="local",this.room=null,this.lastSnap=null,this.ctx.hud.closePanel(),this.showSetup()}roomHint(t){return!t.exposed||!t.urls.length?'<div class="hint">现在只有本机能连。要让另一台电脑连进来，在终端里用 <b>npm run lan</b> 重新启动游戏，再建一次房间。</div>':`<div class="hint">另一台电脑（连同一个 Wi-Fi）用浏览器打开：</div>${t.urls.map(i=>`<div class="url">${i}?room=${t.code}</div>`).join("")}<div class="hint">或者打开 ${t.urls[0]}，走到 1 号场按 E，输入房间码加入。主机选好场地和赛制就开打。</div>`}onPeer(t){if(t){this.ctx.sfx.ding(),this.ctx.hud.toast("对方加入了房间",1500),this.phase==="setup"&&this.role==="host"&&this.showSetup();return}if(this.role==="local")return;const e=this.role==="guest";this.ctx.setPov(this.ctx.player),this.role="local",this.room=null,this.lastSnap=null,this.ctx.hud.toast(e?"主机离开了，联机结束":"对方离开了，联机结束",2500),this.ctx.hud.closePanel(),this.disposeBall(),this.hawk.reset(),this.showSetup(),this.updateBroadcast(),this.broadcast()}async join(t){if(t=t.trim(),!/^\d{4}$/.test(t)){this.netError="房间码是 4 位数字",this.phase==="setup"&&this.showSetup();return}this.netError="";try{await Ye.join(t),this.role="guest",this.ai=null,this.ctx.setPov(this.p2),this.lastSnap=null,this.guestBall=-1,this.setHelp(),this.showWaiting(),this.updateBroadcast(),this.broadcast()}catch(e){this.netError=e.message,this.phase==="setup"&&this.showSetup()}}showWaiting(){this.phase="setup",this.disposeBall(),this.mark.visible=!1,this.ctx.hud.setPrompt(null);const t=this.ctx.hud.openPanel();t.classList.add("center"),t.innerHTML=`<h3>🎾 已加入房间 ${Ye.code}</h3><div class="hint">你是 P2（红衣服）。等主机选好场地和赛制就开打……</div>${this.assistRow()}<div class="row" style="margin-top:12px"><button data-net="leave">离开房间</button></div>`,this.bindAssist(t),t.querySelector('[data-net="leave"]').addEventListener("click",()=>this.leaveRoom())}updateGuest(t){const{input:e,hud:i}=this.ctx;if(e.pressed(0,"back")){this.ctx.setMode("freeRoam");return}for(const l of Ye.inbox.splice(0))this.applyHostMsg(l.data,l.at,t);if(this.role!=="guest")return;const n=this.lastSnap;if(!!n&&this.phase!=="setup"){const l=Math.min(.1,(performance.now()-n.at)/1e3),c=this.camFar,h=e.axis(0),u={t:Math.round((n.s.t+l)*1e3)/1e3,ax:c?-h.x:h.x,ay:c?-h.y:h.y,p:d0.filter(d=>e.pressed(0,d)),r:d0.filter(d=>e.released(0,d)),s:e.sprint(0)?1:0};Ye.send({i:u})}if(!n||this.phase==="setup")return;const o=Math.min(.1,(performance.now()-n.at)/1e3),a=n.s;if(this.ctx.player.applyNetState(a.a,o),this.p2.applyNetState(a.b,o),this.p2.update(t),i.setStamina([{label:"P1 体力",value:this.ctx.player.stamina.value},{label:"P2（你）体力",value:this.p2.stamina.value}]),this.ball&&a.bl){this.setBallFromNet(a.bl);for(let l=0;l<o-Mi/2;l+=Mi)zr(this.ball.state,Mi,this.court.surface,this.events);this.events.length=0,this.ball.render(t)}this.phase==="replay"&&this.hawk.update(t)}applyHostMsg(t,e,i){const n=t.s;if(n){this.lastSnap={at:e,s:n};const o=n.ph==="ready"&&this.phase!=="ready";this.phase=n.ph,n.sw!==this.swapped&&(this.swapped=n.sw,this.strikers.forEach(a=>a.side=this.side(a.index)),this.updateBroadcast(!0)),o&&this.faceNet(),n.pr!==this.promptText&&this.prompt(n.pr),n.bl?((!this.ball||this.guestBall!==n.bl[0])&&(this.disposeBall(),this.ball=new hu(this.court.group,new S,new S,new S),this.guestBall=n.bl[0]),this.setBallFromNet(n.bl)):this.disposeBall(),n.mk&&(this.mark.position.set(n.mk[0],.05,n.mk[1]),this.mark.material.color.setHex(n.mk[2])),this.mark.visible=!!n.mk}const s=[];for(const o of t.e)this.applyEvent(o,s);this.ball&&n&&n.ph!=="replay"&&this.hawk.record(this.ball,s,i)}setBallFromNet(t){const e=this.ball;e.state.pos.set(t[1],t[2],t[3]),e.state.vel.set(t[4],t[5],t[6]),e.state.spin.set(t[7],t[8],t[9]),e.age=t[10],e.bounces=t[11],e.group.visible=t[12]===1}applyEvent(t,e){const[i,...n]=t,{hud:s}=this.ctx;switch(i){case"toast":s.toast(n[0],n[1]);break;case"sfx":{const o=typeof n[2]=="number"?{x:n[2],y:n[3],z:n[4]}:void 0;p0(this.ctx,n[0],n[1]??void 0,o,this.court.surface.id,n[5]??void 0);break}case"fx":{const[o,a,l,c,h,u]=n;this.court.bounce(o,a,this.tmp.set(l,c,h)),e.push({type:"bounce",x:o,z:a,speed:u});break}case"hk":n[0]==="toss"?this.hawk.toss(this.tmp.set(n[1],n[2],n[3])):n[0]==="strike"&&this.ball?(this.tmp2.copy(this.ball.state.pos),this.ball.state.pos.set(n[2],n[3],n[4]),this.hawk.strike(this.ball,n[1]),this.ball.state.pos.copy(this.tmp2)):n[0]==="reset"?this.hawk.reset():n[0]==="hide"?this.hawk.hideLive():n[0]==="exit"&&this.hawk.exit();break;case"replay":this.disposeBall(),this.hawk.importReplay(n[0]),this.replayView(!0),this.hawk.play();break;case"replayStop":this.hawk.stop(),this.broadcast(),this.replayView(!1);break;case"score":s.setStats(n[0]),this.showScoreboard(n[1]);break;case"bus":{const o={...n[1]};for(const a of["player","winner","server"])typeof o[a]=="number"&&(o[a]=1-o[a]);Re.emit(n[0],o);break}case"start":this.surface=n[0],this.court.setSurface(this.surface),s.closePanel(),this.setHelp(),this.updateBroadcast(),this.broadcast();break;case"setup":this.showSetup();break}}view(){return{phase:this.phase,ball:this.ball,me:this.p2,opp:this.ctx.player,side:this.side(1),serving:this.score.server===1,box:this.score.serveBox(),incoming:!!this.ball&&this.lastHitter===0&&(this.phase==="serve"||this.phase==="rally")}}renderScore(){const t=this.score,[e,i]=t.pointStrings(),n=[["本局",t.pointLabel()],["局数",`${t.games[0]} - ${t.games[1]}`],["已打完的盘",t.sets.length?t.sets.map(o=>`${o[0]}-${o[1]}`).join("  "):"—"],["发球方",this.name(t.server)],["对手",this.ai?`电脑 · ${oh[this.ai.difficulty]}`:this.role==="host"?`联机 · 房间 ${Ye.code}`:"P2（真人）"],["场地",this.court.surface.name]];this.ctx.hud.setStats(n);const s=(o,a)=>`${t.server===o?"●":"○"} ${this.name(o).padEnd(2," ")}   ${t.setsWon[o]}   ${t.games[o]}   ${a}`;this.showScoreboard([s(0,e),s(1,i)]),this.emitNet("score",n,[s(0,e),s(1,i)])}showScoreboard(t){var i;const e=this.ctx.venue.scoreboard.material;(i=e.map)==null||i.dispose(),e.map=kl(t,{bg:"#14202a",fg:"#ffd84a"}),e.needsUpdate=!0}}const v0=8;class sT{constructor(t){v(this,"id","workshop");v(this,"el",null);this.ctx=t}enter(){const{hud:t}=this.ctx;this.ctx.player.velocity.set(0,0,0),t.setTitle("球拍工坊",["点选球拍立即换上","上传图片做拍面涂装，或上传 .glb 3D 模型","Esc 离开"]),this.el=t.openPanel(),this.el.classList.add("center"),this.render()}exit(){this.ctx.hud.closePanel(),this.el=null}update(){this.ctx.input.pressed(0,"back")&&this.ctx.setMode("freeRoam")}render(){const t=this.el;if(!t)return;const e=this.ctx.player.racketSpec;t.innerHTML=`
      <h3>🎾 选择球拍</h3>
      <div class="grid">
        ${this.ctx.rackets().map(i=>`<button class="tile ${i.id===e.id?"selected":""}" data-id="${i.id}">
              <div class="name">${oe(i.name)}${i.custom?" ✦":""}</div>
              ${rT(Om(i))}
              <div class="hint" style="margin-top:6px">${i.headSize} in² · ${i.weight} g · ${i.tension} 磅</div>
            </button>`).join("")}
      </div>
      <label>上传涂装图片（PNG / JPG），基于当前球拍生成自定义款</label>
      <input type="file" accept="image/png,image/jpeg,image/webp" data-upload="image" />
      <label>上传 3D 球拍模型（.glb）</label>
      <input type="file" accept=".glb,model/gltf-binary" data-upload="glb" />
      <div class="hint">参数自定义（拍面大小、重量、平衡点、磅数）和起名会在 M3 加入。</div>
      <div class="row"><button data-act="leave">完成（Esc）</button></div>`,t.querySelectorAll("[data-id]").forEach(i=>i.addEventListener("click",()=>{const n=this.ctx.rackets().find(s=>s.id===i.dataset.id);n&&(this.ctx.selectRacket(n),this.render())})),t.querySelectorAll("[data-upload]").forEach(i=>i.addEventListener("change",()=>this.upload(i))),t.querySelector('[data-act="leave"]').addEventListener("click",()=>this.ctx.setMode("freeRoam"))}async upload(t){var c;const e=(c=t.files)==null?void 0:c[0];if(!e)return;const{hud:i}=this.ctx;if(e.size>v0*1024*1024){i.toast(`文件太大（上限 ${v0}MB）`,1600);return}const n=await mw(e),s=this.ctx.player.racketSpec,o=t.dataset.upload,a={...s,id:`custom-${Date.now()}`,name:`${s.name.replace(/ · 自定义.*/,"")} · 自定义`,custom:!0,imageDataUrl:o==="image"?n:s.imageDataUrl,glbDataUrl:o==="glb"?n:s.glbDataUrl},l=this.ctx.addCustomRacket(a);this.ctx.selectRacket(a),i.toast(l?"自定义球拍已保存":"存档空间不足，本次可用但不会保存",1800),this.render()}}function rT(r){return Object.keys(up).map(t=>`<div class="bar">${up[t]}<i style="--v:${Math.round(r[t]*100)}%"></i></div>`).join("")}const lh={first:72,firstShot:80,third:55},oT={first:.05,third:.1},x0=.0022;class aT{constructor(t,e,i){v(this,"mode","follow");v(this,"view","third");v(this,"yaw",0);v(this,"pitch",.42);v(this,"distance",8);v(this,"fpYaw",0);v(this,"fpPitch",-.08);v(this,"indoor",!1);v(this,"watch",null);v(this,"watchUp",!1);v(this,"watchYaw",0);v(this,"watchPitch",0);v(this,"shotPos",new S);v(this,"shotLook",new S);v(this,"look",new S);v(this,"desired",new S);v(this,"dragging",!1);this.camera=t,this.dom=e,this.src=i,t.rotation.order="YXZ",e.addEventListener("pointerdown",n=>{(n.button===0||n.button===2)&&(this.dragging=!0)}),e.addEventListener("click",()=>{var n,s,o;this.view==="first"&&document.pointerLockElement!==e&&((o=(s=(n=e.requestPointerLock)==null?void 0:n.call(e))==null?void 0:s.catch)==null||o.call(s,()=>{}))}),window.addEventListener("pointerup",()=>this.dragging=!1),window.addEventListener("pointermove",n=>{const s=document.pointerLockElement===e;if(this.view==="first"){if(!s&&!this.dragging)return;this.fpYaw-=n.movementX*x0,this.fpPitch=Q.clamp(this.fpPitch-n.movementY*x0,-1.35,1.25);return}!this.dragging||this.mode!=="follow"||(this.yaw-=n.movementX*.005,this.pitch=Q.clamp(this.pitch+n.movementY*.004,.08,1.25))}),e.addEventListener("wheel",n=>{this.mode!=="follow"||this.view==="first"||(n.preventDefault(),this.distance=Q.clamp(this.distance+n.deltaY*.01,3.5,22))},{passive:!1}),e.addEventListener("contextmenu",n=>n.preventDefault())}setView(t){t!==this.view&&(t==="first"?(this.fpYaw=this.mode==="shot"?this.yawToward(this.shotLook):this.src.facing(),this.fpPitch=this.mode==="shot"?this.pitchToward(this.shotLook):-.08):(this.yaw=this.fpYaw,document.pointerLockElement===this.dom&&document.exitPointerLock()),this.view=t,this.watchYaw=this.watchPitch=0,this.camera.near=oT[t],this.camera.updateProjectionMatrix())}lookAhead(t,e){this.fpYaw=t,this.fpPitch=e,this.watchYaw=this.watchPitch=0}setShot(t,e){this.mode="shot",this.shotPos.copy(t),this.shotLook.copy(e)}follow(){this.mode="follow"}get heading(){return this.view==="first"?this.fpYaw:this.yaw}toWorldDir(t){const e=Math.sin(this.heading),i=Math.cos(this.heading);return{x:t.x*i-t.y*e,z:-t.x*e-t.y*i}}snap(t){this.view==="first"&&this.mode==="shot"&&(this.fpYaw=this.yawToward(this.shotLook),this.fpPitch=this.pitchToward(this.shotLook)),this.watchYaw=this.watchPitch=0,this.update(1,t,!0)}update(t,e,i=!1){var o,a;const n=this.view==="third"?lh.third:this.mode==="shot"?lh.firstShot:lh.first;if(Math.abs(this.camera.fov-n)>.05&&(this.camera.fov=i?n:Q.lerp(this.camera.fov,n,1-Math.exp(-t*10)),this.camera.updateProjectionMatrix()),this.view==="first"){const l=i?1:1-Math.exp(-t*40);this.camera.position.lerp(this.src.eye(),l);let c=0,h=0;if(this.watch){const f=Q.euclideanModulo(this.yawToward(this.watch)-this.fpYaw+Math.PI,Math.PI*2)-Math.PI;c=Q.clamp(f*.8,-1.2,1.2);const m=this.watchUp;h=Q.clamp((this.rawPitchToward(this.watch)-this.fpPitch)*(m?.9:.7),-.9,m?1.1:.5)}const u=i?1:1-Math.exp(-t*7);this.watchYaw+=(c-this.watchYaw)*u,this.watchPitch+=(h-this.watchPitch)*u;const d=((a=(o=this.src).sway)==null?void 0:a.call(o))??{yaw:0,roll:0};this.camera.rotation.set(this.fpPitch+this.watchPitch,this.fpYaw+this.watchYaw+d.yaw,d.roll,"YXZ");return}if(this.mode==="follow"){const l=this.indoor?Math.max(this.pitch,1.05):this.pitch,c=Math.cos(l);this.desired.set(e.x+Math.sin(this.yaw)*c*this.distance,e.y+1.2+Math.sin(l)*this.distance,e.z+Math.cos(this.yaw)*c*this.distance),this.look.set(e.x,e.y+1.3,e.z)}else this.desired.copy(this.shotPos),this.look.copy(this.shotLook);const s=i?1:1-Math.exp(-t*6);this.camera.position.lerp(this.desired,s),this.camera.lookAt(this.look)}yawToward(t){const e=this.src.eye();return Math.atan2(-(t.x-e.x),-(t.z-e.z))}pitchToward(t){return Q.clamp(this.rawPitchToward(t),-.45,.2)}rawPitchToward(t){const e=this.src.eye(),i=Math.max(.3,Math.hypot(t.x-e.x,t.z-e.z));return Math.atan2(t.y-e.y,i)}}const Tu=30,lT=3.2,cT=8;class hT{constructor(){v(this,"clips",Be("highlights",[]));v(this,"version",0);v(this,"ball",null);v(this,"pts",[]);v(this,"t",0);v(this,"acc",0);v(this,"label","");v(this,"detail","");v(this,"surface")}begin(t,e,i){this.close(),this.surface=i,this.ball=t,this.pts=[],this.t=0,this.acc=0,this.label="",this.detail=e,this.sample()}flag(t,e){this.ball&&(this.label.split(" · ").includes(t)||(this.label=this.label?`${this.label} · ${t}`:t),e&&(this.detail=e))}update(t){this.ball&&(this.t+=t,this.acc+=t,this.acc>=1/Tu&&(this.acc-=1/Tu,this.sample()),(!this.ball.alive||this.ball.bounces>=2||this.t>lT)&&this.close())}close(){this.ball&&this.label&&this.pts.length>=9&&(this.ball.alive&&this.sample(),this.clips.unshift({label:this.label,detail:this.detail,at:Date.now(),pts:this.pts,surface:this.surface}),this.clips.length=Math.min(this.clips.length,cT),We("highlights",this.clips),this.version++),this.ball=null}sample(){const t=this.ball.state.pos;this.pts.push(+t.x.toFixed(3),+t.y.toFixed(3),+t.z.toFixed(3))}}const Yi=1024,Ki=563,ch=.5,uT=1.8,dr='"PingFang SC", "Microsoft YaHei", sans-serif',y0=980;class dT{constructor(t,e){v(this,"index",0);v(this,"canvas",document.createElement("canvas"));v(this,"g");v(this,"tex");v(this,"t",0);v(this,"acc",1);v(this,"seen",-1);v(this,"eye",new S);v(this,"fwd",new S);v(this,"right",new S);v(this,"up",new S);v(this,"tmp",new S);var n;this.hl=e,this.canvas.width=Yi,this.canvas.height=Ki,this.g=this.canvas.getContext("2d"),this.tex=new Vi(this.canvas),this.tex.colorSpace=Me,this.tex.anisotropy=4;const i=t.material;(n=i.map)==null||n.dispose(),i.dispose(),t.material=new Ne({map:this.tex,toneMapped:!1}),this.draw()}get count(){return this.hl.clips.length}next(t){const e=this.count;e&&(this.index=(this.index+t+e)%e,this.t=0,this.acc=1)}update(t){this.hl.version!==this.seen&&(this.seen=this.hl.version,this.index=0,this.t=0),this.t+=t;const e=this.hl.clips[this.index];e&&this.t>this.duration(e)/ch+uT&&this.next(1),this.acc+=t,!(this.acc<1/30)&&(this.acc=0,this.draw())}duration(t){return(t.pts.length/3-1)/Tu}aim(t){this.eye.set(0,8.5,t*22);const e=this.tmp.set(0,0,-t*3.5);this.fwd.subVectors(e,this.eye).normalize(),this.right.set(0,1,0).cross(this.fwd).multiplyScalar(-1).normalize(),this.up.crossVectors(this.right,this.fwd)}proj(t,e,i){const n=this.tmp.set(t,e,i).sub(this.eye),s=n.dot(this.fwd),o=y0/s;return[Yi/2+n.dot(this.right)*o,Ki*.47-n.dot(this.up)*o,s]}poly(t,e=!1){const i=this.g;i.beginPath(),t.forEach((n,s)=>{const[o,a]=this.proj(n[0],n[1],n[2]);s?i.lineTo(o,a):i.moveTo(o,a)}),e&&i.closePath()}draw(){const t=this.hl.clips[this.index],e=t&&t.pts[2]<0?-1:1;this.aim(e),this.drawCourt(zi[(t==null?void 0:t.surface)??"hard"]??zi.hard),t?this.drawClip(t):this.drawEmpty(),this.tex.needsUpdate=!0}drawCourt(t){const e=this.g,i=e.createLinearGradient(0,0,0,Ki);i.addColorStop(0,"#0b131c"),i.addColorStop(1,"#132231"),e.fillStyle=i,e.fillRect(0,0,Yi,Ki);const n=dt.halfLength,s=dt.halfDoubles,o=dt.halfSingles,a=u=>dn(new pt(u).multiplyScalar(.8).getHex());e.fillStyle=a(t.runoffColor),this.poly([[-s-3.6,0,-n-5.5],[s+3.6,0,-n-5.5],[s+3.6,0,n+5.5],[-s-3.6,0,n+5.5]],!0),e.fill(),e.fillStyle=a(t.courtColor),this.poly([[-s,0,-n],[s,0,-n],[s,0,n],[-s,0,n]],!0),e.fill(),e.strokeStyle="rgba(255,255,255,0.92)",e.lineWidth=2;const l=(u,d)=>{this.poly([u,d]),e.stroke()};for(const u of[-n,n])l([-s,0,u],[s,0,u]);for(const u of[-s,s,-o,o])l([u,0,-n],[u,0,n]);for(const u of[-6.4,dt.serviceLine])l([-o,0,u],[o,0,u]);l([0,0,-6.4],[0,0,dt.serviceLine]);for(const u of[-n,n])l([0,0,u],[0,0,u-Math.sign(u)*.3]);const c=s+dt.netPostOutside,h=[];for(let u=0;u<=16;u++){const d=-c+u/16*c*2;h.push([d,gl(d),0])}e.fillStyle="rgba(10,14,18,0.55)",this.poly([...h,[c,0,0],[-c,0,0]],!0),e.fill(),e.strokeStyle="#f4f4f0",e.lineWidth=3,this.poly(h),e.stroke()}drawClip(t){const e=this.g,i=t.pts.length/3,s=Math.min(1,this.t*ch/this.duration(t))*(i-1),o=Math.floor(s),a=y=>[t.pts[y*3],t.pts[y*3+1],t.pts[y*3+2]],l=(()=>{const y=a(o),M=a(Math.min(i-1,o+1)),_=s-o;return[y[0]+(M[0]-y[0])*_,y[1]+(M[1]-y[1])*_,y[2]+(M[2]-y[2])*_]})();for(let y=1;y<Math.min(i-1,o+1);y++){const M=t.pts[y*3+1];if(M<.12&&M<=t.pts[y*3-2]&&M<=t.pts[y*3+4]){const[_,,R]=a(y);e.strokeStyle="#ff5a4f",e.lineWidth=3;const A=[];for(let C=0;C<=20;C++)A.push([_+Math.cos(C/20*Math.PI*2)*.28,0,R+Math.sin(C/20*Math.PI*2)*.28]);this.poly(A),e.stroke()}}const c=[];for(let y=0;y<=o;y++)c.push(a(y));c.push(l),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=3,this.poly(c.map(y=>[y[0],0,y[2]])),e.stroke(),e.save(),e.shadowColor="#d8f04a",e.shadowBlur=14,e.strokeStyle="#d8f04a",e.lineWidth=4,e.lineJoin="round",this.poly(c),e.stroke(),e.restore();const[h,u,d]=this.proj(...l),[f,m]=this.proj(l[0],0,l[2]),x=Math.max(4,y0*.09/d);e.fillStyle="rgba(0,0,0,0.4)",e.beginPath(),e.ellipse(f,m,x,x*.4,0,0,Math.PI*2),e.fill(),e.fillStyle="#e4f75a",e.beginPath(),e.arc(h,u,x,0,Math.PI*2),e.fill(),e.fillStyle="rgba(8,12,16,0.72)",e.fillRect(0,0,Yi,78),e.fillStyle="#e8413c",e.beginPath(),e.roundRect(24,20,128,38,8),e.fill(),e.fillStyle="#fff",e.font=`700 22px ${dr}`,e.textAlign="center",e.textBaseline="middle",e.fillText("精彩回放",88,40),e.textAlign="left",e.font=`700 34px ${dr}`,e.fillText(t.label,172,40),e.textAlign="right",e.font=`600 22px ${dr}`,e.fillStyle="rgba(255,255,255,0.75)",e.fillText(`${this.index+1} / ${this.count}`,Yi-26,40),e.fillStyle="rgba(8,12,16,0.72)",e.fillRect(0,Ki-56,Yi,56),e.textAlign="left",e.fillStyle="#d8f04a",e.font=`600 24px ${dr}`,e.fillText(t.detail,26,Ki-28),e.textAlign="right",e.fillStyle="rgba(255,255,255,0.7)";const g=new Date(t.at),p=y=>String(y).padStart(2,"0");e.fillText(`慢放 ${ch}×   ${p(g.getMonth()+1)}-${p(g.getDate())} ${p(g.getHours())}:${p(g.getMinutes())}`,Yi-26,Ki-28)}drawEmpty(){const t=this.g;t.fillStyle="rgba(8,12,16,0.7)",t.fillRect(0,Ki/2-92,Yi,184),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#faf6df",t.font=`700 44px ${dr}`,t.fillText("精彩回放",Yi/2,Ki/2-40),t.font=`500 24px ${dr}`,t.fillStyle="rgba(255,255,255,0.75)",t.fillText("打出 ACE、重炮、压线、擦网或连续回球，会自动录到这里",Yi/2,Ki/2+24),t.fillText("去 2 号场发球机或 1 号场对打试试",Yi/2,Ki/2+60)}}const fT=new _e({color:2830132,roughness:.9,metalness:0});class pT{constructor(t){v(this,"screen");v(this,"shown",new Set);v(this,"pop",new Map);v(this,"local",new S);this.ctx=t;const e=t.venue.cafe;this.screen=new dT(e.replayScreen,t.highlights);for(const i of e.trophies)i.traverse(n=>{n instanceof Mt&&(n.userData.metal=n.material)});this.syncTrophies(!0),Re.on("progress:changed",()=>this.syncTrophies(!1))}get inCafe(){return bl(this.ctx.player.position,this.ctx.venue.cafe.footprint)}update(t){const e=this.ctx.venue.cafe;if(!this.inCafe)return;this.screen.update(t);for(const[c,h]of this.pop){const u=h-t,d=e.trophies[c],f=1-Math.max(0,u)/1.2;d.scale.setScalar(1+.45*Math.sin(f*Math.PI)),d.rotation.y=f*Math.PI*2,u<=0?(d.scale.setScalar(1),d.rotation.y=0,this.pop.delete(c)):this.pop.set(c,u)}const i=e.barista;e.group.worldToLocal(this.local.copy(this.ctx.player.position));const n=this.local.x-i.root.position.x,s=this.local.z-i.root.position.z,a=Math.hypot(n,s)<4.5?Math.atan2(-n,-s):-Math.PI/2,l=Q.euclideanModulo(a-i.root.rotation.y+Math.PI,Math.PI*2)-Math.PI;i.root.rotation.y+=l*Math.min(1,t*4)}celebrate(t){this.pop.set(t,1.2)}syncTrophies(t){var n;const e=this.ctx.venue.cafe,i=this.ctx.progress.unlocked;for(const s of _l){const o=!!i[s.id],a=`${s.id}:${o}`;if(this.shown.has(a))continue;this.shown.delete(`${s.id}:${!o}`),this.shown.add(a),e.trophies[s.cup].traverse(h=>{h instanceof Mt&&(h.material=o?h.userData.metal:fT)});const c=e.plaques[s.cup].material;(n=c.map)==null||n.dispose(),c.map=kl([o?s.name:`🔒 ${s.name}`],{width:512,height:112,bg:o?"#3a2a12":"#1c1f23",fg:o?"#f2d27a":"#7d858c",font:54}),c.needsUpdate=!0,o&&!t&&this.celebrate(s.cup)}}}const mT={stamina:"体力恢复",focus:"专注",speed:"疾跑",charge:"快速蓄力"};class gT{constructor(){v(this,"active",new Map)}add(t,e,i=1){this.active.set(t,{strength:i,remaining:e,duration:e}),Re.emit("buff:changed",{})}get(t){var e;return((e=this.active.get(t))==null?void 0:e.strength)??0}update(t){let e=!1;for(const[i,n]of this.active)n.remaining-=t,n.remaining<=0&&(this.active.delete(i),e=!0);e&&Re.emit("buff:changed",{})}list(){return[...this.active].map(([t,e])=>({id:t,label:mT[t],remaining:e.remaining,strength:e.strength}))}}class Go extends Mt{constructor(){const t=Go.SkyShader,e=new Ze({name:t.name,uniforms:Qi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:li,depthWrite:!1});super(new Ci(1,1,1),e),this.isSky=!0}}Go.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new S},up:{value:new S(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Br{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vT=new Cl(-1,1,1,-1,0,1);class xT extends Ce{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const yT=new xT;class rd{constructor(t){this._mesh=new Mt(yT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,vT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class _T extends Br{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qi.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new rd(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class _0 extends Br{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class MT extends Br{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ST{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _T(hl),this.copyPass.material.blending=ei,this.clock=new Em}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_0!==void 0&&(o instanceof _0?i=!0:o instanceof MT&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ka={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new nt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Dt},cameraProjectionMatrixInverse:{value:new Dt},cameraWorldMatrix:{value:new Dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new S(-1,-1,-1)},sceneBoxMax:{value:new S(1,1,1)}},vertexShader:`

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
		}`},Za={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},hh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function bT(r=5){const t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=wT(t),i=e.length,n=new Uint8Array(i*4);for(let o=0;o<i;++o){const a=e[o],l=2*Math.PI*a/i,c=new S(Math.cos(l),Math.sin(l),0).normalize();n[o*4]=(c.x*.5+.5)*255,n[o*4+1]=(c.y*.5+.5)*255,n[o*4+2]=127,n[o*4+3]=255}const s=new Wo(n,t,t);return s.wrapS=mi,s.wrapT=mi,s.needsUpdate=!0,s}function wT(r){const t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=t*t,i=Array(e).fill(0);let n=Math.floor(t/2),s=t-1;for(let o=1;o<=e;){if(n===-1&&s===t?(s=t-2,n=0):(s===t&&(s=0),n<0&&(n=t-1)),i[n*t+s]!==0){s-=2,n++;continue}else i[n*t+s]=o++;s++,n--}return i}const Ja={defines:{SAMPLES:16,SAMPLE_VECTORS:fg(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new nt},cameraProjectionMatrixInverse:{value:new Dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function fg(r,t,e){const i=ET(r,t,e);let n="vec3[SAMPLES](";for(let s=0;s<r;s++){const o=i[s];n+=`vec3(${o.x}, ${o.y}, ${o.z})${s<r-1?",":")"}`}return n}function ET(r,t,e){const i=[];for(let n=0;n<r;n++){const s=2*Math.PI*t*n/r,o=Math.pow(n/(r-1),e);i.push(new S(Math.cos(s),Math.sin(s),o))}return i}class TT{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,s){return t[0]*e+t[1]*i+t[2]*n+t[3]*s}noise(t,e){let i,n,s;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=t-d,x=e-f;let g,p;m>x?(g=1,p=0):(g=0,p=1);const y=m-g+h,M=x-p+h,_=m-1+2*h,R=x-1+2*h,A=l&255,C=c&255,I=this.perm[A+this.perm[C]]%12,E=this.perm[A+g+this.perm[C+p]]%12,w=this.perm[A+1+this.perm[C+1]]%12;let L=.5-m*m-x*x;L<0?i=0:(L*=L,i=L*L*this.dot(this.grad3[I],m,x));let O=.5-y*y-M*M;O<0?n=0:(O*=O,n=O*O*this.dot(this.grad3[E],y,M));let F=.5-_*_-R*R;return F<0?s=0:(F*=F,s=F*F*this.dot(this.grad3[w],_,R)),70*(i+n+s)}noise3d(t,e,i){let n,s,o,a;const c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,m=(h+u+d)*f,x=h-m,g=u-m,p=d-m,y=t-x,M=e-g,_=i-p;let R,A,C,I,E,w;y>=M?M>=_?(R=1,A=0,C=0,I=1,E=1,w=0):y>=_?(R=1,A=0,C=0,I=1,E=0,w=1):(R=0,A=0,C=1,I=1,E=0,w=1):M<_?(R=0,A=0,C=1,I=0,E=1,w=1):y<_?(R=0,A=1,C=0,I=0,E=1,w=1):(R=0,A=1,C=0,I=1,E=1,w=0);const L=y-R+f,O=M-A+f,F=_-C+f,W=y-I+2*f,K=M-E+2*f,$=_-w+2*f,et=y-1+3*f,G=M-1+3*f,st=_-1+3*f,ft=h&255,bt=u&255,Bt=d&255,ae=this.perm[ft+this.perm[bt+this.perm[Bt]]]%12,q=this.perm[ft+R+this.perm[bt+A+this.perm[Bt+C]]]%12,rt=this.perm[ft+I+this.perm[bt+E+this.perm[Bt+w]]]%12,St=this.perm[ft+1+this.perm[bt+1+this.perm[Bt+1]]]%12;let lt=.6-y*y-M*M-_*_;lt<0?n=0:(lt*=lt,n=lt*lt*this.dot3(this.grad3[ae],y,M,_));let Rt=.6-L*L-O*O-F*F;Rt<0?s=0:(Rt*=Rt,s=Rt*Rt*this.dot3(this.grad3[q],L,O,F));let Nt=.6-W*W-K*K-$*$;Nt<0?o=0:(Nt*=Nt,o=Nt*Nt*this.dot3(this.grad3[rt],W,K,$));let Ft=.6-et*et-G*G-st*st;return Ft<0?a=0:(Ft*=Ft,a=Ft*Ft*this.dot3(this.grad3[St],et,G,st)),32*(n+s+o+a)}noise4d(t,e,i,n){const s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,m;const x=(t+e+i+n)*l,g=Math.floor(t+x),p=Math.floor(e+x),y=Math.floor(i+x),M=Math.floor(n+x),_=(g+p+y+M)*c,R=g-_,A=p-_,C=y-_,I=M-_,E=t-R,w=e-A,L=i-C,O=n-I,F=E>w?32:0,W=E>L?16:0,K=w>L?8:0,$=E>O?4:0,et=w>O?2:0,G=L>O?1:0,st=F+W+K+$+et+G,ft=o[st][0]>=3?1:0,bt=o[st][1]>=3?1:0,Bt=o[st][2]>=3?1:0,ae=o[st][3]>=3?1:0,q=o[st][0]>=2?1:0,rt=o[st][1]>=2?1:0,St=o[st][2]>=2?1:0,lt=o[st][3]>=2?1:0,Rt=o[st][0]>=1?1:0,Nt=o[st][1]>=1?1:0,Ft=o[st][2]>=1?1:0,Se=o[st][3]>=1?1:0,Qt=E-ft+c,Ee=w-bt+c,N=L-Bt+c,ni=O-ae+c,Zt=E-q+2*c,Jt=w-rt+2*c,Lt=L-St+2*c,fe=O-lt+2*c,Pt=E-Rt+3*c,P=w-Nt+3*c,b=L-Ft+3*c,z=O-Se+3*c,Y=E-1+4*c,tt=w-1+4*c,j=L-1+4*c,wt=O-1+4*c,ut=g&255,mt=p&255,Yt=y&255,it=M&255,yt=a[ut+a[mt+a[Yt+a[it]]]]%32,Ut=a[ut+ft+a[mt+bt+a[Yt+Bt+a[it+ae]]]]%32,kt=a[ut+q+a[mt+rt+a[Yt+St+a[it+lt]]]]%32,_t=a[ut+Rt+a[mt+Nt+a[Yt+Ft+a[it+Se]]]]%32,ie=a[ut+1+a[mt+1+a[Yt+1+a[it+1]]]]%32;let zt=.6-E*E-w*w-L*L-O*O;zt<0?h=0:(zt*=zt,h=zt*zt*this.dot4(s[yt],E,w,L,O));let le=.6-Qt*Qt-Ee*Ee-N*N-ni*ni;le<0?u=0:(le*=le,u=le*le*this.dot4(s[Ut],Qt,Ee,N,ni));let D=.6-Zt*Zt-Jt*Jt-Lt*Lt-fe*fe;D<0?d=0:(D*=D,d=D*D*this.dot4(s[kt],Zt,Jt,Lt,fe));let ht=.6-Pt*Pt-P*P-b*b-z*z;ht<0?f=0:(ht*=ht,f=ht*ht*this.dot4(s[_t],Pt,P,b,z));let X=.6-Y*Y-tt*tt-j*j-wt*wt;return X<0?m=0:(X*=X,m=X*X*this.dot4(s[ie],Y,tt,j,wt)),27*(h+u+d+f+m)}}class un extends Br{constructor(t,e,i,n,s,o,a){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=bT(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new sn(this.width,this.height,{type:Bn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ze({defines:Object.assign({},Ka.defines),uniforms:Qi.clone(Ka.uniforms),vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader,blending:ei,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new uS,this.normalMaterial.blending=ei,this.pdMaterial=new Ze({defines:Object.assign({},Ja.defines),uniforms:Qi.clone(Ja.uniforms),vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ze({defines:Object.assign({},Za.defines),uniforms:Qi.clone(Za.uniforms),vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,blending:ei}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ze({uniforms:Qi.clone(hl.uniforms),vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ph,blendDst:go,blendEquation:Zi,blendSrcAlpha:fh,blendDstAlpha:go,blendEquationAlpha:Zi}),this.blendMaterial=new Ze({uniforms:Qi.clone(hh.uniforms),vertexShader:hh.vertexShader,fragmentShader:hh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:E0,blendSrc:ph,blendDst:go,blendEquation:Zi,blendSrcAlpha:fh,blendDstAlpha:go,blendEquationAlpha:Zi}),this.fsQuad=new rd(null),this.originalClearColor=new pt,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Pl,this.depthTexture.format=Os,this.depthTexture.type=ks,this.normalRenderTarget=new sn(this.width,this.height,{minFilter:ze,magFilter:ze,type:Bn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=fg(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case un.OUTPUT.Off:break;case un.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ei,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case un.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ei,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case un.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ei,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case un.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case un.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ei,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case un.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=ei,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,s){t.getClearColor(this.originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,n,s){t.getClearColor(this.originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,s=e.clearAlpha||s,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){const n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){const e=new TT,i=t*t*4,n=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const l=o,c=a;n[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,n[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const s=new Wo(n,t,t,Ti,mn);return s.wrapS=mi,s.wrapT=mi,s.needsUpdate=!0,s}}un.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const AT={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class RT extends Br{constructor(){super();const t=AT;this.uniforms=Qi.clone(t.uniforms),this.material=new hS({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new rd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===T0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===A0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===R0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===C0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===P0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class CT extends Br{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const PT=33,LT=150,IT=12375014,M0=.78;class DT extends un{setSize(t,e){super.setSize(Math.max(1,Math.round(t/2)),Math.max(1,Math.round(e/2)))}}class NT{constructor(t,e,i){v(this,"sun");v(this,"sunDir",new S);v(this,"sky");v(this,"composer");v(this,"gtao");v(this,"pixelRatio");v(this,"pixelOverride",null);v(this,"frameTimes",[]);v(this,"warmup",4);this.renderer=t,this.camera=i,t.toneMapping=Cu,t.toneMappingExposure=M0,t.shadowMap.enabled=!0,t.shadowMap.type=w0,this.pixelRatio=Math.min(window.devicePixelRatio,1.75),t.setPixelRatio(this.pixelRatio);const n=Q.degToRad(90-PT),s=Q.degToRad(LT);this.sunDir.set(Math.sin(n)*Math.cos(s),Math.cos(n),Math.sin(n)*Math.sin(s)),this.sky=new Go,this.sky.scale.setScalar(5e3),this.sky.frustumCulled=!1;const o=this.sky.material.uniforms;o.turbidity.value=3.2,o.rayleigh.value=1.3,o.mieCoefficient.value=.004,o.mieDirectionalG.value=.82,o.sunPosition.value.copy(this.sunDir),e.add(this.sky),e.fog=new Bu(IT,.0042);const a=new rm,l=new Go;l.scale.setScalar(1e3),l.material.uniforms.sunPosition.value.copy(this.sunDir);for(const m of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])l.material.uniforms[m].value=o[m].value;a.add(l);const c=new Mt(new Bs(400,32,16,0,Math.PI*2,Math.PI/2+.02,Math.PI/2),new Ne({color:new pt(6447962),side:li}));a.add(c);const h=new Jh(t);e.environment=h.fromScene(a,0,.1,2e3).texture,e.environmentIntensity=.75,h.dispose(),e.add(new TS(14674687,6973276,.3)),this.sun=new wm(16773340,3.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096);const u=this.sun.shadow.camera;u.left=u.bottom=-36,u.right=u.top=36,u.near=1,u.far=200,this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.025,e.add(this.sun,this.sun.target);const d=t.getDrawingBufferSize(new nt),f=new sn(d.x,d.y,{type:Bn,samples:4,depthTexture:new Pl(d.x,d.y)});this.composer=new ST(t,f),this.composer.addPass(new CT(e,i)),this.gtao=new DT(e,i,d.x,d.y),this.gtao.setGBuffer(this.composer.renderTarget2.depthTexture??void 0),this.gtao.blendIntensity=.9,this.gtao.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1,samples:8}),this.gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:8}),this.composer.addPass(this.gtao),this.composer.addPass(new RT)}update(t,e){this.sun.position.copy(e).addScaledVector(this.sunDir,90),this.sun.target.position.copy(e),this.sky.position.copy(this.camera.position),this.adaptQuality(t)}render(){this.composer.render()}resize(t,e){const i=this.pixelOverride??this.pixelRatio;this.renderer.setPixelRatio(i),this.renderer.setSize(t,e),this.composer.setPixelRatio(i),this.composer.setSize(t,e)}setLook(t){const e=this.renderer.domElement;e.style.filter=(t==null?void 0:t.filter)??"",e.style.imageRendering=t!=null&&t.pixel?"pixelated":"",this.renderer.toneMappingExposure=M0*((t==null?void 0:t.exposure)??1);const i=(t==null?void 0:t.pixel)??null;i!==this.pixelOverride&&(this.pixelOverride=i,this.frameTimes.length=0,this.resize(window.innerWidth,window.innerHeight))}setQuality(t,e){var i;this.pixelRatio=t,this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),(i=this.sun.shadow.map)==null||i.dispose(),this.sun.shadow.map=null),this.resize(window.innerWidth,window.innerHeight)}adaptQuality(t){if(this.pixelOverride!==null)return;if(this.warmup>0){this.warmup-=t;return}if(this.frameTimes.push(t),this.frameTimes.length<120)return;const e=this.frameTimes.reduce((i,n)=>i+n,0)/this.frameTimes.length;this.frameTimes.length=0,e>1/50&&this.pixelRatio>1&&(this.pixelRatio=Math.max(1,this.pixelRatio-.25),this.resize(window.innerWidth,window.innerHeight),console.info(`[画质] 帧率偏低，渲染倍率降到 ${this.pixelRatio}`))}}const UT=.4,kT=.05;function S0(){const r=new Date,t=e=>String(e).padStart(2,"0");return`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`}class OT{constructor(){v(this,"saved",Be("energy",null)??{value:1,day:S0()});v(this,"dirty",0);this.checkDay()}get value(){return this.checkDay(),this.saved.value}drainFromStamina(t){t<=0||this.change(-t*kT,!1)}change(t,e=!0){this.checkDay();const i=this.saved.value;this.saved.value=Math.min(1,Math.max(UT,i+t));const n=this.saved.value-i;return this.dirty+=Math.abs(n),(e||this.dirty>.01)&&(this.dirty=0,We("energy",this.saved),Re.emit("energy:changed",{value:this.saved.value,delta:n})),n}checkDay(){const t=S0();this.saved.day!==t&&(this.saved={value:1,day:t},We("energy",this.saved))}}class zT{constructor(t,e){v(this,"scene",new rm);v(this,"camera",new fi(55,1,.1,600));v(this,"renderer");v(this,"input",new jS);v(this,"buffs",new gT);v(this,"sfx",new WS);v(this,"venue");v(this,"player");v(this,"cameraRig");v(this,"hud");v(this,"progress");v(this,"highlights",new hT);v(this,"energy",new OT);v(this,"spentSeen",0);v(this,"energyWarned",1);v(this,"cafeLife");v(this,"gfx");v(this,"eye",new S);v(this,"pov");v(this,"modes");v(this,"current");v(this,"clock",new Em);v(this,"customRackets",Be("racket:custom",[]));v(this,"buffTimer",0);this.renderer=new wM({antialias:!1,powerPreference:"high-performance"}),t.appendChild(this.renderer.domElement),this.gfx=new NT(this.renderer,this.scene,this.camera),this.venue=new OE(this.scene);const i=Be("racket:selected",Sr[0].id);this.player=new qm(3113197,this.rackets().find(n=>n.id===i)??Sr[0]),this.player.position.copy(this.venue.spawn),this.player.faceAngle(0),this.scene.add(this.player.root),this.pov=this.player,this.cameraRig=new aT(this.camera,this.renderer.domElement,{eye:()=>this.pov.eyePosition(this.eye),facing:()=>this.pov.facing,sway:()=>this.pov.fp}),this.scene.add(this.camera),this.camera.add(this.player.fp.group),this.hud=new U2(e),this.hud.setView("third"),this.progress=new D2((n,s)=>{this.hud.notify(n,s),this.sfx.ding()}),this.modes={freeRoam:new FE(this),ballMachine:new I2(this),versus:new g0(this),cafe:new dE(this),workshop:new sT(this)},this.cafeLife=new pT(this),this.modes.cafe.life=this.cafeLife,this.current=this.modes.freeRoam,this.current.enter(),this.cameraRig.snap(this.player.position),window.addEventListener("resize",()=>this.resize()),this.resize()}start(){this.renderer.setAnimationLoop(()=>this.frame())}joinRoom(t){this.setMode("versus"),this.modes.versus.join(t)}setMode(t){this.current.id!==t&&(this.current.exit(),this.current=this.modes[t],this.current.enter(),this.cameraRig.view==="first"&&this.sharedScreen&&this.setView("third"),Re.emit("mode:changed",{id:t}))}get modeId(){return this.current.id}get sharedScreen(){return this.current.id==="versus"&&this.modes.versus.sharedScreen}setView(t){if(t==="first"&&this.sharedScreen){this.hud.toast("两人一台电脑只能用第三人称（打电脑和联机可以第一人称）");return}this.cameraRig.setView(t),this.pov.setFirstPerson(t==="first"),this.hud.setView(t)}setPov(t){t!==this.pov&&(this.pov.setFirstPerson(!1),this.camera.remove(this.pov.fp.group),this.pov=t,this.camera.add(t.fp.group),t.setFirstPerson(this.cameraRig.view==="first"))}setLook(t){this.gfx.setLook(t)}rackets(){return[...Sr,...this.customRackets]}selectRacket(t){this.player.setRacket(t),We("racket:selected",t.id),Re.emit("racket:changed",{id:t.id})}addCustomRacket(t){return this.customRackets.push(t),We("racket:custom",this.customRackets)}frame(){this.step(Math.min(this.clock.getDelta(),.05))}step(t,e=!0){this.input.poll(),this.input.pressed(0,"view")&&this.setView(this.cameraRig.view==="first"?"third":"first"),this.buffs.update(t),this.player.stamina.boost=this.current.id==="versus"?0:this.buffs.get("stamina");const i=!!this.current.usesEnergy;this.player.stamina.cap=i?this.energy.value:1,this.current.update(t),this.highlights.update(t),this.cafeLife.update(t),this.venue.match.update(t),this.venue.training.update(t),this.current instanceof g0&&this.current.replaying||this.player.update(t,this.current.id==="versus"?1:1+.4*this.buffs.get("charge")),this.updateEnergy(i),this.cameraRig.update(t,this.pov.position),this.pov.updateView(t,this.camera),this.camera.updateMatrixWorld(),this.sfx.listen(this.camera),this.gfx.update(t,this.player.position),this.buffTimer-=t,this.buffTimer<=0&&(this.hud.setBuffs(this.buffs.list()),this.buffTimer=.25),e&&this.gfx.render(),this.input.endFrame()}draw(t){this.gfx.update(0,t),this.gfx.render()}setQuality(t,e){this.gfx.setQuality(t,e)}mode(t){return this.modes[t]}updateEnergy(t){const e=this.player.stamina,i=e.spentTotal-this.spentSeen;if(this.spentSeen=e.spentTotal,!t)return;this.energy.drainFromStamina(i);const n=this.energy.value;n>this.energyWarned+.05&&(this.energyWarned=n>.7?1:.7);for(const s of[.7,.55])n<s&&this.energyWarned>s&&(this.energyWarned=s,this.hud.toast(`精力只剩 ${Math.round(n*100)}%，体力最多回到这么高。去咖啡厅兼职当咖啡师，顾客好评能补精力`,3200))}resize(){const t=window.innerWidth,e=window.innerHeight;this.gfx.resize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}}export{zT as G,eT as O,Bi as Q,S as V,_2 as a,Hc as b,Ol as c,xb as s};
