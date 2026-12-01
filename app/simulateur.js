(()=>{var _c="170";var ad=0,$c=1,od=2;var lu=1,bc=2,zn=3,ci=0,$t=1,rn=2,oi=0,os=1,Yc=2,Zc=3,Jc=4,ld=5,Ti=100,cd=101,hd=102,ud=103,dd=104,fd=200,pd=201,md=202,gd=203,$o=204,Yo=205,xd=206,vd=207,yd=208,_d=209,bd=210,Md=211,Sd=212,Ed=213,wd=214,Zo=0,Jo=1,Ko=2,us=3,jo=4,Qo=5,el=6,tl=7,cu=0,Td=1,Ad=2,li=0,Rd=1,Cd=2,Pd=3,Mc=4,Id=5,Ld=6,Dd=7;var hu=300,ds=301,fs=302,nl=303,il=304,ka=306,Gs=1e3,Ri=1001,sl=1002,xn=1003,Ud=1004;var vr=1005;var Sn=1006,co=1007;var Ci=1008;var Wn=1009,uu=1010,du=1011,Ws=1012,Sc=1013,Pi=1014,Bn=1015,tr=1016,Ec=1017,wc=1018,ps=1020,fu=35902,pu=1021,mu=1022,gn=1023,gu=1024,xu=1025,ls=1026,ms=1027,vu=1028,Tc=1029,yu=1030,Ac=1031;var Rc=1033,Kr=33776,jr=33777,Qr=33778,ea=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,yl=37815,_l=37816,bl=37817,Ml=37818,Sl=37819,El=37820,wl=37821,ta=36492,Tl=36494,Al=36495,_u=36283,Rl=36284,Cl=36285,Pl=36286;var ia=2300,Il=2301,ho=2302,Kc=2400,jc=2401,Qc=2402;var Nd=3200,kd=3201;var bu=0,zd=1,ai="",kt="srgb",bs="srgb-linear",za="linear",dt="srgb";var Hi=7680;var eh=519,Od=512,Fd=513,Bd=514,Mu=515,Hd=516,Vd=517,Gd=518,Wd=519,Ll=35044;var th="300 es",Hn=2e3,sa=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var na=Math.PI/180,Dl=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function qd(i,e){return(i%e+e)%e}function uo(i,e,t){return(1-t)*i+t*e}function Mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],M=s[4],y=s[7],D=s[2],R=s[5],C=s[8];return r[0]=a*x+o*S+c*D,r[3]=a*g+o*M+c*R,r[6]=a*p+o*y+c*C,r[1]=l*x+h*S+u*D,r[4]=l*g+h*M+u*R,r[7]=l*p+h*y+u*C,r[2]=d*x+f*S+m*D,r[5]=d*g+f*M+m*R,r[8]=d*p+f*y+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fo.makeScale(e,t)),this}rotate(e){return this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fo=new $e;function Su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=ra("canvas");return i.style.display="block",i}var nh={};function zs(i){i in nh||(nh[i]=!0,console.warn(i))}function $d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Yd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var it={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?za:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ih=[.64,.33,.3,.6,.15,.06],sh=[.2126,.7152,.0722],rh=[.3127,.329],ah=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[bs]:{primaries:ih,whitePoint:rh,transfer:za,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:sh,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:ih,whitePoint:rh,transfer:dt,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:sh,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});var Vi,Ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=ra("canvas")),Vi.width=e.width,Vi.height=e.height;let n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(po(s[a].image)):r.push(po(s[a]))}else r=po(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function po(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,Qt=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Sn,a=Ci,o=gn,c=Wn,l=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Vn(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=hu;Qt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,D=(p+1)/2,R=(h+d)/4,C=(u+x)/4,I=(m+g)/4;return M>y&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=C/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let D=Math.sqrt(M),R=Math.atan2(D,p*S);g=Math.sin(g*R)/D,o=Math.sin(o*R)/D}let y=o*S;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-o){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new A,lh=new Ft,Xn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),_r.subVectors(this.max,Rs),Gi.subVectors(e.a,Rs),Wi.subVectors(e.b,Rs),qi.subVectors(e.c,Rs),ei.subVectors(Wi,Gi),ti.subVectors(qi,Wi),yi.subVectors(Gi,qi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-yi.z,yi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,yi.z,0,-yi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-yi.y,yi.x,0];return!go(t,Gi,Wi,qi,_r)||(t=[1,0,0,0,1,0,0,0,1],!go(t,Gi,Wi,qi,_r))?!1:(br.crossVectors(ei,ti),t=[br.x,br.y,br.z],go(t,Gi,Wi,qi,_r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ln=[new A,new A,new A,new A,new A,new A,new A,new A],fn=new A,yr=new Xn,Gi=new A,Wi=new A,qi=new A,ei=new A,ti=new A,yi=new A,Rs=new A,_r=new A,br=new A,_i=new A;function go(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=e.dot(_i),l=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jd=new Xn,Cs=new A,xo=new A,gs=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(xo)),this.expandByPoint(Cs.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new A,vo=new A,Mr=new A,ni=new A,yo=new A,Sr=new A,_o=new A,qs=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vo.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=ni.dot(this.direction),c=-ni.dot(Mr),l=ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vo).addScaledVector(Mr,d),f}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,s,r){yo.subVectors(t,e),Sr.subVectors(n,e),_o.crossVectors(yo,Sr);let a=this.direction.dot(_o),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let c=o*this.direction.dot(Sr.crossVectors(ni,Sr));if(c<0)return null;let l=o*this.direction.dot(yo.cross(ni));if(l<0||c+l>a)return null;let h=-o*ni.dot(_o);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,ef)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ii.crossVectors(n,Jt),ii.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ii.crossVectors(n,Jt)),ii.normalize(),Er.crossVectors(Jt,ii),s[0]=ii.x,s[4]=Er.x,s[8]=Jt.x,s[1]=ii.y,s[5]=Er.y,s[9]=Jt.y,s[2]=ii.z,s[6]=Er.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],M=n[7],y=n[11],D=n[15],R=s[0],C=s[4],I=s[8],E=s[12],_=s[1],P=s[5],G=s[9],O=s[13],H=s[2],j=s[6],V=s[10],ne=s[14],W=s[3],se=s[7],de=s[11],Se=s[15];return r[0]=a*R+o*_+c*H+l*W,r[4]=a*C+o*P+c*j+l*se,r[8]=a*I+o*G+c*V+l*de,r[12]=a*E+o*O+c*ne+l*Se,r[1]=h*R+u*_+d*H+f*W,r[5]=h*C+u*P+d*j+f*se,r[9]=h*I+u*G+d*V+f*de,r[13]=h*E+u*O+d*ne+f*Se,r[2]=m*R+x*_+g*H+p*W,r[6]=m*C+x*P+g*j+p*se,r[10]=m*I+x*G+g*V+p*de,r[14]=m*E+x*O+g*ne+p*Se,r[3]=S*R+M*_+y*H+D*W,r[7]=S*C+M*P+y*j+D*se,r[11]=S*I+M*G+y*V+D*de,r[15]=S*E+M*O+y*ne+D*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],S=u*g*l-x*d*l+x*c*f-o*g*f-u*c*p+o*d*p,M=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,y=h*x*l-m*u*l+m*o*f-a*x*f-h*o*p+a*u*p,D=m*u*c-h*x*c-m*o*d+a*x*d+h*o*g-a*u*g,R=t*S+n*M+s*y+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=S*C,e[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*C,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*C,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*C,e[4]=M*C,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*C,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*C,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*C,e[8]=y*C,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*C,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*p+t*o*p)*C,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*C,e[12]=D*C,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*C,e[14]=(m*o*s-a*x*s-m*n*c+t*x*c+a*n*g-t*o*g)*C,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,S=c*l,M=c*h,y=c*u,D=n.x,R=n.y,C=n.z;return s[0]=(1-(x+p))*D,s[1]=(f+y)*D,s[2]=(m-M)*D,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+p))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(m+M)*C,s[9]=(g-S)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let l=1/r,h=1/a,u=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Hn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(o===Hn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===sa)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,f=(n+s)*h,m,x;if(o===Hn)m=(a+r)*u,x=-2*u;else if(o===sa)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new A,pn=new ct,Qd=new A(0,0,0),ef=new A(1,1,1),ii=new A,Er=new A,Jt=new A,ch=new ct,hh=new Ft,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tf=0,uh=new A,$i=new Ft,Un=new ct,wr=new A,Ps=new A,nf=new A,sf=new Ft,dh=new A(1,0,0),fh=new A(0,1,0),ph=new A(0,0,1),mh={type:"added"},rf={type:"removed"},Yi={type:"childadded",child:null},bo={type:"childremoved",child:null},At=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new an,n=new Ft,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new $e}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ps,wr,this.up):Un.lookAt(wr,Ps,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Un),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new A(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new A,Nn=new A,Mo=new A,kn=new A,Zi=new A,Ji=new A,gh=new A,So=new A,Eo=new A,wo=new A,To=new pt,Ao=new pt,Ro=new pt,Fn=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),Nn.subVectors(n,t),Mo.subVectors(e,t);let a=mn.dot(mn),o=mn.dot(Nn),c=mn.dot(Mo),l=Nn.dot(Nn),h=Nn.dot(Mo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return To.setScalar(0),Ao.setScalar(0),Ro.setScalar(0),To.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,n),Ro.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Ao,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),Nn.subVectors(e,t),mn.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),mn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),Ji.subVectors(r,n),So.subVectors(e,n);let c=Zi.dot(So),l=Ji.dot(So);if(c<=0&&l<=0)return t.copy(n);Eo.subVectors(e,s);let h=Zi.dot(Eo),u=Ji.dot(Eo);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Zi,a);wo.subVectors(e,r);let f=Zi.dot(wo),m=Ji.dot(wo);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ji,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return gh.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(gh,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=qd(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Co(a,r,e+1/3),this.g=Co(a,r,e),this.b=Co(a,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return it.fromWorkingColorSpace(Nt.copy(this),e),Math.round(zt(Nt.r*255,0,255))*65536+Math.round(zt(Nt.g*255,0,255))*256+Math.round(zt(Nt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=kt){it.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Tr);let n=uo(si.h,Tr.h,t),s=uo(si.s,Tr.s,t),r=uo(si.l,Tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Je;Je.NAMES=Eu;var af=0,$n=class extends hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Vn(),this.name="",this.blending=os,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Yo,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new A,Ar=new oe,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}};var la=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},of=0,sn=new ct,Po=new At,Ki=new A,Kt=new Xn,Is=new Xn,It=new A,Ht=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Su(e)?ca:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(Kt.min,Is.min),Kt.expandByPoint(It),It.addVectors(Kt.max,Is.max),Kt.expandByPoint(It)):(Kt.expandByPoint(Is.min),Kt.expandByPoint(Is.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)It.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(e,l),It.add(Ki)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new A,c[I]=new A;let l=new A,h=new A,u=new A,d=new oe,f=new oe,m=new oe,x=new A,g=new A;function p(I,E,_){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[I].add(x),o[E].add(x),o[_].add(x),c[I].add(g),c[E].add(g),c[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,E=S.length;I<E;++I){let _=S[I],P=_.start,G=_.count;for(let O=P,H=P+G;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new A,y=new A,D=new A,R=new A;function C(I){D.fromBufferAttribute(s,I),R.copy(D);let E=o[I];M.copy(E),M.sub(D.multiplyScalar(D.dot(E))).normalize(),y.crossVectors(R,E);let P=y.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,E=S.length;I<E;++I){let _=S[I],P=_.start,G=_.count;for(let O=P,H=P+G;O<H;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new ct,bi=new qs,Rr=new gs,vh=new A,Cr=new A,Pr=new A,Ir=new A,Io=new A,Lr=new A,yh=new A,Dr=new A,le=class extends At{constructor(e=new Ht,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Io.fromBufferAttribute(u,e),a?Lr.addScaledVector(Io,h):Lr.addScaledVector(Io.sub(t),h))}t.add(Lr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Rr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Rr,vh)===null||bi.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(xh.copy(r).invert(),bi.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,D=M;y<D;y+=3){let R=o.getX(y),C=o.getX(y+1),I=o.getX(y+2);s=Ur(this,p,e,n,l,h,u,R,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=Ur(this,a,e,n,l,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,D=M;y<D;y+=3){let R=y,C=y+1,I=y+2;s=Ur(this,p,e,n,l,h,u,R,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=g,M=g+1,y=g+2;s=Ur(this,a,e,n,l,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function lf(i,e,t,n,s,r,a,o){let c;if(e.side===$t?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ci,o),c===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Dr);return l<t.near||l>t.far?null:{distance:l,point:Dr.clone(),object:i}}function Ur(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Cr),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Ir);let h=lf(i,e,t,n,Cr,Pr,Ir,yh);if(h){let u=new A;Fn.getBarycoord(yh,Cr,Pr,Ir,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,c,l,u,new oe)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,c,l,u,new oe)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};Fn.getNormal(Cr,Pr,Ir,d.normal),h.face=d,h.barycoord=u}return h}var Lt=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function m(x,g,p,S,M,y,D,R,C,I,E){let _=y/C,P=D/I,G=y/2,O=D/2,H=R/2,j=C+1,V=I+1,ne=0,W=0,se=new A;for(let de=0;de<V;de++){let Se=de*P-O;for(let Ne=0;Ne<j;Ne++){let nt=Ne*_-G;se[x]=nt*S,se[g]=Se*M,se[p]=H,l.push(se.x,se.y,se.z),se[x]=0,se[g]=0,se[p]=R>0?1:-1,h.push(se.x,se.y,se.z),u.push(Ne/C),u.push(1-de/I),ne+=1}}for(let de=0;de<I;de++)for(let Se=0;Se<C;Se++){let Ne=d+Se+j*de,nt=d+Se+j*(de+1),$=d+(Se+1)+j*(de+1),re=d+(Se+1)+j*de;c.push(Ne,nt,re),c.push(nt,$,re),W+=6}o.addGroup(f,W,E),f+=W,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function cf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var hf={clone:xs,merge:Wt},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends $n{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ha=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new A,_h=new oe,bh=new oe,Ot=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,_h,bh),t.subVectors(bh,_h)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Qi=1,zl=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ji,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ji,Qi,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ji,Qi,e,t);a.layers=this.layers,this.add(a);let o=new Ot(ji,Qi,e,t);o.layers=this.layers,this.add(o);let c=new Ot(ji,Qi,e,t);c.layers=this.layers,this.add(c);let l=new Ot(ji,Qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ua=class extends Qt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ol=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:oi});r.uniforms.tEquirect.value=t;let a=new le(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Sn),new zl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lo=new A,ff=new A,pf=new $e,On=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lo.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new gs,Nr=new A,$s=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],S=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,g-f,y-p).normalize(),n[1].setComponents(c+r,d+l,g+f,y+p).normalize(),n[2].setComponents(c+a,d+h,g+m,y+S).normalize(),n[3].setComponents(c-a,d-h,g-m,y-S).normalize(),n[4].setComponents(c-o,d-u,g-x,y-M).normalize(),t===Hn)n[5].setComponents(c+o,d+u,g+x,y+M).normalize();else if(t===sa)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vt=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let S=p*d-a;for(let M=0;M<l;M++){let y=M*u-r;m.push(y,-S,0),x.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let M=S+l*p,y=S+l*(p+1),D=S+1+l*(p+1),R=S+1+l*p;f.push(M,y,R),f.push(y,D,R)}this.setIndex(f),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Op=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:gf,alphahash_pars_fragment:xf,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:_f,alphatest_pars_fragment:bf,aomap_fragment:Mf,aomap_pars_fragment:Sf,batching_pars_vertex:Ef,batching_vertex:wf,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Nf,color_pars_fragment:kf,color_pars_vertex:zf,color_vertex:Of,common:Ff,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Gf,emissivemap_fragment:Wf,emissivemap_pars_fragment:qf,colorspace_fragment:Xf,colorspace_pars_fragment:$f,envmap_fragment:Yf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Jf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:xp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:bp,map_fragment:Mp,map_pars_fragment:Sp,map_particle_fragment:Ep,map_particle_pars_fragment:wp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:Np,normal_pars_vertex:kp,normal_vertex:zp,normalmap_pars_fragment:Op,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Vp,opaque_fragment:Gp,packing:Wp,premultiplied_alpha_fragment:qp,project_vertex:Xp,dithering_fragment:$p,dithering_pars_fragment:Yp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:jp,shadowmap_vertex:Qp,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:xm,backgroundCube_frag:vm,cube_vert:ym,cube_frag:_m,depth_vert:bm,depth_frag:Mm,distanceRGBA_vert:Sm,distanceRGBA_frag:Em,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Am,linedashed_frag:Rm,meshbasic_vert:Cm,meshbasic_frag:Pm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Um,meshnormal_vert:Nm,meshnormal_frag:km,meshphong_vert:zm,meshphong_frag:Om,meshphysical_vert:Fm,meshphysical_frag:Bm,meshtoon_vert:Hm,meshtoon_frag:Vm,points_vert:Gm,points_frag:Wm,shadow_vert:qm,shadow_frag:Xm,sprite_vert:$m,sprite_frag:Ym},ue={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},bn={basic:{uniforms:Wt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Wt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Wt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Wt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Wt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Wt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Wt([ue.points,ue.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Wt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Wt([ue.common,ue.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Wt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Wt([ue.sprite,ue.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Wt([ue.common,ue.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Wt([ue.lights,ue.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};bn.physical={uniforms:Wt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var kr={r:0,b:0,g:0},Si=new an,Zm=new ct;function Jm(i,e,t,n,s,r,a){let o=new Je(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,y=m(S);y===null?p(o,c):y&&y.isColor&&(p(y,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===ka)?(h===void 0&&(h=new le(new Lt(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:xs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(M.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(Si)),h.material.toneMapped=it.getTransfer(y.colorSpace)!==dt,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new le(new Vt(2,2),new En({name:"BackgroundMaterial",uniforms:xs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(kr,wu(i)),n.buffers.color.setClear(kr.r,kr.g,kr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:x,addToRenderList:g}}function Km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,P,G,O,H){let j=!1,V=u(O,G,P);r!==V&&(r=V,l(r.object)),j=f(_,O,G,H),j&&m(_,O,G,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(_,P,G,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,P,G){let O=G.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let j=H[P.id];j===void 0&&(j={},H[P.id]=j);let V=j[O];return V===void 0&&(V=d(c()),j[O]=V),V}function d(_){let P=[],G=[],O=[];for(let H=0;H<t;H++)P[H]=0,G[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,P,G,O){let H=r.attributes,j=P.attributes,V=0,ne=G.getAttributes();for(let W in ne)if(ne[W].location>=0){let de=H[W],Se=j[W];if(Se===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),de===void 0||de.attribute!==Se||Se&&de.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(_,P,G,O){let H={},j=P.attributes,V=0,ne=G.getAttributes();for(let W in ne)if(ne[W].location>=0){let de=j[W];de===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));let Se={};Se.attribute=de,de&&de.data&&(Se.data=de.data),H[W]=Se,V++}r.attributes=H,r.attributesNum=V,r.index=O}function x(){let _=r.newAttributes;for(let P=0,G=_.length;P<G;P++)_[P]=0}function g(_){p(_,0)}function p(_,P){let G=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;G[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),H[_]!==P&&(i.vertexAttribDivisor(_,P),H[_]=P)}function S(){let _=r.newAttributes,P=r.enabledAttributes;for(let G=0,O=P.length;G<O;G++)P[G]!==_[G]&&(i.disableVertexAttribArray(G),P[G]=0)}function M(_,P,G,O,H,j,V){V===!0?i.vertexAttribIPointer(_,P,G,H,j):i.vertexAttribPointer(_,P,G,O,H,j)}function y(_,P,G,O){x();let H=O.attributes,j=G.getAttributes(),V=P.defaultAttributeValues;for(let ne in j){let W=j[ne];if(W.location>=0){let se=H[ne];if(se===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let de=se.normalized,Se=se.itemSize,Ne=e.get(se);if(Ne===void 0)continue;let nt=Ne.buffer,$=Ne.type,re=Ne.bytesPerElement,Te=$===i.INT||$===i.UNSIGNED_INT||se.gpuType===Sc;if(se.isInterleavedBufferAttribute){let ce=se.data,Ue=ce.stride,He=se.offset;if(ce.isInstancedInterleavedBuffer){for(let Oe=0;Oe<W.locationSize;Oe++)p(W.location+Oe,ce.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)g(W.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Oe=0;Oe<W.locationSize;Oe++)M(W.location+Oe,Se/W.locationSize,$,de,Ue*re,(He+Se/W.locationSize*Oe)*re,Te)}else{if(se.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)p(W.location+ce,se.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ce=0;ce<W.locationSize;ce++)M(W.location+ce,Se/W.locationSize,$,de,Se*re,Se/W.locationSize*ce*re,Te)}}else if(V!==void 0){let de=V[ne];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(W.location,de);break;case 3:i.vertexAttrib3fv(W.location,de);break;case 4:i.vertexAttrib4fv(W.location,de);break;default:i.vertexAttrib1fv(W.location,de)}}}}S()}function D(){I();for(let _ in n){let P=n[_];for(let G in P){let O=P[G];for(let H in O)h(O[H].object),delete O[H];delete P[G]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let G in P){let O=P[G];for(let H in O)h(O[H].object),delete O[H];delete P[G]}delete n[_.id]}function C(_){for(let P in n){let G=n[P];if(G[_.id]===void 0)continue;let O=G[_.id];for(let H in O)h(O[H].object),delete O[H];delete G[_.id]}}function I(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function jm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Qm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Bn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:D,maxSamples:R}}function e0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,M=S*4,y=p.clippingState||null;c.value=y,y=h(m,d,M,f);for(let D=0;D!==M;++D)y[D]=t[D];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function t0(i){let e=new WeakMap;function t(a,o){return o===nl?a.mapping=ds:o===il&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===nl||o===il)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ol(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var da=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rs=4,Mh=[.125,.215,.35,.446,.526,.582],Ai=20,Do=new da,Sh=new Je,Uo=null,No=0,ko=0,zo=!1,wi=(1+Math.sqrt(5))/2,es=1/wi,Eh=[new A(-wi,es,0),new A(wi,es,0),new A(-es,0,wi),new A(es,0,wi),new A(0,wi,-es),new A(0,wi,es),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,No,ko),this._renderer.xr.enabled=zo,e.scissorTest=!1,zr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:tr,format:gn,colorSpace:bs,depthBuffer:!1},s=wh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n0(r)),this._blurMaterial=i0(r,e,t)}return s}_compileMaterial(e){let t=new le(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,s){let o=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Sh),h.toneMapping=li,h.autoClear=!1;let f=new Bt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new le(new Lt,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Sh),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;zr(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ds||e.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;zr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Eh[(s-r-1)%Eh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ai;g>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ai}`);let p=[],S=0;for(let C=0;C<Ai;++C){let I=C/x,E=Math.exp(-I*I/2);p.push(E),C===0?S+=E:C<g&&(S+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],D=3*y*(s>M-rs?s-M+rs:0),R=4*(this._cubeSize-y);zr(t,D,R,3*y,2*y),c.setRenderTarget(t),c.render(u,Do)}};function n0(i){let e=[],t=[],n=[],s=i,r=i-rs+1+Mh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-rs?c=Mh[a-i+rs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let R=0;R<f;R++){let C=R%3*2/3-1,I=R>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];S.set(E,x*m*R),M.set(d,g*m*R);let _=[R,R,R,R,R,R];y.set(_,p*m*R)}let D=new Ht;D.setAttribute("position",new jt(S,x)),D.setAttribute("uv",new jt(M,g)),D.setAttribute("faceIndex",new jt(y,p)),e.push(D),s>rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wh(i,e,t){let n=new qn(i,e,t);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function i0(i,e,t){let n=new Float32Array(Ai),s=new A(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Th(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ah(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function s0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===nl||c===il,h=c===ds||c===fs;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new fa(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new fa(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function r0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a0(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let M=0,y=S.length;M<y;M+=3){let D=S[M+0],R=S[M+1],C=S[M+2];d.push(D,R,R,C,C,D)}}else if(m!==void 0){let S=m.array;x=m.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let D=M+0,R=M+1,C=M+2;d.push(D,R,R,C,C,D)}}else return;let g=new(Su(d)?ca:la)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function o0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*x[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function l0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c0(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*D*4*u),C=new oa(R,y,D,u);C.type=Bn,C.needsUpdate=!0;let I=M*4;for(let _=0;_<u;_++){let P=g[_],G=p[_],O=S[_],H=y*D*4*_;for(let j=0;j<P.count;j++){let V=j*I;f===!0&&(s.fromBufferAttribute(P,j),R[H+V+0]=s.x,R[H+V+1]=s.y,R[H+V+2]=s.z,R[H+V+3]=0),m===!0&&(s.fromBufferAttribute(G,j),R[H+V+4]=s.x,R[H+V+5]=s.y,R[H+V+6]=s.z,R[H+V+7]=0),x===!0&&(s.fromBufferAttribute(O,j),R[H+V+8]=s.x,R[H+V+9]=s.y,R[H+V+10]=s.z,R[H+V+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new oe(y,D)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function h0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var pa=class extends Qt{constructor(e,t,n,s,r,a,o,c,l,h=ls){if(h!==ls&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=Pi),n===void 0&&h===ms&&(n=ps),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Au=new Qt,Rh=new pa(1,1),Ru=new oa,Cu=new kl,Pu=new ua,Ch=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function m0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Ct(t,n)}}function g0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Ct(t,n)}}function x0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Ct(t,n)}}function v0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function M0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function T0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=Mu,r=Rh):r=Au,t.setTexture2D(e||r,s)}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cu,s)}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pu,s)}function C0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ru,s)}function P0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return y0;case 35668:case 35672:return _0;case 35669:case 35673:return b0;case 5125:return M0;case 36294:return S0;case 36295:return E0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}function I0(i,e){i.uniform1fv(this.addr,e)}function L0(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function D0(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function U0(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function N0(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k0(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z0(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O0(i,e){i.uniform1iv(this.addr,e)}function F0(i,e){i.uniform2iv(this.addr,e)}function B0(i,e){i.uniform3iv(this.addr,e)}function H0(i,e){i.uniform4iv(this.addr,e)}function V0(i,e){i.uniform1uiv(this.addr,e)}function G0(i,e){i.uniform2uiv(this.addr,e)}function W0(i,e){i.uniform3uiv(this.addr,e)}function q0(i,e){i.uniform4uiv(this.addr,e)}function X0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Au,r[a])}function $0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cu,r[a])}function Y0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pu,r[a])}function Z0(i,e,t){let n=this.cache,s=e.length,r=Oa(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ru,r[a])}function J0(i){switch(i){case 5126:return I0;case 35664:return L0;case 35665:return D0;case 35666:return U0;case 35674:return N0;case 35675:return k0;case 35676:return z0;case 5124:case 35670:return O0;case 35667:case 35671:return F0;case 35668:case 35672:return B0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return G0;case 36295:return W0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return Z0}}var Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P0(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J0(t.type)}},Hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oo=/(\w+)(\])?(\[|\.)?/g;function Uh(i,e){i.seq.push(e),i.map[e.id]=e}function K0(i,e,t){let n=i.name,s=n.length;for(Oo.lastIndex=0;;){let r=Oo.exec(n),a=Oo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Uh(t,l===void 0?new Fl(o,i,e):new Bl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Hl(o),Uh(t,u)),t=u}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);K0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var j0=37297,Q0=0;function eg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kh=new $e;function tg(i){it._getMatrix(kh,it.workingColorSpace,i);let e=`mat3( ${kh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+eg(i.getShaderSource(e),a)}else return s}function ng(i,e){let t=tg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,e){let t;switch(e){case Rd:t="Linear";break;case Cd:t="Reinhard";break;case Pd:t="Cineon";break;case Mc:t="ACESFilmic";break;case Ld:t="AgX";break;case Dd:t="Neutral";break;case Id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Or=new A;function sg(){it.getLuminanceCoefficients(Or);let i=Or.x.toFixed(4),e=Or.y.toFixed(4),t=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function og(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Os(i){return i!==""}function Oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(lg,hg)}var cg=new Map;function hg(i,e){let t=Ze[e];if(t===void 0){let n=cg.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(ug,dg)}function dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function pg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:e="ENVMAP_MODE_REFRACTION";break}return e}function gg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cu:e="ENVMAP_BLENDING_MULTIPLY";break;case Td:e="ENVMAP_BLENDING_MIX";break;case Ad:e="ENVMAP_BLENDING_ADD";break}return e}function xg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function vg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=fg(t),l=pg(t),h=mg(t),u=gg(t),d=xg(t),f=rg(t),m=ag(r),x=s.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Os).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Ze.tonemapping_pars_fragment:"",t.toneMapping!==li?ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ng("linearToOutputTexel",t.outputColorSpace),sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=Vl(a),a=Oh(a,t),a=Fh(a,t),o=Vl(o),o=Oh(o,t),o=Fh(o,t),a=Bh(a),o=Bh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+a,y=S+p+o,D=Nh(s,s.VERTEX_SHADER,M),R=Nh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,D),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(R).trim(),j=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,R);else{let ne=zh(s,D,"vertex"),W=zh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+ne+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(O===""||H==="")&&(V=!1);V&&(P.diagnostics={runnable:j,programLog:G,vertexShader:{log:O,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(R),I=new hs(s,x),E=og(s,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,j0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=R,this}var yg=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}};function _g(i,e,t,n,s,r,a){let o=new Xs,c=new Gl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,_,P,G,O){let H=G.fog,j=O.geometry,V=E.isMeshStandardMaterial?G.environment:null,ne=(E.isMeshStandardMaterial?t:e).get(E.envMap||V),W=ne&&ne.mapping===ka?ne.image.height:null,se=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Se=de!==void 0?de.length:0,Ne=0;j.morphAttributes.position!==void 0&&(Ne=1),j.morphAttributes.normal!==void 0&&(Ne=2),j.morphAttributes.color!==void 0&&(Ne=3);let nt,$,re,Te;if(se){let lt=bn[se];nt=lt.vertexShader,$=lt.fragmentShader}else nt=E.vertexShader,$=E.fragmentShader,c.update(E),re=c.getVertexShaderID(E),Te=c.getFragmentShaderID(E);let ce=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),He=O.isInstancedMesh===!0,Oe=O.isBatchedMesh===!0,Y=!!E.map,k=!!E.matcap,X=!!ne,T=!!E.aoMap,ge=!!E.lightMap,te=!!E.bumpMap,ye=!!E.normalMap,he=!!E.displacementMap,Fe=!!E.emissiveMap,be=!!E.metalnessMap,w=!!E.roughnessMap,v=E.anisotropy>0,z=E.clearcoat>0,J=E.dispersion>0,ee=E.iridescence>0,K=E.sheen>0,Ae=E.transmission>0,fe=v&&!!E.anisotropyMap,Me=z&&!!E.clearcoatMap,je=z&&!!E.clearcoatNormalMap,ie=z&&!!E.clearcoatRoughnessMap,Ee=ee&&!!E.iridescenceMap,Be=ee&&!!E.iridescenceThicknessMap,Ve=K&&!!E.sheenColorMap,we=K&&!!E.sheenRoughnessMap,et=!!E.specularMap,Ye=!!E.specularColorMap,xt=!!E.specularIntensityMap,L=Ae&&!!E.transmissionMap,pe=Ae&&!!E.thicknessMap,q=!!E.gradientMap,Q=!!E.alphaMap,_e=E.alphaTest>0,xe=!!E.alphaHash,qe=!!E.extensions,Et=li;E.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Dt={shaderID:se,shaderType:E.type,shaderName:E.name,vertexShader:nt,fragmentShader:$,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:Te,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&O._colorsTexture!==null,instancing:He,instancingColor:He&&O.instanceColor!==null,instancingMorph:He&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:bs,alphaToCoverage:!!E.alphaToCoverage,map:Y,matcap:k,envMap:X,envMapMode:X&&ne.mapping,envMapCubeUVHeight:W,aoMap:T,lightMap:ge,bumpMap:te,normalMap:ye,displacementMap:d&&he,emissiveMap:Fe,normalMapObjectSpace:ye&&E.normalMapType===zd,normalMapTangentSpace:ye&&E.normalMapType===bu,metalnessMap:be,roughnessMap:w,anisotropy:v,anisotropyMap:fe,clearcoat:z,clearcoatMap:Me,clearcoatNormalMap:je,clearcoatRoughnessMap:ie,dispersion:J,iridescence:ee,iridescenceMap:Ee,iridescenceThicknessMap:Be,sheen:K,sheenColorMap:Ve,sheenRoughnessMap:we,specularMap:et,specularColorMap:Ye,specularIntensityMap:xt,transmission:Ae,transmissionMap:L,thicknessMap:pe,gradientMap:q,opaque:E.transparent===!1&&E.blending===os&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:_e,alphaHash:xe,combine:E.combine,mapUv:Y&&x(E.map.channel),aoMapUv:T&&x(E.aoMap.channel),lightMapUv:ge&&x(E.lightMap.channel),bumpMapUv:te&&x(E.bumpMap.channel),normalMapUv:ye&&x(E.normalMap.channel),displacementMapUv:he&&x(E.displacementMap.channel),emissiveMapUv:Fe&&x(E.emissiveMap.channel),metalnessMapUv:be&&x(E.metalnessMap.channel),roughnessMapUv:w&&x(E.roughnessMap.channel),anisotropyMapUv:fe&&x(E.anisotropyMap.channel),clearcoatMapUv:Me&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(E.sheenRoughnessMap.channel),specularMapUv:et&&x(E.specularMap.channel),specularColorMapUv:Ye&&x(E.specularColorMap.channel),specularIntensityMapUv:xt&&x(E.specularIntensityMap.channel),transmissionMapUv:L&&x(E.transmissionMap.channel),thicknessMapUv:pe&&x(E.thicknessMap.channel),alphaMapUv:Q&&x(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ye||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(Y||Q),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Y&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===dt,decodeVideoTextureEmissive:Fe&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===dt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===$t,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&E.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)_.push(P),_.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(S(_,E),M(_,E),_.push(i.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function S(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function M(E,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){let _=m[E.type],P;if(_){let G=bn[_];P=hf.clone(G.uniforms)}else P=E.uniforms;return P}function D(E,_){let P;for(let G=0,O=h.length;G<O;G++){let H=h[G];if(H.cacheKey===_){P=H,++P.usedTimes;break}}return P===void 0&&(P=new vg(i,_,E,r),h.push(P)),P}function R(E){if(--E.usedTimes===0){let _=h.indexOf(E);h[_]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:I}}function bg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Mg),n.length>1&&n.sort(d||Vh),s.length>1&&s.sort(d||Vh)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Sg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Je};break;case"SpotLight":t={position:new A,direction:new A,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tg=0;function Ag(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rg(i){let e=new Eg,t=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new ct,a=new ct;function o(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,S=0,M=0,y=0,D=0,R=0,C=0;l.sort(Ag);for(let E=0,_=l.length;E<_;E++){let P=l[E],G=P.color,O=P.intensity,H=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=G.r*O,u+=G.g*O,d+=G.b*O;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],O);C++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,W=t.get(P);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=V,f++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(G).multiplyScalar(O),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;let ne=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,ne.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=ne.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=j,y++}x++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(G).multiplyScalar(O),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=V,g++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let ne=P.shadow,W=t.get(P);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,W.shadowCameraNear=ne.camera.near,W.shadowCameraFar=ne.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=V,m++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(O),V.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==D||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=D,I.numLightProbes=C,n.version=Tg++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Wh(i){let e=new Rg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Cg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wh(i),e.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ql=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Lg(i,e,t){let n=new $s,s=new oe,r=new oe,a=new pt,o=new ql({depthPacking:kd}),c=new Xl,l={},h=t.maxTextureSize,u={[ci]:$t,[$t]:ci,[rn]:rn},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Pg,fragmentShader:Ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ht;m.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let p=this.type;this.render=function(R,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),G=i.state;G.setBlending(oi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=p!==zn&&this.type===zn,H=p===zn&&this.type!==zn;for(let j=0,V=R.length;j<V;j++){let ne=R[j],W=ne.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let se=W.getFrameExtents();if(s.multiply(se),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,W.mapSize.y=r.y)),W.map===null||O===!0||H===!0){let Se=this.type!==zn?{minFilter:xn,magFilter:xn}:{};W.map!==null&&W.map.dispose(),W.map=new qn(s.x,s.y,Se),W.map.texture.name=ne.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let de=W.getViewportCount();for(let Se=0;Se<de;Se++){let Ne=W.getViewport(Se);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),G.viewport(a),W.updateMatrices(ne,Se),n=W.getFrustum(),y(C,I,W.camera,ne,this.type)}W.isPointLightShadow!==!0&&this.type===zn&&S(W,I),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,_,P)};function S(R,C){let I=e.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,I,f,x,null)}function M(R,C,I,E){let _=null,P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)_=P;else if(_=I.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=_.uuid,O=C.uuid,H=l[G];H===void 0&&(H={},l[G]=H);let j=H[O];j===void 0&&(j=_.clone(),H[O]=j,C.addEventListener("dispose",D)),_=j}if(_.visible=C.visible,_.wireframe=C.wireframe,E===zn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let G=i.properties.get(_);G.light=I}return _}function y(R,C,I,E,_){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===zn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let O=e.update(R),H=R.material;if(Array.isArray(H)){let j=O.groups;for(let V=0,ne=j.length;V<ne;V++){let W=j[V],se=H[W.materialIndex];if(se&&se.visible){let de=M(R,se,E,_);R.onBeforeShadow(i,R,C,I,O,de,W),i.renderBufferDirect(I,null,O,de,R,W),R.onAfterShadow(i,R,C,I,O,de,W)}}}else if(H.visible){let j=M(R,H,E,_);R.onBeforeShadow(i,R,C,I,O,j,null),i.renderBufferDirect(I,null,O,j,R,null),R.onAfterShadow(i,R,C,I,O,j,null)}}let G=R.children;for(let O=0,H=G.length;O<H;O++)y(G[O],C,I,E,_)}function D(R){R.target.removeEventListener("dispose",D);for(let I in l){let E=l[I],_=R.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}var Dg={[Zo]:Jo,[Ko]:el,[jo]:tl,[us]:Qo,[Jo]:Zo,[el]:Ko,[tl]:jo,[Qo]:us};function Ug(i,e){function t(){let L=!1,pe=new pt,q=null,Q=new pt(0,0,0,0);return{setMask:function(_e){q!==_e&&!L&&(i.colorMask(_e,_e,_e,_e),q=_e)},setLocked:function(_e){L=_e},setClear:function(_e,xe,qe,Et,Dt){Dt===!0&&(_e*=Et,xe*=Et,qe*=Et),pe.set(_e,xe,qe,Et),Q.equals(pe)===!1&&(i.clearColor(_e,xe,qe,Et),Q.copy(pe))},reset:function(){L=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,pe=!1,q=null,Q=null,_e=null;return{setReversed:function(xe){if(pe!==xe){let qe=e.get("EXT_clip_control");pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let Et=_e;_e=null,this.setClear(Et)}pe=xe},getReversed:function(){return pe},setTest:function(xe){xe?ce(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(xe){q!==xe&&!L&&(i.depthMask(xe),q=xe)},setFunc:function(xe){if(pe&&(xe=Dg[xe]),Q!==xe){switch(xe){case Zo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=xe}},setLocked:function(xe){L=xe},setClear:function(xe){_e!==xe&&(pe&&(xe=1-xe),i.clearDepth(xe),_e=xe)},reset:function(){L=!1,q=null,Q=null,_e=null,pe=!1}}}function s(){let L=!1,pe=null,q=null,Q=null,_e=null,xe=null,qe=null,Et=null,Dt=null;return{setTest:function(lt){L||(lt?ce(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!L&&(i.stencilMask(lt),pe=lt)},setFunc:function(lt,un,Pn){(q!==lt||Q!==un||_e!==Pn)&&(i.stencilFunc(lt,un,Pn),q=lt,Q=un,_e=Pn)},setOp:function(lt,un,Pn){(xe!==lt||qe!==un||Et!==Pn)&&(i.stencilOp(lt,un,Pn),xe=lt,qe=un,Et=Pn)},setLocked:function(lt){L=lt},setClear:function(lt){Dt!==lt&&(i.clearStencil(lt),Dt=lt)},reset:function(){L=!1,pe=null,q=null,Q=null,_e=null,xe=null,qe=null,Et=null,Dt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,M=null,y=null,D=null,R=null,C=new Je(0,0,0),I=0,E=!1,_=null,P=null,G=null,O=null,H=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=ne>=1):W.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=ne>=2);let se=null,de={},Se=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),nt=new pt().fromArray(Se),$=new pt().fromArray(Ne);function re(L,pe,q,Q){let _e=new Uint8Array(4),xe=i.createTexture();i.bindTexture(L,xe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<q;qe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(pe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return xe}let Te={};Te[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(us),te(!1),ye($c),ce(i.CULL_FACE),T(oi);function ce(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ue(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function He(L,pe){return u[L]!==pe?(i.bindFramebuffer(L,pe),u[L]=pe,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Oe(L,pe){let q=f,Q=!1;if(L){q=d.get(pe),q===void 0&&(q=[],d.set(pe,q));let _e=L.textures;if(q.length!==_e.length||q[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,qe=_e.length;xe<qe;xe++)q[xe]=i.COLOR_ATTACHMENT0+xe;q.length=_e.length,Q=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Q=!0);Q&&i.drawBuffers(q)}function Y(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let k={[Ti]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};k[ud]=i.MIN,k[dd]=i.MAX;let X={[fd]:i.ZERO,[pd]:i.ONE,[md]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[xd]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[Md]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(L,pe,q,Q,_e,xe,qe,Et,Dt,lt){if(L===oi){x===!0&&(Ue(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),L!==ld){if(L!==g||lt!==E){if((p!==Ti||y!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,y=Ti),lt)switch(L){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,M=null,D=null,R=null,C.set(0,0,0),I=0,g=L,E=lt}return}_e=_e||pe,xe=xe||q,qe=qe||Q,(pe!==p||_e!==y)&&(i.blendEquationSeparate(k[pe],k[_e]),p=pe,y=_e),(q!==S||Q!==M||xe!==D||qe!==R)&&(i.blendFuncSeparate(X[q],X[Q],X[xe],X[qe]),S=q,M=Q,D=xe,R=qe),(Et.equals(C)===!1||Dt!==I)&&(i.blendColor(Et.r,Et.g,Et.b,Dt),C.copy(Et),I=Dt),g=L,E=!1}function ge(L,pe){L.side===rn?Ue(i.CULL_FACE):ce(i.CULL_FACE);let q=L.side===$t;pe&&(q=!q),te(q),L.blending===os&&L.transparent===!1?T(oi):T(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Q=L.stencilWrite;o.setTest(Q),Q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function ye(L){L!==ad?(ce(i.CULL_FACE),L!==P&&(L===$c?i.cullFace(i.BACK):L===od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),P=L}function he(L){L!==G&&(V&&i.lineWidth(L),G=L)}function Fe(L,pe,q){L?(ce(i.POLYGON_OFFSET_FILL),(O!==pe||H!==q)&&(i.polygonOffset(pe,q),O=pe,H=q)):Ue(i.POLYGON_OFFSET_FILL)}function be(L){L?ce(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+j-1),se!==L&&(i.activeTexture(L),se=L)}function v(L,pe,q){q===void 0&&(se===null?q=i.TEXTURE0+j-1:q=se);let Q=de[q];Q===void 0&&(Q={type:void 0,texture:void 0},de[q]=Q),(Q.type!==L||Q.texture!==pe)&&(se!==q&&(i.activeTexture(q),se=q),i.bindTexture(L,pe||Te[L]),Q.type=L,Q.texture=pe)}function z(){let L=de[se];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(L){nt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),nt.copy(L))}function we(L){$.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function et(L,pe){let q=l.get(pe);q===void 0&&(q=new WeakMap,l.set(pe,q));let Q=q.get(L);Q===void 0&&(Q=i.getUniformBlockIndex(pe,L.name),q.set(L,Q))}function Ye(L,pe){let Q=l.get(pe).get(L);c.get(pe)!==Q&&(i.uniformBlockBinding(pe,Q,L.__bindingPointIndex),c.set(pe,Q))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,de={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,M=null,y=null,D=null,R=null,C=new Je(0,0,0),I=0,E=!1,_=null,P=null,G=null,O=null,H=null,nt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ue,bindFramebuffer:He,drawBuffers:Oe,useProgram:Y,setBlending:T,setMaterial:ge,setFlipSided:te,setCullFace:ye,setLineWidth:he,setPolygonOffset:Fe,setScissorTest:be,activeTexture:w,bindTexture:v,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:Ee,texImage3D:Be,updateUBOMapping:et,uniformBlockBinding:Ye,texStorage2D:je,texStorage3D:ie,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:fe,compressedTexSubImage3D:Me,scissor:Ve,viewport:we,reset:xt}}function qh(i,e,t,n){let s=Ng(n);switch(t){case pu:return i*e;case gu:return i*e;case xu:return i*e*2;case vu:return i*e/s.components*s.byteLength;case Tc:return i*e/s.components*s.byteLength;case yu:return i*e*2/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case mu:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Rc:return i*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ng(i){switch(i){case Wn:case uu:return{byteLength:1,components:1};case Ws:case du:case tr:return{byteLength:2,components:1};case Ec:case wc:return{byteLength:2,components:4};case Pi:case Sc:case Bn:return{byteLength:4,components:1};case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return f?new OffscreenCanvas(w,v):ra("canvas")}function x(w,v,z){let J=1,ee=be(w);if((ee.width>z||ee.height>z)&&(J=z/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let K=Math.floor(J*ee.width),Ae=Math.floor(J*ee.height);u===void 0&&(u=m(K,Ae));let fe=v?m(K,Ae):u;return fe.width=K,fe.height=Ae,fe.getContext("2d").drawImage(w,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+K+"x"+Ae+")."),fe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,v,z,J,ee=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=v;if(v===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),v===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),v===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),v===i.RGBA){let Ae=ee?za:it.getTransfer(J);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Ae===dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(w,v){let z;return w?v===null||v===Pi||v===ps?z=i.DEPTH24_STENCIL8:v===Bn?z=i.DEPTH32F_STENCIL8:v===Ws&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Pi||v===ps?z=i.DEPTH_COMPONENT24:v===Bn?z=i.DEPTH_COMPONENT32F:v===Ws&&(z=i.DEPTH_COMPONENT16),z}function D(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==xn&&w.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function R(w){let v=w.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&h.delete(v)}function C(w){let v=w.target;v.removeEventListener("dispose",C),_(v)}function I(w){let v=n.get(w);if(v.__webglInit===void 0)return;let z=w.source,J=d.get(z);if(J){let ee=J[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(w),Object.keys(J).length===0&&d.delete(z)}n.remove(w)}function E(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let z=w.source,J=d.get(z);delete J[v.__cacheKey],a.memory.textures--}function _(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ee=0;ee<v.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=w.textures;for(let J=0,ee=z.length;J<ee;J++){let K=n.get(z[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(z[J])}n.remove(w)}let P=0;function G(){P=0}function O(){let w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function H(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function j(w,v){let z=n.get(w);if(w.isVideoTexture&&he(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,w,v);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function V(w,v){let z=n.get(w);if(w.version>0&&z.__version!==w.version){$(z,w,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function ne(w,v){let z=n.get(w);if(w.version>0&&z.__version!==w.version){$(z,w,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function W(w,v){let z=n.get(w);if(w.version>0&&z.__version!==w.version){re(z,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let se={[Gs]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},de={[xn]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Se={[Od]:i.NEVER,[Wd]:i.ALWAYS,[Fd]:i.LESS,[Mu]:i.LEQUAL,[Bd]:i.EQUAL,[Gd]:i.GEQUAL,[Hd]:i.GREATER,[Vd]:i.NOTEQUAL};function Ne(w,v){if(v.type===Bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Sn||v.magFilter===co||v.magFilter===vr||v.magFilter===Ci||v.minFilter===Sn||v.minFilter===co||v.minFilter===vr||v.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,se[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,se[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,se[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===xn||v.minFilter!==vr&&v.minFilter!==Ci||v.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(w,v){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",R));let J=v.source,ee=d.get(J);ee===void 0&&(ee={},d.set(J,ee));let K=H(v);if(K!==w.__cacheKey){ee[K]===void 0&&(ee[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[K].usedTimes++;let Ae=ee[w.__cacheKey];Ae!==void 0&&(ee[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(v)),w.__cacheKey=K,w.__webglTexture=ee[K].texture}return z}function $(w,v,z){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let ee=nt(w,v),K=v.source;t.bindTexture(J,w.__webglTexture,i.TEXTURE0+z);let Ae=n.get(K);if(K.version!==Ae.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let fe=it.getPrimaries(it.workingColorSpace),Me=v.colorSpace===ai?null:it.getPrimaries(v.colorSpace),je=v.colorSpace===ai||fe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ie=x(v.image,!1,s.maxTextureSize);ie=Fe(v,ie);let Ee=r.convert(v.format,v.colorSpace),Be=r.convert(v.type),Ve=M(v.internalFormat,Ee,Be,v.colorSpace,v.isVideoTexture);Ne(J,v);let we,et=v.mipmaps,Ye=v.isVideoTexture!==!0,xt=Ae.__version===void 0||ee===!0,L=K.dataReady,pe=D(v,ie);if(v.isDepthTexture)Ve=y(v.format===ms,v.type),xt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Ve,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ie.width,ie.height,0,Ee,Be,null));else if(v.isDataTexture)if(et.length>0){Ye&&xt&&t.texStorage2D(i.TEXTURE_2D,pe,Ve,et[0].width,et[0].height);for(let q=0,Q=et.length;q<Q;q++)we=et[q],Ye?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,we.width,we.height,Ee,Be,we.data):t.texImage2D(i.TEXTURE_2D,q,Ve,we.width,we.height,0,Ee,Be,we.data);v.generateMipmaps=!1}else Ye?(xt&&t.texStorage2D(i.TEXTURE_2D,pe,Ve,ie.width,ie.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Ee,Be,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ie.width,ie.height,0,Ee,Be,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ye&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ve,et[0].width,et[0].height,ie.depth);for(let q=0,Q=et.length;q<Q;q++)if(we=et[q],v.format!==gn)if(Ee!==null)if(Ye){if(L)if(v.layerUpdates.size>0){let _e=qh(we.width,we.height,v.format,v.type);for(let xe of v.layerUpdates){let qe=we.data.subarray(xe*_e/we.data.BYTES_PER_ELEMENT,(xe+1)*_e/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,xe,we.width,we.height,1,Ee,qe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,we.width,we.height,ie.depth,Ee,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ve,we.width,we.height,ie.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,we.width,we.height,ie.depth,Ee,Be,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ve,we.width,we.height,ie.depth,0,Ee,Be,we.data)}else{Ye&&xt&&t.texStorage2D(i.TEXTURE_2D,pe,Ve,et[0].width,et[0].height);for(let q=0,Q=et.length;q<Q;q++)we=et[q],v.format!==gn?Ee!==null?Ye?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ve,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,we.width,we.height,Ee,Be,we.data):t.texImage2D(i.TEXTURE_2D,q,Ve,we.width,we.height,0,Ee,Be,we.data)}else if(v.isDataArrayTexture)if(Ye){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ve,ie.width,ie.height,ie.depth),L)if(v.layerUpdates.size>0){let q=qh(ie.width,ie.height,v.format,v.type);for(let Q of v.layerUpdates){let _e=ie.data.subarray(Q*q/ie.data.BYTES_PER_ELEMENT,(Q+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,Ee,Be,_e)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ee,Be,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ie.width,ie.height,ie.depth,0,Ee,Be,ie.data);else if(v.isData3DTexture)Ye?(xt&&t.texStorage3D(i.TEXTURE_3D,pe,Ve,ie.width,ie.height,ie.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ee,Be,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ie.width,ie.height,ie.depth,0,Ee,Be,ie.data);else if(v.isFramebufferTexture){if(xt)if(Ye)t.texStorage2D(i.TEXTURE_2D,pe,Ve,ie.width,ie.height);else{let q=ie.width,Q=ie.height;for(let _e=0;_e<pe;_e++)t.texImage2D(i.TEXTURE_2D,_e,Ve,q,Q,0,Ee,Be,null),q>>=1,Q>>=1}}else if(et.length>0){if(Ye&&xt){let q=be(et[0]);t.texStorage2D(i.TEXTURE_2D,pe,Ve,q.width,q.height)}for(let q=0,Q=et.length;q<Q;q++)we=et[q],Ye?L&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ee,Be,we):t.texImage2D(i.TEXTURE_2D,q,Ve,Ee,Be,we);v.generateMipmaps=!1}else if(Ye){if(xt){let q=be(ie);t.texStorage2D(i.TEXTURE_2D,pe,Ve,q.width,q.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Be,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ee,Be,ie);g(v)&&p(J),Ae.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function re(w,v,z){if(v.image.length!==6)return;let J=nt(w,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let K=n.get(ee);if(ee.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+z);let Ae=it.getPrimaries(it.workingColorSpace),fe=v.colorSpace===ai?null:it.getPrimaries(v.colorSpace),Me=v.colorSpace===ai||Ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let je=v.isCompressedTexture||v.image[0].isCompressedTexture,ie=v.image[0]&&v.image[0].isDataTexture,Ee=[];for(let Q=0;Q<6;Q++)!je&&!ie?Ee[Q]=x(v.image[Q],!0,s.maxCubemapSize):Ee[Q]=ie?v.image[Q].image:v.image[Q],Ee[Q]=Fe(v,Ee[Q]);let Be=Ee[0],Ve=r.convert(v.format,v.colorSpace),we=r.convert(v.type),et=M(v.internalFormat,Ve,we,v.colorSpace),Ye=v.isVideoTexture!==!0,xt=K.__version===void 0||J===!0,L=ee.dataReady,pe=D(v,Be);Ne(i.TEXTURE_CUBE_MAP,v);let q;if(je){Ye&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,et,Be.width,Be.height);for(let Q=0;Q<6;Q++){q=Ee[Q].mipmaps;for(let _e=0;_e<q.length;_e++){let xe=q[_e];v.format!==gn?Ve!==null?Ye?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,xe.width,xe.height,Ve,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,et,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,xe.width,xe.height,Ve,we,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,et,xe.width,xe.height,0,Ve,we,xe.data)}}}else{if(q=v.mipmaps,Ye&&xt){q.length>0&&pe++;let Q=be(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,et,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){Ye?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ee[Q].width,Ee[Q].height,Ve,we,Ee[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,Ee[Q].width,Ee[Q].height,0,Ve,we,Ee[Q].data);for(let _e=0;_e<q.length;_e++){let qe=q[_e].image[Q].image;Ye?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,qe.width,qe.height,Ve,we,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,et,qe.width,qe.height,0,Ve,we,qe.data)}}else{Ye?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ve,we,Ee[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,Ve,we,Ee[Q]);for(let _e=0;_e<q.length;_e++){let xe=q[_e];Ye?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Ve,we,xe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,et,Ve,we,xe.image[Q])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),K.__version=ee.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Te(w,v,z,J,ee,K){let Ae=r.convert(z.format,z.colorSpace),fe=r.convert(z.type),Me=M(z.internalFormat,Ae,fe,z.colorSpace),je=n.get(v),ie=n.get(z);if(ie.__renderTarget=v,!je.__hasExternalTextures){let Ee=Math.max(1,v.width>>K),Be=Math.max(1,v.height>>K);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Me,Ee,Be,v.depth,0,Ae,fe,null):t.texImage2D(ee,K,Me,Ee,Be,0,Ae,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,ie.__webglTexture,0,te(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,ie.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(w,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let J=v.depthTexture,ee=J&&J.isDepthTexture?J.type:null,K=y(v.stencilBuffer,ee),Ae=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=te(v);ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,w)}else{let J=v.textures;for(let ee=0;ee<J.length;ee++){let K=J[ee],Ae=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),Me=M(K.internalFormat,Ae,fe,K.colorSpace),je=te(v);z&&ye(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Me,v.width,v.height):ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,Me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j(v.depthTexture,0);let ee=J.__webglTexture,K=te(v);if(v.depthTexture.format===ls)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(v.depthTexture.format===ms)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function He(w){let v=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=J}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ue(v.__webglFramebuffer,w)}else if(z){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),ce(v.__webglDepthbuffer[J],w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ce(v.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(w,v,z){let J=n.get(w);v!==void 0&&Te(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&He(w)}function Y(w){let v=w.texture,z=n.get(w),J=n.get(v);w.addEventListener("dispose",C);let ee=w.textures,K=w.isWebGLCubeRenderTarget===!0,Ae=ee.length>1;if(Ae||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,a.memory.textures++),K){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let Me=0;Me<v.mipmaps.length;Me++)z.__webglFramebuffer[fe][Me]=i.createFramebuffer()}else z.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<v.mipmaps.length;fe++)z.__webglFramebuffer[fe]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let fe=0,Me=ee.length;fe<Me;fe++){let je=n.get(ee[fe]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ye(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let Me=ee[fe];z.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);let je=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),Ee=M(Me.internalFormat,je,ie,Me.colorSpace,w.isXRRenderTarget===!0),Be=te(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,v);for(let fe=0;fe<6;fe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)Te(z.__webglFramebuffer[fe][Me],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Me);else Te(z.__webglFramebuffer[fe],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let fe=0,Me=ee.length;fe<Me;fe++){let je=ee[fe],ie=n.get(je);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Ne(i.TEXTURE_2D,je),Te(z.__webglFramebuffer,w,je,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),g(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(fe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),Ne(fe,v),v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)Te(z.__webglFramebuffer[Me],w,v,i.COLOR_ATTACHMENT0,fe,Me);else Te(z.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,fe,0);g(v)&&p(fe),t.unbindTexture()}w.depthBuffer&&He(w)}function k(w){let v=w.textures;for(let z=0,J=v.length;z<J;z++){let ee=v[z];if(g(ee)){let K=S(w),Ae=n.get(ee).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}let X=[],T=[];function ge(w){if(w.samples>0){if(ye(w)===!1){let v=w.textures,z=w.width,J=w.height,ee=i.COLOR_BUFFER_BIT,K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(w),fe=v.length>1;if(fe)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let je=n.get(v[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,ee,i.NEAREST),c===!0&&(X.length=0,T.length=0,X.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(X.push(K),T.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let je=n.get(v[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function te(w){return Math.min(s.maxSamples,w.samples)}function ye(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function he(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Fe(w,v){let z=w.colorSpace,J=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==bs&&z!==ai&&(it.getTransfer(z)===dt?(J!==gn||ee!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function be(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=ne,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ye}function zg(i,e){function t(n,s=ai){let r,a=it.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.BYTE;if(n===du)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===tr)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===gn)return i.RGBA;if(n===gu)return i.LUMINANCE;if(n===xu)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===vu)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===ea)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l||n===bl||n===Ml||n===Sl||n===El||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===Tl||n===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===Rl||n===Cl||n===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $l=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:Fg,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Yl,g=t.getContextAttributes(),p=null,S=null,M=[],y=[],D=new oe,R=null,C=new Ot;C.viewport=new pt;let I=new Ot;I.viewport=new pt;let E=[C,I],_=new $l,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=M[$];return re===void 0&&(re=new Fs,M[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=M[$];return re===void 0&&(re=new Fs,M[$]=re),re.getGripSpace()},this.getHand=function($){let re=M[$];return re===void 0&&(re=new Fs,M[$]=re),re.getHandSpace()};function O($){let re=y.indexOf($.inputSource);if(re===-1)return;let Te=M[re];Te!==void 0&&(Te.update($.inputSource,$.frame,l||a),Te.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let $=0;$<M.length;$++){let re=y[$];re!==null&&(y[$]=null,M[$].disconnect(re))}P=null,G=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new qn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,Te=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?ms:ls,Te=g.stencil?ps:Pi);let Ue={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new qn(d.textureWidth,d.textureHeight,{format:gn,type:Wn,depthTexture:new pa(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j($){for(let re=0;re<$.removed.length;re++){let Te=$.removed[re],ce=y.indexOf(Te);ce>=0&&(y[ce]=null,M[ce].disconnect(Te))}for(let re=0;re<$.added.length;re++){let Te=$.added[re],ce=y.indexOf(Te);if(ce===-1){for(let He=0;He<M.length;He++)if(He>=y.length){y.push(Te),ce=He;break}else if(y[He]===null){y[He]=Te,ce=He;break}if(ce===-1)break}let Ue=M[ce];Ue&&Ue.connect(Te)}}let V=new A,ne=new A;function W($,re,Te){V.setFromMatrixPosition(re.matrixWorld),ne.setFromMatrixPosition(Te.matrixWorld);let ce=V.distanceTo(ne),Ue=re.projectionMatrix.elements,He=Te.projectionMatrix.elements,Oe=Ue[14]/(Ue[10]-1),Y=Ue[14]/(Ue[10]+1),k=(Ue[9]+1)/Ue[5],X=(Ue[9]-1)/Ue[5],T=(Ue[8]-1)/Ue[0],ge=(He[8]+1)/He[0],te=Oe*T,ye=Oe*ge,he=ce/(-T+ge),Fe=he*-T;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Fe),$.translateZ(he),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ue[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let be=Oe+he,w=Y+he,v=te-Fe,z=ye+(ce-Fe),J=k*Y/w*be,ee=X*Y/w*be;$.projectionMatrix.makePerspective(v,z,J,ee,be,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function se($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let re=$.near,Te=$.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(Te=x.depthFar)),_.near=I.near=C.near=re,_.far=I.far=C.far=Te,(P!==_.near||G!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,G=_.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,_.layers.mask=C.layers.mask|I.layers.mask;let ce=$.parent,Ue=_.cameras;se(_,ce);for(let He=0;He<Ue.length;He++)se(Ue[He],ce);Ue.length===2?W(_,C,I):_.projectionMatrix.copy(C.projectionMatrix),de($,_,ce)};function de($,re,Te){Te===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(Te.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Dl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Se=null;function Ne($,re){if(h=re.getViewerPose(l||a),m=re,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ce=!1;Te.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let He=0;He<Te.length;He++){let Oe=Te[He],Y=null;if(f!==null)Y=f.getViewport(Oe);else{let X=u.getViewSubImage(d,Oe);Y=X.viewport,He===0&&(e.setRenderTargetTextures(S,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(S))}let k=E[He];k===void 0&&(k=new Ot,k.layers.enable(He),k.viewport=new pt,E[He]=k),k.matrix.fromArray(Oe.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Oe.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(Y.x,Y.y,Y.width,Y.height),He===0&&(_.matrix.copy(k.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(k)}let Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let He=u.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&x.init(e,He,s.renderState)}}for(let Te=0;Te<M.length;Te++){let ce=y[Te],Ue=M[Te];ce!==null&&Ue!==void 0&&Ue.update(ce,re,l||a)}Se&&Se($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}let nt=new Tu;nt.setAnimationLoop(Ne),this.setAnimationLoop=function($){Se=$},this.dispose=function(){}}},Ei=new an,Hg=new ct;function Vg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$t&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$t&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,Ei.copy(y),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),g.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Ei)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let y=M.program;n.uniformBlockBinding(S,y)}function l(S,M){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let D=M.program;n.updateUBOMapping(S,D);let R=e.render.frame;r[S.id]!==R&&(d(S),r[S.id]=R)}function h(S){let M=u();S.__bindingPointIndex=M;let y=i.createBuffer(),D=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],y=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,C=y.length;R<C;R++){let I=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,_=I.length;E<_;E++){let P=I[E];if(f(P,R,E,D)===!0){let G=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],H=0;for(let j=0;j<O.length;j++){let V=O[j],ne=x(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,G+H,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,y,D){let R=S.value,C=M+"_"+y;if(D[C]===void 0)return typeof R=="number"||typeof R=="boolean"?D[C]=R:D[C]=R.clone(),!0;{let I=D[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return D[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function m(S){let M=S.uniforms,y=0,D=16;for(let C=0,I=M.length;C<I;C++){let E=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,P=E.length;_<P;_++){let G=E[_],O=Array.isArray(G.value)?G.value:[G.value];for(let H=0,j=O.length;H<j;H++){let V=O[H],ne=x(V),W=y%D,se=W%ne.boundary,de=W+se;y+=se,de!==0&&D-de<ne.storage&&(y+=D-de),G.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ne.storage}}}let R=y%D;return R>0&&(y+=D-R),S.__size=y,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ma=class{constructor(e={}){let{canvas:t=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=li,this.toneMappingExposure=1;let y=this,D=!1,R=0,C=0,I=null,E=-1,_=null,P=new pt,G=new pt,O=null,H=new Je(0),j=0,V=t.width,ne=t.height,W=1,se=null,de=null,Se=new pt(0,0,V,ne),Ne=new pt(0,0,V,ne),nt=!1,$=new $s,re=!1,Te=!1,ce=new ct,Ue=new ct,He=new A,Oe=new pt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function X(){return I===null?W:1}let T=n;function ge(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_c}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",xe,!1),T===null){let U="webgl2";if(T=ge(U,b),T===null)throw ge(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let te,ye,he,Fe,be,w,v,z,J,ee,K,Ae,fe,Me,je,ie,Ee,Be,Ve,we,et,Ye,xt,L;function pe(){te=new r0(T),te.init(),Ye=new zg(T,te),ye=new Qm(T,te,e,Ye),he=new Ug(T,te),ye.reverseDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Fe=new l0(T),be=new bg,w=new kg(T,te,he,be,ye,Ye,Fe),v=new t0(y),z=new s0(y),J=new mf(T),xt=new Km(T,J),ee=new a0(T,J,Fe,xt),K=new h0(T,ee,J,Fe),Ve=new c0(T,ye,w),ie=new e0(be),Ae=new _g(y,v,z,te,ye,xt,ie),fe=new Vg(y,be),Me=new Sg,je=new Cg(te),Be=new Jm(y,v,z,he,K,f,c),Ee=new Lg(y,K,ye),L=new Gg(T,Fe,ye,he),we=new jm(T,te,Fe),et=new o0(T,te,Fe),Fe.programs=Ae.programs,y.capabilities=ye,y.extensions=te,y.properties=be,y.renderLists=Me,y.shadowMap=Ee,y.state=he,y.info=Fe}pe();let q=new Zl(y,T);this.xr=q,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(V,ne,!1))},this.getSize=function(b){return b.set(V,ne)},this.setSize=function(b,U,F=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,ne=U,t.width=Math.floor(b*W),t.height=Math.floor(U*W),F===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(V*W,ne*W).floor()},this.setDrawingBufferSize=function(b,U,F){V=b,ne=U,W=F,t.width=Math.floor(b*F),t.height=Math.floor(U*F),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,U,F,B){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,U,F,B),he.viewport(P.copy(Se).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ne)},this.setScissor=function(b,U,F,B){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,U,F,B),he.scissor(G.copy(Ne).multiplyScalar(W).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){he.setScissorTest(nt=b)},this.setOpaqueSort=function(b){se=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(b=!0,U=!0,F=!0){let B=0;if(b){let N=!1;if(I!==null){let ae=I.texture.format;N=ae===Rc||ae===Ac||ae===Tc}if(N){let ae=I.texture.type,ve=ae===Wn||ae===Pi||ae===Ws||ae===ps||ae===Ec||ae===wc,Ce=Be.getClearColor(),Pe=Be.getClearAlpha(),Ge=Ce.r,Xe=Ce.g,Ie=Ce.b;ve?(m[0]=Ge,m[1]=Xe,m[2]=Ie,m[3]=Pe,T.clearBufferuiv(T.COLOR,0,m)):(x[0]=Ge,x[1]=Xe,x[2]=Ie,x[3]=Pe,T.clearBufferiv(T.COLOR,0,x))}else B|=T.COLOR_BUFFER_BIT}U&&(B|=T.DEPTH_BUFFER_BIT),F&&(B|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Me.dispose(),je.dispose(),be.dispose(),v.dispose(),z.dispose(),K.dispose(),xt.dispose(),L.dispose(),Ae.dispose(),q.dispose(),q.removeEventListener("sessionstart",Fc),q.removeEventListener("sessionend",Bc),vi.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let b=Fe.autoReset,U=Ee.enabled,F=Ee.autoUpdate,B=Ee.needsUpdate,N=Ee.type;pe(),Fe.autoReset=b,Ee.enabled=U,Ee.autoUpdate=F,Ee.needsUpdate=B,Ee.type=N}function xe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qe(b){let U=b.target;U.removeEventListener("dispose",qe),Et(U)}function Et(b){Dt(b),be.remove(b)}function Dt(b){let U=be.get(b).programs;U!==void 0&&(U.forEach(function(F){Ae.releaseProgram(F)}),b.isShaderMaterial&&Ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,F,B,N,ae){U===null&&(U=Y);let ve=N.isMesh&&N.matrixWorld.determinant()<0,Ce=id(b,U,F,B,N);he.setMaterial(B,ve);let Pe=F.index,Ge=1;if(B.wireframe===!0){if(Pe=ee.getWireframeAttribute(F),Pe===void 0)return;Ge=2}let Xe=F.drawRange,Ie=F.attributes.position,rt=Xe.start*Ge,vt=(Xe.start+Xe.count)*Ge;ae!==null&&(rt=Math.max(rt,ae.start*Ge),vt=Math.min(vt,(ae.start+ae.count)*Ge)),Pe!==null?(rt=Math.max(rt,0),vt=Math.min(vt,Pe.count)):Ie!=null&&(rt=Math.max(rt,0),vt=Math.min(vt,Ie.count));let _t=vt-rt;if(_t<0||_t===1/0)return;xt.setup(N,B,Ce,F,Pe);let Xt,at=we;if(Pe!==null&&(Xt=J.get(Pe),at=et,at.setIndex(Xt)),N.isMesh)B.wireframe===!0?(he.setLineWidth(B.wireframeLinewidth*X()),at.setMode(T.LINES)):at.setMode(T.TRIANGLES);else if(N.isLine){let Le=B.linewidth;Le===void 0&&(Le=1),he.setLineWidth(Le*X()),N.isLineSegments?at.setMode(T.LINES):N.isLineLoop?at.setMode(T.LINE_LOOP):at.setMode(T.LINE_STRIP)}else N.isPoints?at.setMode(T.POINTS):N.isSprite&&at.setMode(T.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)at.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))at.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Le=N._multiDrawStarts,In=N._multiDrawCounts,ot=N._multiDrawCount,dn=Pe?J.get(Pe).bytesPerElement:1,Bi=be.get(B).currentProgram.getUniforms();for(let Zt=0;Zt<ot;Zt++)Bi.setValue(T,"_gl_DrawID",Zt),at.render(Le[Zt]/dn,In[Zt])}else if(N.isInstancedMesh)at.renderInstances(rt,_t,N.count);else if(F.isInstancedBufferGeometry){let Le=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,In=Math.min(F.instanceCount,Le);at.renderInstances(rt,_t,In)}else at.render(rt,_t)};function lt(b,U,F){b.transparent===!0&&b.side===rn&&b.forceSinglePass===!1?(b.side=$t,b.needsUpdate=!0,xr(b,U,F),b.side=ci,b.needsUpdate=!0,xr(b,U,F),b.side=rn):xr(b,U,F)}this.compile=function(b,U,F=null){F===null&&(F=b),p=je.get(F),p.init(U),M.push(p),F.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==F&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let B=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ae=N.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){let Ce=ae[ve];lt(Ce,F,N),B.add(Ce)}else lt(ae,F,N),B.add(ae)}),M.pop(),p=null,B},this.compileAsync=function(b,U,F=null){let B=this.compile(b,U,F);return new Promise(N=>{function ae(){if(B.forEach(function(ve){be.get(ve).currentProgram.isReady()&&B.delete(ve)}),B.size===0){N(b);return}setTimeout(ae,10)}te.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let un=null;function Pn(b){un&&un(b)}function Fc(){vi.stop()}function Bc(){vi.start()}let vi=new Tu;vi.setAnimationLoop(Pn),typeof self!="undefined"&&vi.setContext(self),this.setAnimationLoop=function(b){un=b,q.setAnimationLoop(b),b===null?vi.stop():vi.start()},q.addEventListener("sessionstart",Fc),q.addEventListener("sessionend",Bc),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,U,I),p=je.get(b,M.length),p.init(U),M.push(p),Ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$.setFromProjectionMatrix(Ue),Te=this.localClippingEnabled,re=ie.init(this.clippingPlanes,Te),g=Me.get(b,S.length),g.init(),S.push(g),q.enabled===!0&&q.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&lo(ae,U,-1/0,y.sortObjects)}lo(b,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(se,de),k=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,k&&Be.addToRenderList(g,b),this.info.render.frame++,re===!0&&ie.beginShadows();let F=p.state.shadowsArray;Ee.render(F,b,U),re===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=g.opaque,N=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ae=U.cameras;if(N.length>0)for(let ve=0,Ce=ae.length;ve<Ce;ve++){let Pe=ae[ve];Vc(B,N,b,Pe)}k&&Be.render(b);for(let ve=0,Ce=ae.length;ve<Ce;ve++){let Pe=ae[ve];Hc(g,b,Pe,Pe.viewport)}}else N.length>0&&Vc(B,N,b,U),k&&Be.render(b),Hc(g,b,U);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(y,b,U),xt.resetDefaultState(),E=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],re===!0&&ie.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function lo(b,U,F,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){B&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ue);let ve=K.update(b),Ce=b.material;Ce.visible&&g.push(b,ve,Ce,F,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){let ve=K.update(b),Ce=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Oe.copy(ve.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ce)){let Pe=ve.groups;for(let Ge=0,Xe=Pe.length;Ge<Xe;Ge++){let Ie=Pe[Ge],rt=Ce[Ie.materialIndex];rt&&rt.visible&&g.push(b,ve,rt,F,Oe.z,Ie)}}else Ce.visible&&g.push(b,ve,Ce,F,Oe.z,null)}}let ae=b.children;for(let ve=0,Ce=ae.length;ve<Ce;ve++)lo(ae[ve],U,F,B)}function Hc(b,U,F,B){let N=b.opaque,ae=b.transmissive,ve=b.transparent;p.setupLightsView(F),re===!0&&ie.setGlobalState(y.clippingPlanes,F),B&&he.viewport(P.copy(B)),N.length>0&&gr(N,U,F),ae.length>0&&gr(ae,U,F),ve.length>0&&gr(ve,U,F),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Vc(b,U,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new qn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?tr:Wn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ae=p.state.transmissionRenderTarget[B.id],ve=B.viewport||P;ae.setSize(ve.z,ve.w);let Ce=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(H),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),k&&Be.render(F);let Pe=y.toneMapping;y.toneMapping=li;let Ge=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),re===!0&&ie.setGlobalState(y.clippingPlanes,B),gr(b,F,B),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),te.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ie=0,rt=U.length;Ie<rt;Ie++){let vt=U[Ie],_t=vt.object,Xt=vt.geometry,at=vt.material,Le=vt.group;if(at.side===rn&&_t.layers.test(B.layers)){let In=at.side;at.side=$t,at.needsUpdate=!0,Gc(_t,F,B,Xt,at,Le),at.side=In,at.needsUpdate=!0,Xe=!0}}Xe===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}y.setRenderTarget(Ce),y.setClearColor(H,j),Ge!==void 0&&(B.viewport=Ge),y.toneMapping=Pe}function gr(b,U,F){let B=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ae=b.length;N<ae;N++){let ve=b[N],Ce=ve.object,Pe=ve.geometry,Ge=B===null?ve.material:B,Xe=ve.group;Ce.layers.test(F.layers)&&Gc(Ce,U,F,Pe,Ge,Xe)}}function Gc(b,U,F,B,N,ae){b.onBeforeRender(y,U,F,B,N,ae),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(y,U,F,B,b,ae),N.transparent===!0&&N.side===rn&&N.forceSinglePass===!1?(N.side=$t,N.needsUpdate=!0,y.renderBufferDirect(F,U,B,N,b,ae),N.side=ci,N.needsUpdate=!0,y.renderBufferDirect(F,U,B,N,b,ae),N.side=rn):y.renderBufferDirect(F,U,B,N,b,ae),b.onAfterRender(y,U,F,B,N,ae)}function xr(b,U,F){U.isScene!==!0&&(U=Y);let B=be.get(b),N=p.state.lights,ae=p.state.shadowsArray,ve=N.state.version,Ce=Ae.getParameters(b,N.state,ae,U,F),Pe=Ae.getProgramCacheKey(Ce),Ge=B.programs;B.environment=b.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(b.isMeshStandardMaterial?z:v).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",qe),Ge=new Map,B.programs=Ge);let Xe=Ge.get(Pe);if(Xe!==void 0){if(B.currentProgram===Xe&&B.lightsStateVersion===ve)return qc(b,Ce),Xe}else Ce.uniforms=Ae.getUniforms(b),b.onBeforeCompile(Ce,y),Xe=Ae.acquireProgram(Ce,Pe),Ge.set(Pe,Xe),B.uniforms=Ce.uniforms;let Ie=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=ie.uniform),qc(b,Ce),B.needsLights=rd(b),B.lightsStateVersion=ve,B.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=Xe,B.uniformsList=null,Xe}function Wc(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=hs.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function qc(b,U){let F=be.get(b);F.outputColorSpace=U.outputColorSpace,F.batching=U.batching,F.batchingColor=U.batchingColor,F.instancing=U.instancing,F.instancingColor=U.instancingColor,F.instancingMorph=U.instancingMorph,F.skinning=U.skinning,F.morphTargets=U.morphTargets,F.morphNormals=U.morphNormals,F.morphColors=U.morphColors,F.morphTargetsCount=U.morphTargetsCount,F.numClippingPlanes=U.numClippingPlanes,F.numIntersection=U.numClipIntersection,F.vertexAlphas=U.vertexAlphas,F.vertexTangents=U.vertexTangents,F.toneMapping=U.toneMapping}function id(b,U,F,B,N){U.isScene!==!0&&(U=Y),w.resetTextureUnits();let ae=U.fog,ve=B.isMeshStandardMaterial?U.environment:null,Ce=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bs,Pe=(B.isMeshStandardMaterial?z:v).get(B.envMap||ve),Ge=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Xe=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ie=!!F.morphAttributes.position,rt=!!F.morphAttributes.normal,vt=!!F.morphAttributes.color,_t=li;B.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_t=y.toneMapping);let Xt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,at=Xt!==void 0?Xt.length:0,Le=be.get(B),In=p.state.lights;if(re===!0&&(Te===!0||b!==_)){let nn=b===_&&B.id===E;ie.setState(B,b,nn)}let ot=!1;B.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==In.state.version||Le.outputColorSpace!==Ce||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==Pe||B.fog===!0&&Le.fog!==ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==Ge||Le.vertexTangents!==Xe||Le.morphTargets!==Ie||Le.morphNormals!==rt||Le.morphColors!==vt||Le.toneMapping!==_t||Le.morphTargetsCount!==at)&&(ot=!0):(ot=!0,Le.__version=B.version);let dn=Le.currentProgram;ot===!0&&(dn=xr(B,U,N));let Bi=!1,Zt=!1,Ts=!1,bt=dn.getUniforms(),_n=Le.uniforms;if(he.useProgram(dn.program)&&(Bi=!0,Zt=!0,Ts=!0),B.id!==E&&(E=B.id,Zt=!0),Bi||_!==b){he.buffers.depth.getReversed()?(ce.copy(b.projectionMatrix),Yd(ce),Zd(ce),bt.setValue(T,"projectionMatrix",ce)):bt.setValue(T,"projectionMatrix",b.projectionMatrix),bt.setValue(T,"viewMatrix",b.matrixWorldInverse);let jn=bt.map.cameraPosition;jn!==void 0&&jn.setValue(T,He.setFromMatrixPosition(b.matrixWorld)),ye.logarithmicDepthBuffer&&bt.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&bt.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Zt=!0,Ts=!0)}if(N.isSkinnedMesh){bt.setOptional(T,N,"bindMatrix"),bt.setOptional(T,N,"bindMatrixInverse");let nn=N.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),bt.setValue(T,"boneTexture",nn.boneTexture,w))}N.isBatchedMesh&&(bt.setOptional(T,N,"batchingTexture"),bt.setValue(T,"batchingTexture",N._matricesTexture,w),bt.setOptional(T,N,"batchingIdTexture"),bt.setValue(T,"batchingIdTexture",N._indirectTexture,w),bt.setOptional(T,N,"batchingColorTexture"),N._colorsTexture!==null&&bt.setValue(T,"batchingColorTexture",N._colorsTexture,w));let As=F.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Ve.update(N,F,dn),(Zt||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,bt.setValue(T,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(_n.envMap.value=Pe,_n.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),Zt&&(bt.setValue(T,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&sd(_n,Ts),ae&&B.fog===!0&&fe.refreshFogUniforms(_n,ae),fe.refreshMaterialUniforms(_n,B,W,ne,p.state.transmissionRenderTarget[b.id]),hs.upload(T,Wc(Le),_n,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(hs.upload(T,Wc(Le),_n,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&bt.setValue(T,"center",N.center),bt.setValue(T,"modelViewMatrix",N.modelViewMatrix),bt.setValue(T,"normalMatrix",N.normalMatrix),bt.setValue(T,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let nn=B.uniformsGroups;for(let jn=0,Qn=nn.length;jn<Qn;jn++){let Xc=nn[jn];L.update(Xc,dn),L.bind(Xc,dn)}}return dn}function sd(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function rd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,U,F){be.get(b.texture).__webglTexture=U,be.get(b.depthTexture).__webglTexture=F;let B=be.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){let F=be.get(b);F.__webglFramebuffer=U,F.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,F=0){I=b,R=U,C=F;let B=!0,N=null,ae=!1,ve=!1;if(b){let Pe=be.get(b);if(Pe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(T.FRAMEBUFFER,null),B=!1;else if(Pe.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Pe.__hasExternalTextures)w.rebindTextures(b,be.get(b.texture).__webglTexture,be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ie=b.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&be.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}let Ge=b.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ve=!0);let Xe=be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[U])?N=Xe[U][F]:N=Xe[U],ae=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?N=be.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?N=Xe[F]:N=Xe,P.copy(b.viewport),G.copy(b.scissor),O=b.scissorTest}else P.copy(Se).multiplyScalar(W).floor(),G.copy(Ne).multiplyScalar(W).floor(),O=nt;if(he.bindFramebuffer(T.FRAMEBUFFER,N)&&B&&he.drawBuffers(b,N),he.viewport(P),he.scissor(G),he.setScissorTest(O),ae){let Pe=be.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,F)}else if(ve){let Pe=be.get(b.texture),Ge=U||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pe.__webglTexture,F||0,Ge)}E=-1},this.readRenderTargetPixels=function(b,U,F,B,N,ae,ve){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce){he.bindFramebuffer(T.FRAMEBUFFER,Ce);try{let Pe=b.texture,Ge=Pe.format,Xe=Pe.type;if(!ye.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&F>=0&&F<=b.height-N&&T.readPixels(U,F,B,N,Ye.convert(Ge),Ye.convert(Xe),ae)}finally{let Pe=I!==null?be.get(I).__webglFramebuffer:null;he.bindFramebuffer(T.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,U,F,B,N,ae,ve){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce){let Pe=b.texture,Ge=Pe.format,Xe=Pe.type;if(!ye.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-B&&F>=0&&F<=b.height-N){he.bindFramebuffer(T.FRAMEBUFFER,Ce);let Ie=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ie),T.bufferData(T.PIXEL_PACK_BUFFER,ae.byteLength,T.STREAM_READ),T.readPixels(U,F,B,N,Ye.convert(Ge),Ye.convert(Xe),0);let rt=I!==null?be.get(I).__webglFramebuffer:null;he.bindFramebuffer(T.FRAMEBUFFER,rt);let vt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await $d(T,vt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ie),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ae),T.deleteBuffer(Ie),T.deleteSync(vt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,F=0){b.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);let B=Math.pow(2,-F),N=Math.floor(b.image.width*B),ae=Math.floor(b.image.height*B),ve=U!==null?U.x:0,Ce=U!==null?U.y:0;w.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,F,0,0,ve,Ce,N,ae),he.unbindTexture()},this.copyTextureToTexture=function(b,U,F=null,B=null,N=0){b.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],U=arguments[2],N=arguments[3]||0,F=null);let ae,ve,Ce,Pe,Ge,Xe,Ie,rt,vt,_t=b.isCompressedTexture?b.mipmaps[N]:b.image;F!==null?(ae=F.max.x-F.min.x,ve=F.max.y-F.min.y,Ce=F.isBox3?F.max.z-F.min.z:1,Pe=F.min.x,Ge=F.min.y,Xe=F.isBox3?F.min.z:0):(ae=_t.width,ve=_t.height,Ce=_t.depth||1,Pe=0,Ge=0,Xe=0),B!==null?(Ie=B.x,rt=B.y,vt=B.z):(Ie=0,rt=0,vt=0);let Xt=Ye.convert(U.format),at=Ye.convert(U.type),Le;U.isData3DTexture?(w.setTexture3D(U,0),Le=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Le=T.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Le=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);let In=T.getParameter(T.UNPACK_ROW_LENGTH),ot=T.getParameter(T.UNPACK_IMAGE_HEIGHT),dn=T.getParameter(T.UNPACK_SKIP_PIXELS),Bi=T.getParameter(T.UNPACK_SKIP_ROWS),Zt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,_t.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,_t.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Pe),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ge),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Xe);let Ts=b.isDataArrayTexture||b.isData3DTexture,bt=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let _n=be.get(b),As=be.get(U),nn=be.get(_n.__renderTarget),jn=be.get(As.__renderTarget);he.bindFramebuffer(T.READ_FRAMEBUFFER,nn.__webglFramebuffer),he.bindFramebuffer(T.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Qn=0;Qn<Ce;Qn++)Ts&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,be.get(b).__webglTexture,N,Xe+Qn),b.isDepthTexture?(bt&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,be.get(U).__webglTexture,N,vt+Qn),T.blitFramebuffer(Pe,Ge,ae,ve,Ie,rt,ae,ve,T.DEPTH_BUFFER_BIT,T.NEAREST)):bt?T.copyTexSubImage3D(Le,N,Ie,rt,vt+Qn,Pe,Ge,ae,ve):T.copyTexSubImage2D(Le,N,Ie,rt,vt+Qn,Pe,Ge,ae,ve);he.bindFramebuffer(T.READ_FRAMEBUFFER,null),he.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else bt?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(Le,N,Ie,rt,vt,ae,ve,Ce,Xt,at,_t.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(Le,N,Ie,rt,vt,ae,ve,Ce,Xt,_t.data):T.texSubImage3D(Le,N,Ie,rt,vt,ae,ve,Ce,Xt,at,_t):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,N,Ie,rt,ae,ve,Xt,at,_t.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,N,Ie,rt,_t.width,_t.height,Xt,_t.data):T.texSubImage2D(T.TEXTURE_2D,N,Ie,rt,ae,ve,Xt,at,_t);T.pixelStorei(T.UNPACK_ROW_LENGTH,In),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ot),T.pixelStorei(T.UNPACK_SKIP_PIXELS,dn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Bi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Zt),N===0&&U.generateMipmaps&&T.generateMipmap(Le),he.unbindTexture()},this.copyTextureToTexture3D=function(b,U,F=null,B=null,N=0){return b.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,b=arguments[2],U=arguments[3],N=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,F,B,N)},this.initRenderTarget=function(b){be.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),he.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,he.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ga=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xa=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gt=new A,va=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ui=class extends $n{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,Ls=new A,ns=new A,is=new A,ss=new oe,Ds=new oe,Iu=new ct,Fr=new A,Us=new A,Br=new A,Xh=new oe,Fo=new oe,$h=new oe,Ii=class extends At{constructor(e=new ui){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new Ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jl(t,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new va(n,3,0,!1)),ts.setAttribute("uv",new va(n,2,3,!1))}this.geometry=ts,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Hr(Fr.set(-.5,-.5,0),is,a,ns,s,r),Hr(Us.set(.5,-.5,0),is,a,ns,s,r),Hr(Br.set(.5,.5,0),is,a,ns,s,r),Xh.set(0,0),Fo.set(1,0),$h.set(1,1);let o=e.ray.intersectTriangle(Fr,Us,Br,!1,Ls);if(o===null&&(Hr(Us.set(-.5,.5,0),is,a,ns,s,r),Fo.set(0,1),o=e.ray.intersectTriangle(Fr,Br,Us,!1,Ls),o===null))return;let c=e.ray.origin.distanceTo(Ls);c<e.near||c>e.far||t.push({distance:c,point:Ls.clone(),uv:Fn.getInterpolation(Ls,Fr,Us,Br,Xh,Fo,$h,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hr(i,e,t,n,s,r){ss.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ds.x=r*ss.x-s*ss.y,Ds.y=s*ss.x+r*ss.y):Ds.copy(ss),i.copy(e),i.x+=Ds.x,i.y+=Ds.y,i.applyMatrix4(Iu)}var di=class extends $n{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new A,_a=new A,Yh=new ct,Ns=new qs,Vr=new gs,Bo=new A,Zh=new A,Kl=class extends At{constructor(e=new Ht,t=new di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ya.fromBufferAttribute(t,s-1),_a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ya.distanceTo(_a);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,e.ray.intersectsSphere(Vr)===!1)return;Yh.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(Yh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),S=h.getX(x+1),M=Gr(this,e,Ns,c,p,S);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Gr(this,e,Ns,c,x,g);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let p=Gr(this,e,Ns,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Gr(this,e,Ns,c,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),_a.fromBufferAttribute(a,r),t.distanceSqToSegment(ya,_a,Bo,Zh)>n)return;Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);if(!(c<e.near||c>e.far))return{distance:c,point:Zh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Jh=new A,Kh=new A,Li=class extends Kl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jh.fromBufferAttribute(t,s),Kh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jh.distanceTo(Kh);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ba=class extends Qt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new oe:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,s=[],r=[],a=[],o=new A,c=new ct;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(zt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ys=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jl=class extends Ys{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wr=new A,Ho=new Pc,Vo=new Pc,Go=new Pc,Ql=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Wr.subVectors(s[0],s[1]).add(s[0]),l=Wr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ho.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Vo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Go.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Vo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Go.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ho.calc(c),Vo.calc(c),Go.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Wg(i,e){let t=1-i;return t*t*e}function qg(i,e){return 2*(1-i)*i*e}function Xg(i,e){return i*i*e}function Bs(i,e,t,n){return Wg(i,e)+qg(i,t)+Xg(i,n)}function $g(i,e){let t=1-i;return t*t*t*e}function Yg(i,e){let t=1-i;return 3*t*t*i*e}function Zg(i,e){return 3*(1-i)*i*i*e}function Jg(i,e){return i*i*i*e}function Hs(i,e,t,n,s){return $g(i,e)+Yg(i,t)+Zg(i,n)+Jg(i,s)}var Ma=class extends on{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,s.x,r.x,a.x,o.x),Hs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends on{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hs(e,s.x,r.x,a.x,o.x),Hs(e,s.y,r.y,a.y,o.y),Hs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends on{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends on{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends on{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends on{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y),Bs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jh(o,c.x,l.x,h.x,u.x),jh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:Ql,CubicBezierCurve:Ma,CubicBezierCurve3:ec,EllipseCurve:Ys,LineCurve:Sa,LineCurve3:tc,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:nc,SplineCurve:wa}),sc=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},Ta=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ea(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ma(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ys(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Zs=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new A,h=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ke=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function S(){let y=new A,D=new A,R=0,C=(t-e)/n;for(let I=0;I<=r;I++){let E=[],_=I/r,P=_*(t-e)+e;for(let G=0;G<=s;G++){let O=G/s,H=O*c+o,j=Math.sin(H),V=Math.cos(H);D.x=P*j,D.y=-_*n+g,D.z=P*V,u.push(D.x,D.y,D.z),y.set(j,C,V).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-_),E.push(m++)}x.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){let _=x[E][I],P=x[E+1][I],G=x[E+1][I+1],O=x[E][I+1];(e>0||E!==0)&&(h.push(_,P,O),R+=3),(t>0||E!==r-1)&&(h.push(P,G,O),R+=3)}l.addGroup(p,R,0),p+=R}function M(y){let D=m,R=new oe,C=new A,I=0,E=y===!0?e:t,_=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),m++;let P=m;for(let G=0;G<=s;G++){let H=G/s*c+o,j=Math.cos(H),V=Math.sin(H);C.x=E*V,C.y=g*_,C.z=E*j,u.push(C.x,C.y,C.z),d.push(0,_,0),R.x=j*.5+.5,R.y=V*.5*_+.5,f.push(R.x,R.y),m++}for(let G=0;G<s;G++){let O=D+G,H=P+G;y===!0?h.push(H,H+1,O):h.push(H+1,H,O),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vs=class i extends Ke{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qr=new A,Xr=new A,Wo=new A,$r=new Fn,Di=class extends Ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(na*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=$r;if(x.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),$r.getNormal(Wo),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let M=(S+1)%3,y=u[S],D=u[M],R=$r[h[S]],C=$r[h[M]],I=`${y}_${D}`,E=`${D}_${y}`;E in d&&d[E]?(Wo.dot(d[E].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(C.x,C.y,C.z)),d[E]=null):I in d||(d[I]={index0:l[S],index1:l[M],normal:Wo.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];qr.fromBufferAttribute(o,x),Xr.fromBufferAttribute(o,g),f.push(qr.x,qr.y,qr.z),f.push(Xr.x,Xr.y,Xr.z)}this.setAttribute("position",new ht(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Js=class extends Ta{constructor(e){super(e),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ta().fromJSON(s))}return this}},Kg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=nx(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Ks(r,a,t,o,c,f,0),a}};function Lu(i,e,t,n,s){let r,a;if(s===fx(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Qh(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Qh(r,i[r],i[r+1],a);return a&&Fa(a,a.next)&&(Qs(a),a=a.next),a}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fa(t,t.next)||St(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ks(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ox(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Qg(i,n,s,r):jg(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Qs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ex(Ui(i),e,t),Ks(i,e,t,n,s,r,2)):a===2&&tx(i,e,t,n,s,r):Ks(Ui(i),e,t,n,s,r,1);break}}}function jg(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&as(s,o,r,c,a,l,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Qg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=rc(f,m,e,t,n),S=rc(x,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&as(o,h,c,u,l,d,M.x,M.y)&&St(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&as(o,h,c,u,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&as(o,h,c,u,l,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&as(o,h,c,u,l,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ex(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Fa(s,r)&&Du(s,n,n.next,r)&&js(s,r)&&js(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Qs(n),Qs(n.next),n=i=r),n=n.next}while(n!==i);return Ui(n)}function tx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let c=Uu(a,o);a=Ui(a,a.next),c=Ui(c,c.next),Ks(a,e,t,n,s,r,0),Ks(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nx(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Lu(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(cx(l));for(s.sort(ix),r=0;r<s.length;r++)t=sx(s[r],t);return t}function ix(i,e){return i.x-e.x}function sx(i,e){let t=rx(i,e);if(!t)return e;let n=Uu(t,i);return Ui(n,n.next),Ui(t,t.next)}function rx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&as(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),js(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&ax(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function ax(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function ox(i,e,t,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function as(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ux(i,e)&&(js(i,e)&&js(e,i)&&dx(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Fa(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fa(i,e){return i.x===e.x&&i.y===e.y}function Du(i,e,t,n){let s=Zr(St(i,e,t)),r=Zr(St(i,e,n)),a=Zr(St(t,n,i)),o=Zr(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Yr(i,t,e)||r===0&&Yr(i,n,e)||a===0&&Yr(t,i,n)||o===0&&Yr(t,e,n))}function Yr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zr(i){return i>0?1:i<0?-1:0}function ux(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function js(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function dx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uu(i,e){let t=new ac(i.i,i.x,i.y),n=new ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Qh(i,e,t,n){let s=new ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];eu(e),tu(n,e);let a=e.length;t.forEach(eu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,tu(n,t[c]);let o=Kg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function eu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Aa=class i extends Ht{constructor(e=new Js([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:px,M,y=!1,D,R,C,I;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,D=p.computeFrenetFrames(h,!1),R=new A,C=new A,I=new A),d||(g=0,f=0,m=0,x=0);let E=o.extractPoints(l),_=E.shape,P=E.holes;if(!Vs.isClockWise(_)){_=_.reverse();for(let k=0,X=P.length;k<X;k++){let T=P[k];Vs.isClockWise(T)&&(P[k]=T.reverse())}}let O=Vs.triangulateShape(_,P),H=_;for(let k=0,X=P.length;k<X;k++){let T=P[k];_=_.concat(T)}function j(k,X,T){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(X,T)}let V=_.length,ne=O.length;function W(k,X,T){let ge,te,ye,he=k.x-X.x,Fe=k.y-X.y,be=T.x-k.x,w=T.y-k.y,v=he*he+Fe*Fe,z=he*w-Fe*be;if(Math.abs(z)>Number.EPSILON){let J=Math.sqrt(v),ee=Math.sqrt(be*be+w*w),K=X.x-Fe/J,Ae=X.y+he/J,fe=T.x-w/ee,Me=T.y+be/ee,je=((fe-K)*w-(Me-Ae)*be)/(he*w-Fe*be);ge=K+he*je-k.x,te=Ae+Fe*je-k.y;let ie=ge*ge+te*te;if(ie<=2)return new oe(ge,te);ye=Math.sqrt(ie/2)}else{let J=!1;he>Number.EPSILON?be>Number.EPSILON&&(J=!0):he<-Number.EPSILON?be<-Number.EPSILON&&(J=!0):Math.sign(Fe)===Math.sign(w)&&(J=!0),J?(ge=-Fe,te=he,ye=Math.sqrt(v)):(ge=he,te=Fe,ye=Math.sqrt(v/2))}return new oe(ge/ye,te/ye)}let se=[];for(let k=0,X=H.length,T=X-1,ge=k+1;k<X;k++,T++,ge++)T===X&&(T=0),ge===X&&(ge=0),se[k]=W(H[k],H[T],H[ge]);let de=[],Se,Ne=se.concat();for(let k=0,X=P.length;k<X;k++){let T=P[k];Se=[];for(let ge=0,te=T.length,ye=te-1,he=ge+1;ge<te;ge++,ye++,he++)ye===te&&(ye=0),he===te&&(he=0),Se[ge]=W(T[ge],T[ye],T[he]);de.push(Se),Ne=Ne.concat(Se)}for(let k=0;k<g;k++){let X=k/g,T=f*Math.cos(X*Math.PI/2),ge=m*Math.sin(X*Math.PI/2)+x;for(let te=0,ye=H.length;te<ye;te++){let he=j(H[te],se[te],ge);ce(he.x,he.y,-T)}for(let te=0,ye=P.length;te<ye;te++){let he=P[te];Se=de[te];for(let Fe=0,be=he.length;Fe<be;Fe++){let w=j(he[Fe],Se[Fe],ge);ce(w.x,w.y,-T)}}}let nt=m+x;for(let k=0;k<V;k++){let X=d?j(_[k],Ne[k],nt):_[k];y?(C.copy(D.normals[0]).multiplyScalar(X.x),R.copy(D.binormals[0]).multiplyScalar(X.y),I.copy(M[0]).add(C).add(R),ce(I.x,I.y,I.z)):ce(X.x,X.y,0)}for(let k=1;k<=h;k++)for(let X=0;X<V;X++){let T=d?j(_[X],Ne[X],nt):_[X];y?(C.copy(D.normals[k]).multiplyScalar(T.x),R.copy(D.binormals[k]).multiplyScalar(T.y),I.copy(M[k]).add(C).add(R),ce(I.x,I.y,I.z)):ce(T.x,T.y,u/h*k)}for(let k=g-1;k>=0;k--){let X=k/g,T=f*Math.cos(X*Math.PI/2),ge=m*Math.sin(X*Math.PI/2)+x;for(let te=0,ye=H.length;te<ye;te++){let he=j(H[te],se[te],ge);ce(he.x,he.y,u+T)}for(let te=0,ye=P.length;te<ye;te++){let he=P[te];Se=de[te];for(let Fe=0,be=he.length;Fe<be;Fe++){let w=j(he[Fe],Se[Fe],ge);y?ce(w.x,w.y+M[h-1].y,M[h-1].x+T):ce(w.x,w.y,u+T)}}}$(),re();function $(){let k=s.length/3;if(d){let X=0,T=V*X;for(let ge=0;ge<ne;ge++){let te=O[ge];Ue(te[2]+T,te[1]+T,te[0]+T)}X=h+g*2,T=V*X;for(let ge=0;ge<ne;ge++){let te=O[ge];Ue(te[0]+T,te[1]+T,te[2]+T)}}else{for(let X=0;X<ne;X++){let T=O[X];Ue(T[2],T[1],T[0])}for(let X=0;X<ne;X++){let T=O[X];Ue(T[0]+V*h,T[1]+V*h,T[2]+V*h)}}n.addGroup(k,s.length/3-k,0)}function re(){let k=s.length/3,X=0;Te(H,X),X+=H.length;for(let T=0,ge=P.length;T<ge;T++){let te=P[T];Te(te,X),X+=te.length}n.addGroup(k,s.length/3-k,1)}function Te(k,X){let T=k.length;for(;--T>=0;){let ge=T,te=T-1;te<0&&(te=k.length-1);for(let ye=0,he=h+g*2;ye<he;ye++){let Fe=V*ye,be=V*(ye+1),w=X+ge+Fe,v=X+te+Fe,z=X+te+be,J=X+ge+be;He(w,v,z,J)}}}function ce(k,X,T){c.push(k),c.push(X),c.push(T)}function Ue(k,X,T){Oe(k),Oe(X),Oe(T);let ge=s.length/3,te=S.generateTopUV(n,s,ge-3,ge-2,ge-1);Y(te[0]),Y(te[1]),Y(te[2])}function He(k,X,T,ge){Oe(k),Oe(X),Oe(ge),Oe(X),Oe(T),Oe(ge);let te=s.length/3,ye=S.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Y(ye[0]),Y(ye[1]),Y(ye[3]),Y(ye[1]),Y(ye[2]),Y(ye[3])}function Oe(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function Y(k){r.push(k.x),r.push(k.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ic[s.type]().fromJSON(s)),new i(n,e.options)}},px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,c),new oe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new oe(a,1-c),new oe(l,1-u),new oe(d,1-m),new oe(x,1-p)]:[new oe(o,1-c),new oe(h,1-u),new oe(f,1-m),new oe(g,1-p)]}};function mx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ra=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new A,m=new oe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let S=p+g,M=S,y=S+n+1,D=S+n+2,R=S+1;o.push(M,y,R),o.push(y,D,R)}}this.setIndex(o),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var en=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){let R=D/t;u.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(R+y,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let M=h[p][S+1],y=h[p][S],D=h[p+1][S],R=h[p+1][S+1];(p!==0||a>0)&&f.push(M,y,R),(p!==n-1||c<Math.PI)&&f.push(y,D,R)}this.setIndex(f),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ys=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;a.push(x,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yt=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Jr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=e,o=2*t-n;break;case Qc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jc:a=e,c=2*n-t;break;case Qc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+S*a[l+D]+M*a[c+D]+y*a[u+D];return r}},lc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},cc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case Il:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&gx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Il;var Ni=class extends vn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ia;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends vn{};hc.prototype.ValueTypeName="color";var uc=class extends vn{};uc.prototype.ValueTypeName="number";var dc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ft.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ca=class extends vn{InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends vn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=ia;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends vn{};fc.prototype.ValueTypeName="vector";var pc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},xx=new pc,mc=class{constructor(e){this.manager=e!==void 0?e:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pa=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qo=new ct,nu=new A,iu=new A,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(iu),t.updateMatrixWorld(),qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var su=new ct,ks=new A,Xo=new A,gc=class extends Ia{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(e.matrixWorld),n.position.copy(ks),Xo.copy(n.position),Xo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xo),n.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(su)}},La=class extends er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xc=class extends Ia{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ua=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ru(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ru();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ru(){return performance.now()}var Ic="\\[\\]\\.:\\/",vx=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",yx="[^"+Ic.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Lc),bx=/(WCOD+)?/.source.replace("WCOD",yx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Ex=new RegExp("^"+_x+bx+Mx+Sx+"$"),wx=["material","materials","bones","map"],vc=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(e){let t=Ex.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=vc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nx=new Float32Array(1);var au=new ct,Na=class{constructor(e,t,n=0,s=1/0){this.ray=new qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return au.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(e,t=!0,n=[]){return yc(e,this,n,t),n.sort(ou),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yc(e[s],this,n,t);return n.sort(ou),n}};function ou(i,e){return i.distance-e.distance}function yc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)yc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);function qt(i,e,t,n,s){let r=Math.cos(t),a=Math.sin(t);return{x:i+n*r+s*a,z:e-n*a+s*r}}function wn(i,e,t,n,s){let r=n-i,a=s-e,o=Math.cos(t),c=Math.sin(t);return{x:r*o-a*c,z:r*c+a*o}}function Yn(i,e,t,n,s=0){return{cx:i,cz:e,hx:t,hz:n,h:s}}function nr(i,e,t,n,s){let r=qt(i.x,i.z,i.h,e,t);return Yn(r.x,r.z,n,s,i.h)}function fi(i,e,t,n){return Yn((i+e)/2,(t+n)/2,(e-i)/2,(n-t)/2,0)}function Nu(i){let e=Math.cos(i.h),t=Math.sin(i.h);return[{x:e,z:-t},{x:t,z:e}]}function ku(i,e){let t=Nu(i),n=Nu(e),s=e.cx-i.cx,r=e.cz-i.cz,a=[t[0],t[1],n[0],n[1]];for(let o of a){let c=i.hx*Math.abs(t[0].x*o.x+t[0].z*o.z)+i.hz*Math.abs(t[1].x*o.x+t[1].z*o.z),l=e.hx*Math.abs(n[0].x*o.x+n[0].z*o.z)+e.hz*Math.abs(n[1].x*o.x+n[1].z*o.z);if(Math.abs(s*o.x+r*o.z)>c+l)return!1}return!0}function Dc(i,e,t,n=0){let s=wn(i.cx,i.cz,i.h,e,t);return Math.abs(s.x)<=i.hx+n&&Math.abs(s.z)<=i.hz+n}function Ba(i,e,t){let n=wn(i.cx,i.cz,i.h,e,t),s=Math.max(0,Math.abs(n.x)-i.hx),r=Math.max(0,Math.abs(n.z)-i.hz);return Math.hypot(s,r)}function zu(i,e,t,n,s=.002){return i<n-s&&t<e-s}function Tx(i,e){let t=i-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t}function Ha(i,e){let t=Tx(i,e);return t>Math.PI/2&&(t-=Math.PI),t<-Math.PI/2&&(t+=Math.PI),t}var mt=(i,e,t)=>Math.max(e,Math.min(t,i)),ir=(i,e,t)=>i+(e-i)*t;function Ss(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new ba(s);return a.colorSpace=kt,a.anisotropy=4,n&&(a.wrapS=a.wrapT=Gs,a.repeat.set(n[0],n[1])),a}function Ou(){return Ss(512,512,(i,e,t)=>{i.fillStyle="#8d9096",i.fillRect(0,0,e,t);for(let n=0;n<9e3;n++){let s=120+Math.random()*40;i.fillStyle=`rgba(${s},${s},${s+4},${Math.random()*.25})`,i.fillRect(Math.random()*e,Math.random()*t,2,2)}i.strokeStyle="rgba(60,60,60,0.35)",i.lineWidth=2,i.strokeRect(0,0,e,t)},[12,8])}function Tn(i,e={}){let{w:t=512,h:n=256,bg:s="rgba(0,0,0,0)",color:r="#ffffff",font:a="bold 120px sans-serif",border:o=null,sub:c=null,subFont:l="bold 56px sans-serif"}=e;return Ss(t,n,h=>{h.fillStyle=s,h.fillRect(0,0,t,n),o&&(h.strokeStyle=o,h.lineWidth=16,h.strokeRect(8,8,t-16,n-16)),h.fillStyle=r,h.textAlign="center",h.textBaseline="middle",h.font=a,h.fillText(i,t/2,c?n*.4:n/2),c&&(h.font=l,h.fillText(c,t/2,n*.76))})}function Va(i="#f2c200",e="rgba(0,0,0,0)",t=null){return Ss(512,512,(n,s,r)=>{n.fillStyle=e,n.fillRect(0,0,s,r),n.strokeStyle=i,n.lineWidth=34;for(let a=-s;a<s*2;a+=96)n.beginPath(),n.moveTo(a,0),n.lineTo(a+r,r),n.stroke();n.lineWidth=24,n.strokeRect(12,12,s-24,r-24),t&&(n.fillStyle="#111",n.fillRect(56,r/2-70,s-112,140),n.fillStyle=i,n.font="bold 92px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,s/2,r/2+4))})}function Ga(i){return Ss(256,256,(e,t,n)=>{e.fillStyle="#b8874f",e.fillRect(0,0,t,n);for(let s=0;s<1500;s++)e.fillStyle=`rgba(90,60,30,${Math.random()*.12})`,e.fillRect(Math.random()*t,Math.random()*n,3,1);e.fillStyle="rgba(210,190,150,0.8)",e.fillRect(t/2-14,0,28,n),i&&(e.fillStyle="#222",e.font="bold 40px sans-serif",e.textAlign="center",e.fillText(i,t/2,n*.7),e.font="28px sans-serif",e.fillText("\u2191 \u2191",t/2,n*.3))})}function sr(){return Ss(256,64,(i,e,t)=>{i.fillStyle="#c49a63",i.fillRect(0,0,e,t);for(let n=0;n<40;n++){i.strokeStyle=`rgba(110,75,35,${.1+Math.random()*.2})`,i.lineWidth=1+Math.random()*2,i.beginPath();let s=Math.random()*t;i.moveTo(0,s),i.bezierCurveTo(e/3,s+Math.random()*8-4,2*e/3,s+Math.random()*8-4,e,s),i.stroke()}})}function Fu(){return Ss(512,320,(i,e,t)=>{i.fillStyle="#d9d9d9",i.fillRect(0,0,e,t),i.fillStyle="#111",i.font="bold 34px sans-serif",i.fillText("PLAQUE DE CAPACIT\xC9",24,48),i.font="28px sans-serif",i.fillText("Centre de charge : 600 mm",24,100),i.fillText("Hauteur \u2264 3,0 m : 2000 kg",24,150),i.fillText("Hauteur > 3,0 m : 1200 kg",24,200),i.fillText("Lev\xE9e maximale : 4,5 m",24,250),i.fillText("M\xE2t : triplex  \xB7  Propane",24,298)})}var ut={W:1,D:1.2,DECK:.15,POCKET_TOP:.12,STRINGERS:[-.47,0,.47]},Qe={x0:-8.1,bayW:2.7,bays:6,levels:[1.5,3],height:4.4,rows:{A:{zFront:8,zBack:9.1,face:0},B:{zFront:2,zBack:.9,face:Math.PI}}},yn={parking:{minX:-23.3,maxX:-20.7,minZ:-13.4,maxZ:-8},walkway:{minX:-30,maxX:16,minZ:-4.6,maxZ:-3.4},horn:[{minX:-11.2,maxX:-8.6,minZ:2.3,maxZ:7.7},{minX:8.6,maxX:11.2,minZ:2.3,maxZ:7.7}],truckBed:{minX:18,maxX:20.5,minZ:-16,maxZ:-6.5,y:1.3},inclineRamp:null},rr={x:-22,z:-9,h:0},st={x0:20.2,x1:22.8,wallZ:-20.3,yard:-1.25,levX0:20.5,levX1:22.5,lipLen:.45,gap:.2,trailerLen:12,inX0:20.28,inX1:22.72,roof:2.75,panel:{x:23.4,z:-19.9}},ln={x0:14,x1:22,z0:9,z1:12,h:.6},cn={x0:22,x1:29.7,z0:6.5,z1:13.7,h:.6};function Zn(i,e,t){let n=Qe.rows[i],s=Qe.x0+(e+.5)*Qe.bayW,r=(n.zFront+n.zBack)/2,a=t===0?0:Qe.levels[t-1];return{x:s,z:r,y:a,face:n.face,minX:Qe.x0+e*Qe.bayW,maxX:Qe.x0+(e+1)*Qe.bayW,minZ:Math.min(n.zFront,n.zBack),maxZ:Math.max(n.zFront,n.zBack)}}var Uc={};function ze(i,e){return Uc[i]||(Uc[i]=new yt(e)),Uc[i]}function De(i,e,t,n,s=0,r=0,a=0,o=!0){let c=new le(new Lt(i,e,t),n);return c.position.set(s,r,a),c.castShadow=o,c.receiveShadow=!0,c}var Wa=class{constructor(e,t="high"){this.scene=e,this.quality=t,this.staticObstacles=[],this.surfaces=[],this.pallets=[],this.cones=[],this.pedestrians=[],this.falling=[],this.time=0,this.root=new tt,this.exGroup=new tt,e.add(this.root),e.add(this.exGroup),this.pulsers=[],this.build()}addObstacle(e,t,n,s,r,a,o,c){this.staticObstacles.push({obb:fi(e,t,n,s),y0:r,y1:a,kind:o,label:c})}floorDecal(e,t,n,s,r,a=.006){let o=new le(new Vt(t-e,s-n),r);return o.rotation.x=-Math.PI/2,o.position.set((e+t)/2,a,(n+s)/2),o.receiveShadow=!0,this.root.add(o),o}line(e,t,n,s,r=15909376,a=.1){let o=Math.hypot(n-e,s-t),c=new le(new Vt(a,o),ze("line"+r,{color:r,roughness:.6}));c.rotation.x=-Math.PI/2,c.rotation.z=-Math.atan2(n-e,s-t),c.position.set((e+n)/2,.005,(t+s)/2),c.receiveShadow=!0,this.root.add(c)}build(){let e=this.root,t=new yt({map:Ou(),roughness:.92,metalness:0}),n=new le(new Vt(60,34),t);n.rotation.x=-Math.PI/2,n.position.set(0,0,-3),n.receiveShadow=!0,e.add(n);let s=ze("wall",{color:14211806,roughness:.9}),r=new yt({map:Va("#f2c200","#1a1a1a"),roughness:.8}),a=7,o=[[-30.3,-30,-20,14],[30,30.3,-20,14],[-30.3,st.x0,-20.3,-20],[st.x1,30.3,-20.3,-20],[-30.3,30.3,14,14.3]];for(let[d,f,m,x]of o){let g=f-d,p=x-m;e.add(De(g,a,p,s,(d+f)/2,a/2,(m+x)/2,!1));let S=De(g+.02,.6,p+.02,r,(d+f)/2,.3,(m+x)/2,!1);e.add(S),this.addObstacle(d,f,m,x,0,a,"wall","mur")}e.add(De(st.x1-st.x0,a-3.1,.3,s,(st.x0+st.x1)/2,3.1+(a-3.1)/2,-20.15,!1)),this.addObstacle(st.x0,st.x1,-20.3,-20,3.1,a,"wall","linteau de la porte de quai");let c=De(2.8,3.1,.05,ze("door",{color:6122878,roughness:.6,metalness:.4}),26.5,1.55,-19.97,!1);e.add(c);for(let d=1;d<8;d++)e.add(De(2.8,.02,.06,ze("doorline",{color:4608606}),26.5,d*.39,-19.95,!1));let l=ze("roofbeam",{color:7042176,roughness:.7,metalness:.3});for(let d=-24;d<=24;d+=8)e.add(De(.3,.5,34,l,d,6.8,-3,!1));let h=ze("col",{color:10527914,roughness:.9}),u=ze("guard",{color:15909376,roughness:.5});for(let[d,f]of[[-18,4],[18,4],[-6,-17.5],[8,-17.5]])e.add(De(.5,a,.5,h,d,a/2,f)),e.add(De(.8,1,.8,u,d,.5,f)),this.addObstacle(d-.4,d+.4,f-.4,f+.4,0,a,"structure","colonne");this.buildRacks(),this.buildTruck(),this.buildMarkings(),this.buildDecor(),this.buildDock(),this.buildRamp()}buildRacks(){let e=ze("upright",{color:2052008,roughness:.5,metalness:.3}),t=ze("beam",{color:15760384,roughness:.5,metalness:.3}),n=Qe.bays*Qe.bayW;for(let[s,r]of Object.entries(Qe.rows)){let a=Math.min(r.zFront,r.zBack),o=Math.max(r.zFront,r.zBack),c=r.zFront<r.zBack?1:-1;for(let l=0;l<=Qe.bays;l++){let h=Qe.x0+l*Qe.bayW;for(let d of[a+.04,o-.04])this.root.add(De(.09,Qe.height,.09,e,h,Qe.height/2,d)),this.addObstacle(h-.06,h+.06,d-.06,d+.06,0,Qe.height,"rack","montant de palettier");for(let d=.5;d<Qe.height;d+=1)this.root.add(De(.04,.04,o-a-.08,e,h,d,(a+o)/2,!1));let u=r.zFront+(c>0?-.05:.05);this.root.add(De(.2,.4,.12,ze("guard",{}),h,.2,u)),this.addObstacle(h-.1,h+.1,u-.06,u+.06,0,.4,"rack","prot\xE8ge-montant")}for(let l of Qe.levels){for(let h of[r.zFront,r.zBack]){let u=h+c*(h===r.zFront?.04:-.04);this.root.add(De(n,.12,.06,t,Qe.x0+n/2,l-.06,u)),this.addObstacle(Qe.x0,Qe.x0+n,u-.03,u+.03,l-.12,l,"rack","lisse de palettier")}for(let h=0;h<Qe.bays;h++){let u=Zn(s,h,1);this.surfaces.push({obb:fi(u.minX+.08,u.maxX-.08,a+.02,o-.02),y:l,kind:"rack"})}}for(let l=0;l<Qe.bays;l++)for(let h=0;h<=Qe.levels.length;h++){let u=Zn(s,l,h),d=Tn(`${s}${l+1}-${h+1}`,{w:256,h:96,bg:"#ffffff",color:"#111",font:"bold 64px sans-serif"}),f=new le(new Vt(.5,.19),new Bt({map:d})),m=h===0?.6:Qe.levels[h-1]-.06,x=r.zFront+(c>0?-.075:.075);f.position.set(u.x,m,x),f.rotation.y=r.face===0?Math.PI:0,this.root.add(f)}}}buildTruck(){let e=yn.truckBed,t=ze("bed",{color:4869973,roughness:.7,metalness:.4}),n=new yt({map:sr(),roughness:.9}),s=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,a=e.maxX-e.minX,o=e.maxZ-e.minZ;this.root.add(De(a,.25,o,t,s,e.y-.125,r));let c=De(a-.05,.02,o-.05,n,s,e.y+.001,r);this.root.add(c),this.root.add(De(a*.8,e.y-.6,o*.9,ze("chassis",{color:2236962,roughness:.8}),s,(e.y-.25)/2+.35,r));let l=ze("tire",{color:1447446,roughness:.95});for(let m of[e.minZ+1.2,e.minZ+2.3,e.maxZ-1.2])for(let x of[e.minX+.25,e.maxX-.25]){let g=new le(new Ke(.5,.5,.35,20),l);g.rotation.z=Math.PI/2,g.position.set(x,.5,m),g.castShadow=!0,this.root.add(g)}let h=ze("cab",{color:11740717,roughness:.5,metalness:.3}),u=e.maxZ,d=e.maxZ+1.9;this.root.add(De(a,2.6,d-u,h,s,.5+1.3,(u+d)/2));let f=De(a*.9,.9,.05,ze("glass",{color:2241348,roughness:.1,metalness:.6}),s,2.5,d+.01,!1);this.root.add(f);for(let m of[e.minX+.25,e.maxX-.25]){let x=new le(new Ke(.5,.5,.35,20),l);x.rotation.z=Math.PI/2,x.position.set(m,.5,u+1),this.root.add(x)}this.root.add(De(.3,.25,.3,ze("guard",{}),e.minX-.05,.125,e.minZ+.6)),this.addObstacle(e.minX,e.maxX,e.minZ,e.maxZ,0,e.y,"truck","plateau du camion"),this.addObstacle(e.minX,e.maxX,u,d,0,3.2,"truck","cabine du camion"),this.surfaces.push({obb:fi(e.minX+.05,e.maxX-.05,e.minZ+.05,e.maxZ-.05),y:e.y,kind:"truck"})}buildMarkings(){let e=yn,t=ze("walk",{color:3055183,roughness:.7}),n=e.walkway;this.floorDecal(n.minX,n.maxX,n.minZ,n.maxZ,t,.004);let s=Tn("PI\xC9TONS",{w:512,h:128,color:"#ffffff",font:"bold 90px sans-serif"});for(let h=-26;h<15;h+=10){let u=this.floorDecal(h-1.2,h+1.2,n.minZ+.2,n.maxZ-.2,new yt({map:s,transparent:!0}),.007);u.rotation.z=Math.PI}this.line(n.minX,n.minZ,n.maxX,n.minZ,16777215,.08),this.line(n.minX,n.maxZ,n.maxX,n.maxZ,16777215,.08);let r=Va("#f2c200","rgba(0,0,0,0)","KLAXON");for(let h of e.horn)this.floorDecal(h.minX,h.maxX,h.minZ,h.maxZ,new yt({map:r,transparent:!0}),.006);for(let[h,u,d]of[[-11.8,1.6,Math.PI/2],[11.8,1.6,-Math.PI/2]])this.sign(h,u,d,"KLAXONNEZ","#c0392b");let a=e.parking;this.line(a.minX,a.minZ,a.minX,a.maxZ),this.line(a.maxX,a.minZ,a.maxX,a.maxZ),this.line(a.minX,a.minZ,a.maxX,a.minZ);let o=Tn("P",{w:256,h:256,color:"#f2c200",font:"bold 200px sans-serif"});this.floorDecal(a.minX+.4,a.maxX-.4,a.minZ+.3,a.minZ+2.1,new yt({map:o,transparent:!0}),.007).rotation.z=Math.PI;let c=Qe.x0,l=Qe.x0+Qe.bays*Qe.bayW;this.line(c,7.85,l,7.85,15909376,.08),this.line(c,2.15,l,2.15,15909376,.08),this.line(-28,-2.6,16,-2.6,15909376,.12),this.line(-28,-5.4,16,-5.4,15909376,.12),this.sign(-20,-2.2,Math.PI,"MAX 8 km/h","#1f4fa8")}buildDock(){let e=st,t=this.root,n=ze("dockconc",{color:10132898,roughness:.95}),s=ze("asphalt",{color:3816769,roughness:1}),r=new le(new Vt(80,30),s);r.rotation.x=-Math.PI/2,r.position.set(0,e.yard,-35.3),r.receiveShadow=!0,t.add(r),t.add(De(60.6,-e.yard,.3,n,0,e.yard/2,-20.15,!1)),t.add(De(e.x1-e.x0,.01,.12,ze("line15909376",{color:15909376}),(e.x0+e.x1)/2,.006,-19.92));let a=new yt({map:Va("#f2c200","rgba(0,0,0,0)","QUAI 1"),transparent:!0});this.floorDecal(e.x0-.4,e.x1+.4,-19.9,-16.9,a,.006);for(let f of[e.x0-.15,e.x1+.15])t.add(De(.25,.35,.18,ze("bumper",{color:1118481,roughness:1}),f,-.3,-20.39));let o=ze("levsteel",{color:7239036,metalness:.6,roughness:.5}),c=e.levX1-e.levX0;t.add(De(c,.02,1.9,o,(e.levX0+e.levX1)/2,.01,-19.15));for(let f=0;f<9;f++)t.add(De(c-.1,.006,.03,ze("levtread",{color:4936023}),(e.levX0+e.levX1)/2,.023,-19.95+f*.2));this.levLip=new tt,this.levLip.position.set((e.levX0+e.levX1)/2,0,e.wallZ);let l=De(c,.03,e.lipLen,o,0,-.015,-e.lipLen/2);this.levLip.add(l),t.add(this.levLip);let h=e.panel;t.add(De(.35,.5,.1,ze("panelbox",{color:2832970}),h.x,1.35,h.z)),this.lightRed=new le(new en(.05,12,8),new yt({color:5570560,emissive:16719904,emissiveIntensity:1})),this.lightGreen=new le(new en(.05,12,8),new yt({color:17408,emissive:2162496,emissiveIntensity:0})),this.lightRed.position.set(h.x-.08,1.48,h.z+.06),this.lightGreen.position.set(h.x+.08,1.48,h.z+.06),t.add(this.lightRed,this.lightGreen);let u=Tn("QUAI 1",{w:256,h:96,bg:"#2b3a4a",color:"#ffffff",font:"bold 56px sans-serif"}),d=new le(new Vt(.3,.11),new Bt({map:u}));d.position.set(h.x,1.25,h.z+.051),t.add(d),this.addObstacle(h.x-.2,h.x+.2,h.z-.1,h.z+.1,.9,1.7,"structure","poste de commande du quai"),this.sign(24.4,-18.6,Math.PI,"CALES / RETENUE","#c0392b"),this.trailer=this.buildTrailer(),t.add(this.trailer),this.dock={trailer:!0,locked:!1,leveler:0,levTarget:0,offset:0,pull:0,tractor:!1,lastCreep:-9},this.updateDock(0,null)}buildTrailer(){let e=st,t=new tt,n=ze("trwhite",{color:15330543,roughness:.6}),s=ze("trgrey",{color:5922920,metalness:.5,roughness:.5}),r=ze("trdark",{color:1842204,roughness:.9}),a=new yt({map:sr(),roughness:.9}),o=e.trailerLen,c=2.6,l=e.roof;t.add(De(c,.25,o,s,0,-.125,-o/2)),t.add(De(c-.16,.01,o-.1,a,0,.002,-o/2));for(let f of[-1,1])t.add(De(.08,l,o,n,f*(c/2-.04),l/2,-o/2));t.add(De(c,l,.08,n,0,l/2,-o+.04)),t.add(De(c,.08,o,n,0,l+.04,-o/2));for(let f of[-1,1])t.add(De(.12,l+.1,.12,s,f*(c/2-.06),l/2,-.06));t.add(De(c,.14,.12,s,0,l+.02,-.06));for(let f of[-1,1]){let m=De(.04,l-.1,c/2,n,f*(c/2+.03),l/2,-c/4-.05);t.add(m)}t.add(De(2.3,.12,.12,s,0,-.75,-.35));for(let f of[-1,1])t.add(De(.2,.08,.04,ze("trlight",{color:16720418,emissive:8912896}),f*1.05,-.35,0));let h=new Ke(.5,.5,.28,18);for(let f of[-1.8,-3.1])for(let m of[-1,1])for(let x of[.55,.88]){let g=new le(h,r);g.rotation.z=Math.PI/2,g.position.set(m*x,e.yard+.5,f),g.castShadow=!0,t.add(g)}t.add(De(2,.3,3.2,s,0,e.yard+.95,-2.45));for(let f of[-1,1])t.add(De(.1,-e.yard-.25,.1,s,f*.9,(e.yard-.25)/2,-o+2));this.tractor=new tt;let u=ze("tractor",{color:11740717,metalness:.3,roughness:.5});this.tractor.add(De(2.5,2.6,2.4,u,0,e.yard+2,-o-2.6)),this.tractor.add(De(2.5,1,3,s,0,e.yard+.9,-o-.9));for(let f of[-o-1,-o-3.2])for(let m of[-1,1]){let x=new le(h,r);x.rotation.z=Math.PI/2,x.position.set(m*1.05,e.yard+.5,f),this.tractor.add(x)}this.tractor.visible=!1,t.add(this.tractor);let d=new La(16773590,9,15,1);return d.position.set(0,2.5,-6),t.add(d),t}dockToggleLock(){return this.dock.locked=!this.dock.locked,this.dock.locked}dockToggleLeveler(){let e=this.dock;return e.levTarget=e.levTarget?0:1,e.levTarget}dockReset(e={}){Object.assign(this.dock,{trailer:!0,locked:!1,leveler:0,levTarget:0,offset:0,pull:0,tractor:!1,lastCreep:-9},e),e.leveler&&(this.dock.levTarget=this.dock.leveler),this.updateDock(0,null)}trailerRearZ(){return st.wallZ-st.gap-this.dock.offset}inTrailer(e,t){return e>st.inX0-.3&&e<st.inX1+.3&&t<st.wallZ}updateDock(e,t){let n=this.dock;n.pull&&(n.offset+=n.pull*e),t&&n.trailer&&!n.locked&&this.inTrailer(t.x,t.z)&&Math.abs(t.accLong||0)>2.2&&this.time-n.lastCreep>.8&&(n.lastCreep=this.time,n.offset+=.06,this.onDockEvent&&this.onDockEvent("trailer_moved",{offset:n.offset})),n.leveler+=Math.sign(n.levTarget-n.leveler)*Math.min(Math.abs(n.levTarget-n.leveler),e*.6);let s=n.trailer&&n.offset<.25,a=(1-n.leveler*(s?1:0))*(Math.PI/2)+(n.leveler>0&&!s?.2:0);this.levLip.rotation.x=-a,this.trailer.visible=n.trailer,this.trailer.position.set((st.x0+st.x1)/2,0,this.trailerRearZ()),this.tractor.visible=n.tractor,this.lightGreen.material.emissiveIntensity=n.locked?1.4:.05,this.lightRed.material.emissiveIntensity=n.locked?.05:1.4}groundAt(e,t){let n=st,s=this.dock;if(t<n.wallZ){if(s&&s.leveler>.95&&s.trailer&&s.offset<.25&&e>n.levX0&&e<n.levX1&&t>=n.wallZ-n.lipLen)return 0;if(s&&s.trailer){let o=this.trailerRearZ();if(e>n.inX0&&e<n.inX1&&t<=o&&t>=o-n.trailerLen)return 0}return n.yard}let r=cn,a=ln;return e>=r.x0&&e<=r.x1&&t>=r.z0&&t<=r.z1?r.h:e>=a.x0&&e<=a.x1&&t>=a.z0&&t<=a.z1?a.h*(e-a.x0)/(a.x1-a.x0):0}onRamp(e,t){let n=ln;return e>=n.x0-.3&&e<=n.x1+.3&&t>=n.z0-.3&&t<=n.z1+.3}trailerObstacles(){let e=this.dock,t=st;if(!e||!e.trailer)return[];let n=this.trailerRearZ(),s=n-t.trailerLen,r=(a,o,c,l,h,u,d)=>({obb:fi(a,o,c,l),y0:h,y1:u,kind:"truck",label:d});return[r(t.x0,t.inX0,s,n,0,t.roof,"paroi de la remorque"),r(t.inX1,t.x1,s,n,0,t.roof,"paroi de la remorque"),r(t.x0,t.x1,s-.08,s,0,t.roof,"paroi avant de la remorque"),r(t.x0,t.x1,s,n,t.roof,t.roof+.1,"toit de la remorque")]}buildRamp(){let e=ln,t=cn,n=this.root,s=ze("rampconc",{color:10790827,roughness:.95}),r=e.x1-e.x0,a=new Js;a.moveTo(0,0),a.lineTo(r,0),a.lineTo(r,e.h),a.lineTo(0,0);let o=new le(new Aa(a,{depth:e.z1-e.z0,bevelEnabled:!1}),s);o.position.set(e.x0,0,e.z0),o.receiveShadow=o.castShadow=!0,n.add(o);let c=Math.atan2(e.h,r);for(let u=1;u<16;u++){let d=e.x0+u*r/16;n.add(De(.06,.012,e.z1-e.z0-.3,ze("rampgroove",{color:8224902}),d,e.h*(d-e.x0)/r+.006,(e.z0+e.z1)/2,!1))}for(let u of[e.z0-.06,e.z1+.06]){let d=De(Math.hypot(r,e.h),.18,.12,ze("guard",{}),(e.x0+e.x1)/2,e.h/2+.09,u);d.rotation.z=c,n.add(d),this.addObstacle(e.x0,e.x1,u-.06,u+.06,0,e.h+.2,"structure","bordure de la rampe")}n.add(De(t.x1-t.x0,t.h,t.z1-t.z0,s,(t.x0+t.x1)/2,t.h/2,(t.z0+t.z1)/2)),this.addObstacle(t.x0,t.x1,t.z0,t.z0+.1,0,t.h,"structure","bord de la plateforme"),this.addObstacle(t.x0,t.x1,t.z1-.1,t.z1,0,t.h,"structure","bord de la plateforme"),this.addObstacle(t.x0,t.x0+.1,t.z0,e.z0,0,t.h,"structure","bord de la plateforme"),this.addObstacle(t.x0,t.x0+.1,e.z1,t.z1,0,t.h,"structure","bord de la plateforme"),this.surfaces.push({obb:fi(t.x0+.1,t.x1-.1,t.z0+.1,t.z1-.1),y:t.h,kind:"platform"});let l=ze("guard",{}),h=(u,d,f,m)=>{let x=Math.hypot(f-u,m-d),g=Math.atan2(f-u,m-d);for(let S of[t.h+.5,t.h+1]){let M=De(.05,.05,x,l,(u+f)/2,S,(d+m)/2);M.rotation.y=g,n.add(M)}let p=Math.max(2,Math.round(x/1.5)+1);for(let S=0;S<p;S++){let M=S/(p-1);n.add(De(.06,1.05,.06,l,u+(f-u)*M,t.h+.52,d+(m-d)*M))}this.addObstacle(Math.min(u,f)-.05,Math.max(u,f)+.05,Math.min(d,m)-.05,Math.max(d,m)+.05,t.h,t.h+1.1,"structure","garde-corps")};h(t.x0+.05,t.z0+.05,t.x1-.05,t.z0+.05),h(t.x0+.05,t.z1-.05,t.x1-.05,t.z1-.05),h(t.x0+.05,t.z0+.05,t.x0+.05,e.z0-.15),h(t.x0+.05,e.z1+.15,t.x0+.05,t.z1-.05),this.sign(13.2,8.6,-Math.PI/2,"PENTE 7,5 %","#1f4fa8"),this.sign(13.2,12.4,-Math.PI/2,"CHARGE EN AMONT","#c0392b")}sign(e,t,n,s,r){let a=ze("pole",{color:8947848,metalness:.6,roughness:.4}),o=De(.06,2.2,.06,a,e,1.1,t);this.root.add(o);let c=Tn(s,{w:512,h:256,bg:r,color:"#ffffff",font:"bold 84px sans-serif",border:"#ffffff"});for(let l of[0,Math.PI]){let h=new le(new Vt(1,.5),new yt({map:c}));h.position.set(e,2.3,t),h.rotation.y=n+l,this.root.add(h)}this.addObstacle(e-.08,e+.08,t-.08,t+.08,0,2.6,"structure","poteau de signalisation")}buildDecor(){let e=ze("cage",{color:10134445,roughness:.5,metalness:.6,wireframe:!0}),t=De(2.2,2,1.2,e,-27.5,1,11.5,!1);this.root.add(t);let n=ze("tank",{color:15132390,roughness:.4,metalness:.5});for(let s=0;s<4;s++){let r=new le(new Ke(.18,.18,.75,16),n);r.rotation.z=Math.PI/2,r.position.set(-28.2+s*.45,.25+s%2*.4,11.5),this.root.add(r)}this.addObstacle(-28.7,-26.3,10.8,12.2,0,2,"structure","cage \xE0 propane"),this.sign(-25.6,10.6,Math.PI,"PROPANE","#c0392b");for(let s=0;s<4;s++)this.decorStack(-26+s*1.4,4,2)}decorStack(e,t,n){let s=ze("woodd",{color:12094293,roughness:.9}),r=new yt({map:Ga(""),roughness:.9}),a=0;for(let o=0;o<n;o++)this.root.add(De(1,.15,1.2,s,e,a+.075,t)),this.root.add(De(.95,.9,1.1,r,e,a+.15+.45,t)),a+=1.05;this.addObstacle(e-.5,e+.5,t-.6,t+.6,0,a,"pallet","palettes entrepos\xE9es")}clearExercise(){for(let e of this.pallets)this.scene.remove(e.mesh);for(let e of this.cones)this.exGroup.remove(e.mesh);for(let e of this.pedestrians)this.scene.remove(e.mesh);for(this.pallets=[],this.cones=[],this.pedestrians=[],this.falling=[],this.pulsers=[];this.exGroup.children.length;)this.exGroup.remove(this.exGroup.children[0])}addPallet({id:e,x:t,z:n,h:s=0,baseY:r=0,mass:a=600,load:o="boxes",loadH:c=.9,color:l=null,len:h=4.2,unstable:u=null}){let d=new tt,f=ze("wood",{map:sr(),roughness:.9});for(let S of ut.STRINGERS)d.add(De(.06,.12,ut.D,f,S,.06,0));for(let S=0;S<7;S++){let M=-ut.D/2+.06+S*((ut.D-.12)/6);d.add(De(ut.W,.03,.12,f,0,.135,M))}let m=ut.DECK;if(o==="boxes"){let S=new yt({map:Ga(e),roughness:.9});d.add(De(.95,c,1.1,S,0,ut.DECK+c/2,0));let M=new le(new Lt(.97,c*.9,1.12),new yt({color:16777215,transparent:!0,opacity:.18,roughness:.2}));M.position.y=ut.DECK+c*.5,d.add(M),m+=c}else if(o==="drums"){let S=ze("drum"+(l||2254506),{color:l||2254506,roughness:.4,metalness:.5});for(let[M,y]of[[-.24,-.3],[.24,-.3],[-.24,.3],[.24,.3]]){let D=new le(new Ke(.22,.22,c,18),S);D.position.set(M,ut.DECK+c/2,y),D.castShadow=!0,d.add(D)}m+=c}else if(o==="blocks"){let S=ze("blocks",{color:9342606,roughness:.95});d.add(De(.95,c,1.15,S,0,ut.DECK+c/2,0)),m+=c}else if(o==="long"){let S=ze("lumber",{map:sr(),color:14729354,roughness:.85}),M=ze("steelband",{color:3159098,roughness:.4,metalness:.7}),y=3,D=5,R=c/y,C=.9/D;for(let E=0;E<y;E++)for(let _=0;_<D;_++)d.add(De(h,R*.94,C*.94,S,0,ut.DECK+R*(E+.5),-.45+C*(_+.5)));for(let E of[-h*.35,.55,-.55,h*.35])d.add(De(.04,c+.02,.93,M,E,ut.DECK+c/2,0));let I=ze("flagred",{color:14688288,roughness:.6,side:rn});for(let E of[-1,1]){let _=new le(new Vt(.3,.3),I);_.position.set(E*(h/2+.02),ut.DECK+c-.1,0),_.rotation.y=Math.PI/2,d.add(_)}m+=c}else if(o==="unstable"){let S=new yt({map:Ga(e),roughness:.9}),M=4,y=c/M,D=[[0,0,.42,1],[.04,-.05,.4,.95],[-.05,.06,.38,.9],[.06,.02,.32,.7]];for(let R=0;R<M;R++){let[C,I,E,_]=D[R];for(let P of[-1,1])d.add(De(E*.98,y*.97,_,S,C+P*E/2,ut.DECK+y*(R+.5),I))}m+=c}let x=Tn(e,{w:256,h:128,bg:"#ffffff",color:"#111",font:"bold 54px sans-serif",sub:`${a} kg`,subFont:"bold 40px sans-serif",border:"#c0392b"}),g=new Ii(new ui({map:x,depthTest:!0}));g.scale.set(.7,.35,1),g.position.set(0,m+.3,0),d.add(g),this.scene.add(d);let p={id:e,x:t,z:n,h:s,baseY:r,mass:a,height:m,mesh:d,carried:!1,tilt:0,sprite:g,load:o};return o==="long"&&(p.w=h),u&&(p.unstable=Object.assign({lat:1,lon:2,over:0},u)),p.obb=()=>Yn(p.x,p.z,(p.w||ut.W)/2,ut.D/2,p.h),this.pallets.push(p),this.syncPallet(p),p}syncPallet(e){e.mesh.position.set(e.x,e.baseY,e.z),e.mesh.quaternion.identity(),e.mesh.rotation.set(0,0,0),e.mesh.rotation.order="YXZ",e.mesh.rotation.y=e.h,e.mesh.rotation.x=-e.tilt}addCone(e,t){let n=new tt,s=new le(new vs(.17,.7,20),ze("cone",{color:16734720,roughness:.6}));s.position.y=.35,s.castShadow=!0,n.add(s);let r=new le(new Ke(.095,.115,.1,20),ze("white",{color:16777215}));r.position.y=.42,n.add(r);let a=De(.38,.03,.38,ze("coneb",{color:2236962}),0,.015,0);n.add(a),n.position.set(e,0,t),this.exGroup.add(n);let o={x:e,z:t,mesh:n,knocked:!1,fall:0,fallDir:0};return this.cones.push(o),o}knockCone(e,t,n){e.knocked=!0,e.fallDir=Math.atan2(t,n)}addPedestrian(e,t=1.1,n=16742912){let s=new tt,r=new le(new Ke(.2,.17,.7,12),ze("vest"+n,{color:n,roughness:.6,emissive:n,emissiveIntensity:.15}));r.position.y=1.15,s.add(r);let a=new le(new Ke(.205,.19,.06,12),ze("refl",{color:15658734,emissive:7829367}));a.position.y=1.05,s.add(a);let o=new le(new en(.13,14,10),ze("skin",{color:14263162}));o.position.y=1.65,s.add(o);let c=new le(new en(.145,14,8,0,Math.PI*2,0,Math.PI/2),ze("helmet",{color:16777215}));c.position.y=1.68,s.add(c);let l=ze("pants",{color:2241365}),h=[];for(let d of[-.09,.09]){let f=new le(new Lt(.12,.8,.14),l);f.geometry.translate(0,-.4,0),f.position.set(d,.8,0),f.castShadow=!0,s.add(f),h.push(f)}r.castShadow=o.castShadow=!0,this.scene.add(s);let u={path:e,idx:1,x:e[0][0],z:e[0][1],h:0,speed:t,mesh:s,legs:h,phase:0,waiting:!1,scripted:!1};return this.pedestrians.push(u),u}addTargetZone(e,t,n,s,r="ZONE"){let a=new tt,o=new le(new Vt(t-e,s-n),new Bt({color:2600544,transparent:!0,opacity:.28,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set((e+t)/2,.012,(n+s)/2),a.add(o);let c=new Li(new Di(new Lt(t-e,.02,s-n)),new di({color:3066993}));c.position.copy(o.position),a.add(c);let l=Tn(r,{w:512,h:128,color:"#2ecc71",font:"bold 80px sans-serif"}),h=new Ii(new ui({map:l,transparent:!0}));return h.scale.set(2,.5,1),h.position.set((e+t)/2,2.3,(n+s)/2),a.add(h),this.exGroup.add(a),this.pulsers.push(o.material),{minX:e,maxX:t,minZ:n,maxZ:s,group:a,obb:fi(e,t,n,s)}}addBayHighlight(e,t,n,s){let r=Zn(e,t,n),a=1.2,o=new Lt(r.maxX-r.minX-.2,a,r.maxZ-r.minZ),c=new le(o,new Bt({color:3066993,transparent:!0,opacity:.18,depthWrite:!1}));c.position.set(r.x,r.y+a/2+.01,r.z),this.exGroup.add(c);let l=new Li(new Di(o),new di({color:3066993}));if(l.position.copy(c.position),this.exGroup.add(l),this.pulsers.push(c.material),s){let h=Tn(s,{w:512,h:128,color:"#2ecc71",font:"bold 80px sans-serif"}),u=new Ii(new ui({map:h,transparent:!0}));u.scale.set(2,.5,1),u.position.set(r.x,r.y+a+.5,r.z),this.exGroup.add(u)}return{...r,row:e,bay:t,level:n,mesh:c,edges:l}}addCheckpoint(e,t,n){let s=new tt,r=new le(new Ra(1.15,1.4,40),new Bt({color:3447003,transparent:!0,opacity:.8,side:rn}));r.rotation.x=-Math.PI/2,r.position.y=.015,s.add(r);let a=new le(new Ke(.06,.06,2.5,8),new Bt({color:3447003,transparent:!0,opacity:.6}));a.position.y=1.25,s.add(a);let o=Tn(String(n),{w:128,h:128,color:"#ffffff",bg:"#3498db",font:"bold 90px sans-serif"}),c=new Ii(new ui({map:o}));return c.scale.set(.6,.6,1),c.position.y=2.8,s.add(c),s.position.set(e,0,t),this.exGroup.add(s),{x:e,z:t,group:s,ring:r,beacon:a,done:!1}}setCheckpointState(e,t){let n=t==="done"?3066993:t==="active"?15844367:3447003;e.ring.material.color.setHex(n),e.beacon.material.color.setHex(n),e.group.visible=t!=="hidden"}getObstacles(e){let t=this.staticObstacles.slice();for(let n of this.trailerObstacles())t.push(n);for(let n of this.pallets)if(!(n.carried||n.falling||n===e)){if(n.fallen){let s=n.fallBox;t.push({obb:fi(s.minX,s.maxX,s.minZ,s.maxZ),y0:0,y1:s.maxY,kind:"pallet",ref:n,label:"charge tomb\xE9e"});continue}t.push({obb:n.obb(),y0:n.baseY,y1:n.baseY+n.height,kind:"pallet",ref:n,label:`palette ${n.id}`})}for(let n of this.cones)n.knocked||t.push({obb:Yn(n.x,n.z,.19,.19,0),y0:0,y1:.7,kind:"cone",ref:n,label:"c\xF4ne"});for(let n of this.pedestrians)t.push({obb:Yn(n.x,n.z,.25,.25,n.h),y0:0,y1:1.8,kind:"pedestrian",ref:n,label:"pi\xE9ton"});return t}supportHeight(e,t,n){let s=this.groundAt(e.cx,e.cz);for(let r of this.surfaces)r.y<=t+.001&&r.y>s&&Dc(r.obb,e.cx,e.cz)&&(s=r.y);for(let r of this.pallets){if(r===n||r.carried)continue;let a=r.baseY+r.height;a<=t+.001&&a>s&&Dc(r.obb(),e.cx,e.cz,-.1)&&(s=a)}return s}addFalling(e,t){t.groundAt=(n,s)=>this.groundAt(n,s),e.falling=!0,this.falling.push({p:e,body:t})}updateFalling(e){for(let t of this.falling){let{p:n,body:s}=t;s.step(e),s.originWorld(n.mesh.position),n.mesh.quaternion.copy(s.q);for(let r of s.impacts)this.onImpact&&this.onImpact(r);s.impacts.length=0,s.asleep&&(n.falling=!1,n.fallen=!0,n.fallBox=s.footprint(),n.x=(n.fallBox.minX+n.fallBox.maxX)/2,n.z=(n.fallBox.minZ+n.fallBox.maxZ)/2,n.baseY=0,t.done=!0)}this.falling=this.falling.filter(t=>!t.done)}update(e,t){this.time+=e,this.updateFalling(e),this.dock&&this.updateDock(e,t);let n=.18+.12*Math.sin(this.time*4);for(let s of this.pulsers)s.opacity=n;for(let s of this.cones)s.knocked&&s.fall<Math.PI/2-.15&&(s.fall=Math.min(Math.PI/2-.15,s.fall+e*6),s.mesh.rotation.set(0,0,0),s.mesh.rotation.order="YXZ",s.mesh.rotation.y=s.fallDir,s.mesh.rotation.x=s.fall);for(let s of this.pedestrians)(!s.scripted||s.stopped)&&this.updatePedestrian(s,e,t)}updatePedestrian(e,t,n){if(e.stopped){e.mesh.position.set(e.x,0,e.z);return}let s=e.path[e.idx],r=s[0]-e.x,a=s[1]-e.z,o=Math.hypot(r,a),c=!1;if(n&&!e.scripted){let u=Ba(n.chassisOBB(),e.x,e.z);u<1.6&&(c=!0),e.waiting&&u<3&&(c=!0)}if(e.waiting=c,o<.1)e.idx=(e.idx+1)%e.path.length,e.pause&&(e.pauseT=e.pause);else if(e.pauseT>0)e.pauseT-=t;else if(!c){let u=Math.min(o,e.speed*t);e.x+=r/o*u,e.z+=a/o*u,e.h=Math.atan2(r,a),e.phase+=t*e.speed*6}let l=!c&&!(e.pauseT>0)&&o>=.1,h=l?Math.sin(e.phase)*.5:0;e.legs[0].rotation.x=h,e.legs[1].rotation.x=-h,e.mesh.position.set(e.x,l?Math.abs(Math.sin(e.phase))*.03:0,e.z),e.mesh.rotation.y=e.h}knockPedestrian(e){e.stopped=!0,e.mesh.rotation.x=-Math.PI/2+.1,e.mesh.position.y=.2}inRect(e,t,n){return t>=e.minX&&t<=e.maxX&&n>=e.minZ&&n<=e.maxZ}palletInRect(e,t){return this.inRect(t,e.x,e.z)}localOf(e,t,n){return wn(e.x,e.z,e.h,t,n)}};var Yt={g:9.81,truck:{m:3600,h:.7,z:-.85},carriage:{m:300,dh:.4,z:.5},halfTrack:.47,rearPivot:1.6,gyration:.6,muLoad:.3,muGround:.55};function Xa(i,e){let t=Yt,n=[{m:t.truck.m,h:t.truck.h,z:t.truck.z},{m:t.carriage.m,h:i+t.carriage.dh,z:t.carriage.z}];e&&n.push({m:e.m,h:e.h,z:e.z});let s=0,r=0,a=0;for(let x of n)s+=x.m,r+=x.m*x.h,a+=x.m*x.z;let o=r/s,c=a/s,l=t.halfTrack,h=t.rearPivot,u=Math.max(.02,l*(h+c)/Math.hypot(l,h)),d=t.g*u/o,f=0,m=0;for(let x of n)x.z>0?f+=x.m*x.z:m+=x.m*-x.z;return{m:s,hc:o,zc:c,dLat:u,aLatLimit:d,mFront:f,mRear:m,parts:n}}function ar(i,e){return(Yt.g*i.mFront+Math.max(0,e)*i.m*i.hc)/Math.max(1,Yt.g*i.mRear)}function $a(i,e,t,n,s=Yt.gyration){let r=Math.cos(i),a=Math.sin(i),o=n*(e*a+t*r),c=Yt.g*(e*r-t*a);return(o-c)/(s*s+e*e+t*t)}var Es=new A,qa=class{constructor({mass:e,size:t,com:n,position:s,quaternion:r,velocity:a,angularVelocity:o}){this.m=e,this.size=t.clone(),this.com=n.clone(),this.pos=s.clone(),this.q=r.clone(),this.v=a.clone(),this.w=o.clone();let[c,l,h]=[t.x,t.y,t.z];this.Ibody=new A(e*(l*l+h*h)/12,e*(c*c+h*h)/12,e*(c*c+l*l)/12),this.corners=[];for(let u of[-.5,.5])for(let d of[0,1])for(let f of[-.5,.5])this.corners.push(new A(u*c,d*l,f*h).sub(n));this.asleep=!1,this.restT=0,this.impacts=[]}invI(e){let t=this.q.clone().invert(),n=e.clone().applyQuaternion(t);return n.set(n.x/this.Ibody.x,n.y/this.Ibody.y,n.z/this.Ibody.z),n.applyQuaternion(this.q)}invMass(e,t){let n=e.clone().cross(t);return 1/this.m+t.dot(this.invI(n).cross(e))}step(e){if(this.asleep)return;let t=8,n=e/t;for(let s=0;s<t;s++){this.v.y-=Yt.g*n,this.pos.addScaledVector(this.v,n);let r=new Ft(this.w.x*n*.5,this.w.y*n*.5,this.w.z*n*.5,0).multiply(this.q);this.q.set(this.q.x+r.x,this.q.y+r.y,this.q.z+r.z,this.q.w+r.w).normalize(),this.contacts()}this.v.length()<.08&&this.w.length()<.15?(this.restT+=e,this.restT>.6&&(this.asleep=!0,this.v.set(0,0,0),this.w.set(0,0,0))):this.restT=0}contacts(){let t=Yt.muGround,n=new A(0,1,0),s=0;for(let r=0;r<2;r++)for(let a of this.corners){let o=a.clone().applyQuaternion(this.q),c=this.groundAt?this.groundAt(this.pos.x+o.x,this.pos.z+o.z):0,l=this.pos.y+o.y-c;if(l>=0)continue;s=Math.min(s,l);let h=this.w.clone().cross(o).add(this.v);if(h.y>=0)continue;let u=-(1+.15)*h.y/this.invMass(o,n);-h.y>1.5&&r===0&&this.impacts.push(-h.y),this.applyImpulse(n.clone().multiplyScalar(u),o);let d=this.w.clone().cross(o).add(this.v),f=new A(d.x,0,d.z),m=f.length();if(m>1e-4){let x=f.multiplyScalar(1/m),g=Math.min(m/this.invMass(o,x),t*u);this.applyImpulse(x.multiplyScalar(-g),o)}}s<0&&(this.pos.y-=s*.8)}applyImpulse(e,t){this.v.addScaledVector(e,1/this.m),this.w.add(this.invI(t.clone().cross(e)))}originWorld(e=new A){return e.copy(this.com).negate().applyQuaternion(this.q).add(this.pos)}footprint(){let e=1/0,t=-1/0,n=1/0,s=-1/0,r=0;for(let a of this.corners)Es.copy(a).applyQuaternion(this.q).add(this.pos),e=Math.min(e,Es.x),t=Math.max(t,Es.x),n=Math.min(n,Es.z),s=Math.max(s,Es.z),r=Math.max(r,Es.y);return{minX:e,maxX:t,minZ:n,maxZ:s,maxY:r}}};var Re={wheelbase:1.6,maxSteer:1.15,steerRate:2,vMaxFwd:3.4,vMaxRev:2.6,accel:1.3,brake:4.2,coast:.9,maxFork:4.5,liftUp:.42,liftDown:.5,tiltMin:-6*Math.PI/180,tiltMax:10*Math.PI/180,tiltRate:4*Math.PI/180,forkLen:1.1,forkX:.24,forkThick:.045,forkHeelZ:.5,bodyHalfW:.58,rearZ:-2.15,frontZ:.3,emptyMass:3900};function ws(i){return i<=3?2e3:1200}var ke=(i,e={})=>new yt({color:i,roughness:.55,metalness:.2,...e});function me(i,e,t,n,s,r,a){let o=new le(new Lt(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}var Ya=class{constructor(e){this.scene=e,this.listeners=[],this.buildMesh(),this.reset({x:0,z:0,h:0})}on(e){this.listeners.push(e)}emit(e,t={}){for(let n of this.listeners)n(e,t)}reset(e){this.x=e.x,this.z=e.z,this.h=e.h,this.v=0,this.steer=0,this.yawRate=0,this.forkY=0,this.tilt=0,this.liftVel=0,this.liftHold=0,this.engineOn=!1,this.belt=!1,this.parkBrake=!0,this.carried=null,this.carriedLocal=null,this.engaged=new Set,this.stability=0,this.overT=0,this.tipping=!1,this.pitching=!1,this.roll=0,this.tipSide=1,this.rollVel=0,this.pitch=0,this.pitchVel=0,this.liftWarned=!1,this.fwdWarned=!1,this.loadSlide=0,this.slideVel=0,this.accLong=0,this.latAcc=0,this.aLatLimit=3,this.mp=null,this.loadPrev=null,this.loadVel=new A,this.loadAngVel=new A,this.frozen=!1,this.noTip=!1,this.ignoreCapacity=!1,this.showSpots=!1,this.controlsOverride=!1,this.lastInput=null,this.horn=!1,this.lastHorn=-99,this.y=0,this.slope=0,this.fall=null,this.time=0,this.lastCollisionT=-9,this.lifting=0,this.blockedMsgT=-9,this.rollGroup.rotation.set(0,0,0),this.rollGroup.position.set(0,0,0),this.driver.parent!==this.bodyGroup&&(this.driver.parent&&this.driver.parent.remove(this.driver),this.bodyGroup.add(this.driver)),this.driver.position.set(0,1.12,-.98),this.driver.rotation.set(0,0,0),this.bodyGroup.position.set(0,0,0),this.syncMesh()}buildMesh(){let e=new tt,t=new tt,n=new tt;e.add(t),t.add(n),this.root=e,this.rollGroup=t,this.bodyGroup=n;let s=ke(16103424),r=ke(2829099,{roughness:.7}),a=ke(1118481,{roughness:.9}),o=ke(8225932,{metalness:.5,roughness:.45}),c=ke(9080985,{metalness:.7,roughness:.35});this.partObjs={};let l=(Y,k)=>{var X;return((X=this.partObjs)[Y]||(X[Y]=[])).push(k),k.traverse(T=>{T.userData.part=Y}),k};n.add(l("chassis",me(1.12,.6,2.15,s,0,.805,-.85))),n.add(l("chassis",me(.56,.36,2.15,s,0,.33,-.85))),n.add(l("contrepoids",me(1.16,.62,.6,r,0,.84,-1.85))),n.add(l("contrepoids",me(.56,.36,.6,r,0,.35,-1.85))),n.add(l("capot",me(.95,.28,.72,s,0,1.24,-1.39)));for(let Y=0;Y<5;Y++)n.add(l("capot",me(.6,.012,.03,r,0,1.383,-1.6+Y*.07)));n.add(l("chassis",me(1.14,.1,.5,a,0,.3,.05)));let h=new le(new Ke(.17,.17,.8,20),ke(15263976,{metalness:.6}));h.rotation.z=Math.PI/2,h.position.set(0,1.37,-1.95),n.add(l("propane",h));for(let Y of[-1,1]){let k=new le(new en(.17,16,10,0,Math.PI*2,0,Math.PI/2),ke(15263976,{metalness:.6}));k.rotation.z=-Y*Math.PI/2,k.position.set(Y*.4,1.37,-1.95),n.add(l("propane",k)),n.add(l("propane",me(.07,.06,.3,r,Y*.25,1.18,-1.95)));let X=new le(new ys(.178,.012,6,24,Math.PI),ke(2236962));X.rotation.y=Math.PI/2,X.position.set(Y*.25,1.37,-1.95),n.add(l("propane",X)),n.add(l("propane",me(.05,.04,.05,ke(8947848,{metalness:.7}),Y*.25,1.37,-2.13)))}let u=new le(new Ke(.035,.035,.08,10),ke(13214247,{metalness:.8}));u.rotation.z=Math.PI/2,u.position.set(.53,1.37,-1.95),n.add(l("propane",u));let d=ke(3027252,{roughness:.85});n.add(l("siege",me(.44,.04,.42,ke(5592405,{metalness:.5}),0,1.125,-.95))),n.add(l("siege",me(.5,.1,.47,d,0,1.19,-.95)));for(let Y of[-1,1])n.add(l("siege",me(.05,.05,.44,d,Y*.235,1.255,-.95)));let f=me(.5,.52,.1,d,0,1.5,-1.2);f.rotation.x=-.12,n.add(l("siege",f));for(let Y of[-1,1]){let k=me(.06,.4,.12,d,Y*.24,1.47,-1.18);k.rotation.x=-.12,n.add(l("siege",k))}n.add(l("siege",me(.03,.03,.12,ke(1118481),-.2,1.135,-.72)));let m=ke(1784427,{roughness:.8});this.seatBelt=new tt,this.seatBelt.add(me(.03,.03,.3,m,-.265,1.255,-.95)),this.seatBelt.add(me(.03,.03,.3,m,.265,1.255,-.95));for(let Y of[-1,1])this.seatBelt.add(me(.03,.08,.05,ke(8947848,{metalness:.7}),Y*.265,1.22,-1.1));this.beltBuckleL=me(.25,.03,.04,m,-.14,1.255,-.78),this.beltBuckleR=me(.25,.03,.04,m,.14,1.255,-.78),this.seatBelt.add(this.beltBuckleL,this.beltBuckleR,me(.06,.04,.05,ke(11579568,{metalness:.8}),0,1.255,-.78)),n.add(l("ceinture",this.seatBelt)),n.add(me(.7,.03,.45,ke(1842204,{roughness:1}),0,1.12,-.42)),this.pedals={};for(let[Y,k,X]of[["pedale-approche",.17,.09],["pedale-frein",.04,.11],["pedale-acc",-.13,.08]]){let T=new tt;T.position.set(k,1.14,-.42);let ge=me(X+.015,.022,.2,ke(12830926,{metalness:.6,roughness:.35,emissive:2105376}),0,.06,.08);ge.rotation.x=-.65;for(let ye=-2;ye<=2;ye++){let he=me(X,.006,.012,ke(1710618),0,.014,ye*.035);ge.add(he)}let te=new le(new Ke(.012,.012,X+.02,8),ke(3355443));te.rotation.z=Math.PI/2,T.add(te),T.add(ge),n.add(l(Y,T)),this.pedals[Y]=T}n.add(l("tableau",me(.85,.28,.25,r,0,1.23,-.12)));let x=me(.16,.08,.01,new yt({color:666130,emissive:1997370,emissiveIntensity:.6}),-.02,1.36,-.25);x.rotation.x=-.6,n.add(l("tableau",x));let g=me(.06,.4,.06,a,0,1.38,-.32);g.rotation.x=-.5,n.add(l("volant",g)),this.dirLever=new tt;let p=new le(new Ke(.045,.045,.06,12),ke(2236962));p.position.set(0,1.47,-.369),p.rotation.x=-.5,n.add(l("inverseur",p)),this.dirLever.position.set(.035,1.47,-.369);let S=me(.16,.015,.015,a,.08,0,0),M=new le(new en(.02),ke(2236962));M.position.set(.16,0,0),this.dirLever.add(S,M),n.add(l("inverseur",this.dirLever)),this.key=new tt;let y=new le(new Ke(.034,.034,.014,16),ke(11581116,{metalness:.8,roughness:.3}));y.position.set(-.27,1.374,-.17),n.add(l("cle",y)),this.key.position.set(-.27,1.378,-.17),this.key.add(me(.014,.06,.035,ke(13937962,{metalness:.8,emissive:3351040}),0,.03,0)),this.key.add(me(.045,.035,.014,ke(2052008),0,.075,0)),n.add(l("cle",this.key)),this.parkLever=new tt,n.add(l("frein-park",me(.09,.06,.14,r,.38,1.135,-.4)));let D=new le(new Ke(.015,.015,.11,8),ke(8947848,{metalness:.7}));D.rotation.z=Math.PI/2,D.position.set(.38,1.18,-.4),n.add(l("frein-park",D)),this.parkLever.position.set(.38,1.18,-.4),this.parkLever.add(me(.03,.28,.03,a,0,.14,0),me(.045,.09,.045,ke(12597547),0,.3,0)),n.add(l("frein-park",this.parkLever));let R=new le(new ys(.17,.02,8,24),a);R.position.set(0,1.55,-.42),R.rotation.x=-1.1,n.add(l("volant",R)),this.steeringWheel=R;let C=new le(new Ke(.018,.018,.06,8),ke(3355443));C.position.set(.15,0,.05),C.rotation.x=Math.PI/2,R.add(C);let I=new le(new Ke(.055,.055,.05,18),a);I.rotation.x=Math.PI/2,I.position.z=-.01,R.add(I);for(let Y of[Math.PI/2,Math.PI*7/6,Math.PI*11/6]){let k=me(.115,.022,.012,a,Math.cos(Y)*.11,Math.sin(Y)*.11,0);k.rotation.z=Y,R.add(k)}let E=new le(new Ke(.045,.045,.02,18),ke(11542046));E.rotation.x=Math.PI/2,E.position.z=.022,R.add(l("klaxon",E));let _=new le(new Vt(.3,.19),new Bt({map:Fu()}));_.position.set(.22,1.385,-.2),_.rotation.x=-.9,_.rotation.y=Math.PI,_.rotation.order="YXZ",n.add(l("plaque",_)),this.levers=[],n.add(l("levier-levee",me(.2,.14,.13,r,-.37,1.3,-.29))),["levier-levee","levier-incl","levier-aux"].forEach((Y,k)=>{let X=new le(new vs(.022,.05,10),a);X.position.set(-(.31+k*.06),1.395,-.29),n.add(l(Y,X));let T=new tt;T.position.set(-(.31+k*.06),1.37,-.29);let ge=me(.02,.18,.02,a,0,.09,0),te=new le(new en(.025),ke([12597547,2719929,2600544][k]));te.position.set(0,.18,0),T.add(ge,te),T.rotation.x=-.3,n.add(l(Y,T)),this.levers.push(T)});for(let[Y,k,X,T]of[[.5,-.05,1.12,.12],[-.5,-.05,1.12,.12],[.5,-1.35,1,0],[-.5,-1.35,1,0]]){let ge=me(.07,X,.07,a,Y,1.1+X/2,k);ge.rotation.x=T,n.add(l("protege",ge))}n.add(l("marchepied",me(.12,.03,.32,ke(5592405,{metalness:.6}),.6,.55,-.55)));let P=me(.03,.4,.03,ke(2236962),.57,1.72,-.06);n.add(l("marchepied",P));for(let Y of[1.56,1.88])n.add(l("marchepied",me(.07,.03,.03,ke(2236962),.54,Y,-.06)));for(let Y of[-.68,-.42])n.add(l("marchepied",me(.05,.05,.03,ke(5592405,{metalness:.6}),.575,.52,Y)));let G=ke(14147043,{metalness:.9,roughness:.15}),O=ke(2829099,{roughness:.7});this.tiltCyls=[];for(let Y of[-1,1]){let k=Y*.47,X=new le(new Ke(.045,.045,1,12),c),T=new le(new Ke(.022,.022,1,10),G),ge=new le(new Ke(.03,.03,.1,10),O);ge.rotation.z=Math.PI/2,X.castShadow=T.castShadow=!0;let te=me(.1,.1,.09,O,k,1.15,-.22);ge.position.set(k,1.18,-.22),n.add(l("verins-incl",X),l("verins-incl",T),l("verins-incl",te),l("verins-incl",ge)),this.tiltCyls.push({barrel:X,rod:T,a:new A(k,1.18,-.22),mastPt:new A(k,.96,-.02)})}n.add(l("alarme",me(.14,.09,.06,ke(14721024),0,1.2,-2.17))),n.add(l("alarme",me(.1,.06,.01,ke(2236962),0,1.2,-2.203)));for(let Y=-1;Y<=1;Y++)n.add(l("alarme",me(.08,.006,.012,ke(10066329),0,1.2+Y*.017,-2.208)));for(let Y of[-.53,.53])n.add(l("protege",me(.06,.07,1.55,a,Y,2.2,-.65)));for(let Y of[.1,-1.4])n.add(l("protege",me(1.12,.07,.06,a,0,2.2,Y)));for(let Y=0;Y<7;Y++)n.add(l("protege",me(1,.05,.035,a,0,2.22,-1.25+Y*.2)));let H=new le(new Ke(.06,.07,.12,12),new yt({color:16747520,emissive:16738816,emissiveIntensity:1}));H.position.set(-.4,2.31,-1.3),n.add(l("gyrophare",H)),this.beacon=H;for(let Y of[-.45,.45]){let k=new le(new Lt(.12,.08,.03),new yt({color:16777198,emissive:16777164,emissiveIntensity:.8}));k.position.set(Y,2.125,.12),n.add(l("feux",k)),n.add(l("feux",me(.04,.04,.04,a,Y,2.17,.1)));let X=new le(new Lt(.12,.08,.03),new yt({color:16720418,emissive:11141120,emissiveIntensity:.6}));X.position.set(Y,1,-2.16),n.add(l("feux",X))}for(let Y of[.13,-1.43]){let k=new le(new Ke(.035,.03,.06,12),new yt({color:1986520,emissive:1986520,emissiveIntensity:.8}));k.rotation.x=Math.PI/2,k.position.set(-.3,2.265,Y),n.add(l("point-bleu",k))}let j=new le(new Ke(.1,.1,.72,16),r);j.rotation.z=Math.PI/2,j.position.set(0,.33,.02),n.add(l("roues-av",j));for(let Y of[-1,1]){n.add(l("mat",me(.09,.16,.22,r,Y*.38,.3,.24)));let k=new le(new Ke(.03,.03,.14,10),ke(8947848,{metalness:.7}));k.rotation.z=Math.PI/2,k.position.set(Y*.38,.3,.33),n.add(l("mat",k))}n.add(l("contrepoids",me(.12,.08,.06,ke(8947848,{metalness:.6}),0,.5,-2.17)));let V=new le(new ys(.05,.012,8,16),ke(8947848,{metalness:.6}));V.position.set(0,1.17,-1.7),V.rotation.x=Math.PI/2,n.add(l("contrepoids",V));let ne=new Ke(.33,.33,.26,22),W=new Ke(.27,.27,.2,20);this.frontWheels=[];for(let Y of[-.47,.47]){let k=new le(ne,a);k.rotation.z=Math.PI/2,k.position.set(Y,.33,0),k.castShadow=!0,n.add(l("roues-av",k));let X=new le(new Ke(.19,.19,.27,18),ke(14201856,{metalness:.4,roughness:.5}));X.rotation.z=Math.PI/2,X.position.set(Y,.33,0),n.add(l("roues-av",X));let T=new le(new Ke(.07,.07,.29,12),ke(5592405,{metalness:.7}));T.rotation.z=Math.PI/2,T.position.set(Y,.33,0),n.add(l("roues-av",T)),this.frontWheels.push(k)}this.rearPivots=[];for(let Y of[-.4,.4]){let k=new tt;k.position.set(Y,.27,-Re.wheelbase);let X=new le(W,a);X.rotation.z=Math.PI/2,X.castShadow=!0,k.add(X);let T=new le(new Ke(.15,.15,.21,16),ke(14201856,{metalness:.4,roughness:.5}));T.rotation.z=Math.PI/2,k.add(T),n.add(l("roues-ar",k)),this.rearPivots.push(k)}let se=new tt;se.position.set(0,.22,.36),n.add(se),this.mast=se;let de=new tt;for(let Y of[-.38,.38])de.add(me(.06,2.3,.12,o,Y,1.15,0));de.add(me(.88,.08,.1,o,0,2.28,0)),de.add(me(.88,.1,.1,o,0,.1,0)),se.add(l("mat",de)),this.midMast=new tt;for(let Y of[-.35,.35])this.midMast.add(me(.05,2.25,.1,c,Y,1.15,.03));this.midMast.add(me(.72,.07,.08,c,0,2.26,.03)),se.add(l("mat",this.midMast)),this.innerMast=new tt;for(let Y of[-.32,.32])this.innerMast.add(me(.05,2.2,.08,o,Y,1.15,.06));this.innerMast.add(me(.58,.06,.07,o,0,2.24,.06)),se.add(l("mat",this.innerMast));let Se=new le(new Ke(.05,.05,2.1,10),c);Se.position.set(0,1.1,-.04),se.add(l("verin-levee",Se));for(let Y of[-1,1]){let k=me(.12,.08,.08,ke(2829099,{roughness:.7}),Y*.43,.96,-.02);se.add(l("verins-incl",k));let X=new le(new Ke(.03,.03,.1,10),ke(2829099));X.rotation.z=Math.PI/2,X.position.set(Y*.47,.96,-.02),se.add(l("verins-incl",X))}this.chains=[];for(let Y of[-.15,.15]){let k=me(.03,1,.02,a,Y,0,.09);se.add(l("chaines",k)),this.chains.push(k)}let Ne=new tt;n.add(Ne),this.carriage=Ne,Ne.add(l("tablier",me(1,.42,.07,r,0,.3,-.04)));for(let Y=0;Y<4;Y++)Ne.add(l("dosseret",me(.03,.7,.03,r,-.45+Y*.3,.85,-.04)));Ne.add(l("dosseret",me(1,.05,.05,r,0,1.2,-.04)));for(let Y of[-Re.forkX,Re.forkX]){Ne.add(l("fourches",me(.12,.62,.045,a,Y,.31,0))),Ne.add(l("fourches",me(.12,Re.forkThick,Re.forkLen,a,Y,Re.forkThick/2,Re.forkLen/2)));let k=me(.12,.02,.08,a,Y,.012,Re.forkLen+.03);Ne.add(l("fourches",k)),Ne.add(l("fourches",me(.13,.06,.08,a,Y,.52,-.06)));let X=new le(new Ke(.014,.014,.07,8),ke(12597547));X.position.set(Y,.58,-.06),Ne.add(l("fourches",X))}let nt=new Bt({color:3112447,transparent:!0,opacity:.85,depthWrite:!1});this.blueSpotRear=new le(new Zs(.5,32),nt),this.blueSpotRear.rotation.x=-Math.PI/2,this.blueSpotRear.position.set(0,.02,-5),e.add(l("point-bleu",this.blueSpotRear)),this.blueSpotFront=new le(new Zs(.5,32),nt),this.blueSpotFront.rotation.x=-Math.PI/2,this.blueSpotFront.position.set(0,.02,4.2),e.add(l("point-bleu",this.blueSpotFront));let $=new tt,re=ke(14263162),Te=ke(3426654),ce=ke(16742912,{emissive:16734720,emissiveIntensity:.15}),Ue=ke(2240831);$.add(me(.4,.55,.26,ce,0,.55,0));let He=new le(new en(.12,14,10),re);He.position.set(0,.97,.02),$.add(He);let Oe=new le(new en(.135,14,8,0,Math.PI*2,0,Math.PI/2),ke(16777215));Oe.position.set(0,1,.02),$.add(Oe),$.add(me(.38,.14,.45,Ue,0,.12,.2));for(let Y of[-.11,.11])$.add(me(.13,.45,.13,Ue,Y,-.1,.42));for(let Y of[-.24,.24]){let k=me(.09,.42,.09,Te,Y,.6,.18);k.rotation.x=-1,$.add(k)}this.beltStrap=me(.06,.62,.02,ke(1118481),0,.55,.135),this.beltStrap.rotation.z=.7,$.add(this.beltStrap),$.position.set(0,1.12,-.98),n.add($),this.driver=$,this.cabAnchor=new At,this.cabAnchor.position.set(0,2.02,-.8),n.add(this.cabAnchor),this.forkCamAnchor=new At,this.forkCamAnchor.position.set(0,.25,.05),Ne.add(this.forkCamAnchor),this.scene.add(e)}syncMesh(){this.root.position.set(this.x,this.y||0,this.z),this.root.rotation.order="YXZ",this.root.rotation.y=this.h,this.root.rotation.x=-(this.slope||0),this.root.rotation.z=0,this.pitch>0?(this.rollGroup.position.set(0,0,0),this.bodyGroup.position.set(0,0,0),this.rollGroup.rotation.set(this.pitch,0,0)):this.roll>0?this.rollGroup.rotation.set(0,0,this.tipSide>0?this.roll:-this.roll):this.rollGroup.rotation.set(0,0,0);for(let l of this.rearPivots)l.rotation.y=-this.steer;this.steeringWheel.rotation.z=this.steer*3,this.mast.rotation.x=-this.tilt;let e=new A(0,1,0);for(let l of this.tiltCyls){let h=l.mastPt.clone().applyAxisAngle(new A(1,0,0),-this.tilt).add(this.mast.position),u=h.clone().sub(l.a),d=u.length();u.normalize();let f=new Ft().setFromUnitVectors(e,u),m=.3;l.barrel.quaternion.copy(f),l.barrel.scale.set(1,m,1),l.barrel.position.copy(l.a).addScaledVector(u,m/2);let x=Math.max(.05,d-m+.04);l.rod.quaternion.copy(f),l.rod.scale.set(1,x,1),l.rod.position.copy(h).addScaledVector(u,-x/2)}let t=Math.max(0,this.forkY-1.6);this.midMast.position.y=t*.5,this.innerMast.position.y=t;let n=-Math.asin(mt(this.forkY/Re.forkLen,0,1)),s=Math.max(this.tilt,n);this.carriage.position.set(0,this.forkY+.22*(1-Math.cos(this.tilt)),.5+Math.sin(this.tilt)*-this.forkY),this.carriage.rotation.x=-s;let r=2.25+t;for(let l of this.chains){let h=Math.max(.3,r-(this.forkY+.5));l.scale.y=h,l.position.y=this.forkY+.5-.22+h/2}for(let l of this.frontWheels)l.rotation.x+=0;let a=this.time;if(this.beacon.material.emissiveIntensity=this.engineOn?Math.sin(a*12)>0?1.6:.1:0,this.blueSpotRear.visible=this.showSpots||this.engineOn&&this.v<-.05,this.blueSpotFront.visible=this.showSpots||this.engineOn&&this.v>.05,this.beltStrap.visible=this.belt,this.beltBuckleL.position.x=this.belt?-.14:-.2,this.beltBuckleR.position.x=this.belt?.14:.2,this.controlsOverride)return;let o=this.lastInput||{},c=Math.abs(o.throttle||0)*(this.engineOn?1:0);this.pedals["pedale-acc"].rotation.x=.3*c,this.pedals["pedale-frein"].rotation.x=.3*Math.min(1,o.brake||0),this.pedals["pedale-approche"].rotation.x=0,this.levers[0].rotation.x=-.3-.35*(this.lifting||0),this.levers[1].rotation.x=-.3-.35*Math.sign(o.tilt||0),this.dirLever.rotation.y=this.v>.05?-.35:this.v<-.05?.35:0,this.parkLever.rotation.x=this.parkBrake?-.5:.3,this.key.rotation.z=this.engineOn?-1.2:0}attach(e,t){this.forkY=t,this.carried=e,e.carried=!0,this.carriedLocal={lx:0,lz:Re.forkHeelZ+.6,dh:0},this.updateCarried()}detachFall(){let e=this.carried;return this.carried=null,this.carriedLocal=null,e&&(e.carried=!1),e}parts(e,t,n,s=!0){let r=this.y||0,a=Math.sin(n)*Re.forkLen,o=r+Math.max(0,t+Math.min(0,a)),c=r+t+Re.forkThick+Math.max(0,a),l=[{name:"chassis",obb:nr(e,0,(Re.rearZ+Re.frontZ)/2,Re.bodyHalfW,(Re.frontZ-Re.rearZ)/2),y0:r+.05,y1:r+2.25},{name:"mast",obb:nr(e,0,.42,.48,.1),y0:r+.05,y1:r+Math.max(2.3,t+1.25)}];for(let h of[-Re.forkX,Re.forkX])l.push({name:"fork",lx:h,obb:nr(e,h,Re.forkHeelZ+Re.forkLen/2,.06,Re.forkLen/2),y0:o,y1:c,rise:a});if(s&&this.carried){let h=this.carried,u=this.carriedLocal,d=qt(e.x,e.z,e.h,u.lx,u.lz),f=r+t-.07,m=(h.w||ut.W)/2;l.push({name:"load",obb:Yn(d.x,d.z,m,ut.D/2,e.h+u.dh),y0:f,y1:f+h.height})}return l}chassisOBB(){return nr(this,0,(Re.rearZ+.5+Re.frontZ)/2+.4,Re.bodyHalfW,(Re.frontZ+1.6-Re.rearZ)/2)}forkInPocket(e,t,n){let s=Ha(t.h,n.h);if(Math.abs(s)>.14)return!1;let r=e.obb,a=wn(n.x,n.z,n.h,r.cx,r.cz);if(Math.abs(Math.abs(a.x)-.235)>.145)return!1;let o=e.y0-n.baseY,c=e.y1-Math.max(0,e.rise)-n.baseY;return o<-.02?!1:this.engaged.has(n)?c<=ut.POCKET_TOP+.01:e.y1-n.baseY<=ut.POCKET_TOP+.005}insertion(e,t){let n=0;for(let s of[-Re.forkX,Re.forkX]){let r=qt(e.x,e.z,e.h,s,Re.forkHeelZ),a=qt(e.x,e.z,e.h,s,Re.forkHeelZ+Re.forkLen),o=wn(t.x,t.z,t.h,r.x,r.z).z,c=wn(t.x,t.z,t.h,a.x,a.z).z,l=Math.max(Math.min(o,c),-ut.D/2),h=Math.min(Math.max(o,c),ut.D/2);n+=Math.max(0,h-l)}return n/2}collide(e,t,n,s){let r=this.parts(e,t,n),a=s.getObstacles(this.carried),o=[],c=new Map;for(let l of a){let h=Math.hypot(l.obb.hx,l.obb.hz);if(!(Math.hypot(l.obb.cx-e.x,l.obb.cz-e.z)>h+4.2)){for(let u of r)if(zu(u.y0,u.y1,l.y0,l.y1)&&ku(u.obb,l.obb)){if(u.name==="fork"&&l.kind==="pallet"&&this.forkInPocket(u,e,l.ref)){c.set(l.ref,(c.get(l.ref)||0)+1);continue}o.push({part:u,obs:l})}}}return{hits:o,pockets:c}}update(e,t,n){if(this.time+=e,this.lastInput=t,this.frozen){this.v=0,this.syncMesh();return}if(this.fall){this.updateFall(e,n);return}if(this.tipping||this.pitch>.03){let m=this.v;this.v-=Math.sign(this.v)*Math.min(Math.abs(this.v),4*e),this.accLong=(this.v-m)/e,this.x+=Math.sin(this.h)*this.v*e,this.z+=Math.cos(this.h)*this.v*e,this.yawRate*=Math.max(0,1-3*e),this.h+=this.yawRate*e,this.tipping||this.updateMast(e,t,n),this.updateStability(e,n),this.updateCarried(e,n),this.syncMesh();return}let r=mt(t.steer,-1,1)*Re.maxSteer-this.steer,a=Re.steerRate*(t.analogSteer?1.5:1)*e;this.steer+=mt(r,-a,a),!t.analogSteer&&Math.abs(t.steer)<.01&&(this.steer-=mt(this.steer,-e*.9,e*.9));let o=this.engineOn?mt(t.throttle,-1,1):0;this.parkBrake&&Math.abs(t.throttle)>.1?(this.time-this.blockedMsgT>3&&(this.emit("hint",{text:"Frein de stationnement serr\xE9 : desserrez-le (P)."}),this.blockedMsgT=this.time),o=0):!this.engineOn&&Math.abs(t.throttle)>.1&&this.time-this.blockedMsgT>3&&(this.emit("hint",{text:"Moteur arr\xEAt\xE9 : d\xE9marrez-le (E)."}),this.blockedMsgT=this.time);let c=this.carried?this.carried.mass:0,l=Re.accel*(1-.35*c/2e3),h=0;o>.02?h=this.v<-.05?Re.brake*o:l*o:o<-.02?h=this.v>.05?-Re.brake*-o:l*o:h=-Math.sign(this.v)*Math.min(Math.abs(this.v)/e,Math.abs(this.slope||0)>.02?.2:Re.coast);let u=-Yt.g*Math.sin(this.slope||0)*.85;if((Math.abs(o)<.02&&!(t.brake>0)&&!this.parkBrake||Math.abs(o)>=.02)&&(h+=u),t.brake>0||this.parkBrake){let m=this.parkBrake?6:Re.brake*t.brake;h=-Math.sign(this.v)*Math.min(Math.abs(this.v)/e,m),Math.abs(this.v)<.02&&(h=0)}let d=this.v;this.v=mt(this.v+h*e,-Re.vMaxRev,Re.vMaxFwd),Math.sign(d)!==Math.sign(this.v)&&Math.abs(o)<.02&&Math.abs(u)<.05&&(this.v=0),this.decel=(d-this.v)/e*Math.sign(d||1),this.prevVForAcc=d,this.updateMast(e,t,n),this.yawRate=this.v*Math.tan(this.steer)/Re.wheelbase;let f=.8*Yt.g/Math.max(.3,Math.abs(this.v));if(Math.abs(this.yawRate)>f&&(this.yawRate=Math.sign(this.yawRate)*f),Math.abs(this.v)>1e-4){let m=this.h+this.yawRate*e,x=(this.h+m)/2,g={x:this.x+Math.sin(x)*this.v*e,z:this.z+Math.cos(x)*this.v*e,h:m},p=this.collide(g,this.forkY,this.tilt,n),S=!1;for(let M of p.hits){let y=M.obs;if(y.kind==="cone"){n.knockCone(y.ref,Math.sin(this.h)*Math.sign(this.v),Math.cos(this.h)*Math.sign(this.v)),this.emit("cone",{cone:y.ref});continue}if(y.kind==="pedestrian"){this.emit("pedestrian_hit",{ped:y.ref,speed:Math.abs(this.v)}),S=!0;continue}S=!0,this.time-this.lastCollisionT>1&&(this.lastCollisionT=this.time,this.emit("collision",{obs:y,part:M.part.name,speed:Math.abs(this.v)}))}S?this.v=0:(this.x=g.x,this.z=g.z,this.h=g.h,this.engaged=new Set([...p.pockets.keys()]))}if(this.followGround(n),this.fall){this.syncMesh();return}this.accLong=mt((this.v-this.prevVForAcc)/e,-15,15),this.updateStability(e,n),this.updateCarried(e,n),this.syncMesh()}updateMast(e,t,n){let s=this.engineOn?mt(t.lift,-1,1):0,r=this.engineOn?mt(t.tilt,-1,1):0;Math.abs(s)>.05?this.liftHold+=e:this.liftHold=0;let a=t.analogLift?1:mt(.25+this.liftHold*1,.25,1),o=t.fine?.3:1,c=this.carried?1-.4*this.carried.mass/2e3:1,l=0;s>.05?l=Re.liftUp*s*a*o*c*e:s<-.05&&(l=Re.liftDown*s*a*o*e);let h=r*Re.tiltRate*(t.fine?.4:1)*e;if(this.lifting=l!==0?Math.sign(l):0,l===0&&h===0)return;let u=mt(this.forkY+l,0,Re.maxFork),d=mt(this.tilt+h,Re.tiltMin,Re.tiltMax);if(u===this.forkY&&d===this.tilt){this.lifting=0;return}let f={x:this.x,z:this.z,h:this.h};if(!this.carried&&u>this.forkY){let p=this.collide(f,this.forkY,this.tilt,n);for(let[S,M]of p.pockets)if((this.y||0)+u+Re.forkThick>S.baseY+ut.POCKET_TOP){if(M<2)continue;let D=this.insertion(f,S);if(D<.85){this.emitBlocked("bad_engage","Fourches insuffisamment engag\xE9es : avancez jusqu'au dosseret.");return}if(S.mass>ws(u)&&!this.ignoreCapacity){this.emitBlocked("overload",`Surcharge : ${S.mass} kg > capacit\xE9 ${ws(u)} kg.`);return}let R=wn(this.x,this.z,this.h,S.x,S.z);this.carried=S,S.carried=!0,this.carriedLocal={lx:R.x,lz:R.z,dh:Ha(S.h,this.h)},this.emit("picked",{pallet:S,insertion:D});break}}if(this.carried&&u>this.forkY&&this.carried.mass>ws(u)&&!this.ignoreCapacity&&(u=this.forkY,this.emitBlocked("overload",`Surcharge : ${this.carried.mass} kg d\xE9passe la capacit\xE9 de ${ws(u+.01)} kg au-del\xE0 de 3,0 m.`),d===this.tilt))return;let m=null;if(this.carried&&u<this.forkY){let p=this.carried,S=this.carriedLocal,M=qt(this.x,this.z,this.h,S.lx,S.lz),y=Yn(M.x,M.z,ut.W/2,ut.D/2,this.h+S.dh),D=n.supportHeight(y,p.baseY+.02,p);(this.y||0)+u-.07<=D&&(p.baseY=D,p.carried=!1,p.tilt=0,p.x=M.x,p.z=M.z,p.h=this.h+S.dh,n.syncPallet(p),m=p,this.carried=null,this.carriedLocal=null,this.engaged.add(p))}let x=this.collide(f,u,d,n),g=x.hits.filter(p=>p.obs.kind!=="cone");if(g.length){if(m){m.carried=!0,this.carried=m;let M=wn(this.x,this.z,this.h,m.x,m.z);this.carriedLocal={lx:M.x,lz:M.z,dh:Ha(m.h,this.h)}}let p=g[0].obs,S=g[0].part.name==="load"?"La charge":g[0].part.name==="fork"?"Les fourches":"Le m\xE2t";p.kind==="pallet"&&g[0].part.name==="fork"&&d!==this.tilt&&this.engaged.size===0?this.emitBlocked("mast_blocked","Fourches inclin\xE9es : mettez-les \xE0 l'horizontale pour engager la palette."):this.emitBlocked("mast_blocked",`${S} touche : ${p.label}.`),p.kind==="rack"&&Math.abs(l)>0&&this.time-this.lastCollisionT>1.5&&(this.lastCollisionT=this.time,this.emit("collision",{obs:p,part:g[0].part.name,speed:.4,mast:!0}));return}this.forkY=u,this.tilt=d,this.engaged=new Set([...x.pockets.keys()]),m&&this.emit("placed",{pallet:m})}followGround(e){if(!e||!e.groundAt)return;let t=Re.wheelbase,s=[[-.47,0],[.47,0],[0,-t]].map(([c,l])=>qt(this.x,this.z,this.h,c,l)).map(c=>e.groundAt(c.x,c.z)),r=this.y||0,a=s.map(c=>r-c);if(a[0]>.4||a[1]>.4||a[2]>.4){let c=Math.max(a[0],a[1])>a[2];this.startFall(c?1:-1,Math.min(...s));return}let o=(s[0]+s[1])/2;this.y=o,this.slope=Math.atan2(o-s[2],t)}startFall(e,t){this.fall={dir:e,vy:0,ground:t,landed:!1},this.emit("dock_fall",{dir:e,speed:Math.abs(this.v)})}updateFall(e,t){let n=this.fall;if(!n.landed){n.vy-=Yt.g*e,this.y+=n.vy*e,this.v*=Math.max(0,1-2*e),this.x+=Math.sin(this.h)*this.v*e,this.z+=Math.cos(this.h)*this.v*e,this.slope=mt(this.slope-n.dir*1.6*e,-.75,.75);let s=[[0,.2],[0,-Re.wheelbase]].map(([o,c])=>qt(this.x,this.z,this.h,o,c)),a=t&&t.dock&&t.dock.trailer&&t.dock.offset<.9&&this.z<-20&&this.z>-21.6?-.55:Math.max(n.ground,-1.25)+.3;this.y<=a&&(this.y=a,n.landed=!0,this.emit("impact",{speed:Math.abs(n.vy)*1.5})),this.carried&&t&&this.releaseLoad(t)}this.syncMesh()}emitBlocked(e,t){this.lifting=0,this.time-this.blockedMsgT>2&&(this.blockedMsgT=this.time,this.emit(e,{text:t}))}updateCarried(e=0,t=null){if(!this.carried)return;let n=this.carried,s=this.carriedLocal;if(this.updateLoadSlide(e),n.unstable&&e>0&&t&&(this.updateUnstable(e),n.unstable.drop)){n.unstable.drop=!1,this.releaseLoad(t,n.unstable.push);return}let r=s.lz+this.loadSlide,a=qt(this.x,this.z,this.h,s.lx,r);n.x=a.x,n.z=a.z,n.h=this.h+s.dh,n.baseY=(this.y||0)+this.forkY-.07+Math.sin(this.tilt)*.2,n.tilt=this.tilt*Math.cos(s.dh),this.root.updateMatrixWorld(!0);let o=new ct().compose(new A(s.lx,n.baseY,r),new Ft().setFromEuler(new an(-this.tilt*Math.cos(s.dh)+(n.swayP||0),s.dh,n.swayR||0,"YXZ")),new A(1,1,1)),c=new ct().multiplyMatrices(this.bodyGroup.matrixWorld,o),l=new A,h=new Ft,u=new A;if(c.decompose(l,h,u),n.mesh.position.copy(l),n.mesh.quaternion.copy(h),this.loadPrev&&e>0){this.loadVel.copy(l).sub(this.loadPrev.pos).divideScalar(e);let d=h.clone().multiply(this.loadPrev.q.clone().invert());d.w<0&&(d.x=-d.x,d.y=-d.y,d.z=-d.z,d.w=-d.w),this.loadAngVel.set(d.x,d.y,d.z).multiplyScalar(2/e)}this.loadPrev={pos:l,q:h},t&&(this.roll>.3||this.loadSlide>.52)&&this.releaseLoad(t)}updateLoadSlide(e){if(!e||!this.carried)return;let t=Yt.g,n=Yt.muLoad,s=this.tilt,a=mt(-this.accLong,-15,15)*Math.cos(s)+t*Math.sin(this.pitch-(this.slope||0)-s),o=n*t*Math.cos(s);if(this.slideVel<=0&&this.loadSlide<=0&&a<=o){this.slideVel=0,this.loadSlide=0;return}let c=a-Math.sign(this.slideVel||1)*o*.9;this.slideVel+=c*e,this.slideVel<0&&this.loadSlide<=0&&(this.slideVel=0),this.loadSlide=Math.max(0,this.loadSlide+this.slideVel*e),this.slideVel>.4&&!this.slideWarned&&(this.slideWarned=!0,this.emit("load_slide",{}))}updateUnstable(e){let t=this.carried,n=t.unstable,s=(this.latAccSigned||0)/n.lat,r=(this.accLong||0)/n.lon,a=Math.min(1,e*6);t.swayR=(t.swayR||0)+(Math.max(-1.6,Math.min(1.6,s))*.045-(t.swayR||0))*a,t.swayP=(t.swayP||0)+(Math.max(-1.6,Math.min(1.6,-r))*.04-(t.swayP||0))*a;let o=Math.max(Math.abs(s),Math.abs(r));if(this.unstableLevel=o,o>.7&&this.emit("load_wobble",{s:o}),n.over=o>1?n.over+e:Math.max(0,n.over-e*.6),n.over>.35){let c=new A(-Math.cos(this.h),0,Math.sin(this.h)),l=new A(Math.sin(this.h),0,Math.cos(this.h));n.push=Math.abs(s)>=Math.abs(r)?c.multiplyScalar(-Math.sign(s)*.9):l.multiplyScalar(Math.sign(-r||1)*.9),n.drop=!0}}releaseLoad(e,t=null){let n=this.carried;if(!n)return;n.swayR=0,n.swayP=0,this.unstableLevel=0,t&&this.loadVel.add(t);let s=n.height>.25?.15+(n.height-.15)*.5:.075,r=new A(0,s,0),a=new qa({mass:n.mass,size:new A(n.w||ut.W,n.height,ut.D),com:r,position:r.clone().applyQuaternion(n.mesh.quaternion).add(n.mesh.position),quaternion:n.mesh.quaternion,velocity:this.loadVel.clone().add(new A(Math.sin(this.h),0,Math.cos(this.h)).multiplyScalar(this.slideVel)),angularVelocity:this.loadAngVel.clone()});this.carried=null,this.carriedLocal=null,n.carried=!1,this.loadSlide=0,this.slideVel=0,this.loadPrev=null,this.engaged=new Set,e.addFalling(n,a),this.emit("load_fall",{pallet:n,height:n.baseY})}loadInfo(){if(!this.carried)return null;let e=this.carried,t=e.height>.25?.15+(e.height-.15)*.5:.075;return{m:e.mass,h:e.baseY-(this.y||0)+t,z:this.carriedLocal.lz+this.loadSlide}}updateStability(e,t){let n=this.mp=Xa(this.forkY,this.loadInfo());this.aLatLimit=n.aLatLimit;let s=this.tipping?this.v*this.yawRate:this.v*this.yawRate;this.latAcc=Math.abs(s),this.latAccSigned=s;let r=mt(-this.accLong*Math.sign(this.v||1)*Math.sign(this.v||1),-15,15),a=-this.accLong-Yt.g*Math.sin(this.slope||0);if(this.fwdRatio=ar(n,a),this.stability=Math.max(this.latAcc/n.aLatLimit,this.fwdRatio),this.pitch<=0&&!this.noTip){if(this.roll<=0){let o=s>=0?1:-1;if($a(0,n.dLat,n.hc,Math.abs(s))>0){this.tipSide=o;let c=o>0?-Re.bodyHalfW:Re.bodyHalfW;this.rollGroup.position.set(c,0,0),this.bodyGroup.position.set(-c,0,0),this.roll=1e-4,this.rollVel=0}}if(this.roll>0){let o=s*this.tipSide,c=$a(this.roll,n.dLat,n.hc,o);this.rollVel+=c*e,this.roll+=this.rollVel*e;let l=1.42;this.roll>=l&&(this.roll=l,Math.abs(this.rollVel)>.3&&this.emit("impact",{speed:this.rollVel*2.2}),this.rollVel=Math.abs(this.rollVel)>.4?-.2*this.rollVel:0),this.roll<=0&&(this.rollVel<-.4&&this.emit("impact",{speed:-this.rollVel*.5}),this.roll=0,this.rollVel=0,this.liftWarned=!1,this.rollGroup.position.set(0,0,0),this.bodyGroup.position.set(0,0,0)),this.roll>.025&&!this.liftWarned&&(this.liftWarned=!0,this.emit("wheel_lift",{roll:this.roll}));let h=Math.atan2(n.dLat,n.hc);!this.tipping&&this.roll>h&&(this.tipping=!0,this.emit("tip",{side:this.tipSide,speed:Math.abs(this.v),aLat:this.latAcc,aLim:n.aLatLimit}))}}if(this.roll<=0){let o=-n.zc,c=[[this.forkY,Re.forkHeelZ+Re.forkLen]];this.carried&&c.push([Math.max(0,this.carried.baseY),this.carriedLocal.lz+this.loadSlide+ut.D/2]);let l=.6;for(let[u,d]of c)l=Math.min(l,Math.atan2(Math.max(0,u),d));let h=$a(this.pitch,o,n.hc,a);(this.pitch>0||h>0)&&(this.pitchVel+=h*e,this.pitch+=this.pitchVel*e,this.pitch>=l&&(this.pitchVel>.3&&this.emit("impact",{speed:this.pitchVel*1.5}),this.pitch=l,this.pitchVel=Math.min(0,this.pitchVel)),this.pitch<=0&&(this.pitchVel<-.4&&this.emit("impact",{speed:-this.pitchVel}),this.pitch=0,this.pitchVel=0,this.fwdWarned=!1),this.pitch>.03&&!this.fwdWarned&&(this.fwdWarned=!0,this.emit("forward_tip",{pitch:this.pitch})))}}get speedKmh(){return Math.abs(this.v)*3.6}get refPoint(){return qt(this.x,this.z,this.h,0,-.7)}};var or={no_belt:{label:"Conduite sans ceinture de s\xE9curit\xE9",pts:15,once:!0,why:"RSST art. 256.1 : le dispositif de retenue doit \xEAtre utilis\xE9. En cas de renversement, la ceinture emp\xEAche d'\xEAtre \xE9cras\xE9 par le prot\xE8ge-conducteur."},speed:{label:"Exc\xE8s de vitesse (> 8 km/h)",pts:5,cd:6,why:"Respecter la vitesse prescrite par l'\xE9tablissement. La distance de freinage et le risque de renversement augmentent avec la vitesse."},ped_speed:{label:"Vitesse excessive pr\xE8s d'un pi\xE9ton",pts:8,cd:6,why:"Pr\xE8s des pi\xE9tons : rouler au pas (\u2248 4 km/h max), garder ses distances et \xE9tablir un contact visuel."},ped_hit:{label:"Pi\xE9ton heurt\xE9",pts:100,critical:!0,why:"Faute critique. Le m\xE2t et la charge cr\xE9ent des angles morts : ralentir, klaxonner, regarder dans le sens du d\xE9placement."},tip:{label:"Renversement du chariot",pts:100,critical:!0,why:"Faute critique. Virage trop rapide et/ou charge trop haute. Si le chariot bascule : ne pas sauter, rester attach\xE9, tenir le volant, se pencher du c\xF4t\xE9 oppos\xE9."},stability:{label:"Perte de stabilit\xE9 (roues soulev\xE9es / virage trop rapide)",pts:8,cd:6,why:"L'acc\xE9l\xE9ration lat\xE9rale (v\xB2/R) a d\xE9pass\xE9 la limite g\xB7d/h fix\xE9e par le triangle de stabilit\xE9 et la hauteur du centre de gravit\xE9. Ralentir AVANT le virage, garder la charge basse."},forward_tip:{label:"Basculement vers l'avant (roues arri\xE8re soulev\xE9es)",pts:100,critical:!0,why:"Faute critique. Le moment de la charge (masse \xD7 distance \xE0 l'essieu avant) et l'inertie au freinage ont d\xE9pass\xE9 le moment du contrepoids. Respecter la capacit\xE9, garder la charge basse, freiner progressivement."},load_fall:{label:"Chute de la charge",pts:100,critical:!0,why:"Faute critique. Au freinage, l'inertie a d\xE9pass\xE9 le frottement palette-fourches (\u2248 0,3\xB7g) : la charge a gliss\xE9 puis est tomb\xE9e. Transporter la charge basse, inclin\xE9e vers l'arri\xE8re, et freiner progressivement."},collision_rack:{label:"Choc contre le palettier",pts:10,cd:2,why:"Un montant ou une lisse endommag\xE9 peut provoquer l'effondrement du palettier. Tout choc doit \xEAtre signal\xE9."},collision_struct:{label:"Choc contre une structure",pts:10,cd:2,why:"Surveiller le balayage arri\xE8re (contrepoids) en virage et garder une distance avec les structures."},collision_truck:{label:"Choc contre le camion",pts:8,cd:2,why:"Approcher lentement, fourches \xE0 la bonne hauteur."},collision_pallet:{label:"Choc contre une charge / palette",pts:5,cd:2,why:"Aligner le chariot et ajuster la hauteur des fourches AVANT d'avancer dans la palette."},cone:{label:"C\xF4ne renvers\xE9",pts:3,why:"\xC9valuer le gabarit du chariot, y compris le balayage du contrepoids."},forks_high:{label:"Fourches / charge trop hautes en d\xE9placement",pts:4,cd:8,why:"En d\xE9placement, la charge doit \xEAtre juste assez haute pour d\xE9gager le sol (\u2248 10\u201315 cm)."},lift_moving:{label:"Lev\xE9e ou descente en roulant",pts:3,cd:6,why:"Immobiliser le chariot avant de lever ou de descendre une charge."},tilt:{label:"Charge non inclin\xE9e vers l'arri\xE8re en d\xE9placement",pts:2,cd:12,why:"Incliner le m\xE2t vers l'arri\xE8re stabilise la charge contre le dosseret."},horn:{label:"Intersection sans klaxonner",pts:5,cd:5,why:"Klaxonner aux intersections, aux angles morts et en sortant d'une all\xE9e."},intersection_speed:{label:"Vitesse excessive \xE0 une intersection (> 5 km/h)",pts:3,cd:6,why:"Ralentir \xE0 l'approche des intersections."},walkway:{label:"Circulation dans l'all\xE9e pi\xE9tonne",pts:5,cd:10,why:"Les all\xE9es pi\xE9tonnes ne se traversent qu'aux endroits pr\xE9vus, perpendiculairement et lentement."},load_wobble:{label:"Charge instable : man\u0153uvre trop brusque",pts:4,cd:4,why:"Une charge haute, non film\xE9e ou mal arrim\xE9e tol\xE8re peu d'acc\xE9l\xE9ration. Virer lentement, acc\xE9l\xE9rer et freiner progressivement, fourches basses et m\xE2t inclin\xE9 vers l'arri\xE8re."},dock_fall:{label:"Chute du chariot au quai",pts:100,critical:!0,why:"Faute critique. Le chariot est tomb\xE9 dans l'espace entre le quai et la remorque, ou du bord du quai. Avant d'entrer : remorque immobilis\xE9e (retenue ou cales, voyant vert) et niveleur d\xE9ploy\xE9 ; ne jamais circuler pr\xE8s du bord sans remorque."},dock_unsecured:{label:"Entr\xE9e dans une remorque non immobilis\xE9e",pts:20,once:!0,why:"Une remorque non retenue peut avancer sous l'effet du freinage du chariot ou partir avec le camion. Engager la retenue (ou faire caler les roues) et attendre le voyant vert."},trailer_moved:{label:"La remorque a boug\xE9 sous l'effet du chariot",pts:10,cd:3,why:"Chaque freinage du chariot dans une remorque non retenue la fait avancer : l'espace entre le quai et la remorque s'ouvre."},trailer_speed:{label:"Vitesse excessive dans la remorque (> 5 km/h)",pts:3,cd:6,why:"Circuler lentement dans une remorque : espace restreint, plancher et \xE9clairage \xE0 v\xE9rifier."},slope_load:{label:"Charge en aval dans la pente",pts:8,cd:8,why:"Avec une charge, la charge doit toujours \xEAtre EN AMONT : monter en marche avant, descendre en marche arri\xE8re."},slope_empty:{label:"\xC0 vide, fourches vers le haut de la pente",pts:3,cd:8,why:"Sans charge, les fourches sont dirig\xE9es vers le bas de la pente : monter en marche arri\xE8re, descendre en marche avant."},slope_turn:{label:"Virage dans une pente",pts:5,cd:5,why:"Ne jamais tourner dans une pente : risque de renversement lat\xE9ral. Monter et descendre en ligne droite."},slope_speed:{label:"Vitesse excessive dans la pente (> 5 km/h)",pts:3,cd:6,why:"Circuler lentement dans une pente et garder le contr\xF4le avec le frein."},overload:{label:"Levage au-del\xE0 de la capacit\xE9",pts:10,cd:8,why:"Consulter la plaque de capacit\xE9 : la capacit\xE9 diminue avec la hauteur de lev\xE9e."},bad_engage:{label:"Palette mal engag\xE9e",pts:5,cd:6,why:"Engager les fourches \xE0 fond (jusqu'au dosseret) avant de lever, pour garder le centre de charge pr\xE9vu."},inspection_missed:{label:"D\xE9fectuosit\xE9 non d\xE9tect\xE9e \xE0 l'inspection",pts:15,why:"Un chariot d\xE9fectueux ne doit pas \xEAtre utilis\xE9 : on le signale et on le retire du service."},inspection_false:{label:"Inspection : \xE9l\xE9ment conforme signal\xE9 \xE0 tort",pts:2,why:"V\xE9rifier attentivement chaque point."},parking:{label:"Proc\xE9dure de stationnement incompl\xE8te",pts:5,why:"Fourches au sol, m\xE2t inclin\xE9 vers l'avant, frein de stationnement, moteur arr\xEAt\xE9."}},Za=class{constructor(e,t,n){this.world=e,this.fl=t,this.notify=n,this.reset(),t.on((s,r)=>this.onEvent(s,r))}reset(){this.items=[],this.lastT={},this.time=0,this.failed=null,this.speedT=0,this.walkT=0,this.inHorn=[!1,!1],this.active=!1,this.warn=null}get score(){return Math.max(0,100-this.items.reduce((e,t)=>e+t.pts,0))}penalty(e,t=""){var r;let n=or[e];if(!n||!this.active||n.once&&this.items.some(a=>a.code===e)||n.cd&&this.time-((r=this.lastT[e])!=null?r:-999)<n.cd)return;this.lastT[e]=this.time;let s={code:e,label:n.label,pts:n.pts,t:this.time,detail:t,why:n.why,critical:!!n.critical};this.items.push(s),this.notify(`${n.label}${t?" \u2014 "+t:""}  (\u2212${n.pts})`,n.critical?"critical":"bad",n.why),n.critical&&!this.failed&&(this.failed=s)}onEvent(e,t){let n=this.fl;switch(e){case"collision":{let s=t.obs.kind;if(t.speed<.25&&!t.mast){this.notify(`Contact : ${t.obs.label}`,"info");return}let r=s==="rack"?"collision_rack":s==="pallet"?"collision_pallet":s==="truck"?"collision_truck":"collision_struct";this.penalty(r,`${t.obs.label} (${(t.speed*3.6).toFixed(1)} km/h)`);break}case"cone":this.penalty("cone");break;case"pedestrian_hit":this.world.knockPedestrian(t.ped),this.penalty("ped_hit");break;case"tip":this.penalty("tip",`${n.belt?"ceinture attach\xE9e":"SANS ceinture : blessures graves probables"} \u2014 ${t.aLat.toFixed(1)} m/s\xB2 pour une limite de ${t.aLim.toFixed(1)} m/s\xB2`);break;case"wheel_lift":this.penalty("stability","les roues se sont soulev\xE9es");break;case"forward_tip":this.penalty("forward_tip");break;case"load_fall":this.penalty("load_fall",`chute depuis ${Math.max(0,t.height).toFixed(2)} m`);break;case"load_slide":this.notify("La charge glisse sur les fourches !","bad");break;case"load_wobble":this.penalty("load_wobble","la charge oscille");break;case"dock_fall":this.penalty("dock_fall",t.dir>0?"les roues avant ont perdu appui":"les roues arri\xE8re ont perdu appui");break;case"overload":this.penalty("overload"),this.notify(t.text,"info");break;case"bad_engage":this.penalty("bad_engage"),this.notify(t.text,"info");break;case"mast_blocked":case"hint":this.notify(t.text,"info");break;case"picked":this.notify(`Palette ${t.pallet.id} soulev\xE9e (${t.pallet.mass} kg)`,"good");break;case"placed":this.notify(`Palette ${t.pallet.id} d\xE9pos\xE9e`,"good");break}}update(e){if(!this.active||this.fl.fall)return;this.time+=e;let t=this.fl,n=this.world,s=Math.abs(t.v),r=s*3.6,a=s>.3;this.warn=null,a&&!t.belt&&this.penalty("no_belt"),r>8.5?(this.speedT+=e,this.speedT>1&&this.penalty("speed",`${r.toFixed(1)} km/h`)):this.speedT=0;let o=t.chassisOBB();for(let u of n.pedestrians){let d=Ba(o,u.x,u.z);d<3&&r>4.2&&this.penalty("ped_speed",`${d.toFixed(1)} m`),d<4&&(this.warn=this.warn||"Pi\xE9ton \xE0 proximit\xE9")}t.stability>.92&&this.penalty("stability"),t.stability>.6&&(this.warn="RISQUE DE RENVERSEMENT : ralentissez !");let c=t.carried?t.carried.baseY:t.forkY;s>.8&&c>.35&&this.penalty("forks_high",`${c.toFixed(2)} m`),t.lifting!==0&&s>.6&&this.penalty("lift_moving"),t.carried&&s>.8&&t.tilt<1.5*Math.PI/180&&this.penalty("tilt");let l=t.refPoint;yn.horn.forEach((u,d)=>{let f=n.inRect(u,l.x,l.z);f&&!this.inHorn[d]&&s>.2&&t.time-t.lastHorn>5&&this.penalty("horn"),f&&r>5.5&&this.penalty("intersection_speed",`${r.toFixed(1)} km/h`),this.inHorn[d]=f}),t.z<st.wallZ&&n.inTrailer(t.x,t.z)&&a&&(n.dock.locked||this.penalty("dock_unsecured"),r>5.5&&this.penalty("trailer_speed",`${r.toFixed(1)} km/h`)),Math.abs(t.slope||0)>.03&&a&&(t.carried&&t.slope<-.03&&this.penalty("slope_load"),!t.carried&&t.slope>.03&&this.penalty("slope_empty"),Math.abs(t.steer)>.35&&this.penalty("slope_turn"),r>5&&this.penalty("slope_speed",`${r.toFixed(1)} km/h`)),n.inRect(yn.walkway,l.x,l.z)&&Math.abs(Math.sin(t.h))>.8&&a?(this.walkT+=e,this.walkT>1.5&&this.penalty("walkway")):this.walkT=0}};var Hu=Math.PI/180,An=[{text:"Attachez votre ceinture de s\xE9curit\xE9 (B)",check:({fl:i})=>i.belt},{text:"D\xE9marrez le moteur (E)",check:({fl:i})=>i.engineOn},{text:"Klaxonnez avant de d\xE9marrer (H)",check:({fl:i})=>i.time-i.lastHorn<.5},{text:"Desserrez le frein de stationnement (P)",check:({fl:i})=>!i.parkBrake}],Jn=[{text:"Retournez au stationnement \xAB P \xBB",check:({world:i,fl:e})=>{let t=e.refPoint;return i.inRect(yn.parking,t.x,t.z)&&Math.abs(e.v)<.1}},{text:"Fourches au sol et m\xE2t inclin\xE9 vers l'avant (G)",check:({fl:i})=>i.forkY<.02&&i.tilt<-1*Hu&&!i.carried},{text:"Serrez le frein de stationnement (P)",check:({fl:i})=>i.parkBrake},{text:"Arr\xEAtez le moteur (E)",check:({fl:i})=>!i.engineOn&&i.parkBrake}];function Nc(i,e={}){return i.map((t,n)=>({text:e.text?e.text(n,i.length):`Passez par le point ${n+1} / ${i.length}`,onStart:({data:s,world:r})=>{s.cps.forEach((a,o)=>r.setCheckpointState(a,o<s.cpOffset+n?"done":o===s.cpOffset+n?"active":"idle"))},check:({data:s,fl:r})=>{let a=s.cps[s.cpOffset+n],o=r.refPoint,c=Math.hypot(o.x-a.x,o.z-a.z)<1.5&&(!e.reverse||r.v<-.05);return c&&e.reverse===void 0||c?!0:(e.reverse&&Math.hypot(o.x-a.x,o.z-a.z)<1.5&&r.v>.05&&(s.hint="Ce passage doit se faire en MARCHE ARRI\xC8RE"),!1)},onDone:({data:s,world:r})=>{r.setCheckpointState(s.cps[s.cpOffset+n],"done"),n===i.length-1&&(s.cpOffset+=i.length)}}))}function pi(i,e){return i&&!i.carried&&!i.fallen&&!i.falling&&i.x>=e.minX&&i.x<=e.maxX&&i.z>=e.minZ&&i.z<=e.maxZ}function Bu(i,e){return i&&!i.carried&&!i.fallen&&!i.falling&&Math.abs(i.baseY-e.y)<.03&&i.x>e.minX+.3&&i.x<e.maxX-.3&&i.z>e.minZ-.15&&i.z<e.maxZ+.15}function Oi(i,e){return!i.carried&&!i.engaged.has(e)&&Math.abs(i.v)<.5}var lr=[{id:"prise-en-main",title:"1. Prise en main et circulation",level:"D\xE9butant",duration:"5\u20138 min",goals:["Proc\xE9dure de d\xE9marrage","Direction par les roues arri\xE8re","Klaxon aux intersections","Traverser l'all\xE9e pi\xE9tonne","Proc\xE9dure de stationnement"],brief:"Suivez le parcours balis\xE9 (points bleus \u2192 jaune = actif). Le chariot tourne par les roues ARRI\xC8RE : l'arri\xE8re balaie large dans les virages. Klaxonnez dans les zones jaunes \xAB KLAXON \xBB et ralentissez aux intersections.",pedestrians:!1,setup({world:i,data:e}){let t=[[-16,-7],[-4,-11],[8,-8],[13,-1],[13,5],[0,5],[-13,5],[-14,-1],[-22,-6]];e.cps=t.map((n,s)=>i.addCheckpoint(n[0],n[1],s+1)),e.cpOffset=0},steps(){return[...An,...Nc(new Array(9).fill(0)),...Jn]}},{id:"slalom",title:"2. Slalom avant et arri\xE8re",level:"D\xE9butant",duration:"5\u20138 min",goals:["Ma\xEEtriser le gabarit","Marche arri\xE8re en regardant dans le sens du d\xE9placement (V)","Ne renverser aucun c\xF4ne"],brief:"Slalomez entre les c\xF4nes en marche avant jusqu'au dernier point, puis revenez EN MARCHE ARRI\xC8RE par les points du retour. Maintenez V (ou le bouton \u{1F440}) pour regarder derri\xE8re vous.",pedestrians:!1,setup({world:i,data:e}){[-15,-10,-5,0,5].forEach(r=>i.addCone(r,-13));let n=[[-18,-13],[-12.5,-10.8],[-7.5,-15.2],[-2.5,-10.8],[2.5,-15.2],[9,-13]],s=[[2.5,-10.8],[-2.5,-15.2],[-7.5,-10.8],[-12.5,-15.2],[-18,-13]];e.cps=[...n,...s].map((r,a)=>i.addCheckpoint(r[0],r[1],a<n.length?a+1:`R${a-n.length+1}`)),e.cpOffset=0},steps(){return[...An,...Nc(new Array(6).fill(0),{text:(i,e)=>`Slalom avant : point ${i+1} / ${e}`}),...Nc(new Array(5).fill(0),{reverse:!0,text:(i,e)=>`Retour en MARCHE ARRI\xC8RE : point R${i+1} / ${e}`}),...Jn]}},{id:"sol",title:"3. Manutention au sol",level:"D\xE9butant",duration:"6\u201310 min",goals:["Approche align\xE9e de la palette","Fourches \xE0 plat, engag\xE9es \xE0 fond","Transport charge basse inclin\xE9e vers l'arri\xE8re","D\xE9pose pr\xE9cise"],brief:"Prenez la palette P1 et d\xE9posez-la dans la zone verte. Approchez droit, fourches \xE0 plat au ras du sol, engagez \xE0 fond, levez d'environ 10\u201315 cm, inclinez vers l'arri\xE8re (T) puis circulez. Un pi\xE9ton circule dans l'all\xE9e pi\xE9tonne.",pedestrians:!0,setup({world:i,data:e}){e.p1=i.addPallet({id:"P1",x:-12,z:-10.5,h:0,mass:650}),e.zone=i.addTargetZone(1,3.2,-11.8,-9,"ZONE DE D\xC9P\xD4T")},steps(){return[...An,{text:"Engagez les fourches \xE0 fond sous la palette P1",check:({fl:i,data:e})=>i.engaged.has(e.p1)&&i.insertion(i,e.p1)>.9},{text:"Levez P1 de 10 \xE0 15 cm (R)",check:({fl:i,data:e})=>i.carried===e.p1&&e.p1.baseY>.06},{text:"Inclinez le m\xE2t vers l'arri\xE8re (T)",check:({fl:i})=>i.carried&&i.tilt>2*Hu},{text:"Transportez P1 et d\xE9posez-la dans la zone verte",check:({data:i})=>pi(i.p1,i.zone)&&i.p1.baseY<.01},{text:"Reculez pour d\xE9gager les fourches",check:({fl:i,data:e})=>Oi(i,e.p1)},...Jn]}},{id:"gerbage",title:"4. Gerbage en palettier (1,5 m)",level:"Interm\xE9diaire",duration:"8\u201312 min",goals:["Approche perpendiculaire au palettier","Lever seulement \xE0 l'arr\xEAt","D\xE9pose sur les lisses sans choc","Redescendre avant de circuler"],brief:"Prenez la palette P2 et rangez-la \xE0 l'emplacement A3, niveau 2 (lisses \xE0 1,5 m). Arr\xEAtez-vous devant l'emplacement, levez la charge au-dessus des lisses, avancez lentement, mettez \xE0 l'horizontale, descendez jusqu'\xE0 la d\xE9pose, puis reculez et redescendez les fourches AVANT de circuler. Utilisez la cam\xE9ra fourches (C).",pedestrians:!0,setup({world:i,data:e}){e.p2=i.addPallet({id:"P2",x:-4,z:-10.5,h:0,mass:820}),e.bay=i.addBayHighlight("A",2,1,"A3 \u2013 niv. 2")},steps(){return[...An,{text:"Prenez la palette P2",check:({fl:i,data:e})=>i.carried===e.p2},{text:"Rendez-vous devant l'emplacement A3 (all\xE9e entre les palettiers)",check:({fl:i,data:e})=>Math.abs(i.x-e.bay.x)<1.2&&i.z>2.5&&i.z<7},{text:"D\xE9posez P2 sur les lisses de l'emplacement A3 niveau 2",check:({data:i})=>Bu(i.p2,i.bay)},{text:"Reculez, puis redescendez les fourches pr\xE8s du sol",check:({fl:i,data:e})=>Oi(i,e.p2)&&i.forkY<.3},...Jn]}},{id:"camion",title:"5. D\xE9gerbage et chargement du camion",level:"Interm\xE9diaire",duration:"10\u201314 min",goals:["Retirer une palette d'un palettier","Redescendre la charge avant de circuler","Chargement lat\xE9ral d'un plateau"],brief:"Retirez la palette P3 de l'emplacement B4 niveau 2 (c\xF4t\xE9 sud de l'all\xE9e), redescendez-la \xE0 10\u201315 cm, puis chargez-la sur le plateau du camion (hauteur 1,3 m) \xE0 l'est. Le camion est immobilis\xE9 (cales de roue).",pedestrians:!0,setup({world:i,data:e}){let t=Zn("B",3,1);e.p3=i.addPallet({id:"P3",x:t.x,z:t.z,h:Math.PI,baseY:t.y,mass:740,load:"drums",loadH:.85}),e.bayB=i.addBayHighlight("B",3,1,"B4 \u2013 niv. 2"),e.zone={minX:18,maxX:20.5,minZ:-16,maxZ:-6.5},e.zoneVis=i.addTargetZone(18,20.5,-12.5,-9.5,"PLATEAU"),e.zoneVis.group.position.y=1.3},steps(){return[...An,{text:"Retirez P3 du palettier (emplacement B4, niveau 2)",check:({fl:i,data:e})=>i.carried===e.p3},{text:"Reculez et redescendez la charge \xE0 10\u201315 cm",check:({fl:i,data:e})=>i.carried===e.p3&&e.p3.baseY<.3&&i.z>1.5+1.2},{text:"D\xE9posez P3 sur le plateau du camion",check:({data:i})=>pi(i.p3,i.zone)&&Math.abs(i.p3.baseY-1.3)<.03},{text:"Reculez et redescendez les fourches",check:({fl:i,data:e})=>Oi(i,e.p3)&&i.forkY<.3},...Jn]}},{id:"capacite",title:"6. Plaque de capacit\xE9 et charge lourde",level:"Avanc\xE9",duration:"8\u201312 min",goals:["Lire la plaque de capacit\xE9","Choisir la bonne charge","Gerbage \xE0 3,0 m"],brief:"Deux palettes : PA (1700 kg) et PB (800 kg). Une seule peut \xEAtre rang\xE9e au niveau 3 (lisses \xE0 3,0 m) de l'emplacement A2. Consultez la plaque de capacit\xE9 (panneau en haut \xE0 gauche) et choisissez la bonne. Attention : stabilit\xE9 r\xE9duite avec une charge haute.",pedestrians:!0,setup({world:i,data:e}){e.pa=i.addPallet({id:"PA",x:-10,z:-10.5,h:0,mass:1700,load:"blocks",loadH:.7}),e.pb=i.addPallet({id:"PB",x:-6.5,z:-10.5,h:0,mass:800}),e.bay=i.addBayHighlight("A",1,2,"A2 \u2013 niv. 3")},steps(){return[...An,{text:"Choisissez la palette admissible \xE0 3,0 m et prenez-la",check:({fl:i,data:e})=>(i.carried===e.pa&&(e.hint="PA : 1700 kg > 1200 kg au-del\xE0 de 3,0 m. Reposez-la et prenez l'autre."),i.carried===e.pb)},{text:"Rangez-la \xE0 l'emplacement A2, niveau 3 (3,0 m)",check:({data:i})=>Bu(i.pb,i.bay)},{text:"Reculez, puis redescendez les fourches pr\xE8s du sol",check:({fl:i,data:e})=>Oi(i,e.pb)&&i.forkY<.3},...Jn]}},{id:"quai",title:"7. Quai de chargement et remorque",level:"Avanc\xE9",optional:!0,duration:"10\u201315 min",goals:["Immobiliser la remorque (retenue, voyant vert)","D\xE9ployer le niveleur de quai","Charger une remorque sans heurter les parois","Lib\xE9rer le quai dans le bon ordre"],brief:"Chargez les palettes Q1 et Q2 dans la remorque du quai 1 (mur sud-est). Arr\xEAtez-vous au poste de commande, engagez la RETENUE de remorque (Q) et attendez le voyant VERT, puis d\xE9ployez le NIVELEUR (N). Entrez lentement, fourches basses. \xC0 la fin : ressortez, relevez le niveleur, puis lib\xE9rez la remorque. Attention : une remorque non retenue avance quand vous freinez \xE0 l'int\xE9rieur, et l'espace entre le quai et la remorque peut faire tomber le chariot.",pedestrians:!0,setup({world:i,data:e}){i.dockReset({trailer:!0,locked:!1,leveler:0}),e.q1=i.addPallet({id:"Q1",x:24.6,z:-11,h:Math.PI,mass:700}),e.q2=i.addPallet({id:"Q2",x:27.2,z:-11,h:Math.PI,mass:650,load:"drums",loadH:.85,color:3049153});let t=st.wallZ-st.gap;e.z1=i.addTargetZone(st.inX0+.15,st.inX1-.15,t-11.9,t-9.6,"FOND"),e.z2=i.addTargetZone(st.inX0+.15,st.inX1-.15,t-9.4,t-7.3,"Q2"),e.zone=e.z1},steps(){let i=st.panel;return[...An,{text:"Approchez du quai 1 et arr\xEAtez-vous pr\xE8s du poste de commande (zone hachur\xE9e)",check:({fl:e})=>Math.hypot(e.x-21.5,e.z+16.5)<3.5&&Math.abs(e.v)<.1},{text:"Immobilisez la remorque : retenue de remorque (Q) \u2014 attendez le voyant VERT",check:({world:e})=>e.dock.locked},{text:"D\xE9ployez le niveleur de quai (N) et attendez qu'il repose sur la remorque",check:({world:e})=>e.dock.leveler>.95},{text:"Chargez la palette Q1 au fond de la remorque (zone verte \xAB FOND \xBB)",onStart:({data:e})=>{e.zone=e.z1},check:({data:e})=>pi(e.q1,e.z1)&&e.q1.baseY<.02},{text:"Chargez la palette Q2 devant Q1 (zone \xAB Q2 \xBB)",onStart:({data:e})=>{e.zone=e.z2},check:({data:e})=>pi(e.q2,e.z2)&&e.q2.baseY<.02},{text:"Ressortez de la remorque, fourches basses",check:({fl:e})=>e.z>-18.3&&!e.carried&&e.forkY<.3},{text:"Relevez le niveleur (N), puis lib\xE9rez la remorque (Q)",check:({world:e})=>e.dock.levTarget===0&&e.dock.leveler<.05&&!e.dock.locked},...Jn]}},{id:"rampe",title:"8. Pente et rampe",level:"Avanc\xE9",optional:!0,duration:"10\u201315 min",goals:["Charge toujours en amont","Monter en marche avant avec une charge","Descendre en marche arri\xE8re avec une charge","Aucun virage dans la pente"],brief:"La rampe (nord-est) a une pente de 7,5 % et m\xE8ne \xE0 une plateforme. Avec une charge, la charge reste EN AMONT : on monte en marche avant et on descend en MARCHE ARRI\xC8RE. Ne tournez jamais dans la pente, roulez lentement et utilisez le frein : le chariot roule seul vers le bas si vous rel\xE2chez l'acc\xE9l\xE9rateur.",pedestrians:!1,setup({world:i,data:e}){let t=(ln.z0+ln.z1)/2;e.r1=i.addPallet({id:"R1",x:9.6,z:t,h:Math.PI/2,mass:750}),e.r2=i.addPallet({id:"R2",x:28.4,z:8.4,h:Math.PI/2,baseY:cn.h,mass:600,load:"blocks",loadH:.6}),e.zp=i.addTargetZone(24.2,26.4,11.6,13.4,"PLATEFORME"),e.zp.group.position.y=cn.h,e.zf=i.addTargetZone(10.6,12.8,t-1,t+1,"D\xC9P\xD4T")},steps(){return[...An,{text:"Prenez la palette R1 (\xE0 l'ouest de la rampe)",check:({fl:i,data:e})=>i.carried===e.r1},{text:"Montez la rampe en MARCHE AVANT, charge en amont, en ligne droite",onStart:({data:i})=>{i.zone=i.zp},check:({fl:i,data:e})=>i.carried===e.r1&&i.y>cn.h-.02},{text:"D\xE9posez R1 dans la zone verte de la plateforme",check:({data:i})=>pi(i.r1,i.zp)&&Math.abs(i.r1.baseY-cn.h)<.03},{text:"Prenez la palette R2 sur la plateforme (fourches vers l'est)",check:({fl:i,data:e})=>i.carried===e.r2},{text:"Descendez la rampe en MARCHE ARRI\xC8RE (charge en amont)",onStart:({data:i})=>{i.zone=i.zf},check:({fl:i,data:e})=>i.carried===e.r2&&i.x<ln.x0-.5&&i.y<.02},{text:"D\xE9posez R2 dans la zone verte au bas de la rampe",check:({data:i})=>pi(i.r2,i.zf)&&i.r2.baseY<.02},{text:"Reculez pour d\xE9gager les fourches",check:({fl:i,data:e})=>Oi(i,e.r2)},...Jn]}},{id:"charges",title:"9. Charges longues et instables",level:"Avanc\xE9",optional:!0,duration:"10\u201315 min",goals:["\xC9valuer la charge avant de la soulever","G\xE9rer le gabarit d'une charge longue (4,2 m)","Man\u0153uvrer en douceur avec une charge instable","Freinage et virages progressifs"],brief:"Deux charges particuli\xE8res. LG : une botte de madriers de 4,2 m, beaucoup plus large que le chariot. Surveillez les extr\xE9mit\xE9s (drapeaux rouges) dans les virages et passez au centre de la porte de c\xF4nes. IN : des cartons empil\xE9s haut, sans film \xE9tirable. Cette charge tombe si vous tournez trop vite ou freinez brusquement : roulez lentement, freinez progressivement, fourches basses et m\xE2t inclin\xE9 vers l'arri\xE8re. En situation r\xE9elle, une charge instable doit \xEAtre refaite ou arrim\xE9e avant d'\xEAtre d\xE9plac\xE9e.",pedestrians:!1,setup({world:i,data:e}){e.lg=i.addPallet({id:"LG",x:-11,z:-10.5,h:0,mass:480,load:"long",loadH:.45,len:4.2}),e.inst=i.addPallet({id:"IN",x:-4.5,z:-10.5,h:0,mass:380,load:"unstable",loadH:1.5,unstable:{lat:1,lon:2}});for(let t of[-13.4,-13.9,-7.6,-7.1])i.addCone(2.2,t);e.zl=i.addTargetZone(6,8,-12.9,-8.1,"LG"),e.zi=i.addTargetZone(11.5,13.7,-12,-9.3,"IN")},steps(){return[...An,{text:"Prenez la charge longue LG au centre, bien engag\xE9e",check:({fl:i,data:e})=>i.carried===e.lg},{text:"Passez la porte de c\xF4nes avec LG sans la toucher, puis d\xE9posez-la dans la zone \xAB LG \xBB",onStart:({data:i})=>{i.zone=i.zl},check:({data:i})=>pi(i.lg,i.zl)&&i.lg.baseY<.02},{text:"Reculez pour d\xE9gager les fourches",check:({fl:i,data:e})=>Oi(i,e.lg)},{text:"Prenez la charge instable IN, m\xE2t inclin\xE9 vers l'arri\xE8re",check:({fl:i,data:e})=>i.carried===e.inst},{text:"Transportez IN tout en douceur et d\xE9posez-la dans la zone \xAB IN \xBB",onStart:({data:i})=>{i.zone=i.zi},check:({data:i})=>pi(i.inst,i.zi)&&i.inst.baseY<.02},{text:"Reculez pour d\xE9gager les fourches",check:({fl:i,data:e})=>Oi(i,e.inst)},...Jn]}},{id:"libre",title:"10. Pratique libre",level:"Tous",duration:"Libre",goals:["Pratique sans consigne","Toutes les r\xE8gles sont surveill\xE9es"],brief:"Entra\xEEnez-vous librement : palettes au sol, palettier, camion, pi\xE9tons. Les infractions sont comptabilis\xE9es. Utilisez \xAB Terminer \xBB dans le menu pause (\xC9chap) pour obtenir votre rapport.",pedestrians:!0,free:!0,setup({world:i}){i.addPallet({id:"L1",x:-12,z:-10.5,mass:500}),i.addPallet({id:"L2",x:-9,z:-10.5,mass:900,load:"drums",loadH:.85,color:2600544}),i.addPallet({id:"L3",x:-6,z:-10.5,mass:1500,load:"blocks",loadH:.6});let e=Zn("A",4,1);i.addPallet({id:"L4",x:e.x,z:e.z,h:0,baseY:e.y,mass:700});let t=Zn("B",1,2);i.addPallet({id:"L5",x:t.x,z:t.z,h:Math.PI,baseY:t.y,mass:600}),[[-15,-15.5],[-10,-15.5],[-5,-15.5]].forEach(n=>i.addCone(n[0],n[1]))},steps(){return[...An]}}];function Vu(i){i.addPedestrian([[-26,-4],[14,-4]],1.05);let e=i.addPedestrian([[11.5,-1.5],[11.5,8],[13.5,8],[13.5,-1.5]],.9,15844367);e.pause=2}var cr=Math.PI/180;function hn(i,e,t={}){var r;let{world:n,fl:s}=i;n.clearExercise(),n.dockReset(t.dock||{}),s.reset(e),s.engineOn=!0,s.parkBrake=!1,s.belt=(r=t.belt)!=null?r:!0,s.noTip=!1,s.ignoreCapacity=!1}function mi(i,e,t,n,s){let r=e-i.x,a=t-i.z,o=Math.hypot(r,a);if(o<.05)return i.legs[0].rotation.x=i.legs[1].rotation.x=0,!0;let c=Math.min(o,n*s);i.x+=r/o*c,i.z+=a/o*c,i.h=Math.atan2(r,a),i.phase+=s*n*6;let l=Math.sin(i.phase)*.5;return i.legs[0].rotation.x=l,i.legs[1].rotation.x=-l,i.mesh.position.set(i.x,0,i.z),i.mesh.rotation.y=i.h,!1}function Gu(i){for(let[e,t,n]of[["B",0,0],["B",0,1],["A",0,0],["A",0,1],["B",1,0],["A",1,0]]){let s=Zn(e,t,n);i.addPallet({id:"\u2014",x:s.x,z:s.z,h:e==="A"?0:Math.PI,baseY:s.y,mass:500,loadH:1.1})}}function Ax(i){let{fl:e,scene:t}=i,n=e.driver,s=new A;n.getWorldPosition(s);let r=new Ft;n.getWorldQuaternion(r),t.add(n),n.position.copy(s),n.quaternion.copy(r);let a=qt(0,0,e.h,e.tipSide>0?-1:1,0);i.state.eject={t:0,vx:a.x*2.2,vz:a.z*2.2,vy:1.5}}function Rx(i,e){let t=i.state.eject;if(!t)return;let n=i.fl.driver;t.t+=e,n.position.y>.15&&(t.vy-=9.8*e,n.position.x+=t.vx*e,n.position.z+=t.vz*e,n.position.y=Math.max(.15,n.position.y+t.vy*e),n.rotation.z+=e*3*(i.fl.tipSide>0?1:-1))}function Cx(i,e){let t=i.state.fall;if(!t)return;let n=t.p.mesh;n.position.y>.001&&(t.vy-=9.8*e,n.position.x+=t.vx*e,n.position.z+=t.vz*e,n.position.y=Math.max(0,n.position.y+t.vy*e),t.rot=Math.min(1.45,t.rot+e*2.6),n.rotation.x=t.rot,t.p.x=n.position.x,t.p.z=n.position.z,t.p.baseY=n.position.y,n.position.y===0&&(t.vx=t.vz=0,i.sfx&&i.sfx.thud(1)))}var hr=[{id:"renversement",title:"Renversement lat\xE9ral en virage",icon:"\u26A0\uFE0F",summary:"Virage rapide avec une charge lev\xE9e, cariste sans ceinture.",lesson:["La vitesse en virage et la hauteur de la charge r\xE9duisent fortement la stabilit\xE9 lat\xE9rale.","Le centre de gravit\xE9 sort du triangle de stabilit\xE9 : le chariot bascule en moins d'une seconde.","Sans ceinture, le cariste est projet\xE9 et peut \xEAtre \xE9cras\xE9 par le prot\xE8ge-conducteur \u2014 c'est la cause de nombreux d\xE9c\xE8s.","En cas de renversement : NE PAS SAUTER. Rester attach\xE9, tenir le volant, se pencher du c\xF4t\xE9 oppos\xE9 \xE0 la chute."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){hn(i,{x:-24,z:-12,h:Math.PI/2},{belt:!1});let e=i.world.addPallet({id:"D1",x:0,z:0,mass:800});i.fl.attach(e,2)},cam:{mode:"follow",offset:[-2,4.5,-9]},replayCam:{mode:"fixed",pos:[-12.5,3.2,-5.5],look:[-17.5,1,-12.5]},segments:[{d:4,intro:!0,in:{},cap:"Situation : le cariste n'a PAS attach\xE9 sa ceinture et circule avec une charge de 800 kg lev\xE9e \xE0 2 m.",cam:{mode:"orbit",r:8,h:3.8}},{d:2.8,in:{throttle:1},cap:"Charge lev\xE9e \xE0 2 m, vitesse \u2248 11 km/h, ceinture NON attach\xE9e\u2026"},{d:3,slow:.3,in:{throttle:.6,steer:1},cap:"Virage serr\xE9 sans ralentir : le centre de gravit\xE9 sort du triangle de stabilit\xE9.",every(i){i.fl.tipping&&!i.state.ejected&&(i.state.ejected=!0,Ax(i),i.sfx&&i.sfx.thud(1))}},{d:4,in:{},cap:"Sans ceinture, le cariste est \xE9ject\xE9\u2026 et le prot\xE8ge-conducteur retombe sur lui.",cam:{mode:"orbit",r:7,h:3,speed:.2}}]},{kind:"good",label:"Bonne pratique",setup(i){hn(i,{x:-24,z:-12,h:Math.PI/2},{belt:!0});let e=i.world.addPallet({id:"D1",x:0,z:0,mass:800});i.fl.attach(e,.15),i.fl.tilt=5*cr},cam:{mode:"follow",offset:[-2,4.5,-9]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation, bonnes pratiques : ceinture attach\xE9e, charge basse (\u2248 15 cm) inclin\xE9e vers l'arri\xE8re.",cam:{mode:"orbit",r:8,h:3.8}},{d:2.8,in:{speed:1.6},cap:"Ceinture attach\xE9e, charge basse (\u2248 15 cm) inclin\xE9e vers l'arri\xE8re.",cam:{mode:"follow",offset:[-2,4.5,-9]}},{d:1.2,in:{speed:.6},cap:"On ralentit AVANT le virage\u2026"},{d:4.5,in:{speed:.7,steer:1},cap:"\u2026 puis on tourne lentement : le chariot reste stable."}]}]},{id:"pieton",title:"Pi\xE9ton dans un angle mort \xE0 l'intersection",icon:"\u{1F6B6}",summary:"Sortie d'all\xE9e rapide sans klaxonner : un pi\xE9ton surgit derri\xE8re le palettier.",lesson:["Les bouts d'all\xE9es, les palettiers charg\xE9s et le m\xE2t cr\xE9ent des angles morts.","\xC0 chaque intersection : ralentir, klaxonner, regarder, et \xE9tablir un contact visuel avec le pi\xE9ton.","Le pi\xE9ton a la priorit\xE9. Utiliser les all\xE9es pi\xE9tonnes et les traverses pr\xE9vues.","Plusieurs accidents mortels au Qu\xE9bec impliquent un pi\xE9ton non vu par le cariste."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){hn(i,{x:4,z:5,h:-Math.PI/2}),Gu(i.world);let e=i.world.addPedestrian([[-10.2,0],[-10.2,0]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[-15,8,-3.5],look:[-5,0,4.5]},replayCam:{mode:"fixed",pos:[-15.5,3.5,9.5],look:[-8,.8,4]},segments:[{d:4.5,intro:!0,in:{},cap:"Situation : le chariot (\xE0 droite) va sortir de l'all\xE9e. Un pi\xE9ton (\xE0 gauche, en orange) arrive derri\xE8re le palettier charg\xE9."},{d:2,in:{throttle:1},cap:"Vue du cariste : il sort de l'all\xE9e \xE0 \u2248 11 km/h sans klaxonner\u2026",cam:{mode:"cab"}},{d:4,in:{throttle:1},cap:"Le palettier charg\xE9 cache le pi\xE9ton qui arrive de c\xF4t\xE9.",slowIf:i=>i.fl.x<-3.5,every(i,e){let{fl:t,state:n}=i,s=n.ped;if(n.hit)return;let r=t.x-1.6,a=Math.max(.15,(r-s.x)/Math.max(.5,Math.abs(t.v))),o=Math.min(3,Math.max(.9,(5-s.z)/a));t.x<1.5&&mi(s,-10.2,8,o,e)}},{id:"impact",d:4.5,in:{brake:1},cap:"Collision : le cariste n'a vu le pi\xE9ton qu'au dernier moment.",cam:{mode:"fixed",pos:[-14,4,0],look:[-10,.8,5]}}],onEvent(i,e,t){e==="pedestrian_hit"&&!i.state.hit&&(i.state.hit=!0,i.world.knockPedestrian(t.ped),i.fl.frozen=!0,i.sfx&&i.sfx.thud(1),i.jump("impact"))}},{kind:"good",label:"Bonne pratique",setup(i){hn(i,{x:4,z:5,h:-Math.PI/2}),Gu(i.world);let e=i.world.addPedestrian([[-10.2,0],[-10.2,0]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[-15,8,-3.5],look:[-5,0,4.5]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation : le chariot va sortir de l'all\xE9e, un pi\xE9ton arrive derri\xE8re le palettier."},{d:5.5,in:{speed:1.8},cap:"Approche de l'intersection \xE0 vitesse mod\xE9r\xE9e.",cam:{mode:"follow",offset:[1.5,3.5,-7]}},{d:2.5,in:{speed:.6},cap:"On ralentit fortement et on klaxonne avant la zone \xAB KLAXON \xBB.",at(i){i.horn(1)},every(i,e){mi(i.state.ped,-10.2,3,1.1,e)}},{d:4,in:{brake:1},cap:"Le pi\xE9ton entend le klaxon et s'arr\xEAte : contact visuel, on lui c\xE8de le passage.",cam:{mode:"fixed",pos:[-15.5,3.5,9.5],look:[-8,.8,4]},every(i,e){i.time>1.2&&mi(i.state.ped,-10.2,9.5,1.2,e)}},{d:3.5,in:{speed:1},cap:"Une fois la voie libre, on repart prudemment.",every(i,e){mi(i.state.ped,-10.2,11,1.2,e)}}]}]},{id:"charge-haute",title:"Freinage brusque avec charge haute",icon:"\u{1F4E6}",summary:"D\xE9placement avec la charge lev\xE9e et non inclin\xE9e, puis freinage d'urgence.",lesson:["Une charge haute \xE9l\xE8ve le centre de gravit\xE9 : au freinage, elle bascule vers l'avant.","Une charge non inclin\xE9e vers l'arri\xE8re n'est pas retenue par le dosseret.","Circuler charge basse (\u2248 10\u201315 cm), m\xE2t inclin\xE9 vers l'arri\xE8re, et anticiper les arr\xEAts."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){hn(i,{x:-24,z:-14.5,h:Math.PI/2});let e=i.world.addPallet({id:"D3",x:0,z:0,mass:600,loadH:1.1});i.fl.attach(e,2.6),i.fl.tilt=-4*cr,i.state.p=e},cam:{mode:"fixed",pos:[-15,4,-7.5],look:[-19.5,1.2,-14.5]},replayCam:{mode:"fixed",pos:[-16.5,2.4,-9.5],look:[-18.5,1.4,-14.5]},segments:[{d:4,intro:!0,in:{},cap:"Situation : charge de 600 kg lev\xE9e \xE0 2,6 m, m\xE2t inclin\xE9 vers l'avant (charge non retenue par le dosseret).",cam:{mode:"orbit",r:8,h:3.8}},{d:3,in:{throttle:1},cap:"Le cariste roule vite avec la charge haute\u2026"},{d:3.2,slow:.35,in:{brake:1},cap:"Freinage brusque : l'inertie d\xE9passe le frottement, la charge glisse sur les fourches et tombe."}]},{kind:"good",label:"Bonne pratique",setup(i){hn(i,{x:-24,z:-14.5,h:Math.PI/2});let e=i.world.addPallet({id:"D3",x:0,z:0,mass:600,loadH:1.1});i.fl.attach(e,.15),i.fl.tilt=6*cr},cam:{mode:"fixed",pos:[-15,4,-7.5],look:[-19.5,1.2,-14.5]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme charge, bonnes pratiques : charge basse (\u2248 15 cm) et m\xE2t inclin\xE9 vers l'arri\xE8re.",cam:{mode:"orbit",r:8,h:3.8}},{d:3,in:{speed:2},cam:{mode:"fixed",pos:[-15,4,-7.5],look:[-19.5,1.2,-14.5]},cap:"Charge basse, m\xE2t inclin\xE9 vers l'arri\xE8re : centre de gravit\xE9 bas."},{d:3,in:{brake:.5},cap:"Freinage progressif et anticip\xE9 : la charge reste en place."}]}]},{id:"surcharge",title:"Surcharge : basculement vers l'avant",icon:"\u{1F3CB}\uFE0F",summary:"Levage d'une charge qui d\xE9passe la capacit\xE9 nominale.",lesson:["La capacit\xE9 nominale (plaque de capacit\xE9) est donn\xE9e pour un centre de charge pr\xE9cis (ici 600 mm).","Au-del\xE0, le centre de gravit\xE9 passe devant l'essieu avant : les roues arri\xE8re d\xE9collent, plus de direction ni de freinage efficace.","Ne jamais ajouter de contrepoids ni de personnes \xE0 l'arri\xE8re pour \xAB compenser \xBB."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){hn(i,{x:-14,z:-12,h:Math.PI/2});let e=i.world.addPallet({id:"S1",x:0,z:0,mass:2900,load:"blocks",loadH:.9});i.fl.attach(e,.07),i.fl.ignoreCapacity=!0},cam:{mode:"fixed",pos:[-12,2.5,-5],look:[-13,1,-12]},replayCam:{mode:"fixed",pos:[-12.5,2.2,-18],look:[-13,1,-12]},segments:[{d:4,intro:!0,in:{},cap:"Situation : palette de 2900 kg sur les fourches ; capacit\xE9 du chariot : 2000 kg.",cam:{mode:"orbit",r:8,h:3.8}},{d:2,in:{},cap:"Palette de 2900 kg ; capacit\xE9 du chariot : 2000 kg."},{d:4,in:{lift:1},cap:"Le cariste l\xE8ve quand m\xEAme : le moment de la charge d\xE9passe celui du contrepoids\u2026",slowIf:i=>i.fl.pitch>.01},{d:2.5,slow:.35,in:{},cap:"Les roues arri\xE8re d\xE9collent : le chariot bascule vers l'avant."}]},{kind:"good",label:"Bonne pratique",setup(i){hn(i,{x:-14,z:-12,h:Math.PI/2});let e=i.world.addPallet({id:"S2",x:0,z:0,mass:900});i.fl.attach(e,.07)},cam:{mode:"fixed",pos:[-12,2.5,-5],look:[-13,1,-12]},segments:[{d:3,intro:!0,in:{},cap:"Bonne pratique : on choisit une charge dans la capacit\xE9 du chariot.",cam:{mode:"orbit",r:8,h:3.8}},{d:2,in:{},cam:{mode:"fixed",pos:[-12,2.5,-5],look:[-13,1,-12]},cap:"On v\xE9rifie la masse de la charge et la plaque de capacit\xE9 : 900 kg \u2264 2000 kg."},{d:3.5,in:{lift:.6},cap:"Lev\xE9e progressive, chariot immobile : aucun probl\xE8me de stabilit\xE9."}]}]},{id:"recul",title:"Marche arri\xE8re sans regarder",icon:"\u21A9\uFE0F",summary:"Recul rapide en regardant vers l'avant : un travailleur passe derri\xE8re.",lesson:["En marche arri\xE8re, toujours regarder dans le sens du d\xE9placement (tourner la t\xEAte et le torse).","L'alarme de recul et le point bleu aident, mais ne remplacent pas la vigilance.","Reculer lentement et s'arr\xEAter si un pi\xE9ton s'approche."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){hn(i,{x:0,z:-8,h:0});let e=i.world.addPedestrian([[-6,-14],[-6,-14]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[7,7,-5],look:[0,0,-11]},replayCam:{mode:"fixed",pos:[7,3,-16],look:[0,.6,-11.5]},segments:[{d:4,intro:!0,in:{},cap:"Situation : le chariot va reculer. Un travailleur (en orange) va passer derri\xE8re lui."},{d:1.5,in:{},cap:"Vue du cariste : il recule\u2026 en regardant vers l'avant.",cam:{mode:"cab"}},{d:4,in:{throttle:-1},cap:"Il ne voit pas le travailleur qui passe derri\xE8re le chariot.",slowIf:i=>i.fl.z<-9.3,cam:{mode:"fixed",pos:[7,7,-5],look:[0,0,-11]},every(i,e){let{fl:t,state:n}=i;if(n.hit)return;let s=t.z-2.15,r=Math.max(.15,(s- -12.5)/Math.max(.5,Math.abs(t.v))),a=Math.min(3,Math.max(.9,(0-n.ped.x)/r));mi(n.ped,6,-12.4,a,e)}},{id:"impact",d:4.5,in:{brake:1},cap:"Impact par l'arri\xE8re : le contrepoids p\xE8se plusieurs tonnes.",cam:{mode:"fixed",pos:[6,4,-17],look:[0,.5,-12]}}],onEvent(i,e,t){e==="pedestrian_hit"&&!i.state.hit&&(i.state.hit=!0,i.world.knockPedestrian(t.ped),i.fl.frozen=!0,i.sfx&&i.sfx.thud(1),i.jump("impact"))}},{kind:"good",label:"Bonne pratique",setup(i){hn(i,{x:0,z:-8,h:0});let e=i.world.addPedestrian([[-6,-14],[-6,-14]],0);e.scripted=!0,i.state.ped=e},cam:{mode:"fixed",pos:[7,7,-5],look:[0,0,-11]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation : le chariot va reculer, un travailleur va passer derri\xE8re."},{d:2,in:{},cap:"Vue du cariste : il se retourne et regarde dans le sens du d\xE9placement.",cam:{mode:"cab",back:!0}},{d:2.2,in:{speed:-.7},cap:"Recul lent ; alarme de recul et point bleu actifs.",cam:{mode:"fixed",pos:[7,3,-16],look:[0,.6,-11.5]},every(i,e){mi(i.state.ped,-3,-13.2,1.1,e)}},{d:3.5,in:{brake:1},cap:"Un travailleur approche : arr\xEAt complet, on le laisse passer.",every(i,e){i.time>.8&&mi(i.state.ped,6,-13.2,1.4,e)}},{d:2.5,in:{speed:-.7},cap:"Voie libre : on reprend lentement.",every(i,e){mi(i.state.ped,8,-13.2,1.4,e)}}]}]},{id:"remorque",title:"Remorque qui part du quai",icon:"\u{1F69A}",summary:"Remorque non immobilis\xE9e : le camion d\xE9marre pendant que le chariot entre.",lesson:["Une remorque non retenue peut partir avec le camion, ou avancer \xE0 chaque freinage du chariot : l'espace entre le quai et la remorque s'ouvre et le chariot y tombe.","Avant d'entrer : retenue de remorque engag\xE9e (ou roues cal\xE9es) et voyant VERT au poste de quai ; niveleur bien appuy\xE9 sur le plancher de la remorque.","V\xE9rifier aussi le plancher de la remorque (\xE9tat, capacit\xE9), l'\xE9clairage et la hauteur libre avant d'y entrer.","Plusieurs accidents graves au Qu\xE9bec sont survenus de cette fa\xE7on : le chariot est tomb\xE9 entre le quai et la remorque."],phases:[{kind:"bad",label:"Mauvaise pratique",setup(i){hn(i,{x:21.5,z:-14.5,h:Math.PI},{dock:{trailer:!0,locked:!1,leveler:1,tractor:!0}});let e=i.world.addPallet({id:"D7",x:0,z:0,mass:700});i.fl.attach(e,.15),i.fl.tilt=4*cr},cam:{mode:"fixed",pos:[27,1.4,-24.5],look:[21.5,-.2,-19.8]},segments:[{d:4.5,intro:!0,in:{},cap:"Situation : la remorque est \xE0 quai, le camion est attel\xE9. La retenue n'est PAS engag\xE9e : voyant ROUGE au poste de quai.",cam:{mode:"fixed",pos:[25.5,2.6,-13],look:[21.5,.6,-19.5]}},{d:7,in:{speed:.9},cap:"Le cariste entre quand m\xEAme dans la remorque\u2026",slowIf:i=>i.fl.z<-19.2,every(i){let{fl:e,world:t,state:n}=i;e.z<-19&&!n.pulled&&(n.pulled=!0,t.dock.pull=1.4)}},{d:4,in:{speed:.5},slow:.4,cap:"Le camionneur, croyant le chargement termin\xE9, d\xE9marre : la l\xE8vre du niveleur n'est plus appuy\xE9e et le chariot tombe dans l'espace."}]},{kind:"good",label:"Bonne pratique",setup(i){hn(i,{x:21.5,z:-12.5,h:Math.PI},{dock:{trailer:!0,locked:!0,leveler:1,tractor:!0}});let e=i.world.addPallet({id:"D7",x:0,z:0,mass:700});i.fl.attach(e,.15),i.fl.tilt=4*cr},cam:{mode:"fixed",pos:[27,1.4,-24.5],look:[21.5,-.2,-19.8]},segments:[{d:3,intro:!0,in:{},cap:"M\xEAme situation, mais la retenue de remorque est engag\xE9e : voyant VERT, la remorque ne peut pas partir.",cam:{mode:"fixed",pos:[25.5,2.6,-13],look:[21.5,.6,-19.5]}},{d:8.5,in:{speed:.9},cap:"Le cariste entre lentement, fourches basses, sur le niveleur bien appuy\xE9.",cam:{mode:"follow",offset:[1,2.8,-6]}},{d:2.2,in:{lift:-.6,tilt:-.5},cap:"Il d\xE9pose la palette au fond de la remorque."},{d:7.5,in:{speed:-.9},cap:"Il ressort en marche arri\xE8re. Le camion ne pourra partir qu'apr\xE8s le rel\xE8vement du niveleur et la lib\xE9ration de la retenue."}]}]}];function Wu(i,e){Rx(i,e),Cx(i,e)}var Kn=[{id:"steer",label:"Volant (direction)",centered:!0},{id:"accel",label:"P\xE9dale d'acc\xE9l\xE9rateur"},{id:"brake",label:"P\xE9dale de frein"},{id:"inch",label:"P\xE9dale d'approche lente"},{id:"lift",label:"Levier de lev\xE9e",centered:!0},{id:"tilt",label:"Levier d'inclinaison",centered:!0}],ur=[{id:"fwd",label:"Inverseur : marche AVANT"},{id:"rev",label:"Inverseur : marche ARRI\xC8RE"},{id:"horn",label:"Klaxon"},{id:"park",label:"Frein de stationnement (serr\xE9)"},{id:"belt",label:"Ceinture (boucl\xE9e)"},{id:"key",label:"Cl\xE9 de contact (moteur en marche)"},{id:"look",label:"Regarder derri\xE8re"},{id:"camera",label:"Changer de cam\xE9ra"},{id:"fine",label:"Mode pr\xE9cis (hydraulique)"},{id:"pause",label:"Pause / menu"},{id:"up",label:"Navigation : haut"},{id:"down",label:"Navigation : bas"},{id:"left",label:"Navigation : gauche"},{id:"right",label:"Navigation : droite"},{id:"ok",label:"Navigation : valider"},{id:"back",label:"Navigation : retour"}];function Ja(){let i={};Kn.forEach((t,n)=>{i[t.id]={i:n,min:-1,max:1,center:0,inv:!1}}),i.steer.inv=!0;let e={};return ur.forEach((t,n)=>{e[t.id]=n}),{enabled:!0,match:"",axes:i,buttons:e}}var qu=(i,e,t)=>Math.max(e,Math.min(t,i)),Ka=class{constructor(e){this.store=e,this.cfg=Object.assign(Ja(),e.get("pupitre",{})),this.prev={}}save(){this.store.set("pupitre",this.cfg)}reset(){this.cfg=Ja(),this.save()}find(){if(!this.cfg.enabled)return null;let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e)if(!(!t||!t.connected)&&(this.cfg.match?t.id.toLowerCase().includes(this.cfg.match.toLowerCase()):t.mapping!=="standard"))return t;return null}axis(e,t){let n=this.cfg.axes[t],s=Kn.find(o=>o.id===t);if(!n||n.i==null||e.axes[n.i]==null)return 0;let r=e.axes[n.i],a;return s.centered?(a=r>=n.center?(r-n.center)/Math.max(.001,n.max-n.center):(r-n.center)/Math.max(.001,n.center-n.min),a=qu(a,-1,1),Math.abs(a)<.06&&(a=0),n.inv&&(a=-a)):(a=qu((r-n.min)/Math.max(.001,n.max-n.min),0,1),n.inv&&(a=1-a),a=a<.04?0:(a-.04)/.96),a}btn(e,t){let n=this.cfg.buttons[t];return n!=null&&!!(e.buttons[n]&&e.buttons[n].pressed)}read(e){let t={gp:e};for(let n of Kn)t[n.id]=this.axis(e,n.id);for(let n of ur)t[n.id]=this.btn(e,n.id);return t.gear=t.fwd&&!t.rev?"AV":t.rev&&!t.fwd?"AR":"N",t}virtualPad(e){let t=this.read(e),n={0:t.ok,1:t.back,3:t.camera,9:t.pause,12:t.up,13:t.down,14:t.left,15:t.right},s=[];for(let r=0;r<17;r++)s.push({pressed:!!n[r],value:n[r]?1:0});return{id:e.id,connected:!0,mapping:"pupitre",axes:[0,0,0,0],buttons:s}}};var Px={get(i,e){try{let t=localStorage.getItem("chariot."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("chariot."+i,JSON.stringify(e))}catch{}}},Xu={Tab:"controls",KeyQ:"dock-lock",KeyN:"dock-level",KeyB:"belt",KeyE:"engine",KeyP:"park",KeyC:"camera",Escape:"pause",KeyM:"mute"},ja=class{constructor(){this.keys=new Set,this.hold={},this.joy={x:0,y:0,active:!1},this.handlers=[],this.padPrev=[],this.enabled=!0,this.pupitre=new Ka(Px),this.pupPrev={},window.addEventListener("keydown",e=>{e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","PageUp","PageDown","Tab"].includes(e.code)&&e.preventDefault(),!e.repeat&&Xu[e.code]&&this.fire(Xu[e.code]),this.keys.add(e.code))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.hold={}})}onAction(e){this.handlers.push(e)}fire(e){for(let t of this.handlers)t(e)}bindTouch(e){e.querySelectorAll("[data-hold]").forEach(s=>{let r=s.dataset.hold,a=c=>{c.preventDefault(),this.hold[r]=!0,s.classList.add("pressed")},o=()=>{this.hold[r]=!1,s.classList.remove("pressed")};s.addEventListener("pointerdown",a),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("pointerleave",o),s.addEventListener("contextmenu",c=>c.preventDefault())}),e.querySelectorAll("[data-tap]").forEach(s=>{s.addEventListener("pointerdown",r=>{r.preventDefault(),this.fire(s.dataset.tap)})});let t=e.querySelector("#joy"),n=e.querySelector("#joy-knob");if(t){let s=null,r=o=>{let c=t.getBoundingClientRect(),l=c.left+c.width/2,h=c.top+c.height/2,u=(o.clientX-l)/(c.width/2),d=(o.clientY-h)/(c.height/2),f=Math.hypot(u,d);f>1&&(u/=f,d/=f),this.joy.x=u,this.joy.y=d,n.style.transform=`translate(${u*c.width*.32}px, ${d*c.height*.32}px)`};t.addEventListener("pointerdown",o=>{o.preventDefault(),s=o.pointerId,t.setPointerCapture(s),this.joy.active=!0,r(o)}),t.addEventListener("pointermove",o=>{o.pointerId===s&&r(o)});let a=o=>{o.pointerId===s&&(s=null,this.joy={x:0,y:0,active:!1},n.style.transform="")};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a)}}navPad(){let e=this.pupitre.find();if(e)return this.pupitre.virtualPad(e);let t=navigator.getGamepads?navigator.getGamepads():[];for(let n of t)if(n&&n.connected)return n;return null}pollPupitre(e){let t=this.pupitre.read(e),n=this.pupPrev;t.camera&&!n.camera&&this.fire("camera"),t.pause&&!n.pause&&this.fire("pause"),this.pupPrev=t;let s=t.gear==="AV"?1:t.gear==="AR"?-1:0,r=t.inch>.85?(t.inch-.85)/.15:0;return{pupitre:!0,gear:t.gear,accel:t.accel,steer:t.steer,throttle:s*t.accel*(1-.85*t.inch),brake:Math.max(t.brake,r),lift:t.lift,tilt:t.tilt,horn:t.horn,lookBack:t.look,fine:t.fine,abs:{park:t.park,belt:t.belt,engine:t.key}}}pollPad(){var n,s;let e=this.pupitre.find();if(e)return this.pollPupitre(e);let t=navigator.getGamepads?navigator.getGamepads():[];for(let r of t){if(!r||!r.connected)continue;let a=r.buttons.map(l=>l.pressed),o=(l,h)=>{a[l]&&!this.padPrev[l]&&this.fire(h)};o(2,"belt"),o(3,"camera"),o(5,"park"),o(8,"engine"),o(9,"pause"),o(12,"dock-level"),o(13,"dock-lock"),this.padPrev=a,a[0]||(this.swallowA=!1);let c=l=>Math.abs(l)<.15?0:l;return{steer:-c(r.axes[0]||0),throttle:(((n=r.buttons[7])==null?void 0:n.value)||0)-(((s=r.buttons[6])==null?void 0:s.value)||0),lift:-c(r.axes[3]||0),tilt:-c(r.axes[2]||0),horn:a[0]&&!this.swallowA,brake:a[1]?1:0,lookBack:a[4]}}return null}get(){let e=this.keys,t=this.hold,n=(...S)=>S.some(M=>e.has(M)),s=(n("KeyW","ArrowUp")||t.fwd?1:0)-(n("KeyS","ArrowDown")||t.rev?1:0),r=(n("KeyA","ArrowLeft")?1:0)-(n("KeyD","ArrowRight")?1:0),a=(n("KeyR","PageUp")||t["lift+"]?1:0)-(n("KeyF","PageDown")||t["lift-"]?1:0),o=(n("KeyT")||t["tilt+"]?1:0)-(n("KeyG")||t["tilt-"]?1:0),c=n("Space")||t.brake?1:0,l=n("KeyH")||!!t.horn,h=n("KeyV")||!!t.look,u=n("ShiftLeft","ShiftRight")||!!t.fine,d=!1,f=!1;this.joy.active&&(r=-this.joy.x,s=Math.abs(this.joy.y)>.12?-this.joy.y:0,d=!0);let m=this.pollPad(),x=null,g=null,p=0;return m&&m.pupitre?(r=m.steer,d=!0,(Math.abs(s)<.01||Math.abs(m.throttle)>.01)&&(s=m.throttle),!a&&m.lift&&(a=m.lift,f=!0),o||(o=m.tilt),l=l||m.horn,c=Math.max(c,m.brake),h=h||m.lookBack,x=m.abs,g=m.gear,p=m.accel):m&&(m.steer&&(r=m.steer,d=!0),Math.abs(m.throttle)>.05&&(s=m.throttle),m.lift&&(a=m.lift,f=!0),m.tilt&&(o=m.tilt),l=l||m.horn,c=Math.max(c,m.brake),h=h||m.lookBack),this.enabled?{throttle:s,steer:r,lift:a,tilt:o,brake:c,horn:l,lookBack:h,fine:u||!!(m&&m.pupitre&&m.fine),analogSteer:d,analogLift:f,abs:x,gear:g,accelPedal:p}:{throttle:0,steer:0,lift:0,tilt:0,brake:0,horn:!1,lookBack:!1,fine:!1}}};var Qa=class{constructor(){this.ctx=null,this.muted=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:.6,this.master.connect(t.destination),this.engOsc=t.createOscillator(),this.engOsc.type="sawtooth",this.engOsc2=t.createOscillator(),this.engOsc2.type="square",this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=400,this.engGain=t.createGain(),this.engGain.gain.value=0,this.engOsc.connect(this.engFilter),this.engOsc2.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.master),this.engOsc.start(),this.engOsc2.start(),this.hornGain=t.createGain(),this.hornGain.gain.value=0;for(let s of[415,520]){let r=t.createOscillator();r.type="square",r.frequency.value=s,r.connect(this.hornGain),r.start()}let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2e3,this.hornGain.connect(n),n.connect(this.master),this.hydOsc=t.createOscillator(),this.hydOsc.type="triangle",this.hydOsc.frequency.value=160,this.hydGain=t.createGain(),this.hydGain.gain.value=0,this.hydOsc.connect(this.hydGain),this.hydGain.connect(this.master),this.hydOsc.start(),this.beepOsc=t.createOscillator(),this.beepOsc.type="sine",this.beepOsc.frequency.value=1100,this.beepGain=t.createGain(),this.beepGain.gain.value=0,this.beepOsc.connect(this.beepGain),this.beepGain.connect(this.master),this.beepOsc.start()}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.6)}update(e,t){if(!this.ctx)return;let n=this.ctx.currentTime,s=e.engineOn,r=.25+Math.min(1,Math.abs(e.v)/3.4)*.6+(e.lifting?.35:0);this.engOsc.frequency.setTargetAtTime(s?38+r*60:.01,n,.1),this.engOsc2.frequency.setTargetAtTime(s?19+r*30:.01,n,.1),this.engFilter.frequency.setTargetAtTime(250+r*500,n,.1),this.engGain.gain.setTargetAtTime(s?.12+r*.06:0,n,.15),this.hornGain.gain.setTargetAtTime(e.horn?.12:0,n,.01),this.hydGain.gain.setTargetAtTime(s&&e.lifting?.05:0,n,.05),this.hydOsc.frequency.setTargetAtTime(e.lifting>0?190:140,n,.1);let o=s&&e.v<-.05&&Math.floor(t*2.2)%2===0;this.beepGain.gain.setTargetAtTime(o?.08:0,n,.005)}tone(e,t,n="sine",s=.15){if(!this.ctx)return;let r=this.ctx,a=r.createOscillator(),o=r.createGain();a.type=n,a.frequency.value=e,o.gain.setValueAtTime(s,r.currentTime),o.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+t),a.connect(o),o.connect(this.master),a.start(),a.stop(r.currentTime+t)}ding(){this.tone(880,.25),setTimeout(()=>this.tone(1320,.3),120)}buzz(){this.tone(140,.35,"square",.12)}alarm(){this.tone(1500,.12,"square",.06)}thud(e=.5){if(!this.ctx)return;let t=this.ctx,s=t.createBuffer(1,t.sampleRate*.35,t.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*Math.pow(1-l/r.length,3);let a=t.createBufferSource();a.buffer=s;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=500;let c=t.createGain();c.gain.value=.5*e,a.connect(o),o.connect(c),c.connect(this.master),a.start()}};var Ix="button, input, select, [data-tab]",Lx={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},eo=class{constructor(e){this.app=e,this.prev=[],this.dirHeld=null,this.dirT=0,this.current=null,this.active=!1,window.addEventListener("mousedown",()=>this.clearFocus(),!0),window.addEventListener("gamepadconnected",()=>this.app.onPadChange&&this.app.onPadChange()),window.addEventListener("gamepaddisconnected",()=>this.app.onPadChange&&this.app.onPadChange())}container(){let e=[...document.querySelectorAll(".screen")].filter(t=>!t.classList.contains("hidden"));return e.length?e[e.length-1]:this.app.mode==="demo"?document.querySelector("#demo-cap"):this.app.mode==="explore"?document.querySelector("#explore"):null}candidates(e){return[...e.querySelectorAll(Ix)].filter(t=>{if(t.disabled||t.classList.contains("hidden"))return!1;let n=t.getBoundingClientRect();return n.width>0&&n.height>0&&t.offsetParent!==null})}setFocus(e){this.current&&this.current.classList.remove("padfocus"),this.current=e,e&&(e.classList.add("padfocus"),e.focus({preventScroll:!0}),e.scrollIntoView({block:"nearest",inline:"nearest"}))}clearFocus(){this.current&&this.current.classList.remove("padfocus"),this.current=null,this.active=!1}move(e){let t=this.container();if(!t)return;let n=this.candidates(t);if(!n.length)return;if(!this.current||!n.includes(this.current)){this.setFocus(this.defaultFocus(t,n));return}let[s,r]=Lx[e],a=this.current.getBoundingClientRect(),o=a.left+a.width/2,c=a.top+a.height/2,l=null,h=1/0;for(let u of n){if(u===this.current)continue;let d=u.getBoundingClientRect(),f=d.left+d.width/2,m=d.top+d.height/2,x=(f-o)*s+(m-c)*r;if(x<=4)continue;let g=Math.abs((f-o)*r)+Math.abs((m-c)*s),p=x+g*2.5;p<h&&(h=p,l=u)}l&&this.setFocus(l)}defaultFocus(e,t){if(e.id==="inspection"){let n=e.querySelector(".insp-row button");if(n&&!e.querySelector("#insp-result:not(.hidden)"))return n}return t.find(n=>n.classList.contains("primary"))||t[0]}activate(){let e=this.container();if(!e)return;if(!this.current||!e.contains(this.current)||this.current.offsetParent===null){this.setFocus(this.defaultFocus(e,this.candidates(e)));return}let t=this.current;t.tagName==="SELECT"?(t.selectedIndex=(t.selectedIndex+1)%t.options.length,t.dispatchEvent(new Event("change",{bubbles:!0}))):t.tagName==="INPUT"&&t.type==="checkbox"?t.click():t.tagName==="INPUT"?t.focus():(t.click(),requestAnimationFrame(()=>{this.current&&this.current.offsetParent===null&&(this.current.classList.remove("padfocus"),this.current=null)}))}back(){let e=this.app,t=n=>{let s=document.querySelector(n);s&&s.offsetParent!==null&&s.click()};switch(e.mode){case"inspection":t("#insp-cancel");break;case"brief":t("#brief-back");break;case"pause":t('#pause [data-act="resume"]');break;case"report":t('#report [data-act="menu"]');break;case"quiz":t("#qz-quit"),t("#qz-close");break;case"demo-end":t('#demo-end [data-act="demo-menu"]');break;case"demo":t('#demo-cap [data-act="demo-quit"]');break;case"explore":t('#explore [data-act="xp-back"]');break}this.current&&this.current.classList.remove("padfocus"),this.current=null}tab(e){if(this.app.mode!=="menu")return;let t=[...document.querySelectorAll(".tabs button")],n=t.findIndex(r=>r.classList.contains("active")),s=t[(n+e+t.length)%t.length];s.click(),this.setFocus(s)}poll(e){let t=this.app.input.navPad();if(!t){this.prev=[];return}let n=t.buttons.map(h=>h.pressed),s=h=>n[h]&&!this.prev[h],r=this.app.mode,a=r!=="play",o=t.axes[0]||0,c=t.axes[1]||0,l=null;if(n[12]||c<-.6?l="up":n[13]||c>.6?l="down":n[14]||o<-.6?l="left":(n[15]||o>.6)&&(l="right"),n.some(Boolean)&&(this.active=!0),a&&this.active){let h=this.container();if(h&&(!this.current||!h.contains(this.current)||this.current.offsetParent===null)){let u=this.candidates(h);u.length&&this.setFocus(this.defaultFocus(h,u))}}a?(l&&l!==this.dirHeld?(this.move(l),this.dirT=.4,this.active=!0):l&&(this.dirT-=e,this.dirT<=0&&(this.move(l),this.dirT=.14)),s(0)&&(this.active=!0,this.activate()),s(1)&&this.back(),s(4)&&this.tab(-1),s(5)&&this.tab(1),s(9)&&r==="pause"&&this.app.resume(),this.app.mode==="play"&&(this.app.input.swallowA=!0)):this.current&&this.clearFocus(),this.dirHeld=l,this.prev=n}};var $u=["Un chariot \xE9l\xE9vateur (aussi appel\xE9 \xAB lift \xBB, \xAB fork lift \xBB ou \xAB chariot \xE0 fourches \xBB) est un v\xE9hicule de manutention qui sert \xE0 soulever, transporter et empiler des charges, le plus souvent pos\xE9es sur des palettes.","Le mod\xE8le du simulateur est le plus r\xE9pandu : un chariot \xE0 contrepoids, conduit en position assise. La charge est port\xE9e \xC0 L'AVANT, sur deux fourches ; un lourd contrepoids \xC0 L'ARRI\xC8RE l'\xE9quilibre, comme une balance (bascule) dont l'essieu avant serait le pivot.","Particularit\xE9 qui surprend les d\xE9butants : il tourne avec les roues ARRI\xC8RE. L'arri\xE8re du chariot balaie donc largement de c\xF4t\xE9 dans les virages.","Il fonctionne ici au propane (bonbonne \xE0 l'arri\xE8re). D'autres mod\xE8les sont \xE9lectriques (batterie) ou au diesel ; les commandes restent semblables."],to=["Vue d'ensemble","M\xE2t et levage","Poste de conduite","P\xE9dales et commandes","Signalisation et s\xE9curit\xE9"],Pt=[{id:"chassis",cat:"Vue d'ensemble",name:"Ch\xE2ssis",view:[35,25,6],desc:"La structure principale du chariot, sur laquelle tout est fix\xE9 : roues, m\xE2t, moteur, poste de conduite.",safety:"Avant chaque quart, faire le tour du chariot pour rep\xE9rer les dommages et les fuites (inspection avant utilisation)."},{id:"contrepoids",cat:"Vue d'ensemble",name:"Contrepoids",view:[200,20,4],desc:"Tr\xE8s lourde masse de fonte \xE0 l'arri\xE8re (souvent 2 \xE0 3 tonnes). Elle \xE9quilibre la charge port\xE9e \xE0 l'avant, comme sur une balan\xE7oire \xE0 bascule.",safety:"Ne jamais ajouter de poids ni faire monter quelqu'un \xE0 l'arri\xE8re pour \xAB compenser \xBB une charge trop lourde. Attention : en virage, le contrepoids balaie de c\xF4t\xE9 et peut \xE9craser un pi\xE9ton."},{id:"capot",cat:"Vue d'ensemble",name:"Capot moteur",view:[160,35,3],desc:"Couvre le moteur (ici au propane) situ\xE9 sous le si\xE8ge et derri\xE8re. On l'ouvre pour v\xE9rifier les niveaux (huile moteur, liquide de refroidissement, huile hydraulique).",safety:"Moteur arr\xEAt\xE9 et refroidi avant d'ouvrir. Ne jamais faire le plein ou changer de bonbonne moteur en marche."},{id:"propane",cat:"Vue d'ensemble",name:"Bonbonne de propane",view:[200,28,2.4],desc:"R\xE9servoir de carburant du moteur. Elle est couch\xE9e \xE0 l'arri\xE8re, retenue par une sangle, et branch\xE9e par un raccord rapide.",safety:"Changer la bonbonne dans un endroit a\xE9r\xE9, moteur arr\xEAt\xE9, avec gants et lunettes. Une odeur de gaz = fuite : ne pas d\xE9marrer, signaler."},{id:"roues-av",cat:"Vue d'ensemble",name:"Roues avant (motrices)",view:[70,10,3],desc:"Les roues avant font AVANCER le chariot (roues motrices) et supportent presque tout le poids de la charge. Elles ne tournent pas pour diriger.",safety:"V\xE9rifier l'\xE9tat des pneus : entailles, morceaux manquants, usure. Un pneu endommag\xE9 r\xE9duit la stabilit\xE9."},{id:"roues-ar",cat:"Vue d'ensemble",name:"Roues arri\xE8re (directrices)",view:[125,4,3],anim:"steer",desc:"Les roues arri\xE8re servent \xE0 DIRIGER le chariot. Quand on tourne le volant, ce sont elles qui pivotent (regardez l'animation) : l'arri\xE8re du chariot se d\xE9place de c\xF4t\xE9, l'avant reste presque sur place.",sim:"Diriger : A / D ou \u2190 / \u2192 (manette : stick gauche).",safety:"Le chariot tourne tr\xE8s court et l'arri\xE8re balaie large : v\xE9rifier qu'il n'y a personne sur les c\xF4t\xE9s avant de tourner."},{id:"mat",cat:"M\xE2t et levage",name:"M\xE2t",view:[25,15,5],anim:"lift",desc:"La \xAB tour \xBB verticale \xE0 l'avant, form\xE9e de rails qui coulissent les uns dans les autres (ici 3 sections : m\xE2t triplex). Il guide la mont\xE9e des fourches jusqu'\xE0 4,5 m.",sim:"Lever / descendre : R / F (manette : stick droit \u2195).",safety:"Le m\xE2t cr\xE9e un ANGLE MORT devant le cariste : se pencher pour regarder autour, ou circuler en marche arri\xE8re si la charge cache la vue. Ne jamais passer la t\xEAte, les bras ou les mains dans le m\xE2t."},{id:"verin-levee",cat:"M\xE2t et levage",name:"V\xE9rin de lev\xE9e",view:[20,20,3],anim:"lift",desc:"Le gros cylindre hydraulique au centre du m\xE2t. L'huile sous pression le fait s'allonger pour pousser le m\xE2t et les fourches vers le haut.",safety:"Toute fuite d'huile sur le v\xE9rin doit \xEAtre signal\xE9e. Ne jamais se tenir sous des fourches lev\xE9es."},{id:"chaines",cat:"M\xE2t et levage",name:"Cha\xEEnes de levage",view:[15,15,2.8],anim:"lift",desc:"Elles relient le tablier au m\xE2t et transmettent la lev\xE9e : quand le v\xE9rin monte, les cha\xEEnes tirent le tablier et les fourches vers le haut.",safety:"\xC0 l'inspection : tension \xE9gale des deux c\xF4t\xE9s, maillons ni \xE9tir\xE9s ni tordus, lubrifi\xE9es."},{id:"verins-incl",cat:"M\xE2t et levage",name:"V\xE9rins d'inclinaison",view:[60,18,2.2],anim:"tilt",desc:"Deux v\xE9rins hydrauliques, un de chaque c\xF4t\xE9, fix\xE9s par une chape sur le ch\xE2ssis et par une autre chape sur le m\xE2t. Quand leur tige chrom\xE9e sort ou rentre, ils inclinent le m\xE2t vers l'arri\xE8re (pour retenir la charge contre le dosseret) ou vers l'avant (pour d\xE9poser).",sim:"Incliner arri\xE8re / avant : T / G (manette : stick droit \u2194).",safety:"Transporter la charge inclin\xE9e vers l'ARRI\xC8RE. Incliner vers l'avant seulement au-dessus du lieu de d\xE9pose, jamais avec une charge haute."},{id:"tablier",cat:"M\xE2t et levage",name:"Tablier (porte-fourches)",view:[10,15,2.6],anim:"lift",desc:"La plaque horizontale qui monte et descend le long du m\xE2t et sur laquelle les fourches sont accroch\xE9es. On peut y r\xE9gler l'\xE9cartement des fourches.",safety:"R\xE9gler l'\xE9cartement des fourches selon la palette, goupilles de blocage bien engag\xE9es."},{id:"dosseret",cat:"M\xE2t et levage",name:"Dosseret d'appui de charge",view:[15,20,3],desc:"La grille verticale au-dessus du tablier. Elle emp\xEAche la charge de tomber vers l'arri\xE8re, sur le cariste, quand le m\xE2t est inclin\xE9 ou que la charge est lev\xE9e.",safety:"Ne jamais retirer le dosseret. Une charge plus haute que le dosseret exige des pr\xE9cautions particuli\xE8res."},{id:"fourches",cat:"M\xE2t et levage",name:"Fourches",view:[30,20,2.6],anim:"lift",desc:"Les deux \xAB dents \xBB d'acier qui se glissent dans les ouvertures de la palette pour la soulever. Elles doivent \xEAtre engag\xE9es \xE0 fond, \xE0 plat, bien centr\xE9es.",sim:"Hauteur des fourches affich\xE9e dans le tableau de bord. En d\xE9placement : environ 10 \xE0 15 cm du sol.",safety:"Fourches au sol quand le chariot est stationn\xE9. Ne jamais lever une personne sur les fourches ni marcher dessous."},{id:"protege",cat:"Poste de conduite",name:"Prot\xE8ge-conducteur (toit)",view:[45,35,4.5],desc:"Le toit en grille et ses 4 montants au-dessus du cariste. Il le prot\xE8ge des objets qui pourraient tomber d'en haut (bo\xEEtes, palettes).",safety:"Il ne prot\xE8ge PAS en cas de renversement si le cariste n'est pas attach\xE9 : il peut au contraire l'\xE9craser. D'o\xF9 la ceinture obligatoire."},{id:"marchepied",cat:"Poste de conduite",name:"Marchepied et poign\xE9e",view:[95,12,2.4],desc:"La marche sur le c\xF4t\xE9 gauche et la poign\xE9e sur le montant avant servent \xE0 monter et descendre du chariot.",safety:"R\xE8gle des 3 points d'appui : toujours 2 mains + 1 pied ou 2 pieds + 1 main. Monter et descendre face au chariot, ne jamais sauter."},{id:"siege",cat:"Poste de conduite",name:"Si\xE8ge",view:[145,35,1.8],desc:"Le si\xE8ge du cariste. Il se r\xE8gle (avance / recul) pour atteindre confortablement les p\xE9dales et le volant. Il contient souvent un capteur de pr\xE9sence.",safety:"R\xE9gler le si\xE8ge avant de d\xE9marrer. Rester assis pendant toute la conduite."},{id:"ceinture",cat:"Poste de conduite",name:"Ceinture de s\xE9curit\xE9",view:[115,38,1.5],anim:"belt",desc:"Ceinture ventrale fix\xE9e au si\xE8ge. C'est le \xAB dispositif de retenue \xBB exig\xE9 au Qu\xE9bec (RSST, art. 256.1) : elle garde le cariste dans le poste en cas de renversement.",sim:"Attacher / d\xE9tacher : B (manette : X).",safety:"Toujours attach\xE9e, m\xEAme pour un court trajet. Dans plusieurs accidents mortels de renversement, le cariste ne la portait pas."},{id:"volant",cat:"Poste de conduite",name:"Volant et pommeau",view:[165,40,1.4],anim:"steer",desc:"Le volant dirige les roues ARRI\xC8RE. Il a un pommeau (bouton tournant) pour tourner d'une seule main, l'autre main restant libre pour les leviers.",sim:"A / D ou \u2190 / \u2192 (manette : stick gauche).",safety:"Ne jamais l\xE2cher le volant en roulant. Tourner lentement \xE0 basse vitesse."},{id:"klaxon",cat:"Poste de conduite",name:"Klaxon",view:[175,50,1],anim:"horn",desc:"Le bouton au centre du volant. Il avertit les pi\xE9tons et les autres caristes.",sim:"H (manette : A).",safety:"Klaxonner avant de d\xE9marrer, aux intersections, aux angles morts et en sortant d'une all\xE9e."},{id:"tableau",cat:"Poste de conduite",name:"Tableau de bord",view:[178,38,1.3],desc:"Il regroupe les voyants et indicateurs : niveau de carburant, temp\xE9rature, pression d'huile, compteur d'heures, voyants d'alerte.",safety:"Un voyant d'alerte allum\xE9 = arr\xEAter le chariot en s\xE9curit\xE9 et signaler."},{id:"plaque",cat:"Poste de conduite",name:"Plaque de capacit\xE9",view:[175,50,1],desc:"Plaque fix\xE9e au chariot qui indique la charge MAXIMALE selon la hauteur de lev\xE9e et le centre de charge (ici : 2000 kg jusqu'\xE0 3,0 m, 1200 kg au-del\xE0, centre de charge 600 mm).",sim:"Recopi\xE9e en haut \xE0 gauche de l'\xE9cran pendant la conduite.",safety:"Toujours la consulter. Plus on l\xE8ve haut, moins on peut lever lourd. Plaque illisible = chariot hors service."},{id:"cle",cat:"Poste de conduite",name:"Cl\xE9 de contact",view:[150,40,.9],anim:"key",desc:"D\xE9marre et arr\xEAte le moteur. Tourner la cl\xE9 : contact, puis d\xE9marrage.",sim:"D\xE9marrer / arr\xEAter le moteur : E (manette : Back).",safety:"En quittant le chariot : moteur arr\xEAt\xE9 et cl\xE9 retir\xE9e pour emp\xEAcher l'utilisation par une personne non form\xE9e."},{id:"pedale-acc",cat:"P\xE9dales et commandes",name:"P\xE9dale d'acc\xE9l\xE9rateur",view:[172,52,1.05],anim:"pedal-acc",desc:"La p\xE9dale de DROITE, actionn\xE9e avec le pied droit. Plus on l'enfonce, plus le chariot va vite (dans le sens choisi avec l'inverseur de marche). Sur ce chariot, elle acc\xE9l\xE8re aussi le moteur pour lever plus vite.",sim:"W / \u2191 = avancer, S / \u2193 = reculer : le simulateur combine l'inverseur et l'acc\xE9l\xE9rateur (manette : g\xE2chettes droite / gauche).",safety:"Acc\xE9l\xE9rer progressivement, jamais brusquement, surtout avec une charge."},{id:"pedale-frein",cat:"P\xE9dales et commandes",name:"P\xE9dale de frein",view:[172,52,1.05],anim:"pedal-brake",desc:"La p\xE9dale du CENTRE. Elle freine le chariot. On la man\u0153uvre avec le pied droit (on passe de l'acc\xE9l\xE9rateur au frein).",sim:"Espace (manette : B). Appuyer sur la direction oppos\xE9e freine aussi.",safety:"Freiner progressivement : un freinage brusque avec une charge haute peut la faire tomber ou faire basculer le chariot."},{id:"pedale-approche",cat:"P\xE9dales et commandes",name:"P\xE9dale d'approche lente",view:[172,52,1.05],anim:"pedal-inch",desc:"La p\xE9dale de GAUCHE (sur les chariots \xE0 transmission automatique). Elle d\xE9braye partiellement : le chariot avance tr\xE8s lentement pendant que le moteur reste haut en r\xE9gime pour lever vite. Utile pour s'approcher pr\xE9cis\xE9ment d'un palettier.",sim:"Le simulateur n'a pas d'approche lente : avancez par petites touches et utilisez Maj pour des mouvements hydrauliques pr\xE9cis.",safety:"Enfonc\xE9e \xE0 fond, elle agit aussi comme frein. Bien distinguer les p\xE9dales avant de rouler."},{id:"inverseur",cat:"P\xE9dales et commandes",name:"Inverseur de marche",view:[160,30,1],anim:"dir",desc:"Petit levier sur la colonne de direction : vers l'avant = marche AVANT, au centre = neutre (N), vers l'arri\xE8re = marche ARRI\xC8RE. On choisit le sens, puis on appuie sur l'acc\xE9l\xE9rateur.",sim:"Combin\xE9 avec l'acc\xE9l\xE9rateur dans le simulateur : W avance, S recule. Le sens (AV / N / AR) s'affiche dans le tableau de bord.",safety:"Changer de sens seulement \xE0 l'arr\xEAt complet. Au neutre avant de d\xE9marrer le moteur."},{id:"frein-park",cat:"P\xE9dales et commandes",name:"Frein de stationnement",view:[100,30,1.4],anim:"park",desc:"Levier \xE0 main qui bloque le chariot \xE0 l'arr\xEAt (comme le frein \xE0 main d'une voiture).",sim:"Serrer / desserrer : P (manette : RB).",safety:"Toujours serr\xE9 avant de quitter le si\xE8ge, m\xEAme pour un instant."},{id:"levier-levee",cat:"P\xE9dales et commandes",name:"Levier de lev\xE9e",view:[200,35,1.2],anim:"lever-lift",desc:"Premier levier hydraulique (\xE0 droite du cariste). Tir\xE9 vers soi = les fourches MONTENT ; pouss\xE9 = elles DESCENDENT. Plus on le bouge, plus \xE7a va vite.",sim:"R = lever, F = descendre ; Maj pour aller plus doucement (manette : stick droit \u2195).",safety:"Lever et descendre seulement chariot IMMOBILIS\xC9. Gestes doux pour ne pas secouer la charge."},{id:"levier-incl",cat:"P\xE9dales et commandes",name:"Levier d'inclinaison",view:[200,35,1.2],anim:"lever-tilt",desc:"Deuxi\xE8me levier hydraulique. Tir\xE9 = m\xE2t inclin\xE9 vers l'ARRI\xC8RE ; pouss\xE9 = vers l'AVANT.",sim:"T = vers l'arri\xE8re, G = vers l'avant (manette : stick droit \u2194).",safety:"Ne pas incliner vers l'avant une charge lev\xE9e haut : risque de basculement."},{id:"levier-aux",cat:"P\xE9dales et commandes",name:"Levier auxiliaire",view:[200,35,1.2],anim:"lever-aux",desc:"Troisi\xE8me levier, pour un \xE9quipement optionnel : d\xE9placement lat\xE9ral des fourches (\xAB side shift \xBB), pince, etc. Absent ou inutilis\xE9 selon les chariots.",sim:"Non utilis\xE9 dans le simulateur.",safety:"Formation sp\xE9cifique requise pour chaque accessoire, et la capacit\xE9 diminue avec un accessoire install\xE9."},{id:"gyrophare",cat:"Signalisation et s\xE9curit\xE9",name:"Gyrophare",view:[200,32,2.4],anim:"beacon",desc:"Lumi\xE8re orange clignotante sur le toit : elle signale aux pi\xE9tons que le chariot est en marche.",safety:"C'est une aide : elle ne remplace ni le klaxon ni la vigilance du cariste."},{id:"feux",cat:"Signalisation et s\xE9curit\xE9",name:"Phares et feux arri\xE8re",view:[25,22,4.2],desc:"Phares \xE0 l'avant (sur le toit) pour \xE9clairer, feux rouges \xE0 l'arri\xE8re pour \xEAtre vu.",safety:"V\xE9rifier leur fonctionnement \xE0 l'inspection."},{id:"alarme",cat:"Signalisation et s\xE9curit\xE9",name:"Alarme de recul",view:[180,18,1.8],anim:"alarm",desc:"Le \xAB bip-bip \xBB qui se d\xE9clenche en marche arri\xE8re pour avertir les personnes derri\xE8re le chariot.",safety:"Toujours regarder dans le sens du d\xE9placement en reculant : l'alarme n'emp\xEAche pas les accidents."},{id:"point-bleu",cat:"Signalisation et s\xE9curit\xE9",name:"Point bleu (\xAB blue spot \xBB)",view:[95,38,9],anim:"spot",desc:"Une lumi\xE8re projette un point bleu au sol \xE0 quelques m\xE8tres derri\xE8re (et parfois devant) le chariot. Les pi\xE9tons le voient arriver avant m\xEAme de le voir ou de l'entendre.",safety:"Pi\xE9tons : un point bleu au sol = un chariot approche. Cariste : ne pas s'y fier pour remplacer le regard."}];var gt=i=>document.querySelector(i),gi=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),kc=Math.PI/180,Dx={x:-4,z:-11,h:.5};function Ux(i){let e=i.material;i.userData.fadeOrig={opacity:e.opacity,transparent:e.transparent,depthWrite:e.depthWrite},e.transparent=!0,e.opacity=Math.min(e.opacity,.14),e.depthWrite=!1,e.needsUpdate=!0}function Yu(i){let e=i.userData.fadeOrig;e&&(Object.assign(i.material,e),i.material.needsUpdate=!0,delete i.userData.fadeOrig)}var no=class{constructor(e){this.app=e,this.idx=0,this.t=0,this.cam={target:new A,yaw:0,pitch:.4,dist:5};let t=new Lt(1,1,1);this.box=new le(t,new Bt({color:16765952,transparent:!0,opacity:.16,depthTest:!1,depthWrite:!1})),this.edges=new Li(new Di(t),new di({color:16765952,depthTest:!1,transparent:!0})),this.box.renderOrder=this.edges.renderOrder=999,this.box.visible=this.edges.visible=!1,e.scene.add(this.box,this.edges),this.buildList(),this.ray=new Na}buildList(){let e="";for(let t of to)e+=`<div class="xp-cat">${gi(t)}</div>`,Pt.forEach((n,s)=>{n.cat===t&&(e+=`<button class="xp-item" data-part="${s}">${gi(n.name)}</button>`)});gt("#xp-list").innerHTML=e,gt("#xp-list").addEventListener("click",t=>{let n=t.target.closest("[data-part]");n&&this.select(+n.dataset.part)})}start(e,t=!1){let n=this.app,s=n.fl;this.quiz=null,document.body.classList.toggle("xp-quiz",t),n.mode="explore",n.world.clearExercise(),s.reset(Dx),s.controlsOverride=!0,n.showScreen(null),n.input.enabled=!1,gt("#hud").classList.add("hidden"),gt("#explore").classList.remove("hidden"),this.box.visible=this.edges.visible=!0,this.isolateMaterials(!0);let r=Math.max(0,Pt.findIndex(a=>a.id===e));this.snap=!0,this.select(r)}exit(){let e=this.app;document.body.classList.remove("xp-quiz"),this.quiz=null,gt("#xp-label").style.display="",gt("#explore").classList.add("hidden"),this.box.visible=this.edges.visible=!1,this.isolateMaterials(!1),e.camera.clearViewOffset(),e.camera.updateProjectionMatrix(),e.fl.controlsOverride=!1,e.mode="menu",e.resetIdle(),e.showScreen("#menu"),e.selectTab("discover")}isolateMaterials(e){this.app.fl.root.traverse(t=>{t.isMesh&&(e&&!t.userData.origMat?(t.userData.origMat=t.material,t.material=t.material.clone()):!e&&t.userData.origMat&&(t.material.dispose(),t.material=t.userData.origMat,delete t.userData.origMat))}),this.faded=new Set}updateOcclusion(){let e=this.app.fl,t=this.app.camera,n=Pt[this.idx].id,s=[],r=this.lastBox;if(!r)return;let a=r.getSize(new A);if(a.x*a.y*a.z>.9){for(let l of this.faded)Yu(l);this.faded=new Set;return}let o=r.getCenter(new A);s.push(o);for(let l of[-.35,.35])for(let h of[-.35,.35])for(let u of[-.35,.35])s.push(new A(o.x+(r.max.x-r.min.x)*l,o.y+(r.max.y-r.min.y)*h,o.z+(r.max.z-r.min.z)*u));let c=new Set;for(let l of s){let h=l.clone().sub(t.position),u=h.length();this.ray.set(t.position,h.normalize()),this.ray.far=u-.02;for(let d of this.ray.intersectObject(e.root,!0)){let f=d.object;!f.isMesh||!f.visible||f.userData.part===n||c.add(f)}}this.ray.far=1/0;for(let l of this.faded)c.has(l)||Yu(l);for(let l of c)this.faded.has(l)||Ux(l);this.faded=c}restPose(){let e=this.app.fl;e.forkY=0,e.tilt=0,e.steer=0,e.engineOn=!1,e.horn=!1,e.belt=!1,e.showSpots=!1,e.lifting=0;for(let t of Object.values(e.pedals))t.rotation.x=0;for(let t of e.levers)t.rotation.x=-.3;e.dirLever.rotation.y=0,e.parkLever.rotation.x=-.5,e.key.rotation.z=0}select(e){let t=Pt.length;this.idx=(e+t)%t;let n=Pt[this.idx];this.restPose(),this.t=0,this.animOn=!!n.anim;let s=this.app.fl;this.app.orbit.yaw=s.h+n.view[0]*kc,this.app.orbit.pitch=n.view[1]*kc,this.app.orbit.dist=n.view[2],gt("#xp-cat").textContent=n.cat,gt("#xp-name").textContent=n.name,gt("#xp-desc").textContent=n.desc,gt("#xp-sim").innerHTML=n.sim?`<b>\u{1F3AE} Dans le simulateur :</b> ${gi(n.sim)}`:"",gt("#xp-sim").classList.toggle("hidden",!n.sim),gt("#xp-safety").innerHTML=`<b>\u26A0 S\xE9curit\xE9 :</b> ${gi(n.safety)}`,gt("#xp-count").textContent=`${this.idx+1} / ${t}`;let r=gt("#xp-anim");r.classList.toggle("hidden",!n.anim),r.textContent="\u23F8 Arr\xEAter l'animation",gt("#xp-label").textContent=n.name,document.querySelectorAll(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx));let a=document.querySelector(".xp-item.active");a&&a.scrollIntoView({block:"nearest"})}startQuiz(e=10){let t=Pt.map((n,s)=>s).sort(()=>Math.random()-.5).slice(0,e);this.start(Pt[t[0]].id,!0),this.quiz={pool:t,k:0,good:0,errors:[],t0:performance.now()},this.showQuestion()}showQuestion(){let e=this.quiz,t=e.pool[e.k];this.snap=!0,this.select(t),gt("#xp-label").textContent="?";let n=Pt[t],s=Pt.filter(o=>o!==n&&o.cat===n.cat).sort(()=>Math.random()-.5),r=Pt.filter(o=>o!==n&&o.cat!==n.cat).sort(()=>Math.random()-.5),a=[n,...[...s,...r].slice(0,3)].sort(()=>Math.random()-.5);e.answered=!1,gt("#xq-body").innerHTML=`<div class="xq-head">Activit\xE9 not\xE9e \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <h2>Quelle est la pi\xE8ce encadr\xE9e ?</h2>
      <p class="note">Tournez autour du chariot (glisser) et zoomez (molette) pour bien l'observer.</p>
      <div class="xq-opts">${a.map(o=>`<button data-xq="${Pt.indexOf(o)}">${gi(o.name)}</button>`).join("")}</div>
      <div id="xq-fb"></div>`,gt("#xq-body").querySelectorAll("[data-xq]").forEach(o=>o.addEventListener("click",()=>this.answer(+o.dataset.xq,o)))}answer(e,t){let n=this.quiz;if(!n||n.answered)return;n.answered=!0;let s=n.pool[n.k],r=Pt[s],a=e===s;a?n.good++:n.errors.push({label:`\xAB ${Pt[e].name} \xBB au lieu de \xAB ${r.name} \xBB`,pts:Math.round(100/n.pool.length),t:0,detail:""}),gt("#xq-body").querySelectorAll("[data-xq]").forEach(c=>{+c.dataset.xq===s&&c.classList.add("right"),c.disabled=!0}),a||t.classList.add("wrong"),gt("#xp-label").textContent=r.name;let o=n.k+1>=n.pool.length;gt("#xq-fb").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse !</b>':`<b class="bad">C'\xE9tait : ${gi(r.name)}.</b>`} ${gi(r.desc)}</div>
      <div class="xp-nav"><button class="primary" id="xq-next">${o?"Voir mon r\xE9sultat":"Question suivante \u25B6"}</button></div>`,gt("#xq-next").addEventListener("click",()=>{n.k++,n.k>=n.pool.length?this.finishQuiz():this.showQuestion()}),gt("#xq-next").focus()}finishQuiz(){let e=this.quiz,t=this.app,n=Math.round(e.good/e.pool.length*100),s=n>=t.settings.pass;t.saveResult({type:"identification",activityId:"identification",name:t.settings.name||"(sans nom)",activity:"Identification des pi\xE8ces",date:new Date().toISOString(),duration:Math.round((performance.now()-e.t0)/1e3),score:n,passed:s,steps:`${e.good}/${e.pool.length}`,infractions:e.errors}),this.box.visible=this.edges.visible=!1,gt("#xq-body").innerHTML=`<div class="xq-head">Activit\xE9 not\xE9e \xB7 Identification des pi\xE8ces</div>
      <h2>R\xE9sultat</h2>
      <div class="rep-score">${n}<small style="font-size:18px">/100</small></div>
      <div class="verdict ${s?"pass":"fail"}">${s?"R\xC9USSI":"\xC0 REPRENDRE"}</div>
      <p>${e.good} bonne(s) r\xE9ponse(s) sur ${e.pool.length}.</p>
      ${e.errors.length?`<p class="note">Erreurs : ${e.errors.map(r=>gi(r.label)).join(" \xB7 ")}</p>`:""}
      ${t.saveReminderHtml()}
      <div class="xp-nav"><button id="xq-again">\u21BB Recommencer</button><button class="primary" data-act="xp-back">Retour au menu</button></div>`,gt("#xq-again").addEventListener("click",()=>this.startQuiz()),this.quiz=null}toggleAnim(){this.animOn=!this.animOn,this.animOn||this.restPose(),this.t=0,gt("#xp-anim").textContent=this.animOn?"\u23F8 Arr\xEAter l'animation":"\u25B6 Voir en action"}animate(e){let t=this.app.fl,n=Pt[this.idx];if(!this.animOn||!n.anim)return;let s=this.t+=e,r=.5-.5*Math.cos(s*2);switch(n.anim){case"lift":t.forkY=1.25*(1-Math.cos(s*.8));break;case"tilt":t.tilt=Math.sin(s*1.1)>0?Math.sin(s*1.1)*Re.tiltMax:Math.sin(s*1.1)*-Re.tiltMin;break;case"steer":t.steer=Math.sin(s*1)*Re.maxSteer;break;case"horn":t.horn=s%1.8<.5;break;case"belt":t.belt=s%3<1.5;break;case"key":t.key.rotation.z=s%3<1.5?-1.2:0,t.engineOn=s%3<1.5;break;case"pedal-acc":t.pedals["pedale-acc"].rotation.x=.3*r;break;case"pedal-brake":t.pedals["pedale-frein"].rotation.x=.3*r;break;case"pedal-inch":t.pedals["pedale-approche"].rotation.x=.3*r;break;case"dir":t.dirLever.rotation.y=[-.35,0,.35,0][Math.floor(s/1.2)%4];break;case"park":t.parkLever.rotation.x=s%3<1.5?-.5:.3;break;case"lever-lift":t.levers[0].rotation.x=-.3-.35*Math.sin(s*.8),t.forkY=1*(1-Math.cos(s*.8));break;case"lever-tilt":t.levers[1].rotation.x=-.3-.35*Math.cos(s*1.1),t.tilt=Math.sin(s*1.1)*6*kc;break;case"lever-aux":t.levers[2].rotation.x=-.3-.3*Math.sin(s*1.5);break;case"beacon":t.engineOn=!0;break;case"spot":t.showSpots=!0;break;case"alarm":Math.floor(s/.45)!==this.beepN&&(this.beepN=Math.floor(s/.45),this.beepN%2===0&&this.app.sfx.tone(1100,.25,"sine",.08));break}}update(e){let t=this.app.fl;t.time+=e,this.animate(e),t.syncMesh(),t.driver.visible=!1;let n=t.partObjs[Pt[this.idx].id]||[],s=new Xn;t.root.updateMatrixWorld(!0);for(let h of n)s.expandByObject(h);if(s.isEmpty())return;this.lastBox=s.clone();let r=s.getSize(new A).addScalar(.06),a=s.getCenter(new A);this.box.position.copy(a),this.box.scale.copy(r),this.edges.position.copy(a),this.edges.scale.copy(r);let o=.12+.08*Math.sin(performance.now()/250);if(this.box.material.opacity=o,this.snap?(this.cam.target.copy(a),this.snap=!1,this.cam.yaw=this.app.orbit.yaw,this.cam.pitch=this.app.orbit.pitch,this.cam.dist=this.app.orbit.dist):this.cam.target.lerp(a,Math.min(1,e*4)),!this.box.visible){gt("#xp-label").style.display="none";return}let c=new A(a.x,s.max.y+.05,a.z).project(this.app.camera),l=gt("#xp-label");l.style.left=`${(c.x*.5+.5)*window.innerWidth}px`,l.style.top=`${(-c.y*.5+.5)*window.innerHeight}px`,l.style.display=c.z<1?"block":"none"}updateCamera(e){let t=this.app.orbit,n=this.cam,s=this.app.camera,r=Math.min(1,e*4),a=t.yaw-n.yaw;for(;a>Math.PI;)a-=2*Math.PI;for(;a<-Math.PI;)a+=2*Math.PI;n.yaw+=a*r,n.pitch=ir(n.pitch,t.pitch,r),n.dist=ir(n.dist,t.dist,r);let o=n.target;s.position.set(o.x+Math.sin(n.yaw)*Math.cos(n.pitch)*n.dist,Math.max(.15,o.y+Math.sin(n.pitch)*n.dist),o.z+Math.cos(n.yaw)*Math.cos(n.pitch)*n.dist),s.lookAt(o),s.fov=50;let c=window.innerWidth,l=window.innerHeight,h=document.querySelector("#xp-side").getBoundingClientRect(),u=document.querySelector("#xp-card").getBoundingClientRect();if(c>800&&u.left>h.right){let d=(h.right+u.left)/2;s.setViewOffset(c,l,c/2-d,0,c,l)}else s.clearViewOffset();s.updateProjectionMatrix(),s.updateMatrixWorld(),this.updateOcclusion()}pick(e,t){if(document.body.classList.contains("xp-quiz"))return;let n=new oe(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1);this.ray.setFromCamera(n,this.app.camera);let s=this.ray.intersectObject(this.app.fl.root,!0);for(let r of s){let a=r.object;if(!a.visible||this.faded&&this.faded.has(a))continue;let o=a.userData.part;if(o){let c=Pt.findIndex(l=>l.id===o);if(c>=0){this.select(c);return}}}}};function zc(i){i.pitch=mt(i.pitch,-.2,1.5),i.dist=mt(i.dist,.8,12)}var Rn="1.8.0";var Zu="simulateur-chariot-dossier",Ju="chariot-cfp-v1",xi={get(i,e){try{let t=localStorage.getItem("chariot."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{return localStorage.setItem("chariot."+i,JSON.stringify(e)),!0}catch{return!1}}};function Ku(i){let e=2166136261,t=16777619;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);e=Math.imul(e^s,16777619)>>>0,t=Math.imul(t^s+n,2246822519)>>>0}return e.toString(16).padStart(8,"0")+t.toString(16).padStart(8,"0")}var ju=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),tn=i=>String(i||"").trim().replace(/\s+/g," "),Qu=(i,e)=>tn(i).toLowerCase()===tn(e).toLowerCase(),io=class i{constructor(){this.list=xi.get("history",[]);let e=!1;for(let t of this.list)t.id||(t.id=ju(),e=!0);e&&xi.set("history",this.list),this.exported=new Set(xi.get("exported",[])),this.cls=xi.get("classe",[])}save(){return xi.set("history",this.list.slice(0,2e3))?(xi.set("exported",[...this.exported]),!0):!1}add(e){return e.id=e.id||ju(),e.version=e.version||Rn,this.list.unshift(e),this.save(),e}forStudent(e){return this.list.filter(t=>Qu(t.name,e))}unexported(e){return this.forStudent(e).filter(t=>!this.exported.has(t.id))}summary(e,t){return t.map(n=>{let s=e.filter(o=>o.activityId===n.id||o.activity===n.title),r=s.filter(o=>typeof o.score=="number"),a=s.slice().sort((o,c)=>o.date<c.date?1:-1)[0];return{...n,tries:s.length,best:r.length?Math.max(...r.map(o=>o.score)):null,last:a?a.score:null,lastDate:a?a.date:null,passed:s.some(o=>o.passed)}})}buildFile(e){let t=this.forStudent(e).slice().sort((s,r)=>s.date<r.date?-1:1),n={student:tn(e),attempts:t};return{format:Zu,formatVersion:1,appVersion:Rn,exportedAt:new Date().toISOString(),...n,checksum:Ku(JSON.stringify(n)+Ju)}}markExported(e){for(let t of this.forStudent(e))this.exported.add(t.id);this.save()}static verify(e){if(!e||e.format!==Zu||!Array.isArray(e.attempts))return"invalid";let t={student:e.student,attempts:e.attempts};return Ku(JSON.stringify(t)+Ju)===e.checksum?"ok":"modified"}importStudent(e){let t=i.verify(e);if(t==="invalid")throw new Error("Ce fichier n'est pas un dossier de suivi du simulateur.");let n=new Set(this.list.map(r=>r.id)),s=0;for(let r of e.attempts){if(!r.id||n.has(r.id)){r.id&&this.exported.add(r.id);continue}this.list.push({...r,name:e.student}),this.exported.add(r.id),n.add(r.id),s++}return this.list.sort((r,a)=>r.date<a.date?1:-1),this.save(),{added:s,total:e.attempts.length,status:t,student:e.student}}importClass(e){let t=i.verify(e);if(t==="invalid")throw new Error("fichier non reconnu");let n=this.cls.findIndex(r=>Qu(r.student,e.student)),s={student:tn(e.student),exportedAt:e.exportedAt,appVersion:e.appVersion,status:t,attempts:e.attempts};if(n>=0){let r=new Set(this.cls[n].attempts.map(a=>a.id));s.attempts=[...this.cls[n].attempts,...e.attempts.filter(a=>!r.has(a.id))],this.cls[n].status==="modified"&&(s.status="modified"),this.cls[n]=s}else this.cls.push(s);return this.cls.sort((r,a)=>r.student.localeCompare(a.student,"fr")),xi.set("classe",this.cls),s}clearClass(){this.cls=[],xi.set("classe",[])}clearLocal(){this.list=[],this.exported=new Set,this.save()}};function dr(i,e,t){let n=new Blob([e],{type:t}),s=document.createElement("a");s.href=URL.createObjectURL(n),s.download=i,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)}function fr(i){return Promise.all([...i].map(e=>e.text().then(t=>{try{return{name:e.name,data:JSON.parse(t)}}catch{return{name:e.name,error:"JSON illisible"}}})))}function ed(i){return tn(i).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase()||"eleve"}function pr(i){return i.map(e=>`"${String(e!=null?e:"").replace(/"/g,'""')}"`).join(";")}var wt=i=>document.querySelector(i),so=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ro=class{constructor(e){this.app=e,this.p=e.input.pupitre,this.assigning=null,this.calib=null,this.build()}build(){let e=wt("#pup-panel"),t=[...Kn.map(n=>`<tr data-k="axis" data-id="${n.id}"><td>${so(n.label)}</td><td class="pup-src"></td><td><div class="pup-bar ${n.centered?"c":""}"><i></i></div></td>
        <td class="pup-val"></td><td><button class="mini" data-pup="assign">Assigner</button> <button class="mini" data-pup="inv" title="Inverser le sens">\u21C4</button></td></tr>`),...ur.map(n=>`<tr data-k="btn" data-id="${n.id}"><td>${so(n.label)}</td><td class="pup-src"></td><td><span class="pup-led"></span></td><td class="pup-val"></td>
        <td><button class="mini" data-pup="assign">Assigner</button></td></tr>`)].join("");e.innerHTML=`
      <h3>Pupitre de commande physique</h3>
      <p class="note">Pour un pupitre fabriqu\xE9 \xE0 l'\xE9cole (volant, p\xE9dales, leviers\u2026) branch\xE9 en USB. Microcontr\xF4leur pr\xE9vu : <b>ESP32-S3</b> (vu comme une manette USB, sans pilote). Voir le dossier <code>pupitre/</code> du projet sur GitHub : cahier des charges, liste des pi\xE8ces et micrologiciel. Le pupitre est reconnu automatiquement (manette \xAB non standard \xBB) ; une manette Xbox reste utilisable en parall\xE8le.</p>
      <label class="chk"><input type="checkbox" id="pup-enabled"> Utiliser le pupitre de commande</label>
      <label class="chk">Nom de l'appareil contient (facultatif) <input type="text" id="pup-match" placeholder="ex. : Leonardo" style="width:14em"></label>
      <p id="pup-status" class="pup-status"></p>
      <div class="hist-actions">
        <button id="pup-calib" class="primary">\u{1F3AF} Calibrer les axes</button>
        <button data-pup="preset">Pr\xE9r\xE9glage du micrologiciel fourni (ESP32-S3)</button>
        <button data-pup="export">\u2B07 Exporter la configuration</button>
        <button data-pup="import">\u{1F4C2} Importer une configuration</button>
        <input type="file" id="pup-file" accept=".json" hidden>
      </div>
      <p id="pup-help" class="note"></p>
      <table class="hist-table pup-table"><tr><th>Fonction</th><th>Entr\xE9e</th><th>Valeur en direct</th><th></th><th></th></tr>${t}</table>`,wt("#pup-enabled").checked=this.p.cfg.enabled,wt("#pup-match").value=this.p.cfg.match||"",wt("#pup-enabled").addEventListener("change",n=>{this.p.cfg.enabled=n.target.checked,this.p.save()}),wt("#pup-match").addEventListener("input",n=>{this.p.cfg.match=n.target.value.trim(),this.p.save()}),wt("#pup-calib").addEventListener("click",()=>this.toggleCalib()),wt("#pup-file").addEventListener("change",async n=>{let[s]=await fr(n.target.files);if(n.target.value="",!s||s.error||!s.data.axes||!s.data.buttons){alert("Fichier de configuration invalide.");return}this.p.cfg=Object.assign(Ja(),s.data),this.p.save(),wt("#pup-enabled").checked=this.p.cfg.enabled,wt("#pup-match").value=this.p.cfg.match||"",alert("Configuration du pupitre import\xE9e.")}),e.addEventListener("click",n=>{let s=n.target.closest("[data-pup]");if(!s)return;let r=s.closest("tr");switch(s.dataset.pup){case"assign":this.startAssign(r.dataset.k,r.dataset.id);break;case"inv":{let a=this.p.cfg.axes[r.dataset.id];a.inv=!a.inv,this.p.save();break}case"preset":confirm("R\xE9tablir le pr\xE9r\xE9glage du micrologiciel fourni ? Les assignations et la calibration actuelles seront remplac\xE9es.")&&(this.p.reset(),wt("#pup-enabled").checked=!0,wt("#pup-match").value="");break;case"export":dr("configuration-pupitre-chariot.json",JSON.stringify(this.p.cfg,null,2),"application/json");break;case"import":wt("#pup-file").click();break}})}gp(){let e=navigator.getGamepads?navigator.getGamepads():[];return this.p.find()||[...e].find(t=>t&&t.connected&&t.mapping!=="standard")||null}startAssign(e,t){let n=this.gp();if(!n){alert("Aucun pupitre d\xE9tect\xE9. Branchez-le, puis appuyez sur un de ses boutons.");return}this.calib=null,this.assigning={kind:e,id:t,axes:[...n.axes],buttons:n.buttons.map(r=>r.pressed),t:performance.now()};let s=(e==="axis"?Kn:ur).find(r=>r.id===t).label;wt("#pup-help").innerHTML=`<b class="warn">Assignation : \xAB ${so(s)} \xBB</b> \u2014 ${e==="axis"?"bougez cette commande \xE0 fond":"appuyez sur ce bouton / basculez cet interrupteur"} (10 s)\u2026`}toggleCalib(){let e=this.gp();if(this.calib){for(let[t,n]of Object.entries(this.calib)){let s=this.p.cfg.axes[t];if(n.max-n.min<.2)continue;s.min=n.min,s.max=n.max,s.center=n.rest,Kn.find(a=>a.id===t).centered||(s.inv=Math.abs(n.rest-n.max)<Math.abs(n.rest-n.min))}this.p.save(),this.calib=null,wt("#pup-calib").textContent="\u{1F3AF} Calibrer les axes",wt("#pup-help").innerHTML='<b class="good">Calibration enregistr\xE9e.</b> V\xE9rifiez dans le tableau : p\xE9dales rel\xE2ch\xE9es = 0 %, enfonc\xE9es = 100 % ; volant et leviers au centre = 0.'}else{if(!e){alert("Aucun pupitre d\xE9tect\xE9. Branchez-le, puis appuyez sur un de ses boutons.");return}this.assigning=null,this.calib={};for(let t of Kn){let n=this.p.cfg.axes[t.id];if(n.i==null||e.axes[n.i]==null)continue;let s=e.axes[n.i];this.calib[t.id]={min:s,max:s,rest:s}}wt("#pup-calib").textContent="\u2714 Terminer la calibration",wt("#pup-help").innerHTML='<b class="warn">Calibration en cours.</b> Les commandes \xE9taient au repos au moment du clic (p\xE9dales rel\xE2ch\xE9es, leviers au centre, volant droit). Maintenant, <b>bougez chaque p\xE9dale, chaque levier et le volant \xE0 fond dans tous les sens</b>, puis cliquez sur \xAB Terminer la calibration \xBB.'}}update(){let e=this.gp(),t=wt("#pup-status");if(t.innerHTML=e?`\u2714 Pupitre d\xE9tect\xE9 : <b>${so(e.id)}</b> (${e.axes.length} axes, ${e.buttons.length} boutons)`:"\u2716 Aucun pupitre d\xE9tect\xE9. Branchez-le en USB puis appuyez sur un de ses boutons (exigence du navigateur).",t.className="pup-status "+(e?"good":"bad"),!e)return;let n=this.assigning;if(n)if(performance.now()-n.t>1e4)this.assigning=null,wt("#pup-help").textContent="Assignation annul\xE9e (aucun mouvement d\xE9tect\xE9).";else if(n.kind==="axis"){let r=e.axes.findIndex((a,o)=>Math.abs(a-n.axes[o])>.5);r>=0&&(this.p.cfg.axes[n.id].i=r,this.p.save(),this.assigning=null,wt("#pup-help").innerHTML=`<b class="good">Axe ${r} assign\xE9.</b> Pensez \xE0 calibrer.`)}else{let r=e.buttons.findIndex((a,o)=>a.pressed!==n.buttons[o]);r>=0&&(this.p.cfg.buttons[n.id]=r,this.p.save(),this.assigning=null,wt("#pup-help").innerHTML=`<b class="good">Bouton ${r} assign\xE9.</b>`)}if(this.calib)for(let[r,a]of Object.entries(this.calib)){let o=e.axes[this.p.cfg.axes[r].i];a.min=Math.min(a.min,o),a.max=Math.max(a.max,o)}let s=this.p.read(e);for(let r of document.querySelectorAll(".pup-table tr[data-id]")){let a=r.dataset.id;if(r.dataset.k==="axis"){let o=this.p.cfg.axes[a];r.querySelector(".pup-src").textContent=o.i==null?"\u2014":`Axe ${o.i}${o.inv?" (invers\xE9)":""}`;let c=s[a],l=Kn.find(u=>u.id===a),h=r.querySelector(".pup-bar i");l.centered?(h.style.left=`${50+Math.min(0,c)*50}%`,h.style.width=`${Math.abs(c)*50}%`):(h.style.left="0",h.style.width=`${c*100}%`),r.querySelector(".pup-val").textContent=l.centered?c.toFixed(2):`${Math.round(c*100)} %`}else{let o=this.p.cfg.buttons[a];r.querySelector(".pup-src").textContent=o==null?"\u2014":`Bouton ${o}`,r.querySelector(".pup-led").classList.toggle("on",s[a]),r.querySelector(".pup-val").textContent=s[a]?"ACTIF":""}r.classList.toggle("assigning",!!(this.assigning&&this.assigning.id===a))}}};var Fi=[{id:"fuites",cat:"Tour visuel",label:"Sol sous le chariot et raccords hydrauliques",ok:"Aucune trace d'huile, de liquide de frein ou de liquide de refroidissement sous le chariot.",bad:"Une flaque d'huile s'est form\xE9e sous le m\xE2t ; un boyau hydraulique suinte."},{id:"fourches",cat:"Tour visuel",label:"Fourches et goupilles de blocage",ok:"Fourches droites, sans fissure ni usure excessive au talon ; goupilles de blocage en place.",bad:"Fissure visible au talon de la fourche gauche."},{id:"chaines",cat:"Tour visuel",label:"M\xE2t, tablier et cha\xEEnes de levage",ok:"Cha\xEEnes lubrifi\xE9es, tension \xE9gale des deux c\xF4t\xE9s, maillons non \xE9tir\xE9s ni tordus.",bad:"Une cha\xEEne est nettement plus l\xE2che que l'autre et un maillon est tordu."},{id:"pneus",cat:"Tour visuel",label:"Roues et pneus",ok:"Pneus en bon \xE9tat, \xE9crous de roue en place, aucun corps \xE9tranger.",bad:"Entaille profonde et morceau de caoutchouc manquant sur le pneu arri\xE8re droit."},{id:"protege",cat:"Tour visuel",label:"Prot\xE8ge-conducteur, dosseret et si\xE8ge",ok:"Toit protecteur et dosseret d'appui de charge intacts ; si\xE8ge bien fix\xE9.",bad:"Un montant du prot\xE8ge-conducteur est fissur\xE9 \xE0 la soudure."},{id:"propane",cat:"Tour visuel",label:"Bonbonne de propane et raccord",ok:"Bonbonne bien retenue par sa sangle, raccord serr\xE9, aucune odeur de gaz.",bad:"Odeur de propane pr\xE8s du raccord ; la sangle de retenue est d\xE9croch\xE9e."},{id:"plaque",cat:"Tour visuel",label:"Plaque de capacit\xE9 (plaque de charge)",ok:"Plaque pr\xE9sente et lisible : capacit\xE9, centre de charge et hauteur de lev\xE9e.",bad:"La plaque de capacit\xE9 est arrach\xE9e : capacit\xE9 inconnue."},{id:"ceinture",cat:"Essais au poste de conduite",label:"Ceinture de s\xE9curit\xE9 (dispositif de retenue)",ok:"La ceinture se boucle et se d\xE9verrouille correctement ; sangle non effiloch\xE9e.",bad:"La boucle de la ceinture ne se verrouille plus."},{id:"klaxon",cat:"Essais au poste de conduite",label:"Klaxon",ok:"Le klaxon fonctionne et s'entend clairement.",bad:"Le klaxon ne fonctionne pas."},{id:"freins",cat:"Essais au poste de conduite",label:"Frein de service et frein de stationnement",ok:"P\xE9dale ferme ; le frein de stationnement retient le chariot.",bad:"La p\xE9dale de frein s'enfonce presque jusqu'au plancher."},{id:"direction",cat:"Essais au poste de conduite",label:"Direction",ok:"Direction souple, sans jeu excessif.",bad:"Jeu excessif dans le volant : le chariot r\xE9agit avec retard."},{id:"hydraulique",cat:"Essais au poste de conduite",label:"Commandes hydrauliques (lev\xE9e, inclinaison)",ok:"Lev\xE9e, descente et inclinaison fonctionnent sans \xE0-coups ; leviers reviennent au neutre.",bad:"Le m\xE2t descend tout seul lentement lorsque le levier est au neutre."},{id:"feux",cat:"Essais au poste de conduite",label:"Feux, gyrophare et alarme de recul",ok:"Phares, gyrophare, point bleu et alarme de recul fonctionnent.",bad:"L'alarme de recul ne fonctionne pas."}],td=[{q:"Au Qu\xE9bec, quel article du RSST exige qu'un cariste ait re\xE7u une formation avant de conduire un chariot \xE9l\xE9vateur ?",a:["Article 256.3","Article 12","Article 313","Aucun, la formation est facultative"],c:0,e:"L'article 256.3 du RSST exige une formation th\xE9orique et pratique (pratique supervis\xE9e, d'abord hors des op\xE9rations courantes, puis dans la zone habituelle de travail)."},{q:"Quel est le principal dispositif qui prot\xE8ge le cariste en cas de renversement lat\xE9ral ?",a:["Le klaxon","La ceinture de s\xE9curit\xE9 (dispositif de retenue)","Le gyrophare","Le dosseret d'appui de charge"],c:1,e:"Le RSST (art. 256.1) exige un dispositif de retenue sur les chariots en porte-\xE0-faux \xE0 cariste assis. Dans de nombreux renversements mortels, le cariste ne portait pas sa ceinture."},{q:"Le chariot commence \xE0 se renverser sur le c\xF4t\xE9. Que devez-vous faire ?",a:["Sauter du c\xF4t\xE9 oppos\xE9 au renversement","Rester dans le poste, ceinture attach\xE9e, tenir fermement le volant et se pencher du c\xF4t\xE9 oppos\xE9 \xE0 la chute","Freiner puis sauter vers l'arri\xE8re","Lever la charge pour r\xE9\xE9quilibrer"],c:1,e:"Ne jamais sauter : le cariste risque d'\xEAtre \xE9cras\xE9 par le prot\xE8ge-conducteur. On reste attach\xE9, on s'agrippe et on s'appuie du c\xF4t\xE9 oppos\xE9."},{q:"Le triangle de stabilit\xE9 d'un chariot \xE0 contrepoids est form\xE9 par\u2026",a:["Les 4 roues","Les deux roues avant et le pivot de l'essieu arri\xE8re","Le m\xE2t, le contrepoids et le si\xE8ge","Les fourches et les roues avant"],c:1,e:"Si le centre de gravit\xE9 combin\xE9 (chariot + charge) sort du triangle, le chariot bascule : sur le c\xF4t\xE9 (virage) ou vers l'avant (surcharge, charge trop loin ou trop haute)."},{q:"Que signifie un \xAB centre de charge de 600 mm \xBB sur la plaque de capacit\xE9 ?",a:["La charge doit mesurer 600 mm de haut","La capacit\xE9 est garantie si le centre de gravit\xE9 de la charge est \xE0 600 mm ou moins de la face des fourches","Il faut lever la charge \xE0 600 mm pour rouler","Les fourches mesurent 600 mm"],c:1,e:"Plus le centre de la charge est \xE9loign\xE9 de la face des fourches, ou plus la charge est haute, plus la capacit\xE9 r\xE9elle diminue."},{q:"Votre chariot a une capacit\xE9 de 2000 kg jusqu'\xE0 3,0 m et de 1200 kg au-del\xE0. Pouvez-vous d\xE9poser une palette de 1700 kg au niveau situ\xE9 \xE0 3,0 m ?",a:["Oui, 1700 kg < 2000 kg","Non : pour d\xE9poser \xE0 3,0 m les fourches d\xE9passent 3,0 m, la capacit\xE9 tombe \xE0 1200 kg","Oui, en roulant lentement","Oui, si on incline le m\xE2t vers l'avant"],c:1,e:"On consulte toujours la plaque de capacit\xE9 en fonction de la hauteur de lev\xE9e r\xE9elle."},{q:"\xC0 quelle hauteur doit-on transporter une charge en d\xE9placement ?",a:["Le plus haut possible pour bien voir","Juste assez pour d\xE9gager le sol (environ 10 \xE0 15 cm), m\xE2t inclin\xE9 vers l'arri\xE8re","\xC0 hauteur des yeux","Fourches touchant le sol"],c:1,e:"Charge basse et inclin\xE9e vers l'arri\xE8re : centre de gravit\xE9 bas, meilleure stabilit\xE9. (Pratique courante ; suivre la politique de l'\xE9tablissement.)"},{q:"La charge transport\xE9e vous bloque la vue vers l'avant. Que faites-vous ?",a:["Je roule lentement en marche avant","Je circule en marche arri\xE8re en regardant dans le sens du d\xE9placement","Je l\xE8ve la charge pour voir dessous","Je demande \xE0 un coll\xE8gue de monter sur le chariot"],c:1,e:"Si la charge obstrue la vue, on circule en marche arri\xE8re (ou on se fait guider par un signaleur)."},{q:"Dans une pente, avec une charge, comment circulez-vous ?",a:["Toujours en marche avant","La charge toujours du c\xF4t\xE9 amont (en haut de la pente)","La charge du c\xF4t\xE9 aval","En diagonale"],c:1,e:"Charge en amont : en mont\xE9e on avance, en descente on recule. On ne tourne jamais dans une pente."},{q:"En arrivant \xE0 une intersection ou \xE0 un angle mort\u2026",a:["J'acc\xE9l\xE8re pour la traverser vite","Je ralentis, je klaxonne, je m'assure que la voie est libre","Je fais confiance au gyrophare","Les pi\xE9tons doivent me c\xE9der le passage"],c:1,e:"Ralentir, klaxonner, regarder. \xC9tablir un contact visuel avec les pi\xE9tons. Le m\xE2t cr\xE9e un angle mort important."},{q:"Vous d\xE9couvrez une d\xE9fectuosit\xE9 (ex. : freins) lors de l'inspection avant utilisation. Que faites-vous ?",a:["J'utilise le chariot en faisant attention","Je le signale, le chariot est retir\xE9 du service (\xE9tiquet\xE9) jusqu'\xE0 sa r\xE9paration","Je le r\xE9pare moi-m\xEAme","Je finis mon quart puis je le signale"],c:1,e:"Un chariot d\xE9fectueux ne doit pas \xEAtre utilis\xE9 : il est mis hors service et signal\xE9 jusqu'\xE0 sa r\xE9paration."},{q:"Proc\xE9dure de stationnement : laquelle est compl\xE8te ?",a:["Arr\xEAter le moteur, laisser les fourches lev\xE9es","Fourches au sol, m\xE2t l\xE9g\xE8rement inclin\xE9 vers l'avant, frein de stationnement serr\xE9, moteur arr\xEAt\xE9, cl\xE9 retir\xE9e","Frein serr\xE9 seulement","Fourches \xE0 1 m pour qu'on les voie"],c:1,e:"Des fourches lev\xE9es sont un risque de chute et de tr\xE9buchement pour les pi\xE9tons ; le chariot doit \xEAtre immobilis\xE9 et ne pas \xEAtre utilis\xE9 par une personne non autoris\xE9e."},{q:"Peut-on transporter un passager ou lever une personne sur les fourches ?",a:["Oui si c'est rapide","Non, jamais (sauf plate-forme de travail con\xE7ue et approuv\xE9e \xE0 cet effet)","Oui sur une palette","Oui si la personne tient le m\xE2t"],c:1,e:"Aucun passager. Lever une personne exige une plate-forme con\xE7ue pour cela et des conditions pr\xE9cises."},{q:"Avant de charger un camion au quai, il faut\u2026",a:["Rien, le chauffeur s'en occupe","S'assurer que la remorque est immobilis\xE9e (cales, syst\xE8me de retenue) et que la plaque de quai est en place","Klaxonner deux fois","Monter la charge \xE0 2 m"],c:1,e:"Des accidents graves surviennent quand la remorque se d\xE9place pendant le chargement et que le chariot tombe entre le quai et la remorque."},{q:"Selon le RSST, quel est l'\xE2ge minimal pour conduire un chariot \xE9l\xE9vateur ?",a:["14 ans","16 ans","21 ans","Aucun \xE2ge minimal"],c:1,e:"L'article 256.2 du RSST fixe l'\xE2ge minimal \xE0 16 ans (des r\xE8gles plus strictes peuvent s'appliquer, p. ex. sur un chantier de construction). \xC0 valider avec l'instructeur."}],nd=[{t:"Cadre l\xE9gal (Qu\xE9bec)",p:["RSST art. 256.3 : seul un cariste ayant re\xE7u une formation (th\xE9orique et pratique supervis\xE9e) peut conduire un chariot \xE9l\xE9vateur.","RSST art. 256.1 : dispositif de retenue (ceinture) obligatoire sur les chariots en porte-\xE0-faux \xE0 cariste assis ; il doit \xEAtre utilis\xE9.","Norme CSA B335-15 : r\xE9f\xE9rence pour la formation, l'inspection et l'utilisation s\xE9curitaire. Recyclage g\xE9n\xE9ralement recommand\xE9 aux 3 ans ou apr\xE8s un incident, un nouveau mod\xE8le ou un comportement dangereux.","L'employeur \xE9tablit une politique d'utilisation (vitesses, circulation, pi\xE9tons) connue de tous."]},{t:"Stabilit\xE9",p:["Triangle de stabilit\xE9 : roues avant + pivot de l'essieu arri\xE8re.","La stabilit\xE9 diminue avec : la hauteur de la charge, la vitesse en virage, l'inclinaison avant du m\xE2t, une charge excentr\xE9e ou trop lourde, un sol in\xE9gal ou en pente.","Direction par les roues arri\xE8re : l'arri\xE8re du chariot balaie large en virage. Attention aux pi\xE9tons et aux montants."]},{t:"Physique de la stabilit\xE9 (ce que calcule le simulateur)",p:["Centre de gravit\xE9 combin\xE9 : moyenne des positions du chariot et de la charge, pond\xE9r\xE9e par leurs masses. Lever la charge le fait monter ; une charge lourde l'avance vers l'essieu avant.","Renversement lat\xE9ral : en virage, l'acc\xE9l\xE9ration centrifuge vaut v\xB2 \xF7 R (vitesse au carr\xE9 divis\xE9e par le rayon). Les roues d\xE9collent quand elle d\xE9passe g \xD7 d \xF7 h, o\xF9 d est la distance du centre de gravit\xE9 au c\xF4t\xE9 du triangle de stabilit\xE9 et h sa hauteur. Doubler la vitesse multiplie l'acc\xE9l\xE9ration par 4.","Point de non-retour : une fois le chariot inclin\xE9 d'un angle dont la tangente vaut d \xF7 h, la gravit\xE9 ne le ram\xE8ne plus : il tombe, de plus en plus vite (inertie de rotation).","Basculement vers l'avant : il survient quand le moment de la charge (masse \xD7 distance devant l'essieu avant), augment\xE9 de l'effet du freinage (masse \xD7 d\xE9c\xE9l\xE9ration \xD7 hauteur), d\xE9passe le moment du contrepoids.","Glissement de la charge : la palette tient sur les fourches par frottement (environ 0,3 \xD7 g). Si le freinage d\xE9passe cette valeur, la charge glisse vers l'avant ; incliner le m\xE2t vers l'arri\xE8re augmente la retenue.","Charge qui tombe : elle conserve la vitesse et la rotation qu'elle avait au moment de quitter les fourches, puis rebondit et glisse au sol avant de s'immobiliser."]},{t:"Circulation",p:["Charge basse (\u2248 10\u201315 cm) et inclin\xE9e vers l'arri\xE8re en d\xE9placement.","Respect des limites de vitesse de l'\xE9tablissement (dans ce simulateur : 8 km/h).","Ralentir et klaxonner aux intersections ; c\xE9der le passage aux pi\xE9tons ; garder une distance de s\xE9curit\xE9.","Charge qui bloque la vue : circuler en marche arri\xE8re.","Ne jamais lever ou descendre une charge en roulant."]}];var Z=i=>document.querySelector(i),Cn=i=>[...document.querySelectorAll(i)],We=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ao=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,oo={get(i,e){try{let t=localStorage.getItem("chariot."+i);return t==null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("chariot."+i,JSON.stringify(e))}catch{}}},mr=[{id:"cab",label:"Cabine"},{id:"chase",label:"Ext\xE9rieure"},{id:"fork",label:"Fourches"},{id:"top",label:"Dessus"}],Oc=class{constructor(){this.settings=Object.assign({inspection:!0,sound:!0,quality:"high",touch:!1,pass:75,name:""},oo.get("settings",{})),this.mode="menu",this.camIdx=0,this.camYaw=0,this.camPitch=-.12,this.orbit={yaw:.6,pitch:.9,dist:16},this.elapsed=0,this.lastHud=0,this.initRenderer(),this.world=new Wa(this.scene),this.fl=new Ya(this.scene),this.fl.reset(rr),this.sfx=new Qa,this.sfx.setMuted(!this.settings.sound),this.input=new ja,this.safety=new Za(this.world,this.fl,(e,t,n)=>this.toast(e,t,n)),this.fl.on((e,t)=>this.onFlEvent(e,t)),this.input.onAction(e=>this.action(e)),this.input.bindTouch(Z("#hud")),this.padnav=new eo(this),this.explorer=new no(this),this.world.onImpact=e=>this.sfx.thud(Math.min(1,.25+e/5)),this.world.onDockEvent=e=>{e==="trailer_moved"&&this.mode==="play"&&this.safety.penalty("trailer_moved")},this.records=new io,this.pupUI=new ro(this),window.addEventListener("beforeunload",e=>{this.settings.name&&this.records.unexported(this.settings.name).length&&(e.preventDefault(),e.returnValue="")}),this.bindUI(),this.applyTouch(),this.buildMenu(),this.clock=new Ua,Z("#loading").classList.add("hidden"),this.loop()}initRenderer(){let e=this.renderer=new ma({antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio,this.settings.quality==="low"?1:2)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=bc,e.outputColorSpace=kt,e.toneMapping=Mc,e.toneMappingExposure=1.05,Z("#app").appendChild(e.domElement);let t=this.scene=new xa;t.background=new Je(11187908),t.fog=new ga(11187908,45,110),t.add(new Pa(16777215,5922662,1.1));let n=new Da(16777215,1.7);n.position.set(14,30,8),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);let s=n.shadow.camera;s.left=-34,s.right=34,s.top=24,s.bottom=-24,s.near=1,s.far=80,n.shadow.bias=-5e-4,t.add(n),this.camera=new Ot(65,window.innerWidth/window.innerHeight,.05,200),this.camera.position.set(-10,14,-24),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)});let r=e.domElement,a=null,o=null;r.addEventListener("pointerdown",c=>{a={x:c.clientX,y:c.clientY},o={x:c.clientX,y:c.clientY}}),window.addEventListener("pointerup",c=>{o&&this.mode==="explore"&&c.target===r&&Math.hypot(c.clientX-o.x,c.clientY-o.y)<6&&this.explorer.pick(c.clientX,c.clientY),a=null,o=null}),r.addEventListener("pointermove",c=>{if(!a)return;let l=c.clientX-a.x,h=c.clientY-a.y;a={x:c.clientX,y:c.clientY};let u=mr[this.camIdx].id;this.mode==="explore"?(this.orbit.yaw-=l*.006,this.orbit.pitch+=h*.004,zc(this.orbit)):u==="top"||u==="chase"?(this.orbit.yaw-=l*.006,this.orbit.pitch=mt(this.orbit.pitch+h*.004,.15,1.45)):(this.camYaw=mt(this.camYaw-l*.005,-2.6,2.6),this.camPitch=mt(this.camPitch-h*.004,-1,.8))}),r.addEventListener("dblclick",()=>{this.camYaw=0,this.camPitch=-.12}),r.addEventListener("wheel",c=>{this.orbit.dist=this.orbit.dist*(c.deltaY>0?1.1:.9),this.mode==="explore"?zc(this.orbit):this.orbit.dist=mt(this.orbit.dist,5,45)},{passive:!0}),window.addEventListener("keydown",c=>{this.mode==="explore"&&((c.code==="ArrowRight"||c.code==="KeyD")&&this.explorer.select(this.explorer.idx+1),(c.code==="ArrowLeft"||c.code==="KeyA")&&this.explorer.select(this.explorer.idx-1),c.code==="Escape"&&this.explorer.exit(),c.code==="Space"&&(c.preventDefault(),this.explorer.toggleAnim()))})}updateCamera(e,t){var o,c;let n=this.camera,s=this.fl;if(this.mode==="explore"){this.explorer.updateCamera(e);return}let r=mr[this.camIdx].id,a=t;if(this.mode==="menu"||this.mode==="inspection"||this.mode==="brief"){let l=performance.now()/1e3*.05;n.position.set(Math.cos(l)*30,16,-3+Math.sin(l)*22),n.lookAt(0,0,-2),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0;return}if(this.mode==="demo"&&this.demoCam){let l=this.demoCam,h=this.camSnap?1:Math.min(1,e*3);if(l.mode==="cab"&&(this.camSnap=!1),l.mode==="orbit"){this.orbitBase===void 0&&(this.orbitBase=Math.atan2(0-s.x,-3-s.z));let u=this.orbitBase+Math.sin(this.demoT*((o=l.speed)!=null?o:.3))*.8,d=l.r||8,f=mt(s.x+Math.sin(u)*d,-29,29),m=mt(s.z+Math.cos(u)*d,-19.3,13.3);n.position.lerp(new A(f,l.h||4,m),h),n.lookAt(s.x,1.1,s.z),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0,this.camSnap=!1;return}if(l.mode==="fixed"){n.position.lerp(new A(...l.pos),h),this.camSnap=!1,n.lookAt(...l.look),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0;return}if(l.mode==="follow"){let u=qt(s.x,s.z,this.demoHeading,l.offset[0],l.offset[2]);n.position.lerp(new A(u.x,l.offset[1],u.z),this.camSnap?1:Math.min(1,e*2.5)),this.camSnap=!1,n.lookAt(s.x,1.2,s.z),n.fov=55,n.updateProjectionMatrix(),s.driver.visible=!0;return}r="cab",a=!!l.back}if(s.driver.visible=r!=="cab",r==="cab"){let l=new A;s.cabAnchor.getWorldPosition(l);let h=a?Math.PI*.92:this.camYaw;this.curYaw=ir((c=this.curYaw)!=null?c:0,h,Math.min(1,e*8));let u=s.h+this.curYaw,d=a?-.15:this.camPitch;n.position.copy(l);let f=new A(Math.sin(u)*Math.cos(d),Math.sin(d),Math.cos(u)*Math.cos(d));s.tipping&&(n.position.y=Math.max(.6,l.y)),n.lookAt(l.clone().add(f)),n.fov=75}else if(r==="chase"){let l=s.h+Math.PI+(a?Math.PI:0)+(this.orbit.yaw-.6)*.5,h=7.5,u=3.6,d=new A(s.x+Math.sin(l)*h,u,s.z+Math.cos(l)*h);n.position.lerp(d,Math.min(1,e*4));let f=qt(s.x,s.z,s.h,0,1);n.lookAt(f.x,1.2+s.forkY*.3,f.z),n.fov=60}else if(r==="fork"){let l=new A;s.forkCamAnchor.getWorldPosition(l),n.position.copy(l);let h=s.h+this.camYaw*.3,u=-.08+this.camPitch*.3;n.lookAt(l.x+Math.sin(h)*Math.cos(u),l.y+Math.sin(u),l.z+Math.cos(h)*Math.cos(u)),n.fov=70}else{let l=this.orbit;n.position.set(s.x+Math.sin(l.yaw)*Math.cos(l.pitch)*l.dist,Math.sin(l.pitch)*l.dist,s.z+Math.cos(l.yaw)*Math.cos(l.pitch)*l.dist),n.lookAt(s.x,.8,s.z),n.fov=55}n.updateProjectionMatrix()}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=!1;if(this.padnav.poll(e),this.mode==="play"){let n=this.input.get();t=n.lookBack,this.applyPupitreStates(n),this.fl.horn=n.horn;let s=Math.max(1,Math.ceil(e/(1/120)));for(let r=0;r<s;r++)n.horn&&(this.fl.lastHorn=this.fl.time),this.fl.update(e/s,n,this.world);this.world.update(e,this.fl),this.safety.update(e),this.elapsed+=e,this.updateSteps(),this.safety.failed&&!this.failT&&(this.failT=this.elapsed),this.failT&&this.elapsed-this.failT>3.5&&this.finish(),this.safety.warn&&this.fl.stability>.6&&Math.floor(this.elapsed*4)%2===0&&(!this.alarmT||this.elapsed-this.alarmT>.5)&&(this.alarmT=this.elapsed,this.sfx.alarm())}else this.mode==="demo"?this.updateDemo(e):this.mode==="explore"?this.explorer.update(e):this.mode==="menu"&&(this.world.update(e,null),Z("#tab-help").classList.contains("active")&&this.pupUI.update());this.sfx.update({engineOn:this.fl.engineOn&&(this.mode==="play"||this.mode==="demo"),v:this.fl.v,lifting:this.fl.lifting,horn:this.fl.horn&&(this.mode==="play"||this.mode==="demo"||this.mode==="explore")},performance.now()/1e3),this.updateCamera(e,t),(this.mode==="play"||this.mode==="demo")&&this.updateHud(),this.renderer.render(this.scene,this.camera)}action(e){this.sfx.init();let t=this.fl;if(e==="mute"){this.settings.sound=!this.settings.sound,this.sfx.setMuted(!this.settings.sound),this.saveSettings(),this.syncSettingsUI();return}if(this.mode==="pause"&&e==="pause"){this.resume();return}if(e==="controls"){this.mode==="play"&&this.toggleControls();return}if(this.mode==="play")switch(e){case"belt":t.belt=!t.belt,this.toast(t.belt?"Ceinture attach\xE9e":"Ceinture d\xE9tach\xE9e",t.belt?"good":"info");break;case"engine":!t.engineOn&&!t.parkBrake&&this.toast("Conseil : serrez le frein de stationnement avant de d\xE9marrer.","info"),t.engineOn=!t.engineOn,t.engineOn||(t.v=Math.sign(t.v)*Math.min(Math.abs(t.v),.5));break;case"park":if(!t.parkBrake&&Math.abs(t.v)>.5){this.toast("Immobilisez le chariot avant de serrer le frein de stationnement.","info");break}t.parkBrake=!t.parkBrake;break;case"camera":this.camIdx=(this.camIdx+1)%mr.length,this.camYaw=0,this.camPitch=-.12,Z("#cam-label").textContent=mr[this.camIdx].label;break;case"pause":this.pause();break;case"dock-lock":case"dock-level":{let n=this.world,s=st.panel;if(Math.hypot(t.x-s.x,t.z-(s.z+2))>6){this.toast("Commande du quai : approchez-vous du poste de commande du quai 1.","info");break}if(Math.abs(t.v)>.1){this.toast("Immobilisez d'abord le chariot pour utiliser le poste de quai.","info");break}e==="dock-lock"?this.toast(n.dockToggleLock()?"Retenue de remorque engag\xE9e : voyant VERT, entr\xE9e permise.":"Retenue de remorque lib\xE9r\xE9e : voyant ROUGE.","good"):n.dock.trailer?this.toast(n.dockToggleLeveler()?"Niveleur : la l\xE8vre se d\xE9ploie sur la remorque.":"Niveleur : la l\xE8vre se replie.","good"):this.toast("Aucune remorque \xE0 quai.","info");break}}}applyPupitreStates(e){let t=this.fl;if(!e.abs){this.pupAbs=null;return}let n=this.pupAbs||{},s=e.abs;s.belt!==n.belt&&(t.belt=s.belt,n.belt!==void 0&&this.toast(s.belt?"Ceinture attach\xE9e":"Ceinture d\xE9tach\xE9e",s.belt?"good":"info")),s.engine!==n.engine&&(s.engine&&!t.engineOn&&!t.parkBrake&&n.engine!==void 0&&this.toast("Conseil : serrez le frein de stationnement avant de d\xE9marrer.","info"),t.engineOn=s.engine),s.park!==n.park&&(s.park&&Math.abs(t.v)>.5&&this.toast("Frein de stationnement serr\xE9 en roulant !","bad"),t.parkBrake=s.park),e.gear==="N"&&e.accelPedal>.3&&t.engineOn&&!this.gearHintT&&(this.toast("Inverseur au neutre : choisissez marche avant ou arri\xE8re.","info"),this.gearHintT=setTimeout(()=>{this.gearHintT=null},4e3)),this.gear=e.gear,this.pupAbs={...s}}onFlEvent(e,t){if(e==="impact"&&this.sfx.thud(Math.min(1,.3+t.speed/4)),this.mode==="demo"){let n=this.demoPhase;n&&n.onEvent&&n.onEvent(this.demoCtx,e,t);return}this.mode==="play"&&((e==="collision"||e==="cone"||e==="pedestrian_hit")&&this.sfx.thud(Math.min(1,(t.speed||.4)/2+.3)),e==="tip"&&this.sfx.thud(1))}toast(e,t="info",n){if(this.mode!=="play")return;(t==="bad"||t==="critical")&&this.sfx.buzz();let s=Z("#toasts"),r=document.createElement("div");for(r.className="toast "+t,r.innerHTML=We(e)+(n?`<small>${We(n)}</small>`:""),s.prepend(r);s.children.length>5;)s.lastChild.remove();setTimeout(()=>r.remove(),t==="info"?3500:7e3)}prepareExercise(e){this.ex=e,this.settings.inspection?this.showInspection():this.showBrief()}showInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.55?Fi[Math.floor(Math.random()*Fi.length)].id:null;this.insp={defect:e,answers:{}};let t="",n="";for(let s of Fi)s.cat!==n&&(n=s.cat,t+=`<div class="insp-cat">${We(n)}</div>`),t+=`<div class="insp-row" data-id="${s.id}"><div><b>${We(s.label)}</b><div class="obs">Observation : ${We(s.id===e?s.bad:s.ok)}</div></div>
        <div class="choice"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 Non conforme</button></div></div>`;Z("#insp-list").innerHTML=t,Z("#insp-result").classList.add("hidden"),Z("#insp-submit").textContent="Valider l'inspection",Z("#insp-submit").disabled=!1,this.insp.done=!1,Cn("#insp-list .insp-row").forEach(s=>{s.querySelectorAll("button").forEach(r=>r.addEventListener("click",()=>{this.insp.done||(this.insp.answers[s.dataset.id]=r.dataset.v,s.querySelectorAll("button").forEach(a=>a.classList.remove("sel-ok","sel-bad")),r.classList.add(r.dataset.v==="ok"?"sel-ok":"sel-bad"))}))})}submitInspection(){let e=this.insp;if(e.done){this.showBrief();return}let t=Fi.filter(o=>!e.answers[o.id]);if(t.length){let o=Z("#insp-result");o.classList.remove("hidden"),o.innerHTML=`<b class="bad">Inspection incompl\xE8te :</b> ${t.length} point(s) non v\xE9rifi\xE9(s).`;return}e.done=!0,e.penalties=[];let n="";for(let o of Fi){let c=Z(`.insp-row[data-id="${o.id}"]`),l=o.id===e.defect,h=e.answers[o.id];l&&h==="ok"?(c.classList.add("wrong"),e.penalties.push({code:"inspection_missed",detail:o.label})):!l&&h==="bad"?(c.classList.add("wrong"),e.penalties.push({code:"inspection_false",detail:o.label})):l&&c.classList.add("right")}let s=Fi.find(o=>o.id===e.defect);s&&e.answers[s.id]==="bad"?n=`<b class="good">\u2714 Bonne d\xE9tection :</b> \xAB ${We(s.bad)} \xBB<br>Le chariot est <b>retir\xE9 du service</b>, \xE9tiquet\xE9 \xAB HORS SERVICE \xBB et la d\xE9fectuosit\xE9 est signal\xE9e au superviseur. Un autre chariot, conforme, vous est attribu\xE9 pour l'exercice.`:s?n=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e :</b> \xAB ${We(s.bad)} \xBB<br>Ce chariot n'aurait pas d\xFB \xEAtre utilis\xE9. P\xE9nalit\xE9 de ${or.inspection_missed.pts} points. Pour l'exercice, un chariot conforme vous est attribu\xE9.`:n='<b class="good">\u2714 Aucune d\xE9fectuosit\xE9 ce jour.</b> Le chariot peut \xEAtre utilis\xE9.';let r=e.penalties.filter(o=>o.code==="inspection_false").length;r&&(n+=`<br><span class="note">${r} \xE9l\xE9ment(s) conforme(s) signal\xE9(s) \xE0 tort (\u2212${r*or.inspection_false.pts}).</span>`);let a=Z("#insp-result");a.classList.remove("hidden"),a.innerHTML=n,Z("#insp-submit").textContent="Continuer \u25B6"}showBrief(){let e=this.ex;this.mode="brief",this.showScreen("#brief"),Z("#brief-title").textContent=e.title,Z("#brief-meta").textContent=`Niveau : ${e.level} \xB7 Dur\xE9e : ${e.duration}`,Z("#brief-text").textContent=e.brief,Z("#brief-goals").innerHTML=e.goals.map(t=>`<li>${We(t)}</li>`).join("")}startExercise(){let e=this.ex;if(this.sfx.init(),this.world.clearExercise(),this.fl.reset(rr),this.data={hint:""},this.fx={state:{},sfx:this.sfx},this.pupAbs=null,this.world.dockReset(),e.setup({world:this.world,fl:this.fl,data:this.data}),e.pedestrians&&Vu(this.world),this.steps=e.steps(),this.stepIdx=0,this.stepStartT=0,this.safety.reset(),this.safety.active=!0,this.insp&&this.insp.penalties)for(let t of this.insp.penalties)this.safety.penalty(t.code,t.detail);Z("#toasts").innerHTML="",this.elapsed=0,this.failT=0,this.camIdx=0,this.camYaw=0,this.camPitch=-.12,this.curYaw=0,Z("#cam-label").textContent=mr[0].label,this.mode="play",document.body.classList.remove("demo"),this.showScreen(null),Z("#hud").classList.remove("hidden"),this.runStepStart(),this.renderControls(),this.setControlsVisible(oo.get("ctrlCard",!document.body.classList.contains("touch")))}padConnected(){return this.input.pupitre.find()?"pupitre":[...navigator.getGamepads?navigator.getGamepads():[]].some(t=>t&&t.connected)}renderControls(){let e=this.padConnected();this.ctrlPad=e;let t=(...s)=>s.map(r=>`<kbd>${r}</kbd>`).join(" "),n;e==="pupitre"?n='<div class="ctrl-start">Pour d\xE9marrer : boucler la ceinture \u2192 cl\xE9 sur MARCHE \u2192 klaxon \u2192 desserrer le frein \xE0 main \u2192 inverseur sur AVANT \u2192 acc\xE9l\xE9rateur</div>'+[["Avancer \xB7 Reculer","Inverseur + acc\xE9l\xE9rateur"],["Diriger","Volant"],["Freiner","P\xE9dale de frein"],["Approche lente","P\xE9dale de gauche"],["Lever \xB7 Descendre","Levier rouge"],["Incliner","Levier bleu"],["Klaxon","Bouton du volant"],["Regarder derri\xE8re","Bouton \xAB Arri\xE8re \xBB"],["Cam\xE9ra \xB7 Pr\xE9cis \xB7 Pause","Boutons du tableau"]].map(([s,r])=>`<div class="crow"><span>${s}</span><span class="pad">${r}</span></div>`).join(""):e?n='<div class="ctrl-start">Pour d\xE9marrer : X ceinture \u2192 Back moteur \u2192 A klaxon \u2192 RB frein \u2192 g\xE2chette D</div>'+[["Avancer \xB7 Reculer","G\xE2chette D \xB7 G"],["Diriger","Stick gauche"],["Frein","B (Rond)"],["Lever \xB7 Descendre","Stick droit \u2195"],["Incliner arr. \xB7 av.","Stick droit \u2194"],["Klaxon","A (Croix)"],["Regarder derri\xE8re","LB (L1)"],["Ceinture","X (Carr\xE9)"],["Moteur","Back (Share)"],["Frein de stationnement","RB (R1)"],["Cam\xE9ra","Y (Triangle)"],["Quai : niveleur \xB7 retenue","Croix \u2191 \xB7 \u2193"],["Pause","Start (Options)"]].map(([s,r])=>`<div class="crow"><span>${s}</span><span class="pad">${r}</span></div>`).join(""):n=`<div class="ctrl-start">Pour d\xE9marrer : ${t("B")} ceinture \u2192 ${t("E")} moteur \u2192 ${t("H")} klaxon \u2192 ${t("P")} frein \u2192 ${t("W")}</div>`+[["Avancer",t("W","\u2191"),"KeyW ArrowUp"],["Reculer",t("S","\u2193"),"KeyS ArrowDown"],["Diriger",t("A","D")+" "+t("\u2190","\u2192"),"KeyA KeyD ArrowLeft ArrowRight"],["Frein",t("Espace"),"Space"],["Lever \xB7 Descendre",t("R","F"),"KeyR KeyF PageUp PageDown"],["Incliner arr. \xB7 av.",t("T","G"),"KeyT KeyG"],["Mode pr\xE9cis",t("Maj"),"ShiftLeft ShiftRight"],["Klaxon",t("H"),"KeyH"],["Regarder derri\xE8re",t("V"),"KeyV"],["Ceinture",t("B"),"KeyB"],["Moteur",t("E"),"KeyE"],["Frein de stationnement",t("P"),"KeyP"],["Cam\xE9ra",t("C"),"KeyC"],["Quai : retenue de remorque",t("Q"),"KeyQ"],["Quai : niveleur",t("N"),"KeyN"],["Pause",t("\xC9chap"),"Escape"]].map(([s,r,a])=>`<div class="crow" data-codes="${a}"><span>${s}</span><span>${r}</span></div>`).join(""),Z("#ctrl-body").innerHTML=n,Z("#ctrl-mode").textContent=e==="pupitre"?"Pupitre":e?"Manette":"Clavier",this.ctrlRows=Cn("#ctrl-body .crow[data-codes]").map(s=>({el:s,codes:s.dataset.codes.split(" ")}))}onPadChange(){let e=this.padConnected();document.body.classList.toggle("pad",e),this.mode==="play"&&this.renderControls()}setControlsVisible(e){this.ctrlVisible=e,Z("#ctrl-card").classList.toggle("hidden",!e),Z("#ctrl-btn").classList.toggle("active",e)}toggleControls(){this.setControlsVisible(!this.ctrlVisible),oo.set("ctrlCard",this.ctrlVisible)}ctx(){return{world:this.world,fl:this.fl,data:this.data}}runStepStart(){let e=this.steps[this.stepIdx];e&&e.onStart&&e.onStart(this.ctx())}updateSteps(){if(!this.steps||this.safety.failed)return;let e=this.steps[this.stepIdx];if(e&&(this.data.hint="",e.check(this.ctx()))){if(e.onDone&&e.onDone(this.ctx()),this.stepIdx++,this.sfx.ding(),this.stepIdx>=this.steps.length){if(this.ex.free){this.data.hint="Pratique libre : \xC9chap \u2192 Terminer pour le rapport.";return}this.completed=!0,setTimeout(()=>this.mode==="play"&&this.finish(),900);return}this.runStepStart()}}pause(){this.mode==="play"&&(this.mode="pause",this.showScreen("#pause"))}resume(){this.mode="play",this.showScreen(null),this.clock.getDelta()}finish(){let e=this.ex,t=this.steps.length,n=Math.min(this.stepIdx,t),s=n>=t,r=this.safety.score,a=!!this.safety.failed,o=!a&&(s||e.free)&&r>=this.settings.pass,c={type:"exercice",version:Rn,name:this.settings.name||"(sans nom)",activityId:e.id,activity:e.title,date:new Date().toISOString(),duration:Math.round(this.elapsed),score:r,passed:o,steps:`${n}/${t}`,infractions:this.safety.items.map(u=>({label:u.label,pts:u.pts,t:Math.round(u.t),detail:u.detail}))};this.saveResult(c),this.mode="report",this.fl.engineOn=!1,this.safety.active=!1,this.showScreen("#report");let l=this.safety.items.map(u=>`<tr><td>${ao(u.t)}</td><td><b>${We(u.label)}</b>${u.detail?" \u2014 "+We(u.detail):""}<div class="rep-why">${We(u.why)}</div></td><td>\u2212${u.pts}</td></tr>`).join(""),h=a?`Faute critique : ${We(this.safety.failed.label)}`:!s&&!e.free?"Exercice non compl\xE9t\xE9":r<this.settings.pass?`Score inf\xE9rieur au seuil (${this.settings.pass})`:"";Z("#report-body").innerHTML=`
      <div class="rep-head">
        <div>
          <h2 style="margin:0">Rapport d'exercice</h2>
          <div>${We(e.title)}</div>
          <div class="note">\xC9l\xE8ve : <b>${We(c.name)}</b> \xB7 ${new Date().toLocaleString("fr-CA")} \xB7 Dur\xE9e : ${ao(this.elapsed)} \xB7 \xC9tapes : ${c.steps}</div>
        </div>
        <div style="text-align:right">
          <div class="rep-score">${r}<small style="font-size:18px">/100</small></div>
          <div class="verdict ${o?"pass":"fail"}">${o?"R\xC9USSI":"\xC0 REPRENDRE"}</div>
          ${h?`<div class="note">${h}</div>`:""}
        </div>
      </div>
      <h3>Infractions et erreurs (${this.safety.items.length})</h3>
      ${l?`<table class="rep-table"><tr><th>Temps</th><th>Description</th><th>Points</th></tr>${l}</table>`:'<p class="good">Aucune infraction. Excellent travail !</p>'}
      ${a&&this.safety.failed.code==="tip"?'<p class="note"><b>Rappel :</b> en cas de renversement, ne sautez pas. Restez attach\xE9, tenez fermement le volant et penchez-vous du c\xF4t\xE9 oppos\xE9 \xE0 la chute.</p>':""}
      <div class="sign"><div>Signature de l'\xE9l\xE8ve</div><div>Signature de l'instructeur</div></div>
      <p class="note">Outil d'apprentissage compl\xE9mentaire \u2014 ne remplace pas l'\xE9valuation pratique supervis\xE9e (RSST art. 256.3). Simulateur v${Rn}.</p>
      ${this.saveReminderHtml()}`,Z('#report [data-act="restart"]').classList.remove("hidden")}saveReminderHtml(){let e=this.settings.name,t=e?this.records.unexported(e).length:0;return e?`<div class="save-box noprint"><b>\u{1F4BE} Ce r\xE9sultat est enregistr\xE9 seulement dans ce navigateur, sur ce poste.</b>
      ${t} r\xE9sultat(s) pas encore export\xE9(s). Exporte ton dossier de suivi avant de partir : \xE0 la prochaine s\xE9ance, tu l'importeras pour continuer et ajouter de nouveaux essais.
      <div class="save-actions"><button class="primary" data-act="export-dossier">\u{1F4BE} Exporter mon dossier de suivi</button></div></div>`:`<div class="save-box noprint"><b>\u26A0 Aucun nom d'\xE9l\xE8ve.</b> Ce r\xE9sultat est enregistr\xE9 sous \xAB (sans nom) \xBB. Inscris ton nom dans le menu principal avant ta prochaine activit\xE9 pour pouvoir exporter ton dossier de suivi.</div>`}saveResult(e){this.records.add(e),this.renderTracking(),this.buildExerciseCards()}activities(){return[...lr.map(e=>({id:e.id,title:e.title,kind:"Exercice"})),{id:"identification",title:"Identification des pi\xE8ces",kind:"Activit\xE9"},{id:"quiz",title:"Quiz th\xE9orique",kind:"Quiz"},...hr.map(e=>({id:"demo-"+e.id,title:"D\xE9mo : "+e.title,kind:"D\xE9monstration"}))]}needName(){return tn(this.settings.name)?!1:(alert("Inscris d'abord ton nom (pr\xE9nom et nom) dans le champ \xAB Nom de l'\xE9l\xE8ve \xBB en haut du menu."),this.mode="menu",this.showScreen("#menu"),Z("#student").focus(),!0)}exportDossier(){if(this.needName())return;let e=tn(this.settings.name),t=this.records.buildFile(e);if(!t.attempts.length){alert("Aucun r\xE9sultat \xE0 exporter pour \xAB "+e+" \xBB.");return}dr(`dossier-chariot-${ed(e)}-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(t,null,1),"application/json"),this.records.markExported(e),this.renderTracking(),this.toastMenu(`Dossier export\xE9 (${t.attempts.length} r\xE9sultat(s)). Garde ce fichier : tu l'importeras \xE0 la prochaine s\xE9ance.`)}async importDossier(e){let t=[];for(let n of await fr(e)){if(n.error){t.push(`\u2716 ${n.name} : ${n.error}`);continue}try{let s=tn(this.settings.name);if(s&&n.data.student&&tn(n.data.student).toLowerCase()!==s.toLowerCase()&&!confirm(`Ce dossier appartient \xE0 \xAB ${n.data.student} \xBB. Continuer en tant que \xAB ${n.data.student} \xBB ?`))continue;let r=this.records.importStudent(n.data);this.settings.name=r.student,Z("#student").value=r.student,this.saveSettings(),t.push(`\u2714 ${n.name} : ${r.added} nouveau(x) r\xE9sultat(s) ajout\xE9(s) sur ${r.total}${r.status==="modified"?" \u2014 \u26A0 le fichier semble avoir \xE9t\xE9 modifi\xE9 \xE0 la main":""}`)}catch(s){t.push(`\u2716 ${n.name} : ${s.message}`)}}this.renderTracking(),this.buildExerciseCards(),alert(t.join(`
`)||"Aucun fichier import\xE9.")}async importClass(e){let t=[];for(let n of await fr(e)){if(n.error){t.push(`\u2716 ${n.name} : ${n.error}`);continue}try{let s=this.records.importClass(n.data);t.push(`\u2714 ${s.student} (${s.attempts.length} r\xE9sultat(s))${s.status==="modified"?" \u26A0 modifi\xE9":""}`)}catch(s){t.push(`\u2716 ${n.name} : ${s.message}`)}}this.renderTracking(),alert(t.join(`
`)||"Aucun fichier import\xE9.")}toastMenu(e){let t=Z("#menu-toast");t.textContent=e,t.classList.remove("hidden"),clearTimeout(this.menuToastT),this.menuToastT=setTimeout(()=>t.classList.add("hidden"),6e3)}statusLabel(e){return e.passed?'<span class="good">\u2714 R\xE9ussi</span>':e.tries?'<span class="warn">En cours</span>':'<span class="note">Pas commenc\xE9</span>'}summaryTable(e){return`<table class="hist-table"><tr><th>Activit\xE9</th><th>Essais</th><th>Meilleur score</th><th>Dernier score</th><th>Statut</th></tr>${this.records.summary(e,this.activities()).map(n=>{var s,r;return`<tr><td>${We(n.title)}</td><td>${n.tries}</td>
      <td>${(s=n.best)!=null?s:"\u2014"}</td><td>${(r=n.last)!=null?r:"\u2014"}</td><td>${n.kind==="D\xE9monstration"?n.tries?'<span class="good">\u2714 Vue</span>':'<span class="note">Pas vue</span>':this.statusLabel(n)}</td></tr>`}).join("")}</table>`}attemptsTable(e,t=!1){return e.length?`<table class="hist-table"><tr><th>Date</th>${t?"<th>\xC9l\xE8ve</th>":""}<th>Activit\xE9</th><th>Score</th><th>R\xE9sultat</th><th>Dur\xE9e</th><th>Erreurs</th></tr>
      ${e.map(n=>{var s;return`<tr><td>${new Date(n.date).toLocaleString("fr-CA")}</td>${t?`<td>${We(n.name)}</td>`:""}<td>${We(n.activity)}</td><td>${(s=n.score)!=null?s:"\u2014"}</td>
      <td class="${n.passed?"good":"bad"}">${n.type==="demo"?"Vue":n.passed?"R\xE9ussi":"\xC0 reprendre"}</td><td>${n.duration?ao(n.duration):"\u2014"}</td>
      <td>${(n.infractions||[]).length?`<details><summary>${n.infractions.length}</summary>${n.infractions.map(r=>`${We(r.label)} (\u2212${r.pts})`).join("<br>")}</details>`:"0"}</td></tr>`}).join("")}</table>`:'<p class="note">Aucun r\xE9sultat.</p>'}renderTracking(){let e=tn(this.settings.name),t=Z("#name-status");t&&(t.innerHTML=e?`\u2714 Nom inscrit : <b>${We(e)}</b>. Pense \xE0 exporter ton dossier \xE0 la fin de la s\xE9ance (onglet \xAB Mes r\xE9sultats et suivi \xBB).`:"\u26A0 Aucun nom inscrit pour l'instant.",t.className="name-status "+(e?"good":"bad"),Z("#name-box").classList.toggle("done",!!e));let n=e?this.records.forStudent(e):[],s=e?this.records.unexported(e).length:0,r=Z("#save-badge");r.classList.toggle("hidden",!s),r.innerHTML=`\u{1F4BE} ${s} r\xE9sultat(s) non export\xE9(s) \u2014 <u>Exporter mon dossier</u>`,Z("#trk-status").innerHTML=e?`\xC9l\xE8ve : <b>${We(e)}</b> \xB7 ${n.length} r\xE9sultat(s) sur ce poste \xB7 ${s?`<b class="bad">${s} non export\xE9(s)</b>`:'<span class="good">tout est export\xE9 \u2714</span>'}`:'<b class="bad">Inscris ton nom en haut du menu pour activer ton dossier de suivi.</b>',Z("#trk-summary").innerHTML=e?this.summaryTable(n):"",Z("#trk-attempts").innerHTML=e?this.attemptsTable(n):"";let a=this.records.list.filter(l=>!e||tn(l.name).toLowerCase()!==e.toLowerCase());Z("#trk-others").innerHTML=a.length?`<details><summary>Autres r\xE9sultats enregistr\xE9s sur ce poste (${a.length})</summary>${this.attemptsTable(a,!0)}</details>`:"";let o=this.records.cls,c=lr.filter(l=>!l.free).map(l=>l.id);Z("#cls-table").innerHTML=o.length?`<table class="hist-table"><tr><th>\xC9l\xE8ve</th><th>Exercices r\xE9ussis</th><th>Quiz (meilleur)</th><th>D\xE9mos vues</th><th>Essais</th><th>Derni\xE8re activit\xE9</th><th>Fichier</th><th></th></tr>
      ${o.map((l,h)=>{var g;let u=this.records.summary(l.attempts,this.activities()),d=u.filter(p=>c.includes(p.id)&&p.passed).length,f=u.find(p=>p.id==="quiz"),m=u.filter(p=>p.kind==="D\xE9monstration"&&p.tries).length,x=l.attempts.reduce((p,S)=>S.date>p?S.date:p,"");return`<tr><td><b>${We(l.student)}</b></td><td>${d} / ${c.length}</td><td>${(g=f.best)!=null?g:"\u2014"}</td><td>${m} / ${hr.length}</td><td>${l.attempts.length}</td>
          <td>${x?new Date(x).toLocaleDateString("fr-CA"):"\u2014"}</td><td>${l.status==="ok"?'<span class="good">\u2714 intact</span>':'<span class="bad" title="Le contenu ne correspond plus \xE0 son empreinte : il a peut-\xEAtre \xE9t\xE9 modifi\xE9 \xE0 la main.">\u26A0 modifi\xE9</span>'}</td>
          <td><button class="mini" data-act="cls-report" data-i="${h}">Rapport</button></td></tr>`}).join("")}</table>`:'<p class="note">Aucun dossier import\xE9.</p>'}progressReportHtml(e,t,n){return`<div class="rep-head"><div><h2 style="margin:0">Rapport de progression</h2><div>Simulateur de chariot \xE9l\xE9vateur</div>
        <div class="note">\xC9l\xE8ve : <b>${We(e)}</b> \xB7 Imprim\xE9 le ${new Date().toLocaleString("fr-CA")} \xB7 ${t.length} r\xE9sultat(s) \xB7 v${Rn}
        ${n==="modified"?' \xB7 <b class="bad">\u26A0 dossier possiblement modifi\xE9 \xE0 la main</b>':""}</div></div></div>
      <h3>Synth\xE8se par activit\xE9</h3>${this.summaryTable(t)}
      <h3>D\xE9tail des essais</h3>${this.attemptsTable(t.slice().sort((s,r)=>s.date<r.date?1:-1))}
      <div class="sign"><div>Signature de l'\xE9l\xE8ve</div><div>Signature de l'instructeur</div></div>
      <p class="note">Outil d'apprentissage compl\xE9mentaire \u2014 ne remplace pas l'\xE9valuation pratique supervis\xE9e (RSST art. 256.3).</p>`}showPrintable(e){this.mode="report",this.showScreen("#report"),Z("#report-body").innerHTML=e,Z('#report [data-act="restart"]').classList.add("hidden"),Cn("#report-body details").forEach(t=>{t.open=!0})}classCsv(e){let t=this.records.cls;if(!t.length){alert("Importez d'abord les dossiers des \xE9l\xE8ves.");return}let n;if(e){n=[pr(["\xC9l\xE8ve","Date","Activit\xE9","Score","R\xE9sultat","Dur\xE9e (s)","\xC9tapes","Erreurs","Version","Fichier"])];for(let s of t)for(let r of s.attempts)n.push(pr([s.student,r.date,r.activity,r.score,r.type==="demo"?"Vue":r.passed?"R\xE9ussi":"\xC0 reprendre",r.duration,r.steps,(r.infractions||[]).map(a=>`${a.label} (-${a.pts})`).join(" | "),r.version,s.status==="ok"?"intact":"modifi\xE9"]))}else{let s=this.activities();n=[pr(["\xC9l\xE8ve",...s.map(r=>r.title+" (meilleur)"),...s.map(r=>r.title+" (essais)"),"Fichier"])];for(let r of t){let a=this.records.summary(r.attempts,s);n.push(pr([r.student,...a.map(o=>{var c;return o.kind==="D\xE9monstration"?o.tries?"vue":"":(c=o.best)!=null?c:""}),...a.map(o=>o.tries),r.status==="ok"?"intact":"modifi\xE9"]))}}dr(`classe-chariot-${e?"detail":"synthese"}-${new Date().toISOString().slice(0,10)}.csv`,"\uFEFF"+n.join(`
`),"text/csv;charset=utf-8")}startDemo(e){this.sfx.init(),this.demo=e,this.demoPhaseIdx=0,this.mode="demo",document.body.classList.add("demo"),this.showScreen(null),Z("#hud").classList.remove("hidden"),Z("#demo-cap").classList.remove("hidden"),this.safety.active=!1,this.demoRuns=[],e.phases.forEach((t,n)=>{this.demoRuns.push({i:n,replay:!1}),t.kind==="bad"&&this.demoRuns.push({i:n,replay:!0})}),this.runIdx=0,this.startRun(0)}startRun(e){this.runIdx=e;let t=this.demoRuns[e];this.startDemoPhase(t.i,t.replay)}nextRun(){this.runIdx+1<this.demoRuns.length?this.startRun(this.runIdx+1):this.endDemo()}startDemoPhase(e,t=!1){let n=this.demoPhase=this.demo.phases[e];this.demoPhaseIdx=e,this.demoReplay=t,this.demoScale=t?.4:1,this.demoWaitText=null;let s=this.demoCtx={world:this.world,fl:this.fl,scene:this.scene,sfx:this.sfx,state:{},time:0,jump:a=>{this.segIdx=typeof a=="string"?n.segments.findIndex(o=>o.id===a):a,this.segT=0,this.enterSeg()},horn:a=>{this.hornUntil=this.demoT+a}};this.demoT=0,this.hornUntil=0,n.setup(s),this.demoHeading=this.fl.h,this.demoCam=t&&n.replayCam?n.replayCam:n.cam,this.curYaw=0,this.camSnap=!0,this.orbitBase=void 0,this.segIdx=0,this.segT=0;let r=Z("#demo-badge");r.textContent=t?"\u{1F501} Reprise au ralenti":n.label,r.className="badge "+n.kind,this.enterSeg(),this.updateCamera(.016,!1)}enterSeg(){let e=this.demoPhase;for(;this.demoReplay&&e.segments[this.segIdx]&&e.segments[this.segIdx].intro;)this.segIdx++;let t=e.segments[this.segIdx];t&&(this.demoCtx.time=0,this.demoReplay&&e.replayCam?t.id==="impact"&&t.cam&&(this.demoCam=t.cam,this.camSnap=!0):t.cam&&t.cam!==this.demoCam&&(this.demoCam=t.cam,this.camSnap=!0),Z("#demo-text").textContent=(this.demoReplay?"\u{1F501} ":"")+(t.cap||""),t.at&&t.at(this.demoCtx))}updateDemo(e){let t=this.demoPhase;if(!t)return;let n=t.segments[this.segIdx],s=this.demoScale;n&&n.slow&&(s=Math.min(s,n.slow)),n&&n.slowIf&&n.slowIf(this.demoCtx)&&(s=Math.min(s,n.slowScale||.3)),n||(s=1);let r=e*s,a=Z("#demo-slow");if(a.classList.toggle("hidden",s>.99),s<.99&&(a.textContent=`\u23F1 Ralenti \xD7${String(s).replace(".",",")}`),this.demoT+=r,n){let o=n.in||{},c=this.fl,l=o.throttle||0;o.speed!==void 0&&(l=mt((o.speed-c.v)*1.5,-1,1));let h={throttle:l,steer:o.steer||0,brake:o.brake||0,lift:o.lift||0,tilt:o.tilt||0,analogSteer:!1,analogLift:!0};c.horn=this.demoT<this.hornUntil,c.horn&&(c.lastHorn=c.time);let u=Math.max(1,Math.ceil(r/(1/120)));for(let d=0;d<u;d++)c.update(r/u,h,this.world);this.demoCtx.time+=r,n.every&&n.every(this.demoCtx,r),this.segT+=r,this.segT>=n.d&&this.demoPhase===t&&t.segments[this.segIdx]===n&&(this.segIdx++,this.segT=0,this.segIdx<t.segments.length&&this.enterSeg())}else{if(this.segT+=r,!this.demoWaitText){let o=this.demoRuns[this.runIdx+1];this.demoWaitText=o?o.replay?"Revoyons la sc\xE8ne AU RALENTI, sous un autre angle, pour bien observer l'erreur\u2026":"Voyons maintenant la BONNE PRATIQUE\u2026":"Fin de la d\xE9monstration.",Z("#demo-text").textContent=this.demoWaitText}this.segT>2.2&&this.nextRun()}this.world.update(r,this.fl),Wu(this.demoCtx,r)}endDemo(){this.mode="demo-end",this.fl.engineOn=!1,this.fl.horn=!1,Z("#demo-cap").classList.add("hidden"),Z("#hud").classList.add("hidden");let e=this.demo;this.saveResult({type:"demo",version:Rn,activityId:"demo-"+e.id,name:this.settings.name||"(sans nom)",activity:"D\xE9mo : "+e.title,date:new Date().toISOString(),duration:0,score:null,passed:!0,steps:"vue",infractions:[]}),Z("#demo-end-body").innerHTML=`<h2>${e.icon} ${We(e.title)}</h2><h4>\xC0 retenir</h4><ul>${e.lesson.map(t=>`<li>${We(t)}</li>`).join("")}</ul>
      <p class="note">Discutez de ce sc\xE9nario en groupe : quels gestes auraient \xE9vit\xE9 l'accident ? Quelles mesures l'employeur peut-il prendre (am\xE9nagement, signalisation, politique) ?</p>`,this.showScreen("#demo-end")}quitDemo(){this.mode="menu",document.body.classList.remove("demo"),Z("#demo-cap").classList.add("hidden"),Z("#hud").classList.add("hidden"),this.resetIdle(),this.showScreen("#menu"),this.selectTab("demo")}resetIdle(){this.world.clearExercise(),this.world.dockReset(),this.fl.reset(rr),this.fl.driver.visible=!0}startQuiz(){this.mode="quiz";let e=[...td].sort(()=>Math.random()-.5).slice(0,10).map(t=>{let n=t.a.map((s,r)=>r).sort(()=>Math.random()-.5);return{...t,order:n}});this.quiz={qs:e,i:0,good:0,answers:[]},this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=Z("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=this.settings.pass;this.saveResult({type:"quiz",version:Rn,activityId:"quiz",name:this.settings.name||"(sans nom)",activity:"Quiz th\xE9orique",date:new Date().toISOString(),duration:0,score:s,passed:r,steps:`${e.good}/${e.qs.length}`,infractions:[]}),t.innerHTML=`<h2>R\xE9sultat du quiz</h2><div class="rep-score">${s}<small style="font-size:18px">%</small></div>
        <div class="verdict ${r?"pass":"fail"}">${r?"R\xC9USSI":"\xC0 REPRENDRE"}</div>
        <p>${e.good} bonne(s) r\xE9ponse(s) sur ${e.qs.length}.</p>
        ${this.saveReminderHtml()}
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Menu</button></div>`,Z("#qz-again").onclick=()=>this.startQuiz(),Z("#qz-close").onclick=()=>{this.mode="menu",this.showScreen("#menu")};return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} / ${e.qs.length}</div><div class="quiz-q">${We(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${We(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,Z("#qz-quit").onclick=()=>{this.mode="menu",this.showScreen("#menu")},t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let a=+s.dataset.k===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),Z("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">Mauvaise r\xE9ponse.</b> '}${We(n.e)}</div>`,Z("#qz-next").classList.remove("hidden")})),Z("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}updateHud(){let e=this.fl,t=performance.now();Z("#g-stab").style.width=`${Math.min(100,e.stability*100)}%`,Z("#g-stab").style.background=e.stability>.85?"var(--bad)":e.stability>.6?"var(--accent)":"var(--good)",Z("#g-stab-txt").textContent=`\xB7 lat. ${e.latAcc.toFixed(1)}/${e.aLatLimit.toFixed(1)} m/s\xB2 \xB7 avant ${Math.round((e.fwdRatio||0)*100)} %`;let n=Z("#warn"),s=this.mode==="play"?this.safety.warn:null;if(n.classList.toggle("hidden",!s),s&&(n.textContent="\u26A0 "+s),t-this.lastHud<90){this.drawMinimap();return}this.lastHud=t,Z("#g-speed").textContent=e.speedKmh.toFixed(1);let r=Z("#g-dir"),a=this.pupAbs&&this.gear?this.gear:e.v>.05?"AV":e.v<-.05?"AR":"N";r.textContent=a,r.className="dir "+(a==="AV"?"f":a==="AR"?"r":""),Z("#g-fork").textContent=`${e.forkY.toFixed(2)} m`,Z("#g-tilt").textContent=`${(e.tilt*180/Math.PI).toFixed(1)}\xB0 ${e.tilt>.005?"\u21B6":e.tilt<-.005?"\u21B7":"\u2014"}`;let o=ws(e.forkY);if(Z("#g-load").innerHTML=e.carried?`<span class="${e.carried.mass>o?"bad":""}">${e.carried.mass} kg</span>`:"\u2014",Z("#g-forkbar").style.height=`${Math.max(2,e.forkY/4.5*100)}%`,Z("#st-belt").classList.toggle("on",e.belt),Z("#st-engine").classList.toggle("on",e.engineOn),Z("#st-park").classList.toggle("on",!e.parkBrake),Z("#st-park").textContent=e.parkBrake?"\u{1F17F}\uFE0F Frein serr\xE9":"\u{1F17F}\uFE0F Frein libre",this.mode==="play"){Z("#score").textContent=this.safety.score,Z("#timer").textContent=ao(this.elapsed);let c=this.steps[this.stepIdx];Z("#ex-title").textContent=this.ex.title,Z("#step-count").textContent=this.ex.free?"":`\xC9tape ${Math.min(this.stepIdx+1,this.steps.length)} / ${this.steps.length}`,Z("#step-text").textContent=c?c.text:this.ex.free?"Pratique libre":"Exercice termin\xE9 !",Z("#step-hint").textContent=this.data.hint||"",Z("#step-bar").style.width=`${this.stepIdx/this.steps.length*100}%`}if(this.drawMinimap(),this.ctrlVisible&&this.mode==="play"){this.padConnected()!==this.ctrlPad&&this.renderControls();for(let c of this.ctrlRows||[])c.el.classList.toggle("on",c.codes.some(l=>this.input.keys.has(l)))}}drawMinimap(){let e=Z("#minimap");if(!e||e.offsetParent===null)return;let t=e.getContext("2d"),n=e.width,s=e.height,r=n/240,a=n/62,o=s/36,c=d=>(d+31)*a,l=d=>(15-d)*o;t.clearRect(0,0,n,s),t.fillStyle="#2a333d",t.fillRect(c(-30),l(14),60*a,34*o);let h=(d,f)=>{t.fillStyle=f,t.fillRect(c(d.minX),l(d.maxZ),(d.maxX-d.minX)*a,(d.maxZ-d.minZ)*o)};h(yn.walkway,"#2e9e4f"),yn.horn.forEach(d=>h(d,"rgba(242,194,0,.5)")),h(yn.parking,"rgba(242,194,0,.25)");for(let d of Object.values(Qe.rows))h({minX:Qe.x0,maxX:Qe.x0+Qe.bays*Qe.bayW,minZ:Math.min(d.zFront,d.zBack),maxZ:Math.max(d.zFront,d.zBack)},"#1f4fa8");if(h({minX:18,maxX:20.5,minZ:-16,maxZ:-4.6},"#777"),this.world.dock&&this.world.dock.trailer){let d=this.world.trailerRearZ();h({minX:st.x0,maxX:st.x1,minZ:d-12,maxZ:d},"#cfd4da")}if(h({minX:ln.x0,maxX:ln.x1,minZ:ln.z0,maxZ:ln.z1},"#8a8f96"),h({minX:cn.x0,maxX:cn.x1,minZ:cn.z0,maxZ:cn.z1},"#a7acb3"),this.data&&this.data.zone&&this.data.zone.minX!==void 0&&h(this.data.zone,"rgba(46,204,113,.6)"),this.data&&this.data.bay&&h(this.data.bay,"rgba(46,204,113,.8)"),this.data&&this.data.cps){let d=this.steps&&this.steps[this.stepIdx];for(let f of this.data.cps)t.fillStyle=f.ring.material.color.getStyle(),t.beginPath(),t.arc(c(f.x),l(f.z),(f.ring.material.color.getHex()===15844367?4.5:2.5)*r,0,Math.PI*2),t.fill()}for(let d of this.world.pallets)if(t.fillStyle="#c49a63",d.w){let f=Math.abs(c(1)-c(0));t.save(),t.translate(c(d.x),l(d.z)),t.rotate(d.h),t.fillRect(-d.w/2*f,-2*r,d.w*f,4*r),t.restore()}else t.fillRect(c(d.x)-2*r,l(d.z)-2*r,4*r,4*r);for(let d of this.world.pedestrians)t.fillStyle="#ff7a00",t.beginPath(),t.arc(c(d.x),l(d.z),2.8*r,0,Math.PI*2),t.fill();let u=this.fl;t.save(),t.translate(c(u.x),l(u.z)),t.rotate(u.h),t.fillStyle="#f5b800",t.scale(r,r),t.strokeStyle="#111",t.lineWidth=1,t.beginPath(),t.moveTo(0,-7),t.lineTo(4.5,5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.stroke(),t.restore()}showScreen(e){Cn(".screen").forEach(t=>t.classList.add("hidden")),e&&Z(e).classList.remove("hidden"),e&&e!=="#pause"&&Z("#hud").classList.add("hidden"),this.input.enabled=!e}selectTab(e){Cn(".tabs button").forEach(t=>t.classList.toggle("active",t.dataset.tab===e)),Cn(".tab").forEach(t=>t.classList.toggle("active",t.id==="tab-"+e))}bindUI(){Cn(".tabs button").forEach(t=>t.addEventListener("click",()=>this.selectTab(t.dataset.tab))),document.body.addEventListener("click",t=>{let n=t.target.closest("[data-act]");if(!n)return;this.sfx.init();let s=n.dataset.act;switch(s){case"camera":case"mute":case"pause":case"controls":this.action(s);break;case"resume":this.resume();break;case"restart":this.startExercise();break;case"finish":this.finish();break;case"menu":this.mode="menu",this.resetIdle(),this.showScreen("#menu");break;case"print":window.print();break;case"demo-skip":this.nextRun();break;case"demo-quit":this.quitDemo();break;case"xp-start":this.explorer.start(n.dataset.part);break;case"xq-start":this.explorer.startQuiz(10);break;case"export-dossier":this.exportDossier();break;case"import-dossier":Z("#file-student").click();break;case"progress-report":this.needName()||this.showPrintable(this.progressReportHtml(tn(this.settings.name),this.records.forStudent(this.settings.name)));break;case"import-class":Z("#file-class").click();break;case"cls-report":{let r=this.records.cls[+n.dataset.i];this.showPrintable(this.progressReportHtml(r.student,r.attempts,r.status));break}case"cls-csv":this.classCsv(!1);break;case"cls-csv-detail":this.classCsv(!0);break;case"cls-print":this.showPrintable(this.records.cls.map(r=>this.progressReportHtml(r.student,r.attempts,r.status)).join('<div class="page-break"></div>')||"<p>Aucun dossier import\xE9.</p>");break;case"cls-clear":confirm("Retirer tous les dossiers import\xE9s de l'espace enseignant (les fichiers des \xE9l\xE8ves ne sont pas touch\xE9s) ?")&&(this.records.clearClass(),this.renderTracking());break;case"goto-hist":this.selectTab("hist");break;case"focus-name":{let r=Z("#student");r.scrollIntoView({block:"center"}),r.focus(),r.classList.add("flash"),setTimeout(()=>r.classList.remove("flash"),1500);break}case"xp-back":this.explorer.exit();break;case"xp-prev":this.explorer.select(this.explorer.idx-1);break;case"xp-next":this.explorer.select(this.explorer.idx+1);break;case"xp-anim":this.explorer.toggleAnim();break;case"demo-replay":this.startDemo(this.demo);break;case"demo-menu":this.quitDemo();break}}),Z("#insp-submit").addEventListener("click",()=>this.submitInspection()),Z("#insp-cancel").addEventListener("click",()=>{this.mode="menu",this.showScreen("#menu")}),Z("#brief-go").addEventListener("click",()=>this.startExercise()),Z("#brief-back").addEventListener("click",()=>{this.mode="menu",this.showScreen("#menu")}),Z("#quiz-start").addEventListener("click",()=>this.startQuiz());let e=Z("#student");e.value=this.settings.name,e.addEventListener("input",()=>{this.settings.name=e.value.trim(),this.saveSettings(),this.renderTracking(),this.buildExerciseCards()}),Z("#opt-inspection").addEventListener("change",t=>{this.settings.inspection=t.target.checked,this.saveSettings()}),Z("#opt-sound").addEventListener("change",t=>{this.settings.sound=t.target.checked,this.sfx.setMuted(!t.target.checked),this.saveSettings(),this.syncSettingsUI()}),Z("#opt-touch").addEventListener("change",t=>{this.settings.touch=t.target.checked,this.saveSettings(),this.applyTouch()}),Z("#opt-quality").addEventListener("change",t=>{this.settings.quality=t.target.value,this.saveSettings(),this.applyQuality()}),Z("#opt-pass").addEventListener("change",t=>{this.settings.pass=mt(+t.target.value||75,0,100),this.saveSettings()}),Z("#hist-csv").addEventListener("click",()=>this.exportCsv()),Z("#hist-clear").addEventListener("click",()=>{let t=this.records.list.filter(n=>!this.records.exported.has(n.id)).length;confirm(`Effacer TOUS les r\xE9sultats enregistr\xE9s sur ce poste ?${t?`

\u26A0 ${t} r\xE9sultat(s) n'ont jamais \xE9t\xE9 export\xE9s et seront perdus.`:""}`)&&(this.records.clearLocal(),this.renderTracking(),this.buildExerciseCards())}),Z("#file-student").addEventListener("change",t=>{this.importDossier(t.target.files),t.target.value=""}),Z("#file-class").addEventListener("change",t=>{this.importClass(t.target.files),t.target.value=""}),Z("#save-badge").addEventListener("click",()=>this.exportDossier()),this.syncSettingsUI()}syncSettingsUI(){Z("#opt-inspection").checked=this.settings.inspection,Z("#opt-sound").checked=this.settings.sound,Z("#opt-touch").checked=this.settings.touch,Z("#opt-quality").value=this.settings.quality,Z("#opt-pass").value=this.settings.pass,Z("#mute-btn").textContent=this.settings.sound?"\u{1F50A}":"\u{1F507}"}saveSettings(){oo.set("settings",this.settings)}applyTouch(){let e=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",this.settings.touch||e)}applyQuality(){let e=this.settings.quality==="low";this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,e?1:2)),this.renderer.shadowMap.enabled=!e,this.scene.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})}buildDiscover(){let e=`<div class="disc-intro"><h2>Qu'est-ce qu'un chariot \xE9l\xE9vateur ?</h2>${$u.map(t=>`<p>${We(t)}</p>`).join("")}
      <div class="disc-actions">
        <button class="primary big" data-act="xp-start" data-part="chassis">\u{1F50D} Explorer le chariot en 3D, pi\xE8ce par pi\xE8ce</button>
        <button class="big" data-act="xq-start">\u{1F3AF} Activit\xE9 not\xE9e : identifier 10 pi\xE8ces</button>
      </div>
      <p class="note">Dans l'exploration : cliquez sur une pi\xE8ce ou choisissez-la dans la liste \xB7 glisser = tourner autour \xB7 molette = zoom \xB7 \u2190 \u2192 = pi\xE8ce pr\xE9c\xE9dente / suivante.</p></div>
      <h2>Nomenclature des pi\xE8ces</h2>`;for(let t of to){e+=`<h3 class="disc-cat">${We(t)}</h3><div class="disc-grid">`;for(let n of Pt.filter(s=>s.cat===t))e+=`<div class="disc-item"><div class="disc-head"><b>${We(n.name)}</b><button class="mini" data-act="xp-start" data-part="${n.id}">Voir en 3D</button></div><p>${We(n.desc)}</p>${n.sim?`<p class="disc-sim">\u{1F3AE} ${We(n.sim)}</p>`:""}</div>`;e+="</div>"}Z("#discover").innerHTML=e}buildMenu(){this.buildDiscover(),Cn(".app-version").forEach(e=>{e.textContent=`v${Rn}`}),this.buildExerciseCards(),Z("#demo-list").innerHTML=hr.map((e,t)=>`<div class="card"><h3>${e.icon} ${We(e.title)}</h3><div class="meta">${We(e.summary)}</div>
      <ul>${e.lesson.slice(0,2).map(n=>`<li>${We(n)}</li>`).join("")}</ul><button class="primary" data-demo="${t}">\u25B6 Voir la d\xE9monstration</button></div>`).join(""),Cn("[data-demo]").forEach(e=>e.addEventListener("click",()=>this.startDemo(hr[+e.dataset.demo]))),Z("#theory").innerHTML=nd.map(e=>`<h3>${We(e.t)}</h3><ul>${e.p.map(t=>`<li>${We(t)}</li>`).join("")}</ul>`).join("")+`<h3>Bar\xE8me du simulateur</h3><table class="rules-table">${Object.values(or).map(e=>`<tr><td><b>${We(e.label)}</b><div class="rep-why">${We(e.why)}</div></td><td>${e.critical?'<b class="bad">\xC9chec</b>':"\u2212"+e.pts}</td></tr>`).join("")}</table>`,this.renderTracking(),this.buildStabilityCalc()}buildStabilityCalc(){let e=document.createElement("div");e.className="calc",e.innerHTML=`<h3>Calculateur de stabilit\xE9</h3>
      <p class="note">M\xEAmes \xE9quations que le simulateur. Chariot de 3 900 kg (dont tablier 300 kg), centre de gravit\xE9 \xE0 vide \xE0 0,70 m de haut et 0,85 m derri\xE8re l'essieu avant ; charge au centre de charge de 600 mm (0,6 m devant le talon des fourches).</p>
      <div class="calc-in">
        <label>Masse de la charge (kg)<input type="number" id="c-m" value="800" min="0" max="3500" step="50"></label>
        <label>Hauteur des fourches (m)<input type="number" id="c-h" value="0.15" min="0" max="4.5" step="0.05"></label>
        <label>Vitesse (km/h)<input type="number" id="c-v" value="8" min="0" max="15" step="0.5"></label>
        <label>Rayon du virage (m)<input type="number" id="c-r" value="3" min="0.5" max="30" step="0.5"></label>
        <label>Freinage (m/s\xB2)<input type="number" id="c-a" value="2" min="0" max="6" step="0.5"></label>
      </div>
      <div id="c-out"></div>`,Z("#theory").appendChild(e);let t=()=>{let n=+Z("#c-m").value||0,s=+Z("#c-h").value||0,r=+Z("#c-v").value||0,a=Math.max(.5,+Z("#c-r").value||1),o=+Z("#c-a").value||0,c=n>0?{m:n,h:s-.07+.15+.45,z:.5+.6}:null,l=Xa(s,c),h=r/3.6,u=h*h/a,d=u/l.aLatLimit,f=Math.sqrt(l.aLatLimit*a)*3.6,m=ar(l,0),x=ar(l,o),g=S=>`${Math.round(S*100)} %`,p=S=>S>=1?'<b class="bad">BASCULEMENT</b>':S>.8?'<b class="warn">Limite</b>':'<b class="good">Stable</b>';Z("#c-out").innerHTML=`<table class="rules-table">
        <tr><td>Masse totale (chariot + charge)</td><td>${Math.round(l.m)} kg</td></tr>
        <tr><td>Hauteur du centre de gravit\xE9 combin\xE9</td><td>${l.hc.toFixed(2)} m</td></tr>
        <tr><td>Distance du centre de gravit\xE9 au c\xF4t\xE9 du triangle de stabilit\xE9</td><td>${(l.dLat*100).toFixed(0)} cm</td></tr>
        <tr><td><b>Lat\xE9ral</b> \u2014 acc\xE9l\xE9ration limite a = g \xD7 d \xF7 h</td><td>${l.aLatLimit.toFixed(2)} m/s\xB2</td></tr>
        <tr><td>Acc\xE9l\xE9ration centrifuge dans ce virage a = v\xB2 \xF7 R</td><td>${u.toFixed(2)} m/s\xB2 (${g(d)}) ${p(d)}</td></tr>
        <tr><td>Vitesse maximale dans ce virage avant renversement</td><td><b>${f.toFixed(1)} km/h</b></td></tr>
        <tr><td><b>Vers l'avant</b> \u2014 moment de la charge \xF7 moment du contrepoids, \xE0 l'arr\xEAt</td><td>${g(m)} ${p(m)}</td></tr>
        <tr><td>M\xEAme rapport pendant un freinage de ${o} m/s\xB2</td><td>${g(x)} ${p(x)}</td></tr>
      </table>
      <p class="note">Essayez : levez la charge \xE0 3 m (la vitesse maximale en virage chute), ou mettez 2 900 kg (le chariot bascule vers l'avant m\xEAme \xE0 l'arr\xEAt). Valeurs p\xE9dagogiques : la vraie stabilit\xE9 d\xE9pend du mod\xE8le de chariot, des pneus et du sol.</p>`};e.querySelectorAll("input").forEach(n=>n.addEventListener("input",t)),t()}buildExerciseCards(){let e=this.settings.name?this.records.forStudent(this.settings.name):[];Z("#ex-list").innerHTML=lr.map((t,n)=>{let s=e.filter(a=>a.activityId===t.id||a.activity===t.title),r=s.reduce((a,o)=>{var c;return Math.max(a,(c=o.score)!=null?c:-1)},-1);return`<div class="card"><h3>${We(t.title)}</h3><div class="meta"><span class="tag">${We(t.level)}</span><span class="tag">${We(t.duration)}</span>${t.pedestrians?'<span class="tag">pi\xE9tons</span>':""}</div>
        <ul>${t.goals.map(a=>`<li>${We(a)}</li>`).join("")}</ul>${r>=0?`<div class="best">${s.some(a=>a.passed)?"\u2714 R\xE9ussi \xB7 ":""}Meilleur score : ${r}/100 \xB7 ${s.length} essai(s)</div>`:""}
        <button class="primary" data-ex="${n}">Commencer</button></div>`}).join(""),Cn("[data-ex]").forEach(t=>t.addEventListener("click",()=>{this.sfx.init(),this.prepareExercise(lr[+t.dataset.ex])}))}exportCsv(){var a;let e=this.records.list,t=o=>`"${String(o).replace(/"/g,'""')}"`,n=[["Date","\xC9l\xE8ve","Activit\xE9","Score","R\xE9sultat","Dur\xE9e (s)","\xC9tapes","Infractions"].map(t).join(";")];for(let o of e)n.push([o.date,o.name,o.activity,(a=o.score)!=null?a:"",o.type==="demo"?"Vue":o.passed?"R\xE9ussi":"\xC0 reprendre",o.duration,o.steps,(o.infractions||[]).map(c=>`${c.label} (-${c.pts})`).join(" | ")].map(t).join(";"));let s=new Blob(["\uFEFF"+n.join(`
`)],{type:"text/csv;charset=utf-8"}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=`resultats-chariot-${new Date().toISOString().slice(0,10)}.csv`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3)}};window.addEventListener("DOMContentLoaded",()=>{try{window.app=new Oc}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer le simulateur (WebGL requis). "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
